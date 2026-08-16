import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { games, gameBySlug } from "@/data/games";
import { cpus } from "@/data/cpus";
import { gpus } from "@/data/gpus";
import { estimateFPS } from "@/lib/engine/performance";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = gameBySlug(slug);
  if (!game) return { title: "Game Not Found" };
  return {
    title: `${game.name} — Recommended Hardware & Performance`,
    description: `Recommended hardware, estimated performance, and settings guidance for ${game.name}.`,
    alternates: { canonical: `/games/${slug}` },
  };
}

const recCpu = cpus.find((c) => c.id === "amd-ryzen-7-7800x3d")!;
const recGpu = gpus.find((g) => g.id === "nvidia-rtx-4070-super")!;
const minCpu = cpus.find((c) => c.id === "amd-ryzen-5-5600")!;
const minGpu = gpus.find((g) => g.id === "amd-rx-6600")!;

export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const game = gameBySlug(slug);
  if (!game) notFound();

  const est1080 = estimateFPS({ cpu: recCpu, gpu: recGpu, resolution: "1080p", game });
  const est1440 = estimateFPS({ cpu: recCpu, gpu: recGpu, resolution: "1440p", game });
  const est4k = estimateFPS({ cpu: recCpu, gpu: recGpu, resolution: "4k", game });

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <nav className="text-xs text-[var(--bf-muted-2)] mb-6">
        <Link href="/fps" className="hover:text-[var(--bf-muted)]">FPS Estimator</Link> / {game.name}
      </nav>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-2">{game.name} — Performance Guide</h1>
      <p className="text-[var(--bf-muted)] mb-10">{game.genre} · Built on {game.engine} · Released {game.releaseDate}</p>

      <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 mb-6">
        <h2 className="font-display font-semibold mb-4">Estimated performance (recommended hardware)</h2>
        <p className="text-xs text-[var(--bf-muted-2)] mb-4">{recCpu.name} + {recGpu.name}, High settings</p>
        <div className="grid sm:grid-cols-3 gap-4">
          <FpsCard label="1080p" est={est1080} />
          <FpsCard label="1440p" est={est1440} />
          <FpsCard label="4K" est={est4k} />
        </div>
        <p className="text-xs text-[var(--bf-muted-2)] mt-4">Estimated FPS ranges. Actual results vary depending on drivers, game updates, thermals, settings, and system configuration.</p>
      </div>

      <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 mb-6">
        <h2 className="font-display font-semibold mb-3">Recommended vs minimum hardware</h2>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-xs text-[var(--bf-muted-2)] mb-1">Minimum</div>
            <div>{minCpu.name}</div>
            <div>{minGpu.name}</div>
          </div>
          <div>
            <div className="text-xs text-[var(--bf-muted-2)] mb-1">Recommended</div>
            <div className="text-[var(--bf-teal)]">{recCpu.name}</div>
            <div className="text-[var(--bf-teal)]">{recGpu.name}</div>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 mb-6">
        <h2 className="font-display font-semibold mb-3">Upscaling & ray tracing support</h2>
        <ul className="text-sm text-[var(--bf-muted)] space-y-1.5">
          <li>DLSS: {game.supportsDLSS ? "Supported" : "Not supported"}</li>
          <li>FSR: {game.supportsFSR ? "Supported" : "Not supported"}</li>
          <li>XeSS: {game.supportsXeSS ? "Supported" : "Not supported"}</li>
          <li>Ray tracing: {game.supportsRayTracing ? "Supported" : "Not supported"}</li>
        </ul>
      </div>

      <Link href="/fps" className="rounded-md bg-[var(--bf-teal)] text-[#06110e] px-4 py-2.5 text-sm font-semibold inline-block">
        Estimate FPS for your own hardware →
      </Link>
    </div>
  );
}

function FpsCard({ label, est }: { label: string; est: ReturnType<typeof estimateFPS> }) {
  return (
    <div className="rounded-lg border border-[var(--bf-border-soft)] bg-[var(--bf-surface-2)] p-4 text-center">
      <div className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-1">{label}</div>
      <div className="font-mono-bf text-2xl text-[var(--bf-teal)]">{est.low}–{est.high}</div>
      <div className="text-xs text-[var(--bf-muted-2)]">FPS</div>
    </div>
  );
}
