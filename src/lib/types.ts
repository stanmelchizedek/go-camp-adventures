import type { Destination } from "../data/destinations";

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
export interface ItineraryBlock extends BlockBase {
  type: "itinerary";
  intro?: string;
  days: { title: string; html: string; image?: Img }[];
}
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
  | FaqBlock
  | QuoteBlock
  | CalloutBlock
  | RelatedBlock;

/** A destination as the page template sees it (from WordPress or local data). */
export interface DestinationPage extends Destination {
  heroImage?: Img;
  heroStyle?: "standard" | "immersive";
  /** The main WordPress editor content, used when no blocks are set */
  contentHtml?: string;
  /** Extra quick facts shown under the hero */
  facts?: { label: string; value: string }[];
  blocks?: Block[];
  seo?: { title?: string; description?: string };
}
