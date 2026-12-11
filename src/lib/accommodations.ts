// Accommodations come from WordPress (custom post type "accommodation") when WP_URL is set,
// otherwise from the local list in src/data/accommodations.ts
import { accommodations as local, priceTiers, type TierId } from "../data/accommodations";
import type { AccommodationPage, Block } from "./types";
import { type IdMaps, type WPPost, esc, featured, images, isObj, lines, list, str, toBlocks } from "./acf";
import { decode, fetchAll, stripTags, wpEnabled } from "./wordpress";
import { getIdMaps } from "./idmaps";
import { defaultLang, type Lang } from "../i18n/config";
import type { Translate } from "../i18n/t";
import { postsForLang } from "./translations";

const validTier = (v: unknown): TierId => (priceTiers.some((t) => t.id === v) ? (v as TierId) : "mid");

function normalize(post: WPPost, maps: IdMaps): AccommodationPage {
  const acf = isObj(post.acf) ? post.acf : {};
  const gallery = images(acf.images);
  const hero = featured(post);
  const photos = gallery.length ? gallery : hero ? [hero] : [];
  return {
    slug: post.slug,
    name: decode(post.title.rendered),
    tier: validTier(acf.tier),
    type: str(acf.type),
    location: str(acf.location),
    summary: str(acf.summary) || stripTags(post.excerpt?.rendered),
    amenities: lines(acf.amenities),
    images: photos,
    heroImage: photos[0],
    heroStyle: acf.hero_style === "immersive" ? "immersive" : "standard",
    contentHtml: str(post.content?.rendered).trim() || undefined,
    facts: list(acf.quick_facts)
      .filter(isObj)
      .map((f) => ({ label: str(f.label), value: str(f.value) }))
      .filter((f) => f.label && f.value),
    blocks: toBlocks(acf.blocks, maps),
    seo: { title: str(acf.seo_title) || undefined, description: str(acf.seo_description) || undefined },
  };
}

async function load(lang: Lang): Promise<AccommodationPage[]> {
  if (!wpEnabled) return local;
  try {
    const [posts, maps] = await Promise.all([
      fetchAll<WPPost>("accommodations", { _embed: 1, orderby: "menu_order", order: "asc" }),
      getIdMaps(),
    ]);
    return postsForLang(posts, lang).map((p) => normalize(p, maps));
  } catch (e) {
    console.warn(`[wordpress] Could not load accommodations: ${(e as Error).message}`);
    return import.meta.env.DEV ? local : [];
  }
}

const caches = new Map<Lang, Promise<AccommodationPage[]>>();

/** All accommodations. Cached for the build; refetched on every request in dev. */
export function getAccommodations(lang: Lang = defaultLang): Promise<AccommodationPage[]> {
  if (import.meta.env.DEV) return load(lang);
  let cached = caches.get(lang);
  if (!cached) {
    cached = load(lang);
    caches.set(lang, cached);
  }
  return cached;
}

/** Used when an editor hasn't added any blocks */
export function defaultAccommodationBlocks(a: AccommodationPage, tr: Translate = (s) => s): Block[] {
  const blocks: Block[] = [
    { type: "text", heading: tr("About {name}", { name: a.name }), html: a.contentHtml ?? `<p>${esc(a.summary)}</p>` },
  ];
  if (a.amenities.length) blocks.push({ type: "highlights", heading: tr("What to expect"), items: a.amenities, background: "tinted" });
  // Gallery: real photos from the second one on (the first is the hero), or placeholders while using local data
  if (a.images.length > 1 || !wpEnabled) blocks.push({ type: "gallery", heading: tr("Photos"), images: a.images });
  return blocks;
}
