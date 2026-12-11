import type { Destination } from "../data/destinations";
import type { Itinerary } from "../data/itineraries";
import type { Accommodation, TierId } from "../data/accommodations";

export interface Img {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export type Background = "plain" | "tinted";

interface BlockBase {
  heading?: string;
  background?: Background;
}

export interface TextBlock extends BlockBase { type: "text"; html: string }
export interface HighlightsBlock extends BlockBase { type: "highlights"; items: string[] }
export interface FactsBlock extends BlockBase { type: "facts"; items: { label: string; value: string }[] }
export interface GalleryBlock extends BlockBase { type: "gallery"; images: Img[] }
/** Something you do on the trip: a game drive, a village walk, a dhow trip... */
export interface Activity {
  name: string;
  text?: string;
  image?: Img;
  duration?: string; // e.g. "3 hours"
  optional?: boolean; // an optional extra rather than part of the trip
}

export interface ItineraryDay {
  title: string;
  html: string;
  images: Img[]; // optional photos for the day
  accommodations: string[]; // where you sleep that night (accommodation slugs)
  activities: Activity[]; // what you do that day
}
export interface ItineraryBlock extends BlockBase {
  type: "itinerary"; // the day-by-day plan
  intro?: string;
  days: ItineraryDay[];
}
export interface ActivitiesBlock extends BlockBase {
  type: "activities"; // activities that happen throughout the trip
  intro?: string;
  items: Activity[];
}
export interface PricingBlock extends BlockBase {
  type: "pricing"; // price per person by group size and travel style
  intro?: string;
  note?: string;
  tiers: { id: TierId; label: string; summary?: string }[];
  rows: { label: string; prices: Partial<Record<TierId, string>> }[];
}
export interface AccommodationBlock extends BlockBase {
  type: "accommodation"; // slugs empty = use the trip's own list
  intro?: string;
  slugs?: string[];
}
export interface InclusionsBlock extends BlockBase { type: "inclusions"; included: string[]; excluded: string[] }
export interface FaqBlock extends BlockBase { type: "faq"; items: { q: string; a: string }[] }
export interface QuoteBlock extends BlockBase { type: "quote"; quote: string; author?: string; role?: string }
export interface CalloutBlock extends BlockBase {
  type: "callout";
  text: string;
  button?: { label: string; href: string };
}
export interface RelatedBlock extends BlockBase { type: "related"; slugs?: string[] }

export type Block =
  | TextBlock
  | HighlightsBlock
  | FactsBlock
  | GalleryBlock
  | ItineraryBlock
  | ActivitiesBlock
  | PricingBlock
  | AccommodationBlock
  | InclusionsBlock
  | FaqBlock
  | QuoteBlock
  | CalloutBlock
  | RelatedBlock;

/** Default lists a block can fall back to (a page's own destinations and stays) */
export interface BlockContext {
  related: string[];
  accommodations?: string[];
}

/** Fields shared by every page that is built from blocks */
export interface PageExtras {
  heroImage?: Img;
  heroStyle?: "standard" | "immersive";
  /** The main WordPress editor content, used when no blocks are set */
  contentHtml?: string;
  /** Extra quick facts shown under the hero */
  facts?: { label: string; value: string }[];
  blocks?: Block[];
  seo?: { title?: string; description?: string };
}

export interface DestinationPage extends Destination, PageExtras {}
export interface ItineraryPage extends Itinerary, PageExtras {}
export interface AccommodationPage extends Accommodation, PageExtras {}
