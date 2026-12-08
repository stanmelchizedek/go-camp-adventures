// Minimal WordPress REST client. Runs at build time only.

/** Turns whatever was typed into WP_URL into https://host (fixes doubled "https://", trailing slashes, "/wp-json") */
function normaliseBase(raw: string | undefined): string | undefined {
  const value = (raw ?? "").trim().replace(/^["']|["']$/g, "");
  if (!value) return undefined;
  const scheme = /^http:/i.test(value) ? "http://" : "https://";
  const host = value
    .replace(/^(?:https?:\/{0,2})+/i, "")
    .replace(/\/wp-json.*$/i, "")
    .replace(/\/+$/, "");
  return host ? scheme + host : undefined;
}

const rawBase = import.meta.env.WP_URL as string | undefined;
const base = normaliseBase(rawBase);

if (base && rawBase && base !== rawBase.trim()) {
  console.warn(`[wordpress] WP_URL "${rawBase}" was tidied up to "${base}". Please fix it in .env.`);
}

export const wpEnabled = Boolean(base);

async function request(path: string, params: Record<string, string | number>) {
  const url = new URL(`${base}/wp-json/wp/v2/${path}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)));
  let res: Response;
  try {
    res = await fetch(url);
  } catch (e) {
    const cause = (e as { cause?: { code?: string } }).cause?.code ?? (e as Error).message;
    throw new Error(`Could not reach WordPress at ${base} (${cause}). Check WP_URL in .env, or leave it empty to use the local data.`);
  }
  if (!res.ok) throw new Error(`WordPress answered ${res.status} for ${url}. Check WP_URL and that the content type exists.`);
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
