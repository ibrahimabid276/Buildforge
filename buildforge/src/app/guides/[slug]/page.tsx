import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, guideBySlug } from "@/data/guides";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return { title: "Guide Not Found" };
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${slug}` },
    openGraph: { title: guide.title, description: guide.description, type: "article" },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    author: { "@type": "Organization", name: guide.author },
    datePublished: guide.publishedDate,
    dateModified: guide.updatedDate,
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-[var(--bf-muted-2)] mb-6" aria-label="Breadcrumb">
        <Link href="/guides" className="hover:text-[var(--bf-muted)]">Guides</Link> / {guide.title}
      </nav>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3">{guide.title}</h1>
      <p className="text-[var(--bf-muted)] mb-2">{guide.description}</p>
      <div className="text-xs text-[var(--bf-muted-2)] font-mono-bf mb-10">
        By {guide.author} · Published {guide.publishedDate} · Updated {guide.updatedDate}
      </div>

      <article className="space-y-8">
        {guide.content.map((section, i) => (
          <section key={i}>
            <h2 className="font-display text-xl font-semibold mb-3">{section.heading}</h2>
            {section.body.map((p, j) => (
              <p key={j} className="text-[var(--bf-muted)] leading-relaxed mb-3">{p}</p>
            ))}
          </section>
        ))}
      </article>

      {guide.relatedTools.length > 0 && (
        <div className="mt-12 rounded-lg border border-[var(--bf-border)] bg-[var(--bf-surface)] p-5">
          <h3 className="text-xs uppercase tracking-wider text-[var(--bf-muted-2)] mb-3">Related tools</h3>
          <div className="flex flex-wrap gap-2">
            {guide.relatedTools.map((t) => (
              <Link key={t} href={t} className="text-sm rounded-md border border-[var(--bf-border)] px-3 py-1.5 hover:bg-[var(--bf-surface-2)]">{t}</Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
