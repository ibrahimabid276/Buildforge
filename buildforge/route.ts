import { NextRequest, NextResponse } from "next/server";
import { serperSearch, isSerperConfigured } from "@/lib/services/serper";

// Force Node.js runtime (not Edge) so process.env access and the Serper
// fetch behave identically in local dev and on Vercel serverless functions.
export const runtime = "nodejs";
// This route depends on a request query param and an external API call —
// never statically cache or prerender it.
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q");

  if (!query || query.trim().length < 2) {
    return NextResponse.json({ ok: false, results: [], error: "Missing or invalid query." }, { status: 400 });
  }

  if (!isSerperConfigured()) {
    return NextResponse.json({
      ok: false,
      results: [],
      error: "Live search is not configured on this deployment. Showing local data only.",
    });
  }

  const response = await serperSearch(query.trim());
  return NextResponse.json(response);
}
