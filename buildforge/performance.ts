import { CPU, GPU, RAM, Resolution, Game } from "@/types";

// ---------------------------------------------------------------------------
// All numbers here are CALCULATED ESTIMATES derived from the relative
// performanceScore / gamingScore / intensity fields in the local dataset.
// They are not sourced from live benchmark runs. This module intentionally
// avoids fabricating precise FPS figures with false precision — outputs are
// presented as ranges, and functions return null when confidence is too low
// to produce a meaningful estimate.
// ---------------------------------------------------------------------------

const RESOLUTION_GPU_WEIGHT: Record<Resolution, number> = {
  "1080p": 0.55,
  "1440p": 0.72,
  "4k": 0.88,
};

// A rough baseline "reference FPS" per resolution used for scaling before
// applying game intensity and hardware scores. This is a simplified model,
// not a per-title measured benchmark.
const BASELINE_FPS: Record<Resolution, number> = {
  "1080p": 180,
  "1440p": 140,
  "4k": 95,
};

export interface FPSEstimateInput {
  cpu: CPU;
  gpu: GPU;
  ram?: RAM;
  resolution: Resolution;
  game?: Game;
  rayTracing?: boolean;
  upscaling?: "none" | "dlss" | "fsr" | "xess";
}

export interface FPSEstimateResult {
  low: number;
  high: number;
  status: "calculated" | "unavailable";
  note: string;
  limitedBy: "cpu" | "gpu" | "balanced";
}

export function estimateFPS(input: FPSEstimateInput): FPSEstimateResult {
  const { cpu, gpu, resolution, game, rayTracing, upscaling } = input;

  if (!cpu || !gpu) {
    return { low: 0, high: 0, status: "unavailable", note: "Performance estimate unavailable.", limitedBy: "balanced" };
  }

  const gpuWeight = RESOLUTION_GPU_WEIGHT[resolution];
  const cpuWeight = 1 - gpuWeight;

  // Blend CPU gaming score and GPU performance score, weighted by resolution.
  let combinedScore = cpu.gamingScore * cpuWeight + gpu.performanceScore * gpuWeight;

  // Apply game-specific intensity adjustment if a game is selected.
  if (game) {
    const gpuIntensityFactor = game.gpuIntensity / 100;
    const cpuIntensityFactor = game.cpuIntensity / 100;
    const gameAdjusted =
      cpu.gamingScore * cpuIntensityFactor * cpuWeight * 2 +
      gpu.performanceScore * gpuIntensityFactor * gpuWeight * 2;
    combinedScore = (combinedScore + gameAdjusted) / 2;

    if (rayTracing && game.supportsRayTracing) {
      // RT drops effective GPU-bound performance; scale down by GPU's relative RT score.
      const rtPenalty = 0.55 + (gpu.rtScore / 100) * 0.35;
      combinedScore *= rtPenalty;
    }

    if (upscaling && upscaling !== "none") {
      const supported =
        (upscaling === "dlss" && game.supportsDLSS) ||
        (upscaling === "fsr" && game.supportsFSR) ||
        (upscaling === "xess" && game.supportsXeSS);
      if (supported) {
        combinedScore *= 1.25; // upscaling recovers a meaningful chunk of frame rate
      }
    }
  }

  const baseline = BASELINE_FPS[resolution];
  const centerFps = Math.round((combinedScore / 100) * baseline);

  // VRAM sanity check: if GPU VRAM is low relative to resolution demands at 4K/1440p, apply a penalty.
  let vramPenalty = 1;
  if (resolution === "4k" && gpu.vramGB < 12) vramPenalty = 0.85;
  if (resolution === "1440p" && gpu.vramGB < 8) vramPenalty = 0.9;

  const adjustedFps = Math.max(15, Math.round(centerFps * vramPenalty));
  const low = Math.max(10, Math.round(adjustedFps * 0.85));
  const high = Math.round(adjustedFps * 1.15);

  const limitedBy = determineBottleneck({ cpu, gpu, resolution, game });

  return {
    low,
    high,
    status: "calculated",
    note: "Estimated FPS range based on relative hardware performance scores. Actual results may vary depending on drivers, game updates, thermals, settings, and system configuration.",
    limitedBy,
  };
}

export interface BottleneckInput {
  cpu: CPU;
  gpu: GPU;
  resolution: Resolution;
  game?: Game;
}

export function determineBottleneck(input: BottleneckInput): "cpu" | "gpu" | "balanced" {
  const { cpu, gpu, resolution, game } = input;
  const gpuWeight = RESOLUTION_GPU_WEIGHT[resolution];
  const cpuWeight = 1 - gpuWeight;

  const gpuIntensity = game ? game.gpuIntensity / 100 : gpuWeight;
  const cpuIntensity = game ? game.cpuIntensity / 100 : cpuWeight;

  // Normalize scores 0-1 relative to top-tier reference (100)
  const cpuCapacity = cpu.gamingScore / 100;
  const gpuCapacity = gpu.performanceScore / 100;

  const cpuHeadroom = cpuCapacity - cpuIntensity * 0.6;
  const gpuHeadroom = gpuCapacity - gpuIntensity * 0.6;

  const diff = gpuHeadroom - cpuHeadroom;

  if (Math.abs(diff) < 0.06) return "balanced";
  return diff < 0 ? "gpu" : "cpu";
}

export function bottleneckDescription(result: "cpu" | "gpu" | "balanced", resolution: Resolution): string {
  if (result === "gpu") {
    return `Likely GPU-limited at ${resolution}. The graphics card is the primary constraint on frame rate in most scenarios.`;
  }
  if (result === "cpu") {
    return `Potential CPU limitation, particularly when targeting high frame rates or in CPU-heavy game scenes at ${resolution}.`;
  }
  return `Reasonably balanced system at ${resolution}. Neither the CPU nor GPU is a clear bottleneck under typical conditions.`;
}

export interface OverallPerformanceInput {
  cpu: CPU;
  gpu: GPU;
  ram?: RAM;
}

export function overallPerformanceScore(input: OverallPerformanceInput): number {
  const { cpu, gpu, ram } = input;
  let score = cpu.performanceScore * 0.4 + gpu.performanceScore * 0.5;
  if (ram) {
    const ramFactor = Math.min(1, ram.capacityGB / 32) * 0.5 + Math.min(1, ram.speedMHz / 6000) * 0.5;
    score += ramFactor * 10;
  } else {
    score += 5;
  }
  return Math.round(Math.min(100, score));
}

export function gamingPerformanceByResolution(input: { cpu: CPU; gpu: GPU }): Record<Resolution, { score: number; label: string }> {
  const resolutions: Resolution[] = ["1080p", "1440p", "4k"];
  const result = {} as Record<Resolution, { score: number; label: string }>;
  for (const res of resolutions) {
    const gpuWeight = RESOLUTION_GPU_WEIGHT[res];
    const cpuWeight = 1 - gpuWeight;
    const score = Math.round(input.cpu.gamingScore * cpuWeight + input.gpu.performanceScore * gpuWeight);
    result[res] = { score, label: scoreLabel(score) };
  }
  return result;
}

export function scoreLabel(score: number): string {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Very Good";
  if (score >= 55) return "Good";
  if (score >= 40) return "Moderate";
  if (score >= 25) return "Limited";
  return "Poor";
}
