"use client";

import { useState } from "react";
import { cpus } from "@/data/cpus";
import { gpus } from "@/data/gpus";
import { rams, storages } from "@/data/components-misc";
import { generateBuild, RecommendedBuild } from "@/lib/engine/recommend";
import ScoreReadout from "@/components/ui/ScoreReadout";
import { UseCase, Resolution } from "@/types";

type Tab = "cpu" | "gpu" | "ram" | "ssd" | "build";

export default function CompareClient() {
  const [tab, setTab] = useState<Tab>("gpu");

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="max-w-2xl mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Compare Hardware</h1>
        <p className="mt-3 text-[var(--bf-muted)]">Compare CPUs, GPUs, memory, storage, or two complete builds side by side.</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8 border-b border-[var(--bf-border)] pb-3">
        {(["cpu", "gpu", "ram", "ssd", "build"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`text-sm px-4 py-2 rounded-md font-medium transition-colors ${tab === t ? "bg-[var(--bf-teal)] text-[#06110e]" : "border border-[var(--bf-border)] hover:bg-[var(--bf-surface-2)]"}`}
          >
            {t === "cpu" && "CPU vs CPU"}
            {t === "gpu" && "GPU vs GPU"}
            {t === "ram" && "RAM vs RAM"}
            {t === "ssd" && "SSD vs SSD"}
            {t === "build" && "Build vs Build"}
          </button>
        ))}
      </div>

      {tab === "cpu" && <CpuCompare />}
      {tab === "gpu" && <GpuCompare />}
      {tab === "ram" && <RamCompare />}
      {tab === "ssd" && <SsdCompare />}
      {tab === "build" && <BuildCompare />}
    </div>
  );
}

function CpuCompare() {
  const [aId, setAId] = useState(cpus[2].id);
  const [bId, setBId] = useState(cpus[8].id);
  const a = cpus.find((c) => c.id === aId)!;
  const b = cpus.find((c) => c.id === bId)!;

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <select value={aId} onChange={(e) => setAId(e.target.value)} className="text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
          {cpus.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={bId} onChange={(e) => setBId(e.target.value)} className="text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
          {cpus.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <ComparisonTable
        rows={[
          { label: "Price", a: a.price != null ? `$${a.price}` : "Unavailable", b: b.price != null ? `$${b.price}` : "Unavailable" },
          { label: "Cores / Threads", a: `${a.cores}C / ${a.threads}T`, b: `${b.cores}C / ${b.threads}T` },
          { label: "Boost Clock", a: `${a.boostClockGHz} GHz`, b: `${b.boostClockGHz} GHz` },
          { label: "TDP", a: `${a.tdpWatts}W`, b: `${b.tdpWatts}W` },
          { label: "Socket", a: a.socket, b: b.socket },
          { label: "Performance Score", a: `${a.performanceScore}/100`, b: `${b.performanceScore}/100`, higherBetter: true, av: a.performanceScore, bv: b.performanceScore },
          { label: "Gaming Score", a: `${a.gamingScore}/100`, b: `${b.gamingScore}/100`, higherBetter: true, av: a.gamingScore, bv: b.gamingScore },
          { label: "Value Score", a: `${a.valueScore}/100`, b: `${b.valueScore}/100`, higherBetter: true, av: a.valueScore, bv: b.valueScore },
        ]}
        nameA={a.name}
        nameB={b.name}
      />
    </div>
  );
}

function GpuCompare() {
  const [aId, setAId] = useState(gpus[2].id);
  const [bId, setBId] = useState(gpus[7].id);
  const a = gpus.find((g) => g.id === aId)!;
  const b = gpus.find((g) => g.id === bId)!;

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <select value={aId} onChange={(e) => setAId(e.target.value)} className="text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
          {gpus.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
        <select value={bId} onChange={(e) => setBId(e.target.value)} className="text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
          {gpus.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
      </div>
      <ComparisonTable
        rows={[
          { label: "Price", a: a.price != null ? `$${a.price}` : "Unavailable", b: b.price != null ? `$${b.price}` : "Unavailable" },
          { label: "VRAM", a: `${a.vramGB}GB`, b: `${b.vramGB}GB` },
          { label: "TDP", a: `${a.tdpWatts}W`, b: `${b.tdpWatts}W` },
          { label: "Recommended PSU", a: `${a.recommendedPsuWatts}W`, b: `${b.recommendedPsuWatts}W` },
          { label: "Performance (raster)", a: `${a.performanceScore}/100`, b: `${b.performanceScore}/100`, higherBetter: true, av: a.performanceScore, bv: b.performanceScore },
          { label: "Ray Tracing Score", a: `${a.rtScore}/100`, b: `${b.rtScore}/100`, higherBetter: true, av: a.rtScore, bv: b.rtScore },
          { label: "Value Score", a: `${a.valueScore}/100`, b: `${b.valueScore}/100`, higherBetter: true, av: a.valueScore, bv: b.valueScore },
        ]}
        nameA={a.name}
        nameB={b.name}
      />
    </div>
  );
}

function RamCompare() {
  const [aId, setAId] = useState(rams[1].id);
  const [bId, setBId] = useState(rams[3].id);
  const a = rams.find((r) => r.id === aId)!;
  const b = rams.find((r) => r.id === bId)!;

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <select value={aId} onChange={(e) => setAId(e.target.value)} className="text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
          {rams.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
        <select value={bId} onChange={(e) => setBId(e.target.value)} className="text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
          {rams.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </div>
      <ComparisonTable
        rows={[
          { label: "Price", a: a.price != null ? `$${a.price}` : "Unavailable", b: b.price != null ? `$${b.price}` : "Unavailable" },
          { label: "Type", a: a.memoryType, b: b.memoryType },
          { label: "Capacity", a: `${a.capacityGB}GB`, b: `${b.capacityGB}GB` },
          { label: "Speed", a: `${a.speedMHz}MHz`, b: `${b.speedMHz}MHz` },
          { label: "Value Score", a: `${a.valueScore}/100`, b: `${b.valueScore}/100`, higherBetter: true, av: a.valueScore, bv: b.valueScore },
        ]}
        nameA={a.name}
        nameB={b.name}
      />
    </div>
  );
}

function SsdCompare() {
  const [aId, setAId] = useState(storages[1].id);
  const [bId, setBId] = useState(storages[2].id);
  const a = storages.find((s) => s.id === aId)!;
  const b = storages.find((s) => s.id === bId)!;

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <select value={aId} onChange={(e) => setAId(e.target.value)} className="text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
          {storages.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select value={bId} onChange={(e) => setBId(e.target.value)} className="text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
          {storages.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>
      <ComparisonTable
        rows={[
          { label: "Price", a: a.price != null ? `$${a.price}` : "Unavailable", b: b.price != null ? `$${b.price}` : "Unavailable" },
          { label: "Type", a: a.storageType, b: b.storageType },
          { label: "Capacity", a: `${a.capacityGB}GB`, b: `${b.capacityGB}GB` },
          { label: "Read Speed", a: a.readSpeedMBs ? `${a.readSpeedMBs} MB/s` : "Data unavailable", b: b.readSpeedMBs ? `${b.readSpeedMBs} MB/s` : "Data unavailable" },
          { label: "Value Score", a: `${a.valueScore}/100`, b: `${b.valueScore}/100`, higherBetter: true, av: a.valueScore, bv: b.valueScore },
        ]}
        nameA={a.name}
        nameB={b.name}
      />
    </div>
  );
}

function BuildCompare() {
  const [budgetA, setBudgetA] = useState(1000);
  const [budgetB, setBudgetB] = useState(1500);
  const [useCase, setUseCase] = useState<UseCase>("gaming");
  const [resolution] = useState<Resolution>("1440p");
  const [a, setA] = useState<RecommendedBuild | null>(null);
  const [b, setB] = useState<RecommendedBuild | null>(null);

  function generate() {
    setA(generateBuild({ budget: budgetA, useCase, resolution }));
    setB(generateBuild({ budget: budgetB, useCase, resolution }));
  }

  return (
    <div>
      <div className="grid sm:grid-cols-4 gap-3 mb-6">
        <input type="number" value={budgetA} onChange={(e) => setBudgetA(Number(e.target.value))} className="text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]" placeholder="Budget A" />
        <input type="number" value={budgetB} onChange={(e) => setBudgetB(Number(e.target.value))} className="text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]" placeholder="Budget B" />
        <select value={useCase} onChange={(e) => setUseCase(e.target.value as UseCase)} className="text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
          <option value="gaming">Gaming</option>
          <option value="mixed">Mixed Use</option>
          <option value="video-editing">Video Editing</option>
          <option value="programming">Programming</option>
        </select>
        <button onClick={generate} className="rounded-md bg-[var(--bf-teal)] text-[#06110e] py-2 text-sm font-semibold">Compare</button>
      </div>

      {!a || !b ? (
        <div className="rounded-lg border border-dashed border-[var(--bf-border)] p-10 text-center text-[var(--bf-muted)]">Set two budgets and compare to see build A vs build B.</div>
      ) : (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            {[{ label: "Build A", build: a }, { label: "Build B", build: b }].map(({ label, build }) => (
              <div key={label} className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
                <div className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-3">{label}</div>
                <ul className="text-sm space-y-1 text-[var(--bf-muted)] mb-4">
                  <li><span className="text-[var(--bf-text)]">{build.cpu.name}</span></li>
                  <li><span className="text-[var(--bf-text)]">{build.gpu.name}</span></li>
                  <li>{build.ram.name}</li>
                </ul>
                <ScoreReadout label="Gaming Score" value={build.gamingScore} size="sm" />
              </div>
            ))}
          </div>
          <ComparisonTable
            rows={[
              { label: "Total Price", a: `$${a.totalPrice}`, b: `$${b.totalPrice}` },
              { label: "Overall Score", a: `${a.performanceScore}/100`, b: `${b.performanceScore}/100`, higherBetter: true, av: a.performanceScore, bv: b.performanceScore },
              { label: "Gaming Score", a: `${a.gamingScore}/100`, b: `${b.gamingScore}/100`, higherBetter: true, av: a.gamingScore, bv: b.gamingScore },
              { label: "Value Score", a: `${a.valueScore}/100`, b: `${b.valueScore}/100`, higherBetter: true, av: a.valueScore, bv: b.valueScore },
              { label: "Est. Power", a: `${a.estimatedPowerWatts}W`, b: `${b.estimatedPowerWatts}W`, higherBetter: false, av: a.estimatedPowerWatts, bv: b.estimatedPowerWatts },
            ]}
            nameA="Build A"
            nameB="Build B"
          />
        </div>
      )}
    </div>
  );
}

interface Row {
  label: string;
  a: string;
  b: string;
  higherBetter?: boolean;
  av?: number;
  bv?: number;
}

function ComparisonTable({ rows, nameA, nameB }: { rows: Row[]; nameA: string; nameB: string }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-[var(--bf-border)]">
      <table className="w-full text-sm min-w-[500px]">
        <thead>
          <tr className="bg-[var(--bf-surface-2)] text-left">
            <th className="p-3 font-medium text-[var(--bf-muted)]">Spec</th>
            <th className="p-3 font-medium">{nameA}</th>
            <th className="p-3 font-medium">{nameB}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            let winnerA = false;
            let winnerB = false;
            if (r.av != null && r.bv != null && r.higherBetter != null) {
              if (r.higherBetter) {
                winnerA = r.av > r.bv;
                winnerB = r.bv > r.av;
              } else {
                winnerA = r.av < r.bv;
                winnerB = r.bv < r.av;
              }
            }
            return (
              <tr key={i} className="border-t border-[var(--bf-border-soft)]">
                <td className="p-3 text-[var(--bf-muted)]">{r.label}</td>
                <td className={`p-3 font-mono-bf ${winnerA ? "text-[var(--bf-teal)]" : ""}`}>{r.a}</td>
                <td className={`p-3 font-mono-bf ${winnerB ? "text-[var(--bf-teal)]" : ""}`}>{r.b}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
