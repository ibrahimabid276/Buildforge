import { Game } from "@/types";

const LAST_UPDATED = "2026-06-01";
const dataSource = { source: "Aggregated public benchmark trends (approximate)", lastUpdated: LAST_UPDATED, status: "estimated" as const };

export const games: Game[] = [
  { id: "cyberpunk-2077", name: "Cyberpunk 2077", slug: "cyberpunk-2077", genre: "Open World RPG", engine: "REDengine 4",
    releaseDate: "2020-12-10", gpuIntensity: 95, cpuIntensity: 55, supportsDLSS: true, supportsFSR: true, supportsXeSS: true,
    supportsRayTracing: true, dataSource },
  { id: "gta-v", name: "Grand Theft Auto V", slug: "gta-v", genre: "Open World Action", engine: "RAGE",
    releaseDate: "2015-04-14", gpuIntensity: 60, cpuIntensity: 50, supportsDLSS: false, supportsFSR: false, supportsXeSS: false,
    supportsRayTracing: false, dataSource },
  { id: "fortnite", name: "Fortnite", slug: "fortnite", genre: "Battle Royale", engine: "Unreal Engine 5",
    releaseDate: "2017-07-25", gpuIntensity: 55, cpuIntensity: 60, supportsDLSS: true, supportsFSR: true, supportsXeSS: true,
    supportsRayTracing: true, dataSource },
  { id: "valorant", name: "Valorant", slug: "valorant", genre: "Tactical Shooter", engine: "Unreal Engine 4",
    releaseDate: "2020-06-02", gpuIntensity: 20, cpuIntensity: 65, supportsDLSS: false, supportsFSR: false, supportsXeSS: false,
    supportsRayTracing: false, dataSource },
  { id: "call-of-duty-warzone", name: "Call of Duty: Warzone", slug: "call-of-duty-warzone", genre: "Battle Royale", engine: "IW Engine",
    releaseDate: "2020-03-10", gpuIntensity: 80, cpuIntensity: 70, supportsDLSS: true, supportsFSR: true, supportsXeSS: false,
    supportsRayTracing: true, dataSource },
  { id: "elden-ring", name: "Elden Ring", slug: "elden-ring", genre: "Action RPG", engine: "Proprietary (FromSoftware)",
    releaseDate: "2022-02-25", gpuIntensity: 65, cpuIntensity: 45, supportsDLSS: false, supportsFSR: false, supportsXeSS: false,
    supportsRayTracing: false, dataSource },
  { id: "baldurs-gate-3", name: "Baldur's Gate 3", slug: "baldurs-gate-3", genre: "RPG", engine: "Divinity Engine 4.0",
    releaseDate: "2023-08-03", gpuIntensity: 70, cpuIntensity: 55, supportsDLSS: false, supportsFSR: false, supportsXeSS: false,
    supportsRayTracing: false, dataSource },
  { id: "apex-legends", name: "Apex Legends", slug: "apex-legends", genre: "Battle Royale", engine: "Source",
    releaseDate: "2019-02-04", gpuIntensity: 50, cpuIntensity: 55, supportsDLSS: false, supportsFSR: true, supportsXeSS: false,
    supportsRayTracing: false, dataSource },
  { id: "counter-strike-2", name: "Counter-Strike 2", slug: "counter-strike-2", genre: "Tactical Shooter", engine: "Source 2",
    releaseDate: "2023-09-27", gpuIntensity: 35, cpuIntensity: 70, supportsDLSS: false, supportsFSR: false, supportsXeSS: false,
    supportsRayTracing: false, dataSource },
  { id: "alan-wake-2", name: "Alan Wake 2", slug: "alan-wake-2", genre: "Survival Horror", engine: "Northlight",
    releaseDate: "2023-10-27", gpuIntensity: 98, cpuIntensity: 50, supportsDLSS: true, supportsFSR: true, supportsXeSS: true,
    supportsRayTracing: true, dataSource },
];

export const gameBySlug = (slug: string) => games.find((g) => g.slug === slug);
