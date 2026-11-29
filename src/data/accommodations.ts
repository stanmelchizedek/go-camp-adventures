// Accommodation seed data (used when WP_URL is empty). These are placeholders:
// replace the names, descriptions and photos with your real camps, lodges and hotels.
import type { Img } from "../lib/types";

export type TierId = "budget" | "mid" | "luxury";

// `field` is the suffix of the custom-field names used in WordPress (see WORDPRESS-SETUP.md)
export const priceTiers: { id: TierId; label: string; field: string }[] = [
  { id: "budget", label: "Budget", field: "budget" },
  { id: "mid", label: "Mid-range", field: "mid_range" },
  { id: "luxury", label: "Luxury", field: "luxury" },
];

export interface Accommodation {
  slug: string;
  name: string;
  tier: TierId;
  type: string; // e.g. "Tented camp", "Beach hotel"
  location: string;
  summary: string;
  amenities: string[];
  images: Img[];
}

export const accommodations: Accommodation[] = [
  {
    slug: "serengeti-budget-camp", name: "[Budget camp name]", tier: "budget", type: "Camp", location: "Serengeti",
    summary: "[Describe the budget option: set-up, comforts, what it feels like.]",
    amenities: ["[Amenity]", "[Amenity]"], images: [],
  },
  {
    slug: "serengeti-mid-range-camp", name: "[Mid-range camp name]", tier: "mid", type: "Tented camp", location: "Serengeti",
    summary: "[Describe the mid-range option.]",
    amenities: ["[Amenity]", "[Amenity]", "[Amenity]"], images: [],
  },
  {
    slug: "serengeti-luxury-camp", name: "[Luxury camp name]", tier: "luxury", type: "Luxury tented camp", location: "Serengeti",
    summary: "[Describe the luxury option.]",
    amenities: ["[Amenity]", "[Amenity]", "[Amenity]"], images: [],
  },
  {
    slug: "zanzibar-budget-guesthouse", name: "[Budget guesthouse name]", tier: "budget", type: "Guesthouse", location: "Zanzibar",
    summary: "[Describe the budget option.]",
    amenities: ["[Amenity]", "[Amenity]"], images: [],
  },
  {
    slug: "zanzibar-mid-range-hotel", name: "[Mid-range hotel name]", tier: "mid", type: "Beach hotel", location: "Zanzibar",
    summary: "[Describe the mid-range option.]",
    amenities: ["[Amenity]", "[Amenity]", "[Amenity]"], images: [],
  },
  {
    slug: "zanzibar-luxury-resort", name: "[Luxury resort name]", tier: "luxury", type: "Beach resort", location: "Zanzibar",
    summary: "[Describe the luxury option.]",
    amenities: ["[Amenity]", "[Amenity]", "[Amenity]"], images: [],
  },
];
