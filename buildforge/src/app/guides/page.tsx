import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/data/guides";

export const metadata: Metadata = {
  title: "Guides — PC Building and Gaming Hardware Guides",
  description: "In-depth, practical guides on PC building, hardware selection, compatibility, and gaming performance.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <div className="max-w-2xl mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Guides</h1>
        <p className="mt-3 text-[var(--bf-muted)]">Practical, no-fluff guides on PC building, hardware selection, and gaming performance.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {guides.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 hover:border-[var(--bf-teal)]/50 transition-colors">
            <h2 className="font-display font-semibold mb-2">{g.title}</h2>
            <p className="text-sm text-[var(--bf-muted)] mb-3">{g.description}</p>
            <div className="text-xs text-[var(--bf-muted-2)] font-mono-bf">Updated {g.updatedDate}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
