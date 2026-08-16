"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSavedBuilds, removeSavedBuild, SavedBuild, encodeBuild } from "@/lib/engine/buildShare";

export default function SavedBuildsClient() {
  const [builds, setBuilds] = useState<SavedBuild[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- loading from localStorage on mount
    setBuilds(getSavedBuilds());
  }, []);

  function handleRemove(id: string) {
    removeSavedBuild(id);
     
    setBuilds(getSavedBuilds());
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3">Saved Builds</h1>
      <p className="text-[var(--bf-muted)] mb-10">Builds saved to this browser. Saved builds are stored locally and are not synced across devices in this version.</p>

      {builds.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[var(--bf-border)] p-10 text-center text-[var(--bf-muted)]">
          No saved builds yet. <Link href="/builder" className="underline text-[var(--bf-teal)]">Create one</Link>.
        </div>
      ) : (
        <div className="space-y-4">
          {builds.map((b) => (
            <div key={b.id} className="rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-medium">{b.useCase} · {b.resolution}{b.budget ? ` · $${b.budget} budget` : ""}</div>
                <div className="text-xs text-[var(--bf-muted-2)] font-mono-bf mt-1">Total ${b.totalPrice} · Performance {b.performanceScore}/100 · Saved {new Date(b.savedAt).toLocaleDateString()}</div>
              </div>
              <div className="flex gap-2">
                <Link href={`/build/${encodeBuild(b)}`} className="text-sm rounded-md border border-[var(--bf-border)] px-3 py-1.5 hover:bg-[var(--bf-surface-2)]">View</Link>
                <button onClick={() => handleRemove(b.id)} className="text-sm rounded-md border border-[var(--bf-border)] px-3 py-1.5 hover:bg-[var(--bf-surface-2)] text-[var(--bf-red)]">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
