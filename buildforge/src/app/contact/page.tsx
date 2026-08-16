import type { Metadata } from "next";
export const metadata: Metadata = { title: "Contact", description: "Contact BuildForge.", alternates: { canonical: "/contact" } };
export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16">
      <h1 className="font-display text-3xl font-semibold mb-4">Contact</h1>
      <p className="text-[var(--bf-muted)] leading-relaxed">For feedback, data corrections, or questions, reach us at <a href="mailto:hello@buildforge.example.com" className="underline">hello@buildforge.example.com</a>.</p>
    </div>
  );
}
