import Link from "next/link";
import ScoreReadout from "@/components/ui/ScoreReadout";
import { cpus } from "@/data/cpus";
import { gpus } from "@/data/gpus";
import { SITE_URL } from "@/lib/site";

const budgetLinks = [
  { href: "/gaming-pc-under-500", label: "Under $500" },
  { href: "/gaming-pc-under-750", label: "Under $750" },
  { href: "/gaming-pc-under-1000", label: "Under $1,000" },
  { href: "/gaming-pc-under-1500", label: "Under $1,500" },
  { href: "/gaming-pc-under-2000", label: "Under $2,000" },
];

const popularGpus = gpus.filter((g) => ["nvidia-rtx-4060", "amd-rx-7800-xt", "nvidia-rtx-4070-super", "nvidia-rtx-4090"].includes(g.id));
const popularCpus = cpus.filter((c) => ["amd-ryzen-5-7600", "amd-ryzen-7-7800x3d", "intel-core-i5-14600k", "intel-core-i7-14700k"].includes(c.id));

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BuildForge",
    url: SITE_URL,
    description: "Build a compatible PC within your budget, analyze your current system, estimate gaming performance, and find the upgrades that matter.",
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--bf-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--bf-border)] bg-[var(--bf-surface)] px-3 py-1 text-xs font-mono-bf text-[var(--bf-teal)] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--bf-teal)]" /> COMPATIBILITY-CHECKED · DATA-GROUNDED
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05]">
              Build Smarter. <span className="text-[var(--bf-teal)]">Game Better.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[var(--bf-muted)] max-w-2xl">
              Build a compatible PC within your budget, analyze your current system, estimate gaming performance, and find the upgrades that matter.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/builder" className="rounded-md bg-[var(--bf-teal)] text-[#06110e] px-5 py-3 text-sm font-semibold hover:opacity-90 transition-opacity">
                Build My PC
              </Link>
              <Link href="/check-pc" className="rounded-md border border-[var(--bf-border)] bg-[var(--bf-surface)] px-5 py-3 text-sm font-semibold hover:bg-[var(--bf-surface-2)] transition-colors">
                Check My PC
              </Link>
              <Link href="/compare" className="rounded-md px-5 py-3 text-sm font-semibold text-[var(--bf-muted)] hover:text-[var(--bf-text)] transition-colors">
                Compare Hardware →
              </Link>
            </div>
          </div>

          {/* Signature readout panel */}
          <div className="mt-16 grid sm:grid-cols-3 gap-4 max-w-3xl">
            <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-4">
              <ScoreReadout label="Gaming Score" value={87} color="teal" />
            </div>
            <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-4">
              <ScoreReadout label="Value Score" value={74} color="violet" />
            </div>
            <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-4">
              <ScoreReadout label="Compatibility" value={100} color="amber" suffix="%" />
            </div>
          </div>
        </div>
      </section>

      {/* Three pillar cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid md:grid-cols-3 gap-5">
          <FeatureCard
            href="/builder"
            eyebrow="01 — Start here"
            title="Build My PC"
            description="Create a balanced PC around your budget, workload, and gaming goals."
          />
          <FeatureCard
            href="/check-pc"
            eyebrow="02 — Diagnose"
            title="Check My PC"
            description="Enter your hardware and see estimated performance, limitations, and upgrade opportunities."
          />
          <FeatureCard
            href="/upgrade"
            eyebrow="03 — Improve"
            title="Upgrade My PC"
            description="Find the components that can make the biggest difference to your system."
          />
        </div>
      </section>

      {/* Popular builds by budget */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 border-t border-[var(--bf-border)]">
        <h2 className="font-display text-2xl font-semibold mb-2">Popular PC builds</h2>
        <p className="text-sm text-[var(--bf-muted)] mb-6">Balanced, compatibility-checked builds at common budget points.</p>
        <div className="flex flex-wrap gap-3">
          {budgetLinks.map((b) => (
            <Link key={b.href} href={b.href} className="rounded-md border border-[var(--bf-border)] bg-[var(--bf-surface)] px-4 py-2.5 text-sm hover:bg-[var(--bf-surface-2)] transition-colors">
              Gaming PC {b.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Popular GPUs */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 border-t border-[var(--bf-border)]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-semibold">Popular GPUs</h2>
          <Link href="/compare" className="text-sm text-[var(--bf-teal)] hover:underline">Compare all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularGpus.map((g) => (
            <div key={g.id} className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-4">
              <div className="text-xs font-mono-bf text-[var(--bf-muted-2)] mb-1">{g.brand}</div>
              <div className="font-medium mb-3">{g.name}</div>
              <ScoreReadout label="Performance" value={g.performanceScore} size="sm" />
              <div className="mt-3 text-sm text-[var(--bf-muted)]">{g.price ? `~$${g.price}` : "Price unavailable"}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular CPUs */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 border-t border-[var(--bf-border)]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-semibold">Popular CPUs</h2>
          <Link href="/compare" className="text-sm text-[var(--bf-teal)] hover:underline">Compare all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularCpus.map((c) => (
            <div key={c.id} className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-4">
              <div className="text-xs font-mono-bf text-[var(--bf-muted-2)] mb-1">{c.brand}</div>
              <div className="font-medium mb-3">{c.name}</div>
              <ScoreReadout label="Gaming Score" value={c.gamingScore} size="sm" color="violet" />
              <div className="mt-3 text-sm text-[var(--bf-muted)]">{c.price ? `~$${c.price}` : "Price unavailable"}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Gaming performance tools */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 border-t border-[var(--bf-border)]">
        <h2 className="font-display text-2xl font-semibold mb-6">Gaming performance tools</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <ToolLink href="/fps" title="FPS Estimator" description="Estimate frame rates for specific games and settings." />
          <ToolLink href="/bottleneck" title="Bottleneck Analyzer" description="Find out if your CPU or GPU is holding you back." />
          <ToolLink href="/compare" title="Build Comparison" description="Compare two complete builds side by side." />
        </div>
      </section>

      {/* Featured guides */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 border-t border-[var(--bf-border)]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-semibold">Featured guides</h2>
          <Link href="/guides" className="text-sm text-[var(--bf-teal)] hover:underline">All guides →</Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <ToolLink href="/guides/how-to-build-a-gaming-pc" title="How to Build a Gaming PC" description="A step-by-step walkthrough for first-time builders." />
          <ToolLink href="/guides/how-much-ram-do-you-need" title="How Much RAM Do You Need?" description="Match memory capacity to your workload." />
          <ToolLink href="/guides/1080p-vs-1440p-vs-4k" title="1080p vs 1440p vs 4K" description="Choosing the right resolution for your GPU budget." />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ href, eyebrow, title, description }: { href: string; eyebrow: string; title: string; description: string }) {
  return (
    <Link href={href} className="group rounded-xl border border-[var(--bf-border)] bg-[var(--bf-surface)] p-6 hover:border-[var(--bf-teal)]/50 transition-colors">
      <div className="text-xs font-mono-bf text-[var(--bf-muted-2)] mb-3">{eyebrow}</div>
      <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-[var(--bf-teal)] transition-colors">{title}</h3>
      <p className="text-sm text-[var(--bf-muted)]">{description}</p>
    </Link>
  );
}

function ToolLink({ href, title, description }: { href: string; title: string; description: string }) {
  return (
    <Link href={href} className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 hover:bg-[var(--bf-surface-2)] transition-colors block">
      <h3 className="font-medium mb-1.5">{title}</h3>
      <p className="text-sm text-[var(--bf-muted)]">{description}</p>
    </Link>
  );
}
