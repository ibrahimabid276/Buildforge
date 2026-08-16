import type { Metadata } from "next";
import Link from "next/link";
import { decodeBuild, resolveBuildComponents } from "@/lib/engine/buildShare";
import { checkCompatibility, estimatePowerConsumption } from "@/lib/engine/compatibility";
import { overallPerformanceScore, gamingPerformanceByResolution } from "@/lib/engine/performance";
import ScoreReadout from "@/components/ui/ScoreReadout";
import CompatibilityPanel from "@/components/builder/CompatibilityPanel";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ token: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { token } = await params;
  const payload = decodeBuild(token);
  const resolved = payload ? resolveBuildComponents(payload) : null;
  if (!resolved) {
    return { title: "Shared Build" };
  }
  return {
    title: `${resolved.cpu.name} + ${resolved.gpu.name} Build`,
    description: `A shared BuildForge PC build featuring ${resolved.cpu.name} and ${resolved.gpu.name}, configured for ${payload!.useCase} at ${payload!.resolution}.`,
    alternates: { canonical: `/build/${token}` },
  };
}

export default async function SharedBuildPage({ params }: Props) {
  const { token } = await params;
  const payload = decodeBuild(token);
  const resolved = payload ? resolveBuildComponents(payload) : null;

  if (!payload || !resolved) {
    notFound();
  }

  const compatibility = checkCompatibility(resolved);
  const power = estimatePowerConsumption(resolved);
  const performanceScore = overallPerformanceScore(resolved);
  const gamingScore = gamingPerformanceByResolution(resolved)[payload.resolution].score;
  const totalPrice =
    (resolved.cpu.price ?? 0) + (resolved.gpu.price ?? 0) + (resolved.motherboard.price ?? 0) + (resolved.ram.price ?? 0) +
    (resolved.storage.price ?? 0) + (resolved.psu.price ?? 0) + (resolved.case.price ?? 0) + (resolved.cooler.price ?? 0);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
      <div className="mb-8">
        <div className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-2">Shared build</div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">{resolved.cpu.name} + {resolved.gpu.name}</h1>
        <p className="mt-2 text-[var(--bf-muted)]">Configured for {payload.useCase} at {payload.resolution}{payload.budget ? ` · $${payload.budget} budget` : ""}</p>
      </div>

      <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 mb-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
          <Stat label="Total Price" value={`$${totalPrice}`} />
          <Stat label="Est. Power" value={`${power}W`} />
          <Stat label="Performance" value={`${performanceScore}/100`} />
        </div>
        <ScoreReadout label={`Gaming Score (${payload.resolution})`} value={gamingScore} color="teal" />
      </div>

      <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 mb-5">
        <h3 className="font-display font-semibold mb-3">Components</h3>
        <ul className="divide-y divide-[var(--bf-border-soft)] text-sm">
          {[
            ["CPU", resolved.cpu.name, resolved.cpu.price],
            ["GPU", resolved.gpu.name, resolved.gpu.price],
            ["Motherboard", resolved.motherboard.name, resolved.motherboard.price],
            ["RAM", resolved.ram.name, resolved.ram.price],
            ["Storage", resolved.storage.name, resolved.storage.price],
            ["PSU", resolved.psu.name, resolved.psu.price],
            ["Case", resolved.case.name, resolved.case.price],
            ["CPU Cooler", resolved.cooler.name, resolved.cooler.price],
          ].map(([label, name, price]) => (
            <li key={label as string} className="py-2.5 flex justify-between">
              <span className="text-[var(--bf-muted)]">{label}</span>
              <span>{name} {price != null ? <span className="font-mono-bf text-[var(--bf-muted)]">— ${price as number}</span> : null}</span>
            </li>
          ))}
        </ul>
      </div>

      <CompatibilityPanel result={compatibility} />

      <div className="mt-6">
        <Link href="/builder" className="rounded-md bg-[var(--bf-teal)] text-[#06110e] px-4 py-2.5 text-sm font-semibold inline-block">
          Build your own PC →
        </Link>
      </div>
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
