// Core data types for BuildForge
// All numeric "score" fields are 0-100 scale calculated estimates unless noted.

export type DataStatus = "verified" | "estimated" | "calculated" | "user-provided" | "unavailable";

export interface SourceInfo {
  source: string;
  lastUpdated: string; // ISO date
  status: DataStatus;
}

export type UseCase =
  | "gaming"
  | "streaming"
  | "video-editing"
  | "3d-rendering"
  | "programming"
  | "productivity"
  | "ai-ml"
  | "mixed";

export type Resolution = "1080p" | "1440p" | "4k";

export interface CPU {
  id: string;
  type: "cpu";
  name: string;
  brand: "Intel" | "AMD";
  model: string;
  price: number | null;
  currency: "USD";
  socket: string;
  cores: number;
  threads: number;
  baseClockGHz: number;
  boostClockGHz: number;
  tdpWatts: number;
  integratedGraphics: boolean;
  performanceScore: number; // 0-100, multi-core general perf
  gamingScore: number; // 0-100, single-thread/gaming weighted
  valueScore: number; // 0-100
  releaseDate: string;
  priceSource: SourceInfo;
  specSource: SourceInfo;
}

export interface GPU {
  id: string;
  type: "gpu";
  name: string;
  brand: "NVIDIA" | "AMD" | "Intel";
  model: string;
  price: number | null;
  currency: "USD";
  vramGB: number;
  tdpWatts: number;
  lengthMM: number;
  recommendedPsuWatts: number;
  requiredPcieConnectors: string[]; // e.g. ["8-pin"], ["8-pin","8-pin"], ["16-pin"]
  performanceScore: number; // 0-100 raster
  rtScore: number; // 0-100 ray tracing capability
  valueScore: number;
  releaseDate: string;
  priceSource: SourceInfo;
  specSource: SourceInfo;
}

export interface Motherboard {
  id: string;
  type: "motherboard";
  name: string;
  brand: string;
  model: string;
  price: number | null;
  currency: "USD";
  socket: string;
  chipset: string;
  formFactor: "ATX" | "Micro-ATX" | "Mini-ITX" | "E-ATX";
  memoryType: "DDR4" | "DDR5";
  maxMemoryGB: number;
  memorySlots: number;
  maxMemorySpeedMHz: number;
  m2Slots: number;
  pcieVersion: string;
  valueScore: number;
  releaseDate: string;
  priceSource: SourceInfo;
  specSource: SourceInfo;
}

export interface RAM {
  id: string;
  type: "ram";
  name: string;
  brand: string;
  model: string;
  price: number | null;
  currency: "USD";
  memoryType: "DDR4" | "DDR5";
  capacityGB: number;
  modules: number;
  speedMHz: number;
  valueScore: number;
  releaseDate: string;
  priceSource: SourceInfo;
  specSource: SourceInfo;
}

export interface Storage {
  id: string;
  type: "storage";
  name: string;
  brand: string;
  model: string;
  price: number | null;
  currency: "USD";
  storageType: "NVMe SSD" | "SATA SSD" | "HDD";
  interface: "M.2 NVMe" | "SATA III";
  capacityGB: number;
  readSpeedMBs: number | null;
  writeSpeedMBs: number | null;
  valueScore: number;
  releaseDate: string;
  priceSource: SourceInfo;
  specSource: SourceInfo;
}

export interface PSU {
  id: string;
  type: "psu";
  name: string;
  brand: string;
  model: string;
  price: number | null;
  currency: "USD";
  wattage: number;
  efficiencyRating: string; // e.g. "80+ Gold"
  modular: "Full" | "Semi" | "None";
  connectors: string[];
  valueScore: number;
  releaseDate: string;
  priceSource: SourceInfo;
  specSource: SourceInfo;
}

export interface CaseComponent {
  id: string;
  type: "case";
  name: string;
  brand: string;
  model: string;
  price: number | null;
  currency: "USD";
  formFactorSupport: string[]; // ["ATX","Micro-ATX","Mini-ITX"]
  maxGpuLengthMM: number;
  maxCoolerHeightMM: number;
  includedFans: number;
  valueScore: number;
  releaseDate: string;
  priceSource: SourceInfo;
  specSource: SourceInfo;
}

export interface Cooler {
  id: string;
  type: "cooler";
  name: string;
  brand: string;
  model: string;
  price: number | null;
  currency: "USD";
  coolerType: "Air" | "AIO Liquid";
  supportedSockets: string[];
  heightMM: number | null;
  radiatorSizeMM: number | null;
  tdpRatingWatts: number;
  valueScore: number;
  releaseDate: string;
  priceSource: SourceInfo;
  specSource: SourceInfo;
}

export type AnyComponent = CPU | GPU | Motherboard | RAM | Storage | PSU | CaseComponent | Cooler;

export interface PCBuild {
  id: string;
  name: string;
  cpu: CPU;
  gpu: GPU;
  motherboard: Motherboard;
  ram: RAM;
  storage: Storage;
  psu: PSU;
  case: CaseComponent;
  cooler: Cooler;
  budget: number | null;
  useCase: UseCase;
  resolution: Resolution;
  createdAt: string;
}

export interface CompatibilityIssue {
  level: "green" | "yellow" | "red";
  message: string;
  fields: string[];
}

export interface CompatibilityResult {
  overall: "green" | "yellow" | "red" | "unknown";
  issues: CompatibilityIssue[];
}

export interface Game {
  id: string;
  name: string;
  slug: string;
  genre: string;
  engine: string;
  releaseDate: string;
  gpuIntensity: number; // 0-100, higher = more GPU-bound
  cpuIntensity: number; // 0-100, higher = more CPU-bound
  supportsDLSS: boolean;
  supportsFSR: boolean;
  supportsXeSS: boolean;
  supportsRayTracing: boolean;
  dataSource: SourceInfo;
}

export interface GuideMeta {
  slug: string;
  title: string;
  description: string;
  author: string;
  publishedDate: string;
  updatedDate: string;
  relatedTools: string[];
}
