"use client";

import { useState } from "react";
import { cpus } from "@/data/cpus";
import { gpus } from "@/data/gpus";
import { games } from "@/data/games";
import { estimateFPS } from "@/lib/engine/performance";
import { Resolution } from "@/types";

const QUALITIES = ["Low", "Medium", "High", "Ultra"];

export default function FpsClient() {
  const [gameId, setGameId] = useState(games[0].id);
  const [cpuId, setCpuId] = useState(cpus[3].id);
  const [gpuId, setGpuId] = useState(gpus[6].id);
  const [resolution, setResolution] = useState<Resolution>("1440p");
  const [quality, setQuality] = useState("High");
  const [rayTracing, setRayTracing] = useState(false);
  const [upscaling, setUpscaling] = useState<"none" | "dlss" | "fsr" | "xess">("none");
  const [submitted, setSubmitted] = useState(false);

  const cpu = cpus.find((c) => c.id === cpuId)!;
  const gpu = gpus.find((g) => g.id === gpuId)!;
  const game = games.find((g) => g.id === gameId)!;

  const result = estimateFPS({ cpu, gpu, resolution, game, rayTracing, upscaling });

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <div className="max-w-2xl mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">FPS Estimator</h1>
        <p className="mt-3 text-[var(--bf-muted)]">Estimate expected frame rates for a specific game, hardware combination, and settings.</p>
      </div>

      <div className="grid lg:grid-cols-[380px_1fr] gap-8">
        <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 h-fit space-y-4">
          <Field label="Game">
            <select value={gameId} onChange={(e) => setGameId(e.target.value)} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {games.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
          </Field>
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
          <Field label="Graphics quality">
            <select value={quality} onChange={(e) => setQuality(e.target.value)} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {QUALITIES.map((q) => <option key={q} value={q}>{q}</option>)}
            </select>
          </Field>
          {game.supportsRayTracing && (
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={rayTracing} onChange={(e) => setRayTracing(e.target.checked)} />
              Ray tracing enabled
            </label>
          )}
          <Field label="Upscaling">
            <select value={upscaling} onChange={(e) => setUpscaling(e.target.value as "none" | "dlss" | "fsr" | "xess")} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              <option value="none">None</option>
              {game.supportsDLSS && <option value="dlss">DLSS</option>}
              {game.supportsFSR && <option value="fsr">FSR</option>}
              {game.supportsXeSS && <option value="xess">XeSS</option>}
            </select>
          </Field>
          <button onClick={() => setSubmitted(true)} className="w-full rounded-md bg-[var(--bf-teal)] text-[#06110e] py-3 text-sm font-semibold hover:opacity-90 transition-opacity">
            Estimate FPS
          </button>
        </div>

        <div>
          {!submitted ? (
            <div className="rounded-lg border border-dashed border-[var(--bf-border)] p-10 text-center text-[var(--bf-muted)]">
              Choose a game and hardware, then estimate FPS.
            </div>
          ) : result.status === "unavailable" ? (
            <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-8 text-center text-[var(--bf-muted)]">
              Performance estimate unavailable.
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-8 text-center">
                <div className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-2">{game.name} · {resolution} {quality}</div>
                <div className="font-mono-bf text-5xl text-[var(--bf-teal)] font-semibold">{result.low}–{result.high}</div>
                <div className="text-sm text-[var(--bf-muted)] mt-1">Estimated FPS range</div>
              </div>

              <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
                <h3 className="font-display font-semibold mb-2">Likely limitation</h3>
                <p className="text-sm text-[var(--bf-muted)]">
                  {result.limitedBy === "gpu" && `Likely GPU-limited at ${resolution} in this title.`}
                  {result.limitedBy === "cpu" && `Potential CPU limitation, especially at high frame rate targets.`}
                  {result.limitedBy === "balanced" && `Reasonably balanced — neither component is a clear bottleneck.`}
                </p>
              </div>

              <p className="text-xs text-[var(--bf-muted-2)] leading-relaxed">
                {result.note} FPS estimates may vary depending on drivers, game updates, thermals, settings, and system configuration.
              </p>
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
