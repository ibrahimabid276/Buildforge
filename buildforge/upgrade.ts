import { CPU, GPU, RAM, Storage, PSU, Motherboard } from "@/types";
import { cpus } from "@/data/cpus";
import { gpus } from "@/data/gpus";

export interface UpgradeSystemInput {
  cpu: CPU;
  gpu: GPU;
  ram: RAM;
  storage: Storage;
  psu: PSU;
  motherboard: Motherboard;
}

export interface UpgradeRecommendation {
  component: "cpu" | "gpu" | "ram" | "storage";
  current: { name: string; performanceScore: number };
  recommended: { name: string; performanceScore: number; price: number | null };
  estimatedImprovementPercent: number;
  valueScore: number;
  reason: string;
}

export function analyzeUpgradePath(input: UpgradeSystemInput): UpgradeRecommendation[] {
  const { cpu, gpu, ram, motherboard } = input;
  const recommendations: UpgradeRecommendation[] = [];

  // Determine relative weakness: compare CPU gamingScore vs GPU performanceScore.
  const gap = gpu.performanceScore - cpu.gamingScore;

  if (gap > 8) {
    // GPU is stronger than CPU can feed at high settings -> GPU may be the bigger limiter for raw gaming perf only if GPU itself is capped; more likely CPU is limiting factor
    const candidates = cpus.filter((c) => c.socket === cpu.socket && c.gamingScore > cpu.gamingScore + 5).sort((a, b) => a.performanceScore - b.performanceScore);
    if (candidates.length > 0) {
      const target = candidates[0];
      recommendations.push({
        component: "cpu",
        current: { name: cpu.name, performanceScore: cpu.gamingScore },
        recommended: { name: target.name, performanceScore: target.gamingScore, price: target.price },
        estimatedImprovementPercent: Math.round(((target.gamingScore - cpu.gamingScore) / cpu.gamingScore) * 100),
        valueScore: target.valueScore,
        reason: "Your CPU is currently the main performance limitation relative to your GPU's capability.",
      });
    }
  } else if (gap < -8) {
    const candidates = gpus.filter((g) => g.performanceScore > gpu.performanceScore + 5).sort((a, b) => a.performanceScore - b.performanceScore);
    if (candidates.length > 0) {
      const target = candidates[0];
      recommendations.push({
        component: "gpu",
        current: { name: gpu.name, performanceScore: gpu.performanceScore },
        recommended: { name: target.name, performanceScore: target.performanceScore, price: target.price },
        estimatedImprovementPercent: Math.round(((target.performanceScore - gpu.performanceScore) / gpu.performanceScore) * 100),
        valueScore: target.valueScore,
        reason: "Your GPU is currently the main performance limitation relative to your CPU's capability.",
      });
    }
  }

  // RAM capacity check
  if (ram.capacityGB < 16) {
    recommendations.push({
      component: "ram",
      current: { name: ram.name, performanceScore: 0 },
      recommended: { name: `32GB ${ram.memoryType}`, performanceScore: 0, price: null },
      estimatedImprovementPercent: 0,
      valueScore: 80,
      reason: `${ram.capacityGB}GB of RAM is below the 16GB generally recommended for modern gaming and multitasking. Consider upgrading to at least 16GB, ideally 32GB.`,
    });
  } else if (ram.speedMHz < (motherboard.memoryType === "DDR5" ? 5200 : 3000)) {
    recommendations.push({
      component: "ram",
      current: { name: ram.name, performanceScore: 0 },
      recommended: { name: `Faster ${ram.memoryType} kit`, performanceScore: 0, price: null },
      estimatedImprovementPercent: 0,
      valueScore: 70,
      reason: `RAM speed (${ram.speedMHz}MHz) is on the lower end for ${ram.memoryType}. A faster kit could yield modest gains, especially in CPU-bound titles.`,
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      component: "gpu",
      current: { name: gpu.name, performanceScore: gpu.performanceScore },
      recommended: { name: gpu.name, performanceScore: gpu.performanceScore, price: gpu.price },
      estimatedImprovementPercent: 0,
      valueScore: gpu.valueScore,
      reason: "Your CPU and GPU appear reasonably balanced for your current configuration. No urgent upgrade is indicated.",
    });
  }

  return recommendations;
}
