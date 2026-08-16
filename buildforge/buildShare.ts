import { cpuById } from "@/data/cpus";
import { gpuById } from "@/data/gpus";
import { motherboardById } from "@/data/motherboards";
import { ramById, storageById, psuById, caseById, coolerById } from "@/data/components-misc";
import { Resolution, UseCase } from "@/types";

// BuildForge does not use an external database for the initial version.
// Shareable build links encode the component IDs directly into the URL as a
// compact base64 token, so a build can be fully reconstructed client- or
// server-side from the URL alone with no persistent storage required.
// If server-side persistent storage is added later (e.g. for shorter links,
// analytics, or user accounts), this can be swapped for a database-backed
// lookup without changing the rest of the app.

export interface ShareableBuildPayload {
  cpu: string;
  gpu: string;
  mobo: string;
  ram: string;
  storage: string;
  psu: string;
  case: string;
  cooler: string;
  budget: number | null;
  useCase: UseCase;
  resolution: Resolution;
  name?: string;
}

export function encodeBuild(payload: ShareableBuildPayload): string {
  const json = JSON.stringify(payload);
  const base64 = typeof window === "undefined" ? Buffer.from(json, "utf-8").toString("base64") : btoa(unescape(encodeURIComponent(json)));
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeBuild(token: string): ShareableBuildPayload | null {
  try {
    const base64 = token.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const json = typeof window === "undefined" ? Buffer.from(padded, "base64").toString("utf-8") : decodeURIComponent(escape(atob(padded)));
    const parsed = JSON.parse(json) as ShareableBuildPayload;
    return parsed;
  } catch {
    return null;
  }
}

export function resolveBuildComponents(payload: ShareableBuildPayload) {
  const cpu = cpuById(payload.cpu);
  const gpu = gpuById(payload.gpu);
  const motherboard = motherboardById(payload.mobo);
  const ram = ramById(payload.ram);
  const storage = storageById(payload.storage);
  const psu = psuById(payload.psu);
  const pcCase = caseById(payload.case);
  const cooler = coolerById(payload.cooler);

  if (!cpu || !gpu || !motherboard || !ram || !storage || !psu || !pcCase || !cooler) {
    return null;
  }

  return { cpu, gpu, motherboard, ram, storage, psu, case: pcCase, cooler };
}

// --- Local (browser) saved builds ---

const STORAGE_KEY = "buildforge:saved-builds";

export interface SavedBuild extends ShareableBuildPayload {
  id: string;
  totalPrice: number;
  performanceScore: number;
  savedAt: string;
}

export function getSavedBuilds(): SavedBuild[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as SavedBuild[];
  } catch {
    return [];
  }
}

export function saveBuildLocally(build: SavedBuild) {
  if (typeof window === "undefined") return;
  const existing = getSavedBuilds().filter((b) => b.id !== build.id);
  const updated = [build, ...existing].slice(0, 30);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function removeSavedBuild(id: string) {
  if (typeof window === "undefined") return;
  const updated = getSavedBuilds().filter((b) => b.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}
