import { RAM, Storage, PSU, CaseComponent, Cooler } from "@/types";

const LAST_UPDATED = "2026-06-01";
const specSource = { source: "Manufacturer specifications", lastUpdated: LAST_UPDATED, status: "verified" as const };
const priceSource = { source: "Baseline MSRP reference", lastUpdated: LAST_UPDATED, status: "estimated" as const };

export const rams: RAM[] = [
  { id: "ram-ddr4-16-3200", type: "ram", name: "16GB DDR4-3200 (2x8GB)", brand: "Generic", model: "DDR4-3200-16",
    price: 35, currency: "USD", memoryType: "DDR4", capacityGB: 16, modules: 2, speedMHz: 3200,
    valueScore: 85, releaseDate: "2019-01-01", priceSource, specSource },
  { id: "ram-ddr4-32-3600", type: "ram", name: "32GB DDR4-3600 (2x16GB)", brand: "Generic", model: "DDR4-3600-32",
    price: 70, currency: "USD", memoryType: "DDR4", capacityGB: 32, modules: 2, speedMHz: 3600,
    valueScore: 84, releaseDate: "2020-01-01", priceSource, specSource },
  { id: "ram-ddr5-16-5600", type: "ram", name: "16GB DDR5-5600 (2x8GB)", brand: "Generic", model: "DDR5-5600-16",
    price: 55, currency: "USD", memoryType: "DDR5", capacityGB: 16, modules: 2, speedMHz: 5600,
    valueScore: 78, releaseDate: "2022-06-01", priceSource, specSource },
  { id: "ram-ddr5-32-6000", type: "ram", name: "32GB DDR5-6000 (2x16GB)", brand: "Generic", model: "DDR5-6000-32",
    price: 100, currency: "USD", memoryType: "DDR5", capacityGB: 32, modules: 2, speedMHz: 6000,
    valueScore: 82, releaseDate: "2022-09-01", priceSource, specSource },
  { id: "ram-ddr5-32-6400", type: "ram", name: "32GB DDR5-6400 (2x16GB)", brand: "Generic", model: "DDR5-6400-32",
    price: 120, currency: "USD", memoryType: "DDR5", capacityGB: 32, modules: 2, speedMHz: 6400,
    valueScore: 78, releaseDate: "2023-03-01", priceSource, specSource },
  { id: "ram-ddr5-64-6000", type: "ram", name: "64GB DDR5-6000 (2x32GB)", brand: "Generic", model: "DDR5-6000-64",
    price: 220, currency: "USD", memoryType: "DDR5", capacityGB: 64, modules: 2, speedMHz: 6000,
    valueScore: 70, releaseDate: "2023-01-01", priceSource, specSource },
];

export const storages: Storage[] = [
  { id: "ssd-sata-500", type: "storage", name: "500GB SATA SSD", brand: "Generic", model: "SATA-500",
    price: 35, currency: "USD", storageType: "SATA SSD", interface: "SATA III", capacityGB: 500,
    readSpeedMBs: 550, writeSpeedMBs: 500, valueScore: 75, releaseDate: "2019-01-01", priceSource, specSource },
  { id: "nvme-500", type: "storage", name: "500GB NVMe SSD", brand: "Generic", model: "NVMe-500",
    price: 40, currency: "USD", storageType: "NVMe SSD", interface: "M.2 NVMe", capacityGB: 500,
    readSpeedMBs: 3500, writeSpeedMBs: 3000, valueScore: 84, releaseDate: "2021-01-01", priceSource, specSource },
  { id: "nvme-1tb", type: "storage", name: "1TB NVMe SSD (Gen4)", brand: "Generic", model: "NVMe-1TB-G4",
    price: 65, currency: "USD", storageType: "NVMe SSD", interface: "M.2 NVMe", capacityGB: 1000,
    readSpeedMBs: 7000, writeSpeedMBs: 6500, valueScore: 88, releaseDate: "2022-01-01", priceSource, specSource },
  { id: "nvme-2tb", type: "storage", name: "2TB NVMe SSD (Gen4)", brand: "Generic", model: "NVMe-2TB-G4",
    price: 120, currency: "USD", storageType: "NVMe SSD", interface: "M.2 NVMe", capacityGB: 2000,
    readSpeedMBs: 7200, writeSpeedMBs: 6800, valueScore: 84, releaseDate: "2022-06-01", priceSource, specSource },
  { id: "hdd-2tb", type: "storage", name: "2TB HDD (7200RPM)", brand: "Generic", model: "HDD-2TB",
    price: 55, currency: "USD", storageType: "HDD", interface: "SATA III", capacityGB: 2000,
    readSpeedMBs: 190, writeSpeedMBs: 180, valueScore: 70, releaseDate: "2018-01-01", priceSource, specSource },
];

export const psus: PSU[] = [
  { id: "psu-450-bronze", type: "psu", name: "450W 80+ Bronze", brand: "Generic", model: "PSU-450B",
    price: 45, currency: "USD", wattage: 450, efficiencyRating: "80+ Bronze", modular: "None",
    connectors: ["8-pin"], valueScore: 75, releaseDate: "2020-01-01", priceSource, specSource },
  { id: "psu-550-bronze", type: "psu", name: "550W 80+ Bronze", brand: "Generic", model: "PSU-550B",
    price: 55, currency: "USD", wattage: 550, efficiencyRating: "80+ Bronze", modular: "Semi",
    connectors: ["8-pin"], valueScore: 80, releaseDate: "2020-01-01", priceSource, specSource },
  { id: "psu-650-gold", type: "psu", name: "650W 80+ Gold", brand: "Generic", model: "PSU-650G",
    price: 80, currency: "USD", wattage: 650, efficiencyRating: "80+ Gold", modular: "Semi",
    connectors: ["8-pin", "8-pin"], valueScore: 84, releaseDate: "2021-01-01", priceSource, specSource },
  { id: "psu-750-gold", type: "psu", name: "750W 80+ Gold", brand: "Generic", model: "PSU-750G",
    price: 100, currency: "USD", wattage: 750, efficiencyRating: "80+ Gold", modular: "Full",
    connectors: ["8-pin", "8-pin", "16-pin"], valueScore: 85, releaseDate: "2022-01-01", priceSource, specSource },
  { id: "psu-850-gold", type: "psu", name: "850W 80+ Gold", brand: "Generic", model: "PSU-850G",
    price: 130, currency: "USD", wattage: 850, efficiencyRating: "80+ Gold", modular: "Full",
    connectors: ["8-pin", "8-pin", "16-pin"], valueScore: 82, releaseDate: "2022-01-01", priceSource, specSource },
  { id: "psu-1000-platinum", type: "psu", name: "1000W 80+ Platinum", brand: "Generic", model: "PSU-1000P",
    price: 190, currency: "USD", wattage: 1000, efficiencyRating: "80+ Platinum", modular: "Full",
    connectors: ["8-pin", "8-pin", "16-pin"], valueScore: 74, releaseDate: "2023-01-01", priceSource, specSource },
];

export const cases: CaseComponent[] = [
  { id: "case-matx-budget", type: "case", name: "Budget Micro-ATX Case", brand: "Generic", model: "MATX-B",
    price: 55, currency: "USD", formFactorSupport: ["Micro-ATX", "Mini-ITX"], maxGpuLengthMM: 320,
    maxCoolerHeightMM: 160, includedFans: 2, valueScore: 80, releaseDate: "2021-01-01", priceSource, specSource },
  { id: "case-atx-midtower", type: "case", name: "ATX Mid Tower Case", brand: "Generic", model: "ATX-MT",
    price: 80, currency: "USD", formFactorSupport: ["ATX", "Micro-ATX", "Mini-ITX"], maxGpuLengthMM: 360,
    maxCoolerHeightMM: 170, includedFans: 3, valueScore: 83, releaseDate: "2021-06-01", priceSource, specSource },
  { id: "case-atx-airflow", type: "case", name: "ATX High-Airflow Case", brand: "Generic", model: "ATX-AF",
    price: 110, currency: "USD", formFactorSupport: ["ATX", "Micro-ATX", "Mini-ITX"], maxGpuLengthMM: 400,
    maxCoolerHeightMM: 180, includedFans: 4, valueScore: 82, releaseDate: "2022-01-01", priceSource, specSource },
  { id: "case-itx-small", type: "case", name: "Mini-ITX Small Form Factor Case", brand: "Generic", model: "ITX-SFF",
    price: 100, currency: "USD", formFactorSupport: ["Mini-ITX"], maxGpuLengthMM: 330,
    maxCoolerHeightMM: 145, includedFans: 2, valueScore: 74, releaseDate: "2022-03-01", priceSource, specSource },
  { id: "case-eatx-fulltower", type: "case", name: "E-ATX Full Tower Case", brand: "Generic", model: "EATX-FT",
    price: 170, currency: "USD", formFactorSupport: ["E-ATX", "ATX", "Micro-ATX", "Mini-ITX"], maxGpuLengthMM: 450,
    maxCoolerHeightMM: 190, includedFans: 4, valueScore: 70, releaseDate: "2022-06-01", priceSource, specSource },
];

export const coolers: Cooler[] = [
  { id: "cooler-stock-am4", type: "cooler", name: "Stock Cooler (AM4)", brand: "AMD", model: "Wraith Stealth",
    price: 0, currency: "USD", coolerType: "Air", supportedSockets: ["AM4"], heightMM: 65, radiatorSizeMM: null,
    tdpRatingWatts: 65, valueScore: 90, releaseDate: "2017-01-01", priceSource, specSource },
  { id: "cooler-air-tower-120", type: "cooler", name: "120mm Air Tower Cooler", brand: "Generic", model: "AIR-120",
    price: 35, currency: "USD", coolerType: "Air", supportedSockets: ["AM4", "AM5", "LGA1700", "LGA1851"], heightMM: 155,
    radiatorSizeMM: null, tdpRatingWatts: 150, valueScore: 85, releaseDate: "2021-01-01", priceSource, specSource },
  { id: "cooler-air-tower-dual", type: "cooler", name: "Dual-Tower Air Cooler", brand: "Generic", model: "AIR-DUAL",
    price: 60, currency: "USD", coolerType: "Air", supportedSockets: ["AM4", "AM5", "LGA1700", "LGA1851"], heightMM: 165,
    radiatorSizeMM: null, tdpRatingWatts: 220, valueScore: 84, releaseDate: "2021-06-01", priceSource, specSource },
  { id: "cooler-aio-240", type: "cooler", name: "240mm AIO Liquid Cooler", brand: "Generic", model: "AIO-240",
    price: 90, currency: "USD", coolerType: "AIO Liquid", supportedSockets: ["AM4", "AM5", "LGA1700", "LGA1851"], heightMM: null,
    radiatorSizeMM: 240, tdpRatingWatts: 250, valueScore: 78, releaseDate: "2022-01-01", priceSource, specSource },
  { id: "cooler-aio-360", type: "cooler", name: "360mm AIO Liquid Cooler", brand: "Generic", model: "AIO-360",
    price: 140, currency: "USD", coolerType: "AIO Liquid", supportedSockets: ["AM4", "AM5", "LGA1700", "LGA1851"], heightMM: null,
    radiatorSizeMM: 360, tdpRatingWatts: 320, valueScore: 76, releaseDate: "2022-01-01", priceSource, specSource },
];

export const ramById = (id: string) => rams.find((r) => r.id === id);
export const storageById = (id: string) => storages.find((s) => s.id === id);
export const psuById = (id: string) => psus.find((p) => p.id === id);
export const caseById = (id: string) => cases.find((c) => c.id === id);
export const coolerById = (id: string) => coolers.find((c) => c.id === id);
