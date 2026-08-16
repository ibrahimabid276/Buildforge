"use client";

import { CPU, GPU, Motherboard, RAM, Storage, PSU, CaseComponent, Cooler } from "@/types";
import { cpus } from "@/data/cpus";
import { gpus } from "@/data/gpus";
import { motherboards } from "@/data/motherboards";
import { rams, storages, psus, cases, coolers } from "@/data/components-misc";
import ScoreReadout from "@/components/ui/ScoreReadout";
import CompatibilityPanel from "./CompatibilityPanel";
import { checkCompatibility, estimatePowerConsumption } from "@/lib/engine/compatibility";
import { overallPerformanceScore, gamingPerformanceByResolution } from "@/lib/engine/performance";
import { Resolution } from "@/types";

export interface BuildComponents {
  cpu: CPU;
  gpu: GPU;
  motherboard: Motherboard;
  ram: RAM;
  storage: Storage;
  psu: PSU;
  case: CaseComponent;
  cooler: Cooler;
}

interface Props {
  components: BuildComponents;
  onChange: (next: BuildComponents) => void;
  resolution: Resolution;
}

function Row<T extends { id: string; name: string; price: number | null }>({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: T[];
  selected: T;
  onSelect: (item: T) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-[var(--bf-border-soft)] last:border-b-0">
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)]">{label}</div>
        <div className="font-medium truncate">{selected.name}</div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span className="font-mono-bf text-sm text-[var(--bf-muted)]">{selected.price != null ? `$${selected.price}` : "N/A"}</span>
        <select
          className="text-sm bg-[var(--bf-surface-2)] border border-[var(--bf-border)] rounded-md px-2 py-1.5 max-w-[160px] sm:max-w-none"
          value={selected.id}
          onChange={(e) => {
            const item = options.find((o) => o.id === e.target.value);
            if (item) onSelect(item);
          }}
          aria-label={`Change ${label}`}
        >
          {options.map((o) => (
            <option key={o.id} value={o.id}>
              {o.name} {o.price != null ? `— $${o.price}` : ""}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default function BuildSummary({ components, onChange, resolution }: Props) {
  const c = components;
  const totalPrice =
    (c.cpu.price ?? 0) + (c.gpu.price ?? 0) + (c.motherboard.price ?? 0) + (c.ram.price ?? 0) + (c.storage.price ?? 0) + (c.psu.price ?? 0) + (c.case.price ?? 0) + (c.cooler.price ?? 0);
  const compatibility = checkCompatibility(c);
  const power = estimatePowerConsumption(c);
  const performanceScore = overallPerformanceScore(c);
  const gamingScore = gamingPerformanceByResolution(c)[resolution].score;
  const valueScore = Math.round(
    (c.cpu.valueScore + c.gpu.valueScore + c.motherboard.valueScore + c.ram.valueScore + c.storage.valueScore + c.psu.valueScore + c.case.valueScore + c.cooler.valueScore) / 8
  );

  const compatibleMotherboards = motherboards.filter((m) => m.socket === c.cpu.socket);
  const compatibleCoolers = coolers.filter((co) => co.supportedSockets.includes(c.cpu.socket));

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-2">
          <Stat label="Total Price" value={`$${totalPrice}`} />
          <Stat label="Est. Power" value={`${power}W`} />
          <Stat label="Performance" value={`${performanceScore}/100`} />
          <Stat label="Value" value={`${valueScore}/100`} />
        </div>
        <div className="mt-4 grid sm:grid-cols-2 gap-4">
          <ScoreReadout label={`Gaming Score (${resolution})`} value={gamingScore} color="teal" />
          <ScoreReadout label="Value Score" value={valueScore} color="violet" />
        </div>
      </div>

      <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
        <h3 className="font-display font-semibold mb-1">Components</h3>
        <p className="text-xs text-[var(--bf-muted-2)] mb-3">Swap any part — price, compatibility, and performance recalculate automatically.</p>
        <Row label="CPU" options={cpus} selected={c.cpu} onSelect={(cpu) => onChange({ ...c, cpu })} />
        <Row label="GPU" options={gpus} selected={c.gpu} onSelect={(gpu) => onChange({ ...c, gpu })} />
        <Row label="Motherboard" options={compatibleMotherboards.length ? compatibleMotherboards : motherboards} selected={c.motherboard} onSelect={(motherboard) => onChange({ ...c, motherboard })} />
        <Row label="RAM" options={rams} selected={c.ram} onSelect={(ram) => onChange({ ...c, ram })} />
        <Row label="Storage" options={storages} selected={c.storage} onSelect={(storage) => onChange({ ...c, storage })} />
        <Row label="PSU" options={psus} selected={c.psu} onSelect={(psu) => onChange({ ...c, psu })} />
        <Row label="Case" options={cases} selected={c.case} onSelect={(pcCase) => onChange({ ...c, case: pcCase })} />
        <Row label="CPU Cooler" options={compatibleCoolers.length ? compatibleCoolers : coolers} selected={c.cooler} onSelect={(cooler) => onChange({ ...c, cooler })} />
      </div>

      <CompatibilityPanel result={compatibility} />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)]">{label}</div>
      <div className="font-mono-bf text-lg text-[var(--bf-teal)]">{value}</div>
    </div>
  );
}
