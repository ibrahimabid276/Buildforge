"use client";

import { useMemo, useState } from "react";
import { generateBuild, RecommendedBuild } from "@/lib/engine/recommend";
import { UseCase, Resolution } from "@/types";
import BuildSummary, { BuildComponents } from "@/components/builder/BuildSummary";
import { encodeBuild, saveBuildLocally } from "@/lib/engine/buildShare";
import { useRouter } from "next/navigation";

const BUDGETS = [500, 750, 1000, 1500, 2000];
const USE_CASES: { value: UseCase; label: string }[] = [
  { value: "gaming", label: "Gaming" },
  { value: "streaming", label: "Streaming" },
  { value: "video-editing", label: "Video Editing" },
  { value: "3d-rendering", label: "3D Rendering" },
  { value: "programming", label: "Programming" },
  { value: "productivity", label: "Productivity" },
  { value: "ai-ml", label: "AI / Machine Learning" },
  { value: "mixed", label: "Mixed Use" },
];
const RESOLUTIONS: Resolution[] = ["1080p", "1440p", "4k"];
const FPS_TARGETS = [60, 120, 144, 165, 240];

export default function BuilderClient() {
  const router = useRouter();
  const [budget, setBudget] = useState(1000);
  const [customBudget, setCustomBudget] = useState("");
  const [useCase, setUseCase] = useState<UseCase>("gaming");
  const [resolution, setResolution] = useState<Resolution>("1440p");
  const [targetFps, setTargetFps] = useState(144);
  const [submitted, setSubmitted] = useState(false);
  const [build, setBuild] = useState<RecommendedBuild | null>(null);
  const [components, setComponents] = useState<BuildComponents | null>(null);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  const effectiveBudget = useMemo(() => {
    const custom = parseInt(customBudget, 10);
    return !isNaN(custom) && custom > 0 ? custom : budget;
  }, [budget, customBudget]);

  function handleGenerate() {
    const result = generateBuild({ budget: effectiveBudget, useCase, resolution, targetFps });
    setBuild(result);
    setComponents({
      cpu: result.cpu,
      gpu: result.gpu,
      motherboard: result.motherboard,
      ram: result.ram,
      storage: result.storage,
      psu: result.psu,
      case: result.case,
      cooler: result.cooler,
    });
    setSubmitted(true);
  }

  function handleSave() {
    if (!components) return;
    const totalPrice =
      (components.cpu.price ?? 0) + (components.gpu.price ?? 0) + (components.motherboard.price ?? 0) + (components.ram.price ?? 0) +
      (components.storage.price ?? 0) + (components.psu.price ?? 0) + (components.case.price ?? 0) + (components.cooler.price ?? 0);
    const payload = {
      cpu: components.cpu.id, gpu: components.gpu.id, mobo: components.motherboard.id, ram: components.ram.id,
      storage: components.storage.id, psu: components.psu.id, case: components.case.id, cooler: components.cooler.id,
      budget: effectiveBudget, useCase, resolution,
    };
    const id = encodeBuild(payload).slice(0, 12) + "-" + Date.now().toString(36);
    saveBuildLocally({ ...payload, id, totalPrice, performanceScore: build?.performanceScore ?? 0, savedAt: new Date().toISOString() });
    setSaveMsg("Build saved to this browser.");
    setTimeout(() => setSaveMsg(null), 3000);
  }

  function handleShare() {
    if (!components) return;
    const payload = {
      cpu: components.cpu.id, gpu: components.gpu.id, mobo: components.motherboard.id, ram: components.ram.id,
      storage: components.storage.id, psu: components.psu.id, case: components.case.id, cooler: components.cooler.id,
      budget: effectiveBudget, useCase, resolution,
    };
    const token = encodeBuild(payload);
    router.push(`/build/${token}`);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <div className="max-w-2xl mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">PC Builder</h1>
        <p className="mt-3 text-[var(--bf-muted)]">Set your budget and goals — BuildForge recommends a balanced, compatibility-checked build. Swap any component afterward.</p>
      </div>

      <div className="grid lg:grid-cols-[380px_1fr] gap-8">
        <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 h-fit lg:sticky lg:top-24">
          <fieldset className="mb-5">
            <legend className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-2">Budget</legend>
            <div className="grid grid-cols-3 gap-2">
              {BUDGETS.map((b) => (
                <button
                  key={b}
                  onClick={() => { setBudget(b); setCustomBudget(""); }}
                  className={`text-sm rounded-md py-2 border transition-colors ${budget === b && !customBudget ? "border-[var(--bf-teal)] text-[var(--bf-teal)] bg-[var(--bf-teal)]/10" : "border-[var(--bf-border)] hover:bg-[var(--bf-surface-2)]"}`}
                >
                  ${b}
                </button>
              ))}
              <input
                type="number"
                placeholder="Custom"
                value={customBudget}
                onChange={(e) => setCustomBudget(e.target.value)}
                className="text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)] w-full"
                aria-label="Custom budget"
              />
            </div>
          </fieldset>

          <fieldset className="mb-5">
            <legend className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-2">Use case</legend>
            <select value={useCase} onChange={(e) => setUseCase(e.target.value as UseCase)} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {USE_CASES.map((u) => (
                <option key={u.value} value={u.value}>{u.label}</option>
              ))}
            </select>
          </fieldset>

          <fieldset className="mb-5">
            <legend className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-2">Gaming resolution</legend>
            <div className="grid grid-cols-3 gap-2">
              {RESOLUTIONS.map((r) => (
                <button
                  key={r}
                  onClick={() => setResolution(r)}
                  className={`text-sm rounded-md py-2 border transition-colors ${resolution === r ? "border-[var(--bf-teal)] text-[var(--bf-teal)] bg-[var(--bf-teal)]/10" : "border-[var(--bf-border)] hover:bg-[var(--bf-surface-2)]"}`}
                >
                  {r}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mb-6">
            <legend className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-2">Target FPS</legend>
            <select value={targetFps} onChange={(e) => setTargetFps(Number(e.target.value))} className="w-full text-sm rounded-md py-2 px-2 border border-[var(--bf-border)] bg-[var(--bf-surface-2)]">
              {FPS_TARGETS.map((f) => (
                <option key={f} value={f}>{f}{f === 240 ? "+" : ""} FPS</option>
              ))}
            </select>
          </fieldset>

          <button onClick={handleGenerate} className="w-full rounded-md bg-[var(--bf-teal)] text-[#06110e] py-3 text-sm font-semibold hover:opacity-90 transition-opacity">
            {submitted ? "Regenerate Build" : "Generate Build"}
          </button>
        </div>

        <div>
          {!submitted && (
            <div className="rounded-lg border border-dashed border-[var(--bf-border)] p-10 text-center text-[var(--bf-muted)]">
              Set your preferences and generate a build to see recommended components, pricing, compatibility, and performance estimates.
            </div>
          )}

          {submitted && build && components && (
            <div className="space-y-5">
              {build.explanation.length > 0 && (
                <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-4">
                  <h3 className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-2">Why this build</h3>
                  <ul className="space-y-1.5 text-sm text-[var(--bf-muted)] list-disc list-inside">
                    {build.explanation.map((e, i) => <li key={i}>{e}</li>)}
                  </ul>
                </div>
              )}

              <BuildSummary components={components} onChange={setComponents} resolution={resolution} />

              <div className="flex flex-wrap gap-3">
                <button onClick={handleSave} className="rounded-md border border-[var(--bf-border)] bg-[var(--bf-surface)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--bf-surface-2)]">
                  Save Build
                </button>
                <button onClick={handleShare} className="rounded-md border border-[var(--bf-border)] bg-[var(--bf-surface)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--bf-surface-2)]">
                  Get Shareable Link
                </button>
                {saveMsg && <span className="text-sm text-[var(--bf-teal)] self-center">{saveMsg}</span>}
              </div>

              <p className="text-xs text-[var(--bf-muted-2)]">
                Prices are baseline estimates. Performance and gaming scores are calculated from relative hardware capability, not live benchmark runs. See our <a href="/methodology" className="underline">methodology</a>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
