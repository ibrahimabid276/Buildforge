"use client";

import { useState } from "react";
import { cpus } from "@/data/cpus";
import { gpus } from "@/data/gpus";
import { motherboards } from "@/data/motherboards";
import { rams, storages, psus } from "@/data/components-misc";
import { analyzeUpgradePath } from "@/lib/engine/upgrade";

export default function UpgradeClient() {
  const [cpuId, setCpuId] = useState(cpus[1].id);
  const [gpuId, setGpuId] = useState(gpus[2].id);
  const [ramId, setRamId] = useState(rams[2].id);
  const [storageId, setStorageId] = useState(storages[1].id);
  const [psuId, setPsuId] = useState(psus[1].id);
  const [mobo, setMobo] = useState(motherboards[2].id);
  const [submitted, setSubmitted] = useState(false);

  const cpu = cpus.find((c) => c.id === cpuId)!;
  const gpu = gpus.find((g) => g.id === gpuId)!;
  const ram = rams.find((r) => r.id === ramId)!;
  const storage = storages.find((s) => s.id === storageId)!;
  const psu = psus.find((p) => p.id === psuId)!;
  const motherboard = motherboards.find((m) => m.id === mobo)!;

  const recommendations = analyzeUpgradePath({ cpu, gpu, ram, storage, psu, motherboard });

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <div className="max-w-2xl mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Upgrade Advisor</h1>
        <p className="mt-3 text-[var(--bf-muted)]">Enter your current system and find the single most valuable upgrade for your setup.</p>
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
          <Field label="Motherboard">
            <select value={mobo} onChange={(e) => setMobo(e.target.value)} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {motherboards.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </Field>
          <Field label="RAM">
            <select value={ramId} onChange={(e) => setRamId(e.target.value)} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {rams.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </Field>
          <Field label="Storage">
            <select value={storageId} onChange={(e) => setStorageId(e.target.value)} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {storages.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </Field>
          <Field label="PSU">
            <select value={psuId} onChange={(e) => setPsuId(e.target.value)} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {psus.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </Field>
          <button onClick={() => setSubmitted(true)} className="w-full rounded-md bg-[var(--bf-teal)] text-[#06110e] py-3 text-sm font-semibold hover:opacity-90 transition-opacity">
            Analyze Upgrade Path
          </button>
        </div>

        <div>
          {!submitted ? (
            <div className="rounded-lg border border-dashed border-[var(--bf-border)] p-10 text-center text-[var(--bf-muted)]">
              Enter your current system to get upgrade recommendations.
            </div>
          ) : (
            <div className="space-y-5">
              {recommendations.map((rec, i) => (
                <div key={i} className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
                  <div className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-3">{rec.component} upgrade</div>
                  <p className="text-sm text-[var(--bf-muted)] mb-4">{rec.reason}</p>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-xs text-[var(--bf-muted-2)]">Current</div>
                      <div className="font-medium">{rec.current.name}</div>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--bf-muted-2)]">Recommended</div>
                      <div className="font-medium text-[var(--bf-teal)]">{rec.recommended.name}</div>
                    </div>
                  </div>
                  {rec.estimatedImprovementPercent > 0 && (
                    <div className="mt-4 flex flex-wrap gap-4 text-sm font-mono-bf">
                      <span className="text-[var(--bf-teal)]">+{rec.estimatedImprovementPercent}% estimated improvement</span>
                      {rec.recommended.price != null && <span className="text-[var(--bf-muted)]">~${rec.recommended.price}</span>}
                      <span className="text-[var(--bf-violet)]">Value {rec.valueScore}/100</span>
                    </div>
                  )}
                </div>
              ))}
              <p className="text-xs text-[var(--bf-muted-2)]">Recommendations are calculated estimates based on relative component performance scores in our local dataset.</p>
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
