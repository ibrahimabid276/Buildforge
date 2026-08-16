"use client";

import { useState } from "react";
import { cpus } from "@/data/cpus";
import { gpus } from "@/data/gpus";
import { games } from "@/data/games";
import { determineBottleneck, bottleneckDescription } from "@/lib/engine/performance";
import { Resolution } from "@/types";

export default function BottleneckClient() {
  const [cpuId, setCpuId] = useState(cpus[3].id);
  const [gpuId, setGpuId] = useState(gpus[6].id);
  const [resolution, setResolution] = useState<Resolution>("1440p");
  const [gameId, setGameId] = useState<string>("");
  const [quality, setQuality] = useState("High");
  const [submitted, setSubmitted] = useState(false);

  const cpu = cpus.find((c) => c.id === cpuId)!;
  const gpu = gpus.find((g) => g.id === gpuId)!;
  const game = gameId ? games.find((g) => g.id === gameId) : undefined;

  const result = determineBottleneck({ cpu, gpu, resolution, game });
  const description = bottleneckDescription(result, resolution);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <div className="max-w-2xl mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Bottleneck Analyzer</h1>
        <p className="mt-3 text-[var(--bf-muted)]">Find out whether your CPU or GPU is more likely to be limiting performance in your configuration.</p>
      </div>

      <div className="grid lg:grid-cols-[380px_1fr] gap-8">
        <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 h-fit space-y-4">
          <Field label="CPU">
            <select value={cpuId} onChange={(e) => setCpuId(e.target.value)} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {cpus.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="GPU">
            <select value={gpuId} onChange={(e) => setGpuId(e.target.value)} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {gpus.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
          </Field>
          <Field label="Resolution">
            <div className="grid grid-cols-3 gap-2">
              {(["1080p", "1440p", "4k"] as const).map((r) => (
                <button key={r} onClick={() => setResolution(r)} className={`text-sm rounded-md py-2 border ${resolution === r ? "border-[var(--bf-teal)] text-[var(--bf-teal)] bg-[var(--bf-teal)]/10" : "border-[var(--bf-border)] hover:bg-[var(--bf-surface-2)]"}`}>{r}</button>
              ))}
            </div>
          </Field>
          <Field label="Game (optional)">
            <select value={gameId} onChange={(e) => setGameId(e.target.value)} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              <option value="">General estimate (no specific game)</option>
              {games.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
          </Field>
          <Field label="Graphics quality">
            <select value={quality} onChange={(e) => setQuality(e.target.value)} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {["Low", "Medium", "High", "Ultra"].map((q) => <option key={q} value={q}>{q}</option>)}
            </select>
          </Field>
          <button onClick={() => setSubmitted(true)} className="w-full rounded-md bg-[var(--bf-teal)] text-[#06110e] py-3 text-sm font-semibold hover:opacity-90 transition-opacity">
            Analyze
          </button>
        </div>

        <div>
          {!submitted ? (
            <div className="rounded-lg border border-dashed border-[var(--bf-border)] p-10 text-center text-[var(--bf-muted)]">
              Select your hardware and analyze to see the likely bottleneck.
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-8 text-center">
                <div className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-3">Result</div>
                <div className="font-display text-2xl sm:text-3xl font-semibold mb-2" style={{ color: result === "balanced" ? "var(--bf-green)" : "var(--bf-amber)" }}>
                  {result === "gpu" && "GPU-Limited"}
                  {result === "cpu" && "CPU-Limited"}
                  {result === "balanced" && "Balanced"}
                </div>
                <p className="text-sm text-[var(--bf-muted)] max-w-md mx-auto">{description}</p>
              </div>

              <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 text-sm text-[var(--bf-muted)]">
                <p>{cpu.name} paired with {gpu.name} at {resolution}{game ? ` in ${game.name}` : ""}. This is a directional estimate based on relative CPU and GPU performance scores — it does not represent a precise bottleneck percentage, since that level of precision requires per-title, per-scene benchmark data we don&apos;t claim to have.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-1.5 block">{label}</label>
      {children}
    </div>
  );
}
