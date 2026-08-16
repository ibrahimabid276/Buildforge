// SERVER-ONLY module. Never import this from client components.
// Reads SERPER_API_KEY from environment variables. Never hardcode the key.
// If the key is missing or the request fails, callers must fall back to local data.

export interface SerperResult {
  title: string;
  link: string;
  snippet: string;
  source?: string;
}

export interface SerperSearchResponse {
  ok: boolean;
  results: SerperResult[];
  error?: string;
}

const SERPER_ENDPOINT = "https://google.serper.dev/search";

export async function serperSearch(query: string, num = 5): Promise<SerperSearchResponse> {
  const apiKey = process.env.SERPER_API_KEY;

  if (!apiKey) {
    return { ok: false, results: [], error: "SERPER_API_KEY not configured. Using local data only." };
  }

  try {
    const res = await fetch(SERPER_ENDPOINT, {
      method: "POST",
      headers: {
        "X-API-KEY": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ q: query, num }),
      // Keep this fast — the rest of the site must not depend on this succeeding.
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return { ok: false, results: [], error: `Serper request failed with status ${res.status}` };
    }

    const data = await res.json();
    const organic = Array.isArray(data.organic) ? data.organic : [];

    const results: SerperResult[] = organic.slice(0, num).map((item: { title?: string; link?: string; snippet?: string; source?: string }) => ({
      title: item.title ?? "",
      link: item.link ?? "",
      snippet: item.snippet ?? "",
      source: item.source,
    }));

    return { ok: true, results };
  } catch (err) {
    return { ok: false, results: [], error: err instanceof Error ? err.message : "Unknown error contacting Serper." };
  }
}

export function isSerperConfigured(): boolean {
  return Boolean(process.env.SERPER_API_KEY);
}
