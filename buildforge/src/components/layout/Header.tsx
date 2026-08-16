"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const NAV = [
  { href: "/builder", label: "Build PC" },
  { href: "/check-pc", label: "Check PC" },
  { href: "/fps", label: "FPS" },
  { href: "/compare", label: "Compare" },
  { href: "/upgrade", label: "Upgrade" },
  { href: "/guides", label: "Guides" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--bf-border)] bg-[var(--bf-bg)]/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <span className="w-8 h-8 rounded-md bg-[var(--bf-teal)] text-[#06110e] font-display font-bold flex items-center justify-center text-sm">
            BF
          </span>
          <span className="font-display font-semibold text-lg tracking-tight">BuildForge</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm text-[var(--bf-muted)] hover:text-[var(--bf-text)] transition-colors rounded-md hover:bg-[var(--bf-surface-2)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/builder"
            className="rounded-md bg-[var(--bf-teal)] text-[#06110e] px-4 py-2 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Build My PC
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-[var(--bf-text)]"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[var(--bf-border)] bg-[var(--bf-bg)] px-4 py-4 flex flex-col gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2.5 text-sm text-[var(--bf-text)] rounded-md hover:bg-[var(--bf-surface-2)]"
            >
              {item.label}
            </Link>
          ))}
          <div className="flex items-center justify-between pt-3 mt-2 border-t border-[var(--bf-border)]">
            <ThemeToggle />
            <Link
              href="/builder"
              onClick={() => setOpen(false)}
              className="rounded-md bg-[var(--bf-teal)] text-[#06110e] px-4 py-2 text-sm font-semibold"
            >
              Build My PC
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
