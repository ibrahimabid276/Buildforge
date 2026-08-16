import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms of Service", description: "BuildForge terms of service.", alternates: { canonical: "/terms" } };
export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16">
      <h1 className="font-display text-3xl font-semibold mb-4">Terms of Service</h1>
      <p className="text-[var(--bf-muted)] leading-relaxed mb-4">BuildForge provides PC building recommendations, performance estimates, and hardware comparisons for informational purposes. Performance and FPS figures are estimates and are not guaranteed to reflect real-world results.</p>
      <p className="text-[var(--bf-muted)] leading-relaxed">Pricing shown is a baseline reference and may not reflect current retailer pricing. Always verify current prices and specifications before purchasing.</p>
    </div>
  );
}
