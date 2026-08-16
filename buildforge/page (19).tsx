import type { Metadata } from "next";
export const metadata: Metadata = { title: "About", description: "About BuildForge, a PC building and performance analysis platform.", alternates: { canonical: "/about" } };
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16">
      <h1 className="font-display text-3xl font-semibold mb-4">About BuildForge</h1>
      <p className="text-[var(--bf-muted)] leading-relaxed mb-4">BuildForge helps you build a compatible PC within your budget, check the performance of an existing system, estimate gaming FPS, and find the upgrades that actually matter — grounded in clearly labeled verified, estimated, and calculated data rather than confident-sounding guesses.</p>
      <p className="text-[var(--bf-muted)] leading-relaxed">Read more about how our numbers are produced on the <a href="/methodology" className="underline">Methodology</a> page.</p>
    </div>
  );
}
