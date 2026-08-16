import { CPU, GPU, Motherboard, RAM, Storage, PSU, CaseComponent, Cooler, CompatibilityIssue, CompatibilityResult } from "@/types";

export interface CompatibilityInput {
  cpu: CPU;
  gpu: GPU;
  motherboard: Motherboard;
  ram: RAM;
  storage: Storage;
  psu: PSU;
  case: CaseComponent;
  cooler: Cooler;
}

// Rough baseline power draw for non-CPU/GPU system components (fans, drives, board, RGB).
const SYSTEM_OVERHEAD_WATTS = 60;

export function estimatePowerConsumption(input: Pick<CompatibilityInput, "cpu" | "gpu">): number {
  return input.cpu.tdpWatts + input.gpu.tdpWatts + SYSTEM_OVERHEAD_WATTS;
}

export function checkCompatibility(input: CompatibilityInput): CompatibilityResult {
  const issues: CompatibilityIssue[] = [];
  const { cpu, gpu, motherboard, ram, storage, psu, case: pcCase, cooler } = input;

  // CPU <-> Motherboard socket
  if (cpu.socket !== motherboard.socket) {
    issues.push({
      level: "red",
      message: `${cpu.name} uses socket ${cpu.socket}, which does not match the ${motherboard.name} socket (${motherboard.socket}).`,
      fields: ["cpu", "motherboard"],
    });
  } else {
    issues.push({ level: "green", message: `CPU socket matches motherboard socket (${cpu.socket}).`, fields: ["cpu", "motherboard"] });
  }

  // RAM <-> Motherboard memory type
  if (ram.memoryType !== motherboard.memoryType) {
    issues.push({
      level: "red",
      message: `${ram.name} is ${ram.memoryType}, but ${motherboard.name} only supports ${motherboard.memoryType}.`,
      fields: ["ram", "motherboard"],
    });
  } else {
    issues.push({ level: "green", message: `RAM type matches motherboard (${ram.memoryType}).`, fields: ["ram", "motherboard"] });
  }

  // RAM speed vs motherboard max supported speed
  if (ram.memoryType === motherboard.memoryType) {
    if (ram.speedMHz > motherboard.maxMemorySpeedMHz) {
      issues.push({
        level: "yellow",
        message: `${ram.name} is rated at ${ram.speedMHz}MHz, above the motherboard's rated max of ${motherboard.maxMemorySpeedMHz}MHz. It will likely run, but at a lower speed via XMP/EXPO negotiation or may require BIOS tuning.`,
        fields: ["ram", "motherboard"],
      });
    }
  }

  // RAM capacity vs max
  if (ram.capacityGB > motherboard.maxMemoryGB) {
    issues.push({
      level: "red",
      message: `${ram.name} (${ram.capacityGB}GB) exceeds the motherboard's maximum supported memory of ${motherboard.maxMemoryGB}GB.`,
      fields: ["ram", "motherboard"],
    });
  }

  // Motherboard form factor <-> case
  if (!pcCase.formFactorSupport.includes(motherboard.formFactor)) {
    issues.push({
      level: "red",
      message: `${pcCase.name} does not list support for ${motherboard.formFactor} motherboards.`,
      fields: ["case", "motherboard"],
    });
  } else {
    issues.push({ level: "green", message: `Case supports the ${motherboard.formFactor} motherboard form factor.`, fields: ["case", "motherboard"] });
  }

  // GPU length <-> case clearance
  if (gpu.lengthMM > pcCase.maxGpuLengthMM) {
    issues.push({
      level: "red",
      message: `${gpu.name} is ${gpu.lengthMM}mm long, exceeding the case's maximum GPU clearance of ${pcCase.maxGpuLengthMM}mm.`,
      fields: ["gpu", "case"],
    });
  } else if (pcCase.maxGpuLengthMM - gpu.lengthMM < 15) {
    issues.push({
      level: "yellow",
      message: `${gpu.name} (${gpu.lengthMM}mm) is close to the case's GPU clearance limit (${pcCase.maxGpuLengthMM}mm). Verify clearance with cable management in mind.`,
      fields: ["gpu", "case"],
    });
  }

  // PSU wattage vs estimated system draw with headroom
  const estimatedDraw = estimatePowerConsumption({ cpu, gpu });
  const recommendedWithHeadroom = Math.max(gpu.recommendedPsuWatts, Math.round(estimatedDraw * 1.3));
  if (psu.wattage < estimatedDraw) {
    issues.push({
      level: "red",
      message: `Estimated system power draw (~${estimatedDraw}W) exceeds the PSU's rated wattage (${psu.wattage}W). This PSU is undersized.`,
      fields: ["psu", "cpu", "gpu"],
    });
  } else if (psu.wattage < recommendedWithHeadroom) {
    issues.push({
      level: "yellow",
      message: `PSU wattage (${psu.wattage}W) is sufficient but has limited headroom versus the recommended ~${recommendedWithHeadroom}W for stability and future upgrades.`,
      fields: ["psu", "cpu", "gpu"],
    });
  } else {
    issues.push({ level: "green", message: `PSU wattage (${psu.wattage}W) provides adequate headroom above the estimated ${estimatedDraw}W draw.`, fields: ["psu", "cpu", "gpu"] });
  }

  // PSU connectors vs GPU requirements
  const missingConnectors = gpu.requiredPcieConnectors.filter((req) => !psu.connectors.includes(req));
  if (missingConnectors.length > 0) {
    issues.push({
      level: "yellow",
      message: `${gpu.name} requires ${gpu.requiredPcieConnectors.join(", ")} PCIe power connector(s). Verify the selected PSU includes: ${missingConnectors.join(", ")} (adapters may be available).`,
      fields: ["psu", "gpu"],
    });
  } else {
    issues.push({ level: "green", message: `PSU includes the PCIe power connectors required by the GPU.`, fields: ["psu", "gpu"] });
  }

  // CPU cooler <-> CPU socket
  if (!cooler.supportedSockets.includes(cpu.socket)) {
    issues.push({
      level: "red",
      message: `${cooler.name} does not list support for socket ${cpu.socket}.`,
      fields: ["cooler", "cpu"],
    });
  } else {
    issues.push({ level: "green", message: `Cooler supports the CPU socket (${cpu.socket}).`, fields: ["cooler", "cpu"] });
  }

  // CPU cooler TDP rating vs CPU TDP
  if (cooler.tdpRatingWatts < cpu.tdpWatts) {
    issues.push({
      level: "yellow",
      message: `${cooler.name} is rated for up to ${cooler.tdpRatingWatts}W, which is below the CPU's ${cpu.tdpWatts}W TDP. Thermal throttling under sustained load is possible.`,
      fields: ["cooler", "cpu"],
    });
  }

  // Cooler <-> case clearance (air coolers) or radiator (AIO) - only checked when data available
  if (cooler.coolerType === "Air" && cooler.heightMM && cooler.heightMM > pcCase.maxCoolerHeightMM) {
    issues.push({
      level: "red",
      message: `${cooler.name} (${cooler.heightMM}mm tall) exceeds the case's maximum CPU cooler height of ${pcCase.maxCoolerHeightMM}mm.`,
      fields: ["cooler", "case"],
    });
  }

  // Storage interface sanity check (informational — assume modern boards support both)
  if (storage.interface === "M.2 NVMe" && motherboard.m2Slots < 1) {
    issues.push({
      level: "red",
      message: `${motherboard.name} has no M.2 slots available for the selected ${storage.name}.`,
      fields: ["storage", "motherboard"],
    });
  }

  const hasRed = issues.some((i) => i.level === "red");
  const hasYellow = issues.some((i) => i.level === "yellow");
  const overall = hasRed ? "red" : hasYellow ? "yellow" : "green";

  return { overall, issues };
}
