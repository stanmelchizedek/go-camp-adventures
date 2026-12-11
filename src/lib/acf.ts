// Helpers that turn WordPress + custom-fields JSON into the shapes the site uses.
// Shared by destinations and itineraries.
import { priceTiers, type TierId } from "../data/accommodations";
import type { Activity, Background, Block, Img } from "./types";

export type Obj = Record<string, unknown>;
export const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
export const str = (v: unknown) => (typeof v === "string" ? v : "");
export const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []); // ACF sends false for empty fields
export const num = (v: unknown) => (typeof v === "number" ? v : undefined);
export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const bg = (v: unknown): Background => (v === "tinted" ? "tinted" : "plain");

/** Custom-field image (array or URL string) -> Img */
export function img(v: unknown): Img | undefined {
  if (typeof v === "string" && v) return { src: v, alt: "" };
  if (isObj(v) && typeof v.url === "string") {
    return { src: v.url, alt: str(v.alt), width: num(v.width), height: num(v.height) };
  }
  return undefined;
}
export const images = (v: unknown) => list(v).map(img).filter((i): i is Img => Boolean(i));

/** A repeater of activities (name, description, image, duration, optional) */
export function activitiesFrom(v: unknown): Activity[] {
  return list(v)
    .filter(isObj)
    .map((a) => ({
      name: str(a.name),
      text: str(a.description) || undefined,
      image: img(a.image),
      duration: str(a.duration) || undefined,
      optional: a.optional === true,
    }))
    .filter((a) => a.name);
}

/** A repeater of {text} rows, or a textarea with one item per line */
export const lines = (v: unknown): string[] =>
  typeof v === "string"
    ? v.split(/\r?\n/).map((s) => s.trim()).filter(Boolean)
    : list(v).map((x) => (isObj(x) ? str(x.text) : str(x))).filter(Boolean);

/** A relationship field (post IDs or post objects) -> slugs, using an id -> slug map */
export function slugsFrom(v: unknown, ids: Map<number, string>): string[] {
  return list(v)
    .map((x) => (typeof x === "number" ? ids.get(x) : isObj(x) ? ids.get(Number(x.ID ?? x.id)) : undefined))
    .filter((s): s is string => Boolean(s));
}

/** Post ID -> slug lookups for the content types that can be linked from blocks */
export interface IdMaps {
  destinations: Map<number, string>;
  accommodations: Map<number, string>;
}

export interface WPPost {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt?: { rendered: string };
  content?: { rendered: string };
  acf?: unknown;
  _embedded?: Record<string, unknown>;
}

/** The post's featured image */
export function featured(post: WPPost): Img | undefined {
  const media = list(post._embedded?.["wp:featuredmedia"])[0];
  if (!isObj(media)) return undefined;
  const src = str(media.source_url);
  return src ? { src, alt: str(media.alt_text) } : undefined;
}

/** Flexible-content rows -> blocks. `maps` turns linked post IDs into slugs. */
export function toBlocks(raw: unknown, maps: IdMaps): Block[] {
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
          days: list(row.days).filter(isObj).map((d) => ({
            title: str(d.title),
            html: str(d.text),
            images: [...images(d.images), ...[img(d.image)].filter((i): i is Img => Boolean(i))],
            accommodations: slugsFrom(d.stays, maps.accommodations),
            activities: activitiesFrom(d.activities),
          })),
        });
        break;
      case "inclusions":
        out.push({ ...base, type: "inclusions", included: lines(row.included), excluded: lines(row.excluded) });
        break;
      case "activities":
        out.push({ ...base, type: "activities", intro: str(row.intro) || undefined, items: activitiesFrom(row.items) });
        break;
      case "pricing": {
        const rows = list(row.rows).filter(isObj).map((r) => ({
          label: str(r.label),
          prices: Object.fromEntries(priceTiers.map((t) => [t.id, str(r[t.field])]).filter(([, v]) => v)) as Partial<Record<TierId, string>>,
        }));
        const tiers = priceTiers
          .map((t) => ({ id: t.id, label: t.label, summary: str(row[`${t.field}_summary`]) || undefined }))
          .filter((t) => rows.some((r) => r.prices[t.id])); // hide a style nobody priced
        out.push({ ...base, type: "pricing", intro: str(row.intro) || undefined, note: str(row.note) || undefined, tiers, rows });
        break;
      }
      case "accommodation":
        out.push({ ...base, type: "accommodation", intro: str(row.intro) || undefined, slugs: slugsFrom(row.stays, maps.accommodations) });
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
        out.push({ ...base, type: "related", slugs: slugsFrom(row.destinations, maps.destinations) });
        break;
      default:
        console.warn(`[wordpress] Unknown block layout "${String(row.acf_fc_layout)}" was skipped`);
    }
  }
  return out;
}
