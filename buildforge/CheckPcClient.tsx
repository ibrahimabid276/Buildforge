"use client";

import { useState } from "react";
import { cpus } from "@/data/cpus";
import { gpus } from "@/data/gpus";
import { rams } from "@/data/components-misc";
import { gamingPerformanceByResolution, overallPerformanceScore, scoreLabel } from "@/lib/engine/performance";
import { estimatePowerConsumption } from "@/lib/engine/compatibility";
import ScoreReadout from "@/components/ui/ScoreReadout";

export default function CheckPcClient() {
  const [cpuId, setCpuId] = useState(cpus[3].id);
  const [gpuId, setGpuId] = useState(gpus[6].id);
  const [ramId, setRamId] = useState(rams[3].id);
  const [refreshRate, setRefreshRate] = useState(144);
  const [submitted, setSubmitted] = useState(false);

  const cpu = cpus.find((c) => c.id === cpuId)!;
  const gpu = gpus.find((g) => g.id === gpuId)!;
  const ram = rams.find((r) => r.id === ramId)!;

  const overall = overallPerformanceScore({ cpu, gpu, ram });
  const gamingByRes = gamingPerformanceByResolution({ cpu, gpu });
  const productivityScore = Math.round(cpu.performanceScore * 0.75 + Math.min(100, (ram.capacityGB / 32) * 100) * 0.25);
  const power = estimatePowerConsumption({ cpu, gpu });
  const upgradeScore = Math.round(100 - overall);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <div className="max-w-2xl mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Check My PC</h1>
        <p className="mt-3 text-[var(--bf-muted)]">Enter your current hardware to see estimated overall performance, gaming performance by resolution, and upgrade potential.</p>
      </div>

      <div className="grid lg:grid-cols-[380px_1fr] gap-8">
        <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 h-fit">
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
          <Field label="RAM">
            <select value={ramId} onChange={(e) => setRamId(e.target.value)} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {rams.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </Field>
          <Field label="Monitor refresh rate">
            <select value={refreshRate} onChange={(e) => setRefreshRate(Number(e.target.value))} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {[60, 120, 144, 165, 240].map((r) => <option key={r} value={r}>{r}Hz</option>)}
            </select>
          </Field>
          <button onClick={() => setSubmitted(true)} className="w-full mt-2 rounded-md bg-[var(--bf-teal)] text-[#06110e] py-3 text-sm font-semibold hover:opacity-90 transition-opacity">
            Check Performance
          </button>
        </div>

        <div>
          {!submitted ? (
            <div className="rounded-lg border border-dashed border-[var(--bf-border)] p-10 text-center text-[var(--bf-muted)]">
              Enter your hardware and check performance to see results.
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
                <h3 className="font-display font-semibold mb-4">Overall Performance</h3>
                <ScoreReadout label={`Overall — ${scoreLabel(overall)}`} value={overall} suffix="/100" color="teal" />
              </div>

              <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
                <h3 className="font-display font-semibold mb-4">Gaming Performance</h3>
                <div className="space-y-4">
                  {(["1080p", "1440p", "4k"] as const).map((res) => (
                    <ScoreReadout key={res} label={`${res} — ${gamingByRes[res].label}`} value={gamingByRes[res].score} suffix="/100" color="teal" />
                  ))}
                </div>
                {refreshRate > 60 && gamingByRes["1080p"].score < 70 && (
                  <p className="text-xs text-[var(--bf-amber)] mt-4">Your system may struggle to consistently fill a {refreshRate}Hz display even at 1080p in demanding titles.</p>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
                  <h3 className="font-display font-semibold mb-4">Productivity Performance</h3>
                  <ScoreReadout label="Productivity" value={productivityScore} suffix="/100" color="violet" />
                </div>
                <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
                  <h3 className="font-display font-semibold mb-4">Upgrade Score</h3>
                  <ScoreReadout label="Upgrade Potential" value={upgradeScore} suffix="/100" color="amber" />
                </div>
              </div>

              <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
                <h3 className="font-display font-semibold mb-2">Estimated Power Usage</h3>
                <p className="font-mono-bf text-2xl text-[var(--bf-teal)]">{power}W</p>
                <p className="text-xs text-[var(--bf-muted-2)] mt-2">Estimated under typical gaming load. Actual draw varies with settings, thermals, and overclocking.</p>
              </div>

              <p className="text-xs text-[var(--bf-muted-2)]">
                All scores are calculated estimates based on relative hardware capability, not live benchmark measurements. Visit <a href="/upgrade" className="underline">Upgrade Advisor</a> for specific upgrade recommendations.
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
    <div className="mb-4">
      <label className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-1.5 block">{label}</label>
      {children}
    </div>
  );
}
