import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy", description: "BuildForge privacy policy.", alternates: { canonical: "/privacy" } };
export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16">
      <h1 className="font-display text-3xl font-semibold mb-4">Privacy Policy</h1>
      <p className="text-[var(--bf-muted)] leading-relaxed mb-4">BuildForge stores saved builds locally in your browser&apos;s storage. This data is not transmitted to our servers unless you explicitly generate a shareable link, which encodes your build configuration into the URL itself.</p>
      <p className="text-[var(--bf-muted)] leading-relaxed">Server-side search features (when enabled) may send your query terms to our search provider to retrieve current hardware information. We do not sell personal data.</p>
    </div>
  );
}
