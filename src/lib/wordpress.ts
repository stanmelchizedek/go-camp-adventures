// Minimal WordPress REST client. Runs at build time only.
const base = (import.meta.env.WP_URL as string | undefined)?.replace(/\/$/, "");

export const wpEnabled = Boolean(base);

async function request(path: string, params: Record<string, string | number>) {
  const url = new URL(`${base}/wp-json/wp/v2/${path}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)));
  const res = await fetch(url);
  if (!res.ok) throw new Error(`WordPress request failed (${res.status}): ${url}`);
  return res;
}

/** Fetch every page of a collection */
export async function fetchAll<T>(path: string, params: Record<string, string | number> = {}): Promise<T[]> {
  const out: T[] = [];
  for (let page = 1; ; page++) {
    const res = await request(path, { per_page: 100, ...params, page });
    out.push(...((await res.json()) as T[]));
    if (page >= Number(res.headers.get("X-WP-TotalPages") ?? 1)) break;
  }
  return out;
}

const named: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  hellip: "…", ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
};

/** WordPress titles come back HTML-encoded (&amp;, &#8217;): turn them into text */
export const decode = (s = "") =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => named[String(n).toLowerCase()] ?? m);

export const stripTags = (s = "") => decode(s.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
