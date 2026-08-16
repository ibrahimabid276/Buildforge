// Resolves the canonical site URL for metadata, sitemap, robots, and JSON-LD.
//
// Priority:
// 1. NEXT_PUBLIC_SITE_URL — set this in Vercel Environment Variables once a
//    custom production domain is attached, so canonical URLs/sitemap/robots
//    point at the real domain instead of the preview URL.
// 2. VERCEL_URL — automatically provided by Vercel for every deployment
//    (production and preview), so URLs are still correct out of the box
//    before a custom domain is configured.
// 3. A static fallback for local development / non-Vercel environments.
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) return `https://${vercelUrl}`;

  return "https://buildforge.example.com";
}

export const SITE_URL = resolveSiteUrl();
