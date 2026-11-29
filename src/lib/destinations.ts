// One place the whole site gets destinations from.
// WP_URL set   -> WordPress (custom post type "destination" + ACF fields)
// WP_URL empty -> the local list in src/data/destinations.ts
import { categories, destinations as local, type CategoryId } from "../data/destinations";
import type { Background, Block, DestinationPage, Img } from "./types";
import { decode, fetchAll, stripTags, wpEnabled } from "./wordpress";

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown) => (typeof v === "string" ? v : "");
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []); // ACF sends false for empty fields
const num = (v: unknown) => (typeof v === "number" ? v : undefined);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const validCategory = (v: unknown): CategoryId =>
  categories.some((c) => c.id === v) ? (v as CategoryId) : "safari";

const bg = (v: unknown): Background => (v === "tinted" ? "tinted" : "plain");

/** ACF image (array or URL string) -> Img */
function img(v: unknown): Img | undefined {
  if (typeof v === "string" && v) return { src: v, alt: "" };
  if (isObj(v) && typeof v.url === "string") {
    return { src: v.url, alt: str(v.alt), width: num(v.width), height: num(v.height) };
  }
  return undefined;
}
const images = (v: unknown) => list(v).map(img).filter((i): i is Img => Boolean(i));

/** A repeater of {text} rows, or a textarea with one item per line */
const lines = (v: unknown): string[] =>
  typeof v === "string"
    ? v.split(/\r?\n/).map((s) => s.trim()).filter(Boolean)
    : list(v).map((x) => (isObj(x) ? str(x.text) : str(x))).filter(Boolean);

/** ACF relationship (post IDs or post objects) -> destination slugs */
function slugsFrom(v: unknown, ids: Map<number, string>): string[] {
  return list(v)
    .map((x) => (typeof x === "number" ? ids.get(x) : isObj(x) ? ids.get(Number(x.ID ?? x.id)) : undefined))
    .filter((s): s is string => Boolean(s));
}

function toBlocks(raw: unknown, ids: Map<number, string>): Block[] {
  const out: Block[] = [];
  for (const row of list(raw)) {
    if (!isObj(row)) continue;
    const base = { heading: str(row.heading) || undefined, background: bg(row.background) };
    switch (row.acf_fc_layout) {
      case "text":
        out.push({ ...base, type: "text", html: str(row.text) });
        break;
      case "highlights":
        out.push({ ...base, type: "highlights", items: lines(row.items) });
        break;
      case "facts":
        out.push({
          ...base,
          type: "facts",
          items: list(row.items).filter(isObj).map((i) => ({ label: str(i.label), value: str(i.value) })),
        });
        break;
      case "gallery":
        out.push({ ...base, type: "gallery", images: images(row.images) });
        break;
      case "itinerary":
        out.push({
          ...base,
          type: "itinerary",
          intro: str(row.intro) || undefined,
          days: list(row.days).filter(isObj).map((d) => ({ title: str(d.title), html: str(d.text), image: img(d.image) })),
        });
        break;
      case "faq":
        out.push({
          ...base,
          type: "faq",
          items: list(row.items).filter(isObj).map((i) => ({ q: str(i.question), a: str(i.answer) })),
        });
        break;
      case "quote":
        out.push({ ...base, type: "quote", quote: str(row.quote), author: str(row.author) || undefined, role: str(row.role) || undefined });
        break;
      case "callout":
        out.push({
          ...base,
          type: "callout",
          text: str(row.text),
          button: str(row.button_label) && str(row.button_url) ? { label: str(row.button_label), href: str(row.button_url) } : undefined,
        });
        break;
      case "related":
        out.push({ ...base, type: "related", slugs: slugsFrom(row.destinations, ids) });
        break;
      default:
        console.warn(`[wordpress] Unknown block layout "${String(row.acf_fc_layout)}" was skipped`);
    }
  }
  return out;
}

interface WPPost {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt?: { rendered: string };
  content?: { rendered: string };
  acf?: unknown;
  _embedded?: Record<string, unknown>;
}

function featured(post: WPPost): Img | undefined {
  const media = list(post._embedded?.["wp:featuredmedia"])[0];
  if (!isObj(media)) return undefined;
  const src = str(media.source_url);
  return src ? { src, alt: str(media.alt_text) } : undefined;
}

function normalize(post: WPPost, ids: Map<number, string>): DestinationPage {
  const acf = isObj(post.acf) ? post.acf : {};
  const blurb = str(acf.blurb) || stripTags(post.excerpt?.rendered);
  return {
    slug: post.slug,
    name: decode(post.title.rendered),
    category: validCategory(acf.category),
    tagline: str(acf.tagline),
    blurb,
    summary: str(acf.summary) || blurb,
    highlights: lines(acf.highlights),
    bestTime: str(acf.best_time),
    related: slugsFrom(acf.related, ids),
    heroImage: featured(post),
    heroStyle: acf.hero_style === "immersive" ? "immersive" : "standard",
    contentHtml: str(post.content?.rendered).trim() || undefined,
    facts: list(acf.quick_facts)
      .filter(isObj)
      .map((f) => ({ label: str(f.label), value: str(f.value) }))
      .filter((f) => f.label && f.value),
    blocks: toBlocks(acf.blocks, ids),
    seo: { title: str(acf.seo_title) || undefined, description: str(acf.seo_description) || undefined },
  };
}

async function load(): Promise<DestinationPage[]> {
  if (!wpEnabled) return local;
  const posts = await fetchAll<WPPost>("destinations", { _embed: 1, orderby: "menu_order", order: "asc" });
  const ids = new Map(posts.map((p) => [p.id, p.slug]));
  return posts.map((p) => normalize(p, ids));
}

let cache: Promise<DestinationPage[]> | undefined;

/** All destinations. Cached for the build; refetched on every request in dev. */
export function getDestinations(): Promise<DestinationPage[]> {
  if (import.meta.env.DEV) return load();
  cache ??= load();
  return cache;
}

/** Used when an editor hasn't added any blocks: a sensible page from the basic fields */
export function defaultBlocks(d: DestinationPage): Block[] {
  const blocks: Block[] = [
    { type: "text", heading: `About ${d.name}`, html: d.contentHtml ?? `<p>${esc(d.summary)}</p>` },
  ];
  if (d.highlights.length) {
    blocks.push({ type: "highlights", heading: "Highlights", items: d.highlights, background: "tinted" });
  }
  if (!wpEnabled) blocks.push({ type: "gallery", heading: "Photos", images: [] }); // placeholder photos
  if (d.related.length) blocks.push({ type: "related", heading: "Keep exploring", background: "tinted" });
  return blocks;
}
