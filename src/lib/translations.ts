// Translated content from WordPress.
// An English item is the "original". A translation is a separate item with Language = Deutsch and
// "Translation of" pointing at the original. Fields left empty in the translation are filled from the original,
// so a half-translated page still works.
import { defaultLang, isLang, type Lang } from "../i18n/config";
import { type WPPost, isObj, list } from "./acf";

type Light = Pick<WPPost, "id" | "slug" | "acf">;

function firstId(v: unknown): number | undefined {
  const x = Array.isArray(v) ? v[0] : v;
  if (typeof x === "number") return x;
  if (isObj(x)) {
    const n = Number(x.ID ?? x.id);
    return Number.isFinite(n) && n > 0 ? n : undefined;
  }
  return undefined;
}

export function metaOf(post: { acf?: unknown }): { lang: Lang; translationOf?: number } {
  const acf = isObj(post.acf) ? post.acf : {};
  const code = typeof acf.language === "string" ? acf.language : "";
  return { lang: isLang(code) ? code : defaultLang, translationOf: firstId(acf.translation_of) };
}

/** post id -> the slug shared by an item and its translations (the original's slug) */
export function canonicalSlugs(posts: Light[]): Map<number, string> {
  const byId = new Map(posts.map((p) => [p.id, p]));
  const map = new Map<number, string>();
  for (const p of posts) {
    const original = metaOf(p).translationOf ? byId.get(metaOf(p).translationOf!) : undefined;
    map.set(p.id, original?.slug ?? p.slug);
  }
  return map;
}

const nonEmpty = (v: unknown): boolean =>
  !(v === false || v === null || v === undefined || v === "" || (Array.isArray(v) && v.length === 0));

const hasText = (x?: { rendered: string }) => (x?.rendered ?? "").replace(/<[^>]*>/g, "").trim() !== "";

// Fields an editor translates. Everything else (type, days, prices, links...) comes from the original.
const TRANSLATABLE = new Set([
  "tagline", "blurb", "summary", "highlights", "best_time", "quick_facts", "seo_title", "seo_description", "blocks",
  "price_note", "group_size", "best_season", "type", "location", "amenities", "images",
]);

function mergeTranslation(original: WPPost, translation: WPPost): WPPost {
  const base = isObj(original.acf) ? original.acf : {};
  const over = isObj(translation.acf) ? translation.acf : {};
  const acf: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(over)) {
    if (TRANSLATABLE.has(key) && nonEmpty(value)) acf[key] = value;
  }
  const ownPhoto = list(translation._embedded?.["wp:featuredmedia"]).length > 0;
  return {
    ...original,
    title: hasText(translation.title) ? translation.title : original.title,
    excerpt: hasText(translation.excerpt) ? translation.excerpt : original.excerpt,
    content: hasText(translation.content) ? translation.content : original.content,
    acf,
    _embedded: ownPhoto ? translation._embedded : original._embedded,
  };
}

/** One entry per page for a language, in the original's order. Falls back to the English original. */
export function postsForLang(posts: WPPost[], lang: Lang): WPPost[] {
  const canon = canonicalSlugs(posts);
  const groups = new Map<string, Partial<Record<Lang, WPPost>>>();
  for (const post of posts) {
    const key = canon.get(post.id) ?? post.slug;
    const group = groups.get(key) ?? {};
    group[metaOf(post).lang] = post;
    groups.set(key, group);
  }
  const out: WPPost[] = [];
  for (const [slug, group] of groups) {
    const original = group[defaultLang];
    const translated = lang === defaultLang ? undefined : group[lang];
    if (original && translated) out.push({ ...mergeTranslation(original, translated), slug });
    else if (translated) out.push({ ...translated, slug });
    else if (original) out.push({ ...original, slug });
  }
  return out;
}
