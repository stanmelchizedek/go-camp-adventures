// Itineraries come from WordPress (custom post type "itinerary") when WP_URL is set,
// otherwise from the local list in src/data/itineraries.ts
import { itineraryCategories, type ItineraryCategoryId } from "../data/itineraries";
import { priceTiers } from "../data/accommodations";
import type { Block, ItineraryPage } from "./types";
import { type IdMaps, type WPPost, esc, featured, isObj, lines, list, slugsFrom, str, toBlocks } from "./acf";
import { decode, fetchAll, stripTags, wpEnabled } from "./wordpress";
import { getIdMaps } from "./idmaps";
import { getItinerariesCopy } from "../i18n/copy";
import { defaultLang, type Lang } from "../i18n/config";
import type { Translate } from "../i18n/t";
import { postsForLang } from "./translations";

const validCategory = (v: unknown): ItineraryCategoryId =>
  itineraryCategories.some((c) => c.id === v) ? (v as ItineraryCategoryId) : "safari";

function normalize(post: WPPost, maps: IdMaps): ItineraryPage {
  const acf = isObj(post.acf) ? post.acf : {};
  const blurb = str(acf.blurb) || stripTags(post.excerpt?.rendered);
  return {
    slug: post.slug,
    title: decode(post.title.rendered),
    category: validCategory(acf.category),
    days: Number(acf.days) || 0,
    priceFrom: str(acf.price_from),
    priceNote: str(acf.price_note) || undefined,
    groupSize: str(acf.group_size) || undefined,
    activityLevel: str(acf.activity_level) || undefined,
    season: str(acf.best_season) || undefined,
    blurb,
    summary: str(acf.summary) || blurb,
    highlights: lines(acf.highlights),
    destinations: slugsFrom(acf.destinations, maps.destinations),
    accommodations: slugsFrom(acf.accommodations, maps.accommodations),
    featured: acf.featured === true,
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

async function load(lang: Lang): Promise<ItineraryPage[]> {
  if (!wpEnabled) return getItinerariesCopy(lang).itineraries;
  try {
    const [posts, maps] = await Promise.all([
      fetchAll<WPPost>("itineraries", { _embed: 1, orderby: "menu_order", order: "asc" }),
      getIdMaps(),
    ]);
    return postsForLang(posts, lang).map((p) => normalize(p, maps));
  } catch (e) {
    if (import.meta.env.DEV) {
      console.warn(`[wordpress] ${(e as Error).message}\n  Showing the local placeholder data instead.`);
      return getItinerariesCopy(lang).itineraries;
    }
    throw e; // a production build should fail rather than publish placeholder content
  }
}

const caches = new Map<Lang, Promise<ItineraryPage[]>>();

/** All itineraries. Cached for the build; refetched on every request in dev. */
export function getItineraries(lang: Lang = defaultLang): Promise<ItineraryPage[]> {
  if (import.meta.env.DEV) return load(lang);
  let cached = caches.get(lang);
  if (!cached) {
    cached = load(lang);
    caches.set(lang, cached);
  }
  return cached;
}

/** Used when an editor hasn't added any blocks */
export function defaultItineraryBlocks(t: ItineraryPage, tr: Translate = (s) => s): Block[] {
  const stays = t.accommodations ?? [];
  const blocks: Block[] = [
    { type: "text", heading: tr("About this trip"), html: t.contentHtml ?? `<p>${esc(t.summary)}</p>` },
  ];
  if (t.highlights.length) blocks.push({ type: "highlights", heading: tr("Highlights"), items: t.highlights });
  if (!wpEnabled) {
    // Placeholder structure so you can see the layout before real content exists.
    // An empty image src shows a grey placeholder photo.
    blocks.push({
      type: "activities",
      heading: tr("Activities on this trip"),
      intro: "[Add: the activities that happen throughout the trip.]",
      items: [
        { name: "[Activity name]", text: "[Describe it.]", duration: "[Duration]" },
        { name: "[Optional activity]", text: "[Describe it.]", optional: true },
        { name: "[Activity name]", text: "[Describe it.]" },
      ],
    });
    blocks.push({
      type: "itinerary",
      heading: tr("Day by day"),
      days: Array.from({ length: t.days }, (_, i) => ({
        title: "[Day title]",
        html: "<p>[Describe the day.]</p>",
        images: i < 2 ? [{ src: "", alt: "" }, { src: "", alt: "" }] : [],
        accommodations: i < 2 ? stays : [],
        activities: i < 2 ? [{ name: "[Activity name]", text: "[One line about it.]", duration: "[Duration]" }] : [],
      })),
    });
    blocks.push({
      type: "pricing",
      heading: tr("Prices per person"),
      intro: "[Add: what the prices include and how group size changes the price.]",
      note: "[Add: currency, how long the prices are valid and what is not included.]",
      tiers: priceTiers.map((tier) => ({ id: tier.id, label: tier.label, summary: `[Describe the ${tier.label.toLowerCase()} style]` })),
      rows: ["1 person", "2 people", "3 to 5 people", "6 or more"].map((label) => ({
        label,
        prices: { budget: "[US$]", mid: "[US$]", luxury: "[US$]" },
      })),
    });
  }
  if (stays.length) blocks.push({ type: "accommodation", heading: tr("Where you'll stay") });
  if (!wpEnabled) {
    blocks.push({
      type: "inclusions",
      heading: tr("What's included"),
      included: ["[Accommodation]", "[Meals]", "[Park fees and transport]", "[Local guide]"],
      excluded: ["[International flights]", "[Travel insurance]"],
    });
  }
  return blocks;
}
