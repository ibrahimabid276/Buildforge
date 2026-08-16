import { CPU } from "@/types";

// Reference specs (socket, cores, clocks, TDP) reflect publicly documented manufacturer
// specifications as of the data curation date below. Prices are baseline MSRP estimates
// and should be treated as ESTIMATED unless refreshed via the Serper price-check service.
const LAST_UPDATED = "2026-06-01";

const specSource = { source: "Manufacturer specifications (Intel/AMD ARK)", lastUpdated: LAST_UPDATED, status: "verified" as const };
const priceSource = { source: "Baseline MSRP reference", lastUpdated: LAST_UPDATED, status: "estimated" as const };

export const cpus: CPU[] = [
  {
    id: "amd-ryzen-5-5600",
    type: "cpu", name: "AMD Ryzen 5 5600", brand: "AMD", model: "5600",
    price: 130, currency: "USD", socket: "AM4", cores: 6, threads: 12,
    baseClockGHz: 3.5, boostClockGHz: 4.4, tdpWatts: 65, integratedGraphics: false,
    performanceScore: 52, gamingScore: 58, valueScore: 88, releaseDate: "2022-04-04",
    priceSource, specSource,
  },
  {
    id: "amd-ryzen-5-7600",
    type: "cpu", name: "AMD Ryzen 5 7600", brand: "AMD", model: "7600",
    price: 200, currency: "USD", socket: "AM5", cores: 6, threads: 12,
    baseClockGHz: 3.8, boostClockGHz: 5.1, tdpWatts: 65, integratedGraphics: true,
    performanceScore: 64, gamingScore: 74, valueScore: 82, releaseDate: "2023-01-10",
    priceSource, specSource,
  },
  {
    id: "amd-ryzen-7-7700",
    type: "cpu", name: "AMD Ryzen 7 7700", brand: "AMD", model: "7700",
    price: 300, currency: "USD", socket: "AM5", cores: 8, threads: 16,
    baseClockGHz: 3.8, boostClockGHz: 5.3, tdpWatts: 65, integratedGraphics: true,
    performanceScore: 76, gamingScore: 80, valueScore: 76, releaseDate: "2022-09-27",
    priceSource, specSource,
  },
  {
    id: "amd-ryzen-7-7800x3d",
    type: "cpu", name: "AMD Ryzen 7 7800X3D", brand: "AMD", model: "7800X3D",
    price: 359, currency: "USD", socket: "AM5", cores: 8, threads: 16,
    baseClockGHz: 4.2, boostClockGHz: 5.0, tdpWatts: 120, integratedGraphics: true,
    performanceScore: 78, gamingScore: 97, valueScore: 84, releaseDate: "2023-04-06",
    priceSource, specSource,
  },
  {
    id: "amd-ryzen-9-7900x",
    type: "cpu", name: "AMD Ryzen 9 7900X", brand: "AMD", model: "7900X",
    price: 400, currency: "USD", socket: "AM5", cores: 12, threads: 24,
    baseClockGHz: 4.7, boostClockGHz: 5.6, tdpWatts: 170, integratedGraphics: true,
    performanceScore: 90, gamingScore: 87, valueScore: 68, releaseDate: "2022-09-27",
    priceSource, specSource,
  },
  {
    id: "amd-ryzen-9-9950x3d",
    type: "cpu", name: "AMD Ryzen 9 9950X3D", brand: "AMD", model: "9950X3D",
    price: 699, currency: "USD", socket: "AM5", cores: 16, threads: 32,
    baseClockGHz: 4.3, boostClockGHz: 5.7, tdpWatts: 170, integratedGraphics: true,
    performanceScore: 98, gamingScore: 99, valueScore: 60, releaseDate: "2025-03-12",
    priceSource, specSource,
  },
  {
    id: "intel-core-i5-12400f",
    type: "cpu", name: "Intel Core i5-12400F", brand: "Intel", model: "i5-12400F",
    price: 130, currency: "USD", socket: "LGA1700", cores: 6, threads: 12,
    baseClockGHz: 2.5, boostClockGHz: 4.4, tdpWatts: 65, integratedGraphics: false,
    performanceScore: 55, gamingScore: 66, valueScore: 87, releaseDate: "2022-01-04",
    priceSource, specSource,
  },
  {
    id: "intel-core-i5-13400f",
    type: "cpu", name: "Intel Core i5-13400F", brand: "Intel", model: "i5-13400F",
    price: 190, currency: "USD", socket: "LGA1700", cores: 10, threads: 16,
    baseClockGHz: 2.5, boostClockGHz: 4.6, tdpWatts: 65, integratedGraphics: false,
    performanceScore: 66, gamingScore: 72, valueScore: 80, releaseDate: "2023-01-03",
    priceSource, specSource,
  },
  {
    id: "intel-core-i5-14600k",
    type: "cpu", name: "Intel Core i5-14600K", brand: "Intel", model: "i5-14600K",
    price: 320, currency: "USD", socket: "LGA1700", cores: 14, threads: 20,
    baseClockGHz: 3.5, boostClockGHz: 5.3, tdpWatts: 125, integratedGraphics: true,
    performanceScore: 82, gamingScore: 85, valueScore: 72, releaseDate: "2023-10-17",
    priceSource, specSource,
  },
  {
    id: "intel-core-i7-14700k",
    type: "cpu", name: "Intel Core i7-14700K", brand: "Intel", model: "i7-14700K",
    price: 400, currency: "USD", socket: "LGA1700", cores: 20, threads: 28,
    baseClockGHz: 3.4, boostClockGHz: 5.6, tdpWatts: 125, integratedGraphics: true,
    performanceScore: 90, gamingScore: 88, valueScore: 66, releaseDate: "2023-10-17",
    priceSource, specSource,
  },
  {
    id: "intel-core-i9-14900k",
    type: "cpu", name: "Intel Core i9-14900K", brand: "Intel", model: "i9-14900K",
    price: 550, currency: "USD", socket: "LGA1700", cores: 24, threads: 32,
    baseClockGHz: 3.2, boostClockGHz: 6.0, tdpWatts: 125, integratedGraphics: true,
    performanceScore: 96, gamingScore: 92, valueScore: 55, releaseDate: "2023-10-17",
    priceSource, specSource,
  },
  {
    id: "intel-core-ultra-9-285k",
    type: "cpu", name: "Intel Core Ultra 9 285K", brand: "Intel", model: "285K",
    price: 589, currency: "USD", socket: "LGA1851", cores: 24, threads: 24,
    baseClockGHz: 3.7, boostClockGHz: 5.7, tdpWatts: 125, integratedGraphics: true,
    performanceScore: 95, gamingScore: 90, valueScore: 58, releaseDate: "2024-10-24",
    priceSource, specSource,
  },
];

export const cpuById = (id: string) => cpus.find((c) => c.id === id);
