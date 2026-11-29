// Seed content for the Itineraries pages. This is a placeholder draft built from
// the trips on the homepage: replace titles, prices and copy with your real trips.
// [Bracketed] text is placeholder. Used when WP_URL is empty.

export type ItineraryCategoryId = "safari" | "trekking" | "beach" | "culture";

export const itinerariesHero = {
  label: "Itineraries",
  title: "Handcrafted itineraries for every traveller",
  intro:
    "Pick a trip as it is, or use it as a starting point. Every itinerary can be adjusted to your dates, pace and budget.",
};

export interface ItineraryCategory {
  id: ItineraryCategoryId;
  label: string;
  title: string;
  intro: string;
}

// Order here controls the order of the sections on the page
export const itineraryCategories: ItineraryCategory[] = [
  { id: "safari", label: "Safari", title: "Safari trips", intro: "Game drives and bush camps with local guides." },
  { id: "trekking", label: "Trekking", title: "Trekking trips", intro: "Summits, ridges and long walks." },
  { id: "beach", label: "Beach", title: "Beach holidays", intro: "Slow days on the Indian Ocean." },
  { id: "culture", label: "Culture", title: "Culture trips", intro: "Homestays, markets and music." },
];

export interface Itinerary {
  slug: string;
  title: string;
  category: ItineraryCategoryId;
  days: number;
  priceFrom: string;
  priceNote?: string; // e.g. "per person"
  groupSize?: string;
  activityLevel?: string;
  season?: string;
  blurb: string; // one sentence under the page title
  summary: string; // short paragraph
  highlights: string[];
  destinations: string[]; // destination slugs: links to the Destinations pages
  accommodations?: string[]; // accommodation slugs: stays offered on this trip
  featured?: boolean; // shown large at the top of the Itineraries page
}

const group = "[Add: maximum group size]";

export const itineraries: Itinerary[] = [
  {
    slug: "serengeti-migration-camps", title: "Serengeti migration camps", category: "safari", days: 7,
    priceFrom: "US$2,950", priceNote: "per person", groupSize: group, activityLevel: "Easy", featured: true,
    blurb: "A week following the herds across the Serengeti, sleeping in camps close to the wildlife.",
    summary: "A week built around the Serengeti, with game drives each day and nights in camps rather than big lodges.",
    highlights: ["Game drives across the Serengeti", "Nights in camps close to the wildlife", "A local guide throughout"],
    destinations: ["serengeti", "ngorongoro-crater"],
    accommodations: ["serengeti-budget-camp", "serengeti-mid-range-camp", "serengeti-luxury-camp"],
  },
  {
    slug: "kilimanjaro-lemosho-route", title: "Kilimanjaro, Lemosho route", category: "trekking", days: 8,
    priceFrom: "US$2,400", priceNote: "per person", groupSize: group, activityLevel: "Challenging",
    blurb: "Africa's highest peak, climbed slowly on the Lemosho route.",
    summary: "A steady, well-paced climb of Kilimanjaro with local guides who know the mountain.",
    highlights: ["The summit of Kilimanjaro", "Forest, moorland and alpine desert", "Local guides and porters"],
    destinations: ["kilimanjaro"],
  },
  {
    slug: "zanzibar-slow-beach-week", title: "Zanzibar slow beach week", category: "beach", days: 5,
    priceFrom: "US$1,150", priceNote: "per person", groupSize: group, activityLevel: "Easy",
    blurb: "Five unhurried days on Zanzibar's beaches, with Stone Town and a spice farm on the side.",
    summary: "A relaxed coastal week with time to swim, snorkel and wander, and no rushing between stops.",
    highlights: ["Beach time on the Indian Ocean", "Stone Town's old streets", "A spice farm visit"],
    destinations: ["zanzibar"],
    accommodations: ["zanzibar-budget-guesthouse", "zanzibar-mid-range-hotel", "zanzibar-luxury-resort"],
  },
  {
    slug: "maasai-homestay-and-walking", title: "Maasai homestay and walking", category: "culture", days: 4,
    priceFrom: "US$780", priceNote: "per person", groupSize: group, activityLevel: "Easy",
    blurb: "Four days walking and staying with a Maasai family.",
    summary: "A slower way to travel: walks through the countryside and evenings spent with your hosts.",
    highlights: ["A homestay with a local family", "Guided walks", "Meals and stories with your hosts"],
    destinations: [],
  },
  {
    slug: "ngorongoro-and-tarangire", title: "Ngorongoro and Tarangire", category: "safari", days: 5,
    priceFrom: "US$1,980", priceNote: "per person", groupSize: group, activityLevel: "Easy",
    blurb: "A shorter safari pairing the crater floor with Tarangire's elephants and baobabs.",
    summary: "Five days that suit first-time safari travellers, with plenty of time in two very different parks.",
    highlights: ["A day on the Ngorongoro Crater floor", "Elephants and baobabs in Tarangire", "A local guide throughout"],
    destinations: ["ngorongoro-crater", "tarangire"],
  },
  {
    slug: "usambara-mountain-trek", title: "Usambara mountain trek", category: "trekking", days: 4,
    priceFrom: "US$620", priceNote: "per person", groupSize: group, activityLevel: "Moderate",
    blurb: "Four days of village-to-village walking in the cool Usambara highlands.",
    summary: "A gentler trek for people who prefer paths and views to summits.",
    highlights: ["Village-to-village walking", "Cool, green highlands", "Views over the plains"],
    destinations: ["usambara-mountains"],
  },
  {
    slug: "mafia-island-dhow-and-dive", title: "Mafia Island dhow and dive", category: "beach", days: 6,
    priceFrom: "US$1,620", priceNote: "per person", groupSize: group, activityLevel: "Easy",
    blurb: "Six quiet days of diving, snorkelling and dhow trips around Mafia Island.",
    summary: "A coastal trip for people who want clear water and quiet beaches instead of crowds.",
    highlights: ["Diving and snorkelling on the reefs", "A dhow trip", "Quiet, unhurried beaches"],
    destinations: ["mafia-island"],
  },
  {
    slug: "stone-town-food-and-history", title: "Stone Town food and history", category: "culture", days: 3,
    priceFrom: "US$540", priceNote: "per person", groupSize: group, activityLevel: "Easy",
    blurb: "Three days eating and walking your way through Stone Town.",
    summary: "A short city trip built around food, markets and the history of Zanzibar's old town.",
    highlights: ["Guided walks through Stone Town", "Market and food stops", "Local stories and history"],
    destinations: ["zanzibar"],
  },
];

export const getItineraryCategory = (id: ItineraryCategoryId) => itineraryCategories.find((c) => c.id === id)!;
