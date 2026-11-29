// Accommodations come from WordPress (custom post type "accommodation") when WP_URL is set,
// otherwise from the local list in src/data/accommodations.ts
import { accommodations as local, priceTiers, type Accommodation, type TierId } from "../data/accommodations";
import { type WPPost, featured, images, isObj, lines, str } from "./acf";
import { decode, fetchAll, stripTags, wpEnabled } from "./wordpress";

const validTier = (v: unknown): TierId => (priceTiers.some((t) => t.id === v) ? (v as TierId) : "mid");

function normalize(post: WPPost): Accommodation {
  const acf = isObj(post.acf) ? post.acf : {};
  const gallery = images(acf.images);
  const hero = featured(post);
  return {
    slug: post.slug,
    name: decode(post.title.rendered),
    tier: validTier(acf.tier),
    type: str(acf.type),
    location: str(acf.location),
    summary: str(acf.summary) || stripTags(post.excerpt?.rendered),
    amenities: lines(acf.amenities),
    images: gallery.length ? gallery : hero ? [hero] : [],
  };
}

async function load(): Promise<Accommodation[]> {
  if (!wpEnabled) return local;
  try {
    const posts = await fetchAll<WPPost>("accommodations", { _embed: 1, orderby: "menu_order", order: "asc" });
    return posts.map(normalize);
  } catch (e) {
    console.warn(`[wordpress] Could not load accommodations: ${(e as Error).message}`);
    return [];
  }
}

let cache: Promise<Accommodation[]> | undefined;

/** All accommodations. Cached for the build; refetched on every request in dev. */
export function getAccommodations(): Promise<Accommodation[]> {
  if (import.meta.env.DEV) return load();
  cache ??= load();
  return cache;
}
