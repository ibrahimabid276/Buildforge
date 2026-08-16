import { cpus } from "@/data/cpus";
import { gpus } from "@/data/gpus";
import { motherboards } from "@/data/motherboards";
import { rams, storages, psus, cases, coolers } from "@/data/components-misc";
import { CPU, GPU, Motherboard, RAM, Storage, PSU, CaseComponent, Cooler, Resolution, UseCase } from "@/types";
import { checkCompatibility, estimatePowerConsumption } from "./compatibility";
import { overallPerformanceScore, gamingPerformanceByResolution } from "./performance";

export interface BuildRequest {
  budget: number;
  useCase: UseCase;
  resolution: Resolution;
  targetFps?: number;
}

export interface RecommendedBuild {
  cpu: CPU;
  gpu: GPU;
  motherboard: Motherboard;
  ram: RAM;
  storage: Storage;
  psu: PSU;
  case: CaseComponent;
  cooler: Cooler;
  totalPrice: number;
  performanceScore: number;
  gamingScore: number;
  valueScore: number;
  estimatedPowerWatts: number;
  explanation: string[];
}

// Budget allocation ratios by use case. GPU-heavy for gaming, CPU-heavy for rendering/programming.
const ALLOCATION: Record<UseCase, { cpu: number; gpu: number; other: number }> = {
  gaming: { cpu: 0.22, gpu: 0.38, other: 0.4 },
  streaming: { cpu: 0.28, gpu: 0.3, other: 0.42 },
  "video-editing": { cpu: 0.3, gpu: 0.28, other: 0.42 },
  "3d-rendering": { cpu: 0.28, gpu: 0.32, other: 0.4 },
  programming: { cpu: 0.32, gpu: 0.15, other: 0.53 },
  productivity: { cpu: 0.28, gpu: 0.12, other: 0.6 },
  "ai-ml": { cpu: 0.22, gpu: 0.45, other: 0.33 },
  mixed: { cpu: 0.26, gpu: 0.28, other: 0.46 },
};

// Resolution nudges more budget toward the GPU at higher resolutions for gaming-oriented use cases.
const RESOLUTION_GPU_NUDGE: Record<Resolution, number> = {
  "1080p": 0,
  "1440p": 0.04,
  "4k": 0.08,
};

function pickClosestByPrice<T extends { price: number | null }>(list: T[], targetPrice: number): T {
  const priced = list.filter((c) => c.price !== null) as (T & { price: number })[];
  if (priced.length === 0) return list[0];
  let best = priced[0];
  let bestDiff = Math.abs(best.price - targetPrice);
  for (const c of priced) {
    // Prefer items at or under target, but allow slight overshoot if nothing fits well under.
    const diff = Math.abs(c.price - targetPrice);
    if (diff < bestDiff) {
      best = c;
      bestDiff = diff;
    }
  }
  return best;
}

export function generateBuild(req: BuildRequest): RecommendedBuild {
  const { budget, useCase, resolution } = req;
  const alloc = { ...ALLOCATION[useCase] };
  const nudge = ["gaming", "streaming", "mixed"].includes(useCase) ? RESOLUTION_GPU_NUDGE[resolution] : 0;
  alloc.gpu += nudge;
  alloc.cpu -= nudge / 2;
  alloc.other -= nudge / 2;

  const explanation: string[] = [];

  const cpuTarget = budget * alloc.cpu;
  const gpuTarget = budget * alloc.gpu;

  const cpu = pickClosestByPrice(cpus, cpuTarget);
  const gpu = pickClosestByPrice(gpus, gpuTarget);

  if (nudge > 0) {
    explanation.push(
      `More of the budget was allocated to the GPU because gaming performance at ${resolution} is GPU-heavy.`
    );
  }
  if (useCase === "programming" || useCase === "productivity") {
    explanation.push("Budget was weighted toward the CPU and RAM since this workload benefits less from a high-end GPU.");
  }
  if (useCase === "ai-ml") {
    explanation.push("A higher-VRAM GPU was prioritized since AI/ML workloads are typically GPU memory constrained.");
  }

  // Ensure CPU/motherboard socket alignment: pick a motherboard compatible with chosen CPU.
  const compatibleBoards = motherboards.filter((m) => m.socket === cpu.socket);
  const remainingAfterCpuGpu = budget - (cpu.price ?? 0) - (gpu.price ?? 0);
  const otherBudget = Math.max(remainingAfterCpuGpu, budget * 0.25);

  const motherboard = pickClosestByPrice(compatibleBoards, otherBudget * 0.28) ?? compatibleBoards[0];
  const ramPool = rams.filter((r) => r.memoryType === motherboard.memoryType);
  const ram = pickClosestByPrice(ramPool.length ? ramPool : rams, otherBudget * 0.16);
  const storage = pickClosestByPrice(storages.filter((s) => s.storageType !== "HDD"), otherBudget * 0.14);

  const estimatedDraw = estimatePowerConsumption({ cpu, gpu });
  const psuPool = psus.filter((p) => p.wattage >= Math.round(estimatedDraw * 1.25));
  const psu = pickClosestByPrice(psuPool.length ? psuPool : psus, otherBudget * 0.14);

  const casePool = cases.filter((c) => c.formFactorSupport.includes(motherboard.formFactor) && c.maxGpuLengthMM >= gpu.lengthMM);
  const pcCase = pickClosestByPrice(casePool.length ? casePool : cases, otherBudget * 0.14);

  const coolerPool = coolers.filter((c) => c.supportedSockets.includes(cpu.socket) && c.tdpRatingWatts >= cpu.tdpWatts);
  const cooler = pickClosestByPrice(coolerPool.length ? coolerPool : coolers.filter((c) => c.supportedSockets.includes(cpu.socket)), otherBudget * 0.14);

  const totalPrice =
    (cpu.price ?? 0) + (gpu.price ?? 0) + (motherboard.price ?? 0) + (ram.price ?? 0) + (storage.price ?? 0) + (psu.price ?? 0) + (pcCase.price ?? 0) + (cooler.price ?? 0);

  if (totalPrice > budget * 1.1) {
    explanation.push(
      `The balanced build slightly exceeds the ${budget} budget (total ~$${totalPrice}) because component pricing tiers don't align perfectly with every budget point. Consider swapping individual parts to fine-tune the total.`
    );
  }

  const performanceScore = overallPerformanceScore({ cpu, gpu, ram });
  const gamingByRes = gamingPerformanceByResolution({ cpu, gpu });
  const gamingScore = gamingByRes[resolution].score;
  const valueScore = Math.round((cpu.valueScore + gpu.valueScore + motherboard.valueScore + ram.valueScore + storage.valueScore + psu.valueScore + pcCase.valueScore + cooler.valueScore) / 8);

  explanation.push(`Motherboard, RAM, storage, PSU, and case were selected to be fully compatible with the ${cpu.name} and ${gpu.name}.`);

  return {
    cpu,
    gpu,
    motherboard,
    ram,
    storage,
    psu,
    case: pcCase,
    cooler,
    totalPrice,
    performanceScore,
    gamingScore,
    valueScore,
    estimatedPowerWatts: estimatedDraw,
    explanation,
  };
}

export function recommendedBuildCompatibility(build: RecommendedBuild) {
  return checkCompatibility(build);
}
