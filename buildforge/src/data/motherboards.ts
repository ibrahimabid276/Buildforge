import { Motherboard } from "@/types";

const LAST_UPDATED = "2026-06-01";
const specSource = { source: "Manufacturer specifications", lastUpdated: LAST_UPDATED, status: "verified" as const };
const priceSource = { source: "Baseline MSRP reference", lastUpdated: LAST_UPDATED, status: "estimated" as const };

export const motherboards: Motherboard[] = [
  { id: "mobo-am4-b450-matx", type: "motherboard", name: "B450 Micro-ATX (AM4)", brand: "Generic", model: "B450M",
    price: 75, currency: "USD", socket: "AM4", chipset: "B450", formFactor: "Micro-ATX",
    memoryType: "DDR4", maxMemoryGB: 64, memorySlots: 4, maxMemorySpeedMHz: 3200, m2Slots: 1, pcieVersion: "3.0",
    valueScore: 80, releaseDate: "2018-03-01", priceSource, specSource },
  { id: "mobo-am4-b550-atx", type: "motherboard", name: "B550 ATX (AM4)", brand: "Generic", model: "B550",
    price: 130, currency: "USD", socket: "AM4", chipset: "B550", formFactor: "ATX",
    memoryType: "DDR4", maxMemoryGB: 128, memorySlots: 4, maxMemorySpeedMHz: 4400, m2Slots: 2, pcieVersion: "4.0",
    valueScore: 82, releaseDate: "2020-06-16", priceSource, specSource },
  { id: "mobo-am5-b650-matx", type: "motherboard", name: "B650 Micro-ATX (AM5)", brand: "Generic", model: "B650M",
    price: 140, currency: "USD", socket: "AM5", chipset: "B650", formFactor: "Micro-ATX",
    memoryType: "DDR5", maxMemoryGB: 128, memorySlots: 4, maxMemorySpeedMHz: 5200, m2Slots: 2, pcieVersion: "4.0",
    valueScore: 80, releaseDate: "2022-10-01", priceSource, specSource },
  { id: "mobo-am5-b650-atx", type: "motherboard", name: "B650 ATX (AM5)", brand: "Generic", model: "B650",
    price: 190, currency: "USD", socket: "AM5", chipset: "B650", formFactor: "ATX",
    memoryType: "DDR5", maxMemoryGB: 128, memorySlots: 4, maxMemorySpeedMHz: 5600, m2Slots: 3, pcieVersion: "4.0",
    valueScore: 78, releaseDate: "2022-10-01", priceSource, specSource },
  { id: "mobo-am5-x670-atx", type: "motherboard", name: "X670E ATX (AM5)", brand: "Generic", model: "X670E",
    price: 320, currency: "USD", socket: "AM5", chipset: "X670E", formFactor: "ATX",
    memoryType: "DDR5", maxMemoryGB: 128, memorySlots: 4, maxMemorySpeedMHz: 6000, m2Slots: 4, pcieVersion: "5.0",
    valueScore: 66, releaseDate: "2022-09-27", priceSource, specSource },
  { id: "mobo-lga1700-b660-matx", type: "motherboard", name: "B660 Micro-ATX (LGA1700)", brand: "Generic", model: "B660M",
    price: 110, currency: "USD", socket: "LGA1700", chipset: "B660", formFactor: "Micro-ATX",
    memoryType: "DDR4", maxMemoryGB: 128, memorySlots: 4, maxMemorySpeedMHz: 3200, m2Slots: 2, pcieVersion: "4.0",
    valueScore: 80, releaseDate: "2022-01-04", priceSource, specSource },
  { id: "mobo-lga1700-b760-atx", type: "motherboard", name: "B760 ATX (LGA1700)", brand: "Generic", model: "B760",
    price: 160, currency: "USD", socket: "LGA1700", chipset: "B760", formFactor: "ATX",
    memoryType: "DDR5", maxMemoryGB: 128, memorySlots: 4, maxMemorySpeedMHz: 5600, m2Slots: 3, pcieVersion: "4.0",
    valueScore: 79, releaseDate: "2023-01-03", priceSource, specSource },
  { id: "mobo-lga1700-z790-atx", type: "motherboard", name: "Z790 ATX (LGA1700)", brand: "Generic", model: "Z790",
    price: 280, currency: "USD", socket: "LGA1700", chipset: "Z790", formFactor: "ATX",
    memoryType: "DDR5", maxMemoryGB: 128, memorySlots: 4, maxMemorySpeedMHz: 7000, m2Slots: 4, pcieVersion: "5.0",
    valueScore: 68, releaseDate: "2022-10-20", priceSource, specSource },
  { id: "mobo-lga1851-z890-atx", type: "motherboard", name: "Z890 ATX (LGA1851)", brand: "Generic", model: "Z890",
    price: 320, currency: "USD", socket: "LGA1851", chipset: "Z890", formFactor: "ATX",
    memoryType: "DDR5", maxMemoryGB: 192, memorySlots: 4, maxMemorySpeedMHz: 8000, m2Slots: 4, pcieVersion: "5.0",
    valueScore: 65, releaseDate: "2024-10-24", priceSource, specSource },
  { id: "mobo-am5-b650-itx", type: "motherboard", name: "B650 Mini-ITX (AM5)", brand: "Generic", model: "B650I",
    price: 220, currency: "USD", socket: "AM5", chipset: "B650", formFactor: "Mini-ITX",
    memoryType: "DDR5", maxMemoryGB: 64, memorySlots: 2, maxMemorySpeedMHz: 6000, m2Slots: 2, pcieVersion: "4.0",
    valueScore: 68, releaseDate: "2022-10-01", priceSource, specSource },
];

export const motherboardById = (id: string) => motherboards.find((m) => m.id === id);
