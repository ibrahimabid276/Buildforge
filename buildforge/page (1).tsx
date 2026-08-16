import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Methodology — How BuildForge Calculates Recommendations",
  description: "How BuildForge generates PC recommendations, checks compatibility, estimates performance and FPS, handles pricing, and verifies data.",
  alternates: { canonical: "/methodology" },
};

const sections = [
  {
    title: "How PC recommendations are generated",
    body: "The recommendation engine allocates your budget across CPU, GPU, and other components using ratios tuned to your selected use case (for example, gaming allocates more budget to the GPU, while programming allocates more to the CPU). It does not simply pick the most expensive parts — it aims for a balanced configuration and explains major allocation decisions.",
    status: "Calculated",
  },
  {
    title: "How compatibility is checked",
    body: "The Compatibility Engine checks CPU/motherboard socket matching, RAM type/speed/capacity against motherboard limits, case form-factor and GPU clearance support, PSU wattage and connector requirements, and CPU cooler socket and clearance support. Each check returns Compatible, Potential issue, or Incompatible — never a silent failure.",
    status: "Calculated",
  },
  {
    title: "How performance is estimated",
    body: "Every component in our dataset has performance, gaming, and value scores on a 0-100 scale, derived from publicly available specifications and general market positioning. Overall system performance blends CPU and GPU scores, weighted by resolution for gaming-specific estimates.",
    status: "Estimated",
  },
  {
    title: "How FPS estimates work",
    body: "FPS estimates combine hardware performance scores with a game's relative CPU/GPU intensity, then scale against a baseline reference frame rate per resolution. Ray tracing and upscaling apply additional adjustment factors. Results are always shown as a range, never a single precise number, and we do not fabricate figures for combinations we have no reasonable basis to estimate.",
    status: "Estimated",
  },
  {
    title: "How prices are handled",
    body: "Baseline prices in our local dataset are reference MSRP estimates, refreshed periodically. When configured with a Serper API key, BuildForge can research current pricing server-side; if that research fails or the key is not configured, the site falls back to local data and never fabricates a price.",
    status: "Estimated / Search-derived when available",
  },
  {
    title: "How value scores work",
    body: "Value scores weigh a component's performance against its price relative to its category, favoring components that deliver strong performance without a large price premium.",
    status: "Calculated",
  },
  {
    title: "How data is verified",
    body: "Specifications (socket, TDP, VRAM, clock speeds, etc.) are sourced from publicly documented manufacturer specifications. Prices and performance/value scores are estimated. We label every figure across the site as Verified, Estimated, Calculated, or User-provided so it's clear what kind of data you're looking at.",
    status: "Verified / Estimated (mixed)",
  },
];

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-4">Methodology</h1>
      <p className="text-[var(--bf-muted)] mb-10">How BuildForge generates recommendations, checks compatibility, and estimates performance — and what&apos;s verified vs. estimated.</p>

      <div className="space-y-6">
        {sections.map((s) => (
          <div key={s.title} className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
            <div className="flex items-center justify-between gap-4 mb-2">
              <h2 className="font-display font-semibold">{s.title}</h2>
              <span className="text-xs font-mono-bf text-[var(--bf-teal)] whitespace-nowrap">{s.status}</span>
            </div>
            <p className="text-sm text-[var(--bf-muted)] leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
        <h2 className="font-display font-semibold mb-2">Data status definitions</h2>
        <ul className="text-sm text-[var(--bf-muted)] space-y-1.5">
          <li><strong className="text-[var(--bf-text)]">Verified</strong> — sourced from manufacturer specifications.</li>
          <li><strong className="text-[var(--bf-text)]">Estimated</strong> — a reasonable approximation, not a precise measurement.</li>
          <li><strong className="text-[var(--bf-text)]">Calculated</strong> — derived from a defined formula applied to other data points.</li>
          <li><strong className="text-[var(--bf-text)]">User-provided</strong> — entered directly by you and not independently verified.</li>
        </ul>
      </div>
    </div>
  );
}
