// One place the whole site gets destinations from.
// WP_URL set   -> WordPress (custom post type "destination" + custom fields)
// WP_URL empty -> the local list in src/data/destinations.ts
import { categories, destinations as local, type CategoryId } from "../data/destinations";
import type { Block, DestinationPage } from "./types";
import { type IdMaps, type WPPost, esc, featured, isObj, lines, list, slugsFrom, str, toBlocks } from "./acf";
import { decode, fetchAll, stripTags, wpEnabled } from "./wordpress";
import { getIdMaps } from "./idmaps";

const validCategory = (v: unknown): CategoryId =>
  categories.some((c) => c.id === v) ? (v as CategoryId) : "safari";

function normalize(post: WPPost, maps: IdMaps): DestinationPage {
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
    related: slugsFrom(acf.related, maps.destinations),
    heroImage: featured(post),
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

async function load(): Promise<DestinationPage[]> {
  if (!wpEnabled) return local;
  try {
    const [posts, maps] = await Promise.all([
      fetchAll<WPPost>("destinations", { _embed: 1, orderby: "menu_order", order: "asc" }),
      getIdMaps(),
    ]);
    return posts.map((p) => normalize(p, maps));
  } catch (e) {
    if (import.meta.env.DEV) {
      console.warn(`[wordpress] ${(e as Error).message}\n  Showing the local placeholder data instead.`);
      return local;
    }
    throw e; // a production build should fail rather than publish placeholder content
  }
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
