// Copy for the Destinations pages. This is a first draft written from general
// knowledge, not from your own site: please check every line and adjust.
// [Bracketed] text is placeholder.

export type CategoryId = "safari" | "beach" | "trekking";

export const destinationsHero = {
  label: "Destinations",
  title: "Where we take you",
  intro:
    "From the plains of the Serengeti to the beaches of Zanzibar and the slopes of Kilimanjaro, Tanzania offers more than one kind of journey. Pick a place to see what it offers.",
};

// Order here controls the order of the filter chips and the groups on the page
export const categories: {
  id: CategoryId;
  label: string;
  title: string;
  intro: string;
}[] = [
  {
    id: "safari",
    label: "Safari",
    title: "National parks and game reserves",
    intro:
      "Game drives with local guides, from the famous northern circuit to the quieter south.",
  },
  {
    id: "beach",
    label: "Beach",
    title: "Slow days on the Indian Ocean",
    intro: "End a safari on the coast, or build a trip around it.",
  },
  {
    id: "trekking",
    label: "Trekking",
    title: "Summits, ridges and long walks",
    intro:
      "Climb Africa's highest peak or walk between villages in the cool highlands.",
  },
];

export interface Destination {
  slug: string;
  name: string;
  category: CategoryId;
  tagline: string; // short line for the list
  blurb: string; // one sentence under the page title
  summary: string; // short paragraph for preview and page
  highlights: string[];
  bestTime: string;
  related: string[]; // slugs shown under "Keep exploring"
  image?: { src: string };
}

export const destinations: Destination[] = [
  {
    slug: "serengeti",
    name: "Serengeti",
    category: "safari",
    tagline: "Northern circuit",
    image: { src: "https://photos.smugmug.com/photos/i-7Z9q5kD/0/MxMwvqJJFLXpq6CRNDzrwTWbZmpdFMKPHFVp4MHvp/X2/i-7Z9q5kD-X2.jpg" },
    blurb: "Endless plains and the Great Migration, with big cats year-round.",
    summary:
      "Tanzania's most famous park, home to huge herds and the predators that follow them. Open plains make game drives especially rewarding.",
    highlights: [
      "Great Migration herds following the rains",
      "Lion, leopard and cheetah country",
      "Game drives across open plains",
    ],
    bestTime:
      "Wildlife is good year-round. The migration moves through the park over the year, so the best months depend on where you want to see the herds.",
    related: ["ngorongoro-crater", "tarangire", "zanzibar"],
  },
  {
    slug: "ngorongoro-crater",
    name: "Ngorongoro Crater",
    category: "safari",
    tagline: "Northern circuit",
    image: { src: "https://photos.smugmug.com/photos/i-7Z9q5kD/0/MxMwvqJJFLXpq6CRNDzrwTWbZmpdFMKPHFVp4MHvp/X2/i-7Z9q5kD-X2.jpg" },
    blurb:
      "A volcanic caldera whose floor holds a dense concentration of wildlife.",
    summary:
      "A huge volcanic crater inside a UNESCO-listed conservation area. Its floor is easy to explore and packed with wildlife.",
    highlights: [
      "Wildlife on the crater floor",
      "A rare chance to see black rhino",
      "Dramatic views from the crater rim",
    ],
    bestTime:
      "Wildlife viewing is possible year-round. The dry months bring easier roads and more open views.",
    related: ["serengeti", "lake-manyara", "tarangire"],
  },
  {
    slug: "tarangire",
    name: "Tarangire",
    category: "safari",
    tagline: "Northern circuit",
    image: { src: "https://photos.smugmug.com/photos/i-7Z9q5kD/0/MxMwvqJJFLXpq6CRNDzrwTWbZmpdFMKPHFVp4MHvp/X2/i-7Z9q5kD-X2.jpg" },
    blurb: "Large elephant herds, baobab trees and more than 550 bird species.",
    summary:
      "A quieter park than the Serengeti, known for its elephants, baobab trees and rich birdlife.",
    highlights: [
      "Big elephant herds",
      "Baobab-dotted landscape",
      "More than 550 bird species",
    ],
    bestTime:
      "The dry season, roughly June to October, draws animals to the Tarangire River.",
    related: ["lake-manyara", "ngorongoro-crater", "serengeti"],
  },
  {
    slug: "lake-manyara",
    name: "Lake Manyara",
    category: "safari",
    tagline: "Northern circuit",
    image: { src: "https://photos.smugmug.com/photos/i-7Z9q5kD/0/MxMwvqJJFLXpq6CRNDzrwTWbZmpdFMKPHFVp4MHvp/X2/i-7Z9q5kD-X2.jpg" },
    blurb:
      "A compact park below the Rift Valley escarpment, known for tree-climbing lions.",
    summary:
      "A small but varied park between forest, lake and escarpment, easy to combine with its neighbours.",
    highlights: [
      "Tree-climbing lions",
      "Rift Valley escarpment backdrop",
      "Rich birdlife",
    ],
    bestTime: "[Add: best months to visit.]",
    related: ["tarangire", "ngorongoro-crater", "serengeti"],
  },
  {
    slug: "nyerere",
    name: "Nyerere (Selous)",
    category: "safari",
    tagline: "Southern circuit",
    image: { src: "https://photos.smugmug.com/photos/i-7Z9q5kD/0/MxMwvqJJFLXpq6CRNDzrwTWbZmpdFMKPHFVp4MHvp/X2/i-7Z9q5kD-X2.jpg" },
    blurb: "Boat safaris on the Rufiji River and a wild, uncrowded south.",
    summary:
      "A vast southern park where you can see wildlife from a boat as well as a vehicle, with far fewer visitors.",
    highlights: [
      "Boat safaris on the Rufiji River",
      "Walking safaris",
      "Far fewer vehicles than the north",
    ],
    bestTime:
      "The dry season, roughly June to October, when animals gather near the river.",
    related: ["ruaha", "zanzibar", "mafia-island"],
  },
  {
    slug: "ruaha",
    name: "Ruaha",
    category: "safari",
    tagline: "Southern circuit",
    image: { src: "https://photos.smugmug.com/photos/i-7Z9q5kD/0/MxMwvqJJFLXpq6CRNDzrwTWbZmpdFMKPHFVp4MHvp/X2/i-7Z9q5kD-X2.jpg" },
    blurb:
      "Remote, rugged country with elephants, lions and leopards, far from the crowds.",
    summary:
      "Wild, remote and quiet, Ruaha rewards travellers who want space and a sense of true wilderness.",
    highlights: [
      "Large elephant and lion populations",
      "Rugged baobab and riverbed scenery",
      "Remote and quiet",
    ],
    bestTime:
      "The dry season, roughly June to October, when wildlife concentrates along the Great Ruaha River.",
    related: ["nyerere", "zanzibar", "mafia-island"],
  },
  {
    slug: "zanzibar",
    name: "Zanzibar",
    category: "beach",
    tagline: "Spice Island",
    image: { src: "https://photos.smugmug.com/photos/i-7Z9q5kD/0/MxMwvqJJFLXpq6CRNDzrwTWbZmpdFMKPHFVp4MHvp/X2/i-7Z9q5kD-X2.jpg" },
    blurb: "Spice farms, Stone Town and white-sand beaches.",
    summary:
      "An island that mixes history, spice farms and beaches, and pairs well with time on safari.",
    highlights: [
      "Stone Town's old streets and markets",
      "Spice farm visits",
      "White-sand beaches",
    ],
    bestTime:
      "The drier months, roughly June to October and December to February.",
    related: ["mafia-island", "pemba", "serengeti"],
  },
  {
    slug: "mafia-island",
    name: "Mafia Island",
    category: "beach",
    tagline: "Quiet reefs",
    image: { src: "https://photos.smugmug.com/photos/i-7Z9q5kD/0/MxMwvqJJFLXpq6CRNDzrwTWbZmpdFMKPHFVp4MHvp/X2/i-7Z9q5kD-X2.jpg" },
    blurb: "A quiet island with coral reefs for diving and snorkelling.",
    summary:
      "A relaxed island with a marine park and clear water, for people who want the coast without the crowds.",
    highlights: [
      "Coral reefs for diving and snorkelling",
      "Quiet, unhurried beaches",
      "A protected marine park",
    ],
    bestTime: "[Add: best months to visit.]",
    related: ["zanzibar", "pemba", "nyerere"],
  },
  {
    slug: "pemba",
    name: "Pemba",
    category: "beach",
    tagline: "Green and remote",
    image: { src: "https://photos.smugmug.com/photos/i-7Z9q5kD/0/MxMwvqJJFLXpq6CRNDzrwTWbZmpdFMKPHFVp4MHvp/X2/i-7Z9q5kD-X2.jpg" },
    blurb: "Green, hilly and far less visited, with strong diving.",
    summary:
      "Zanzibar's quieter neighbour, with a green interior and some of the area's best diving.",
    highlights: [
      "Strong diving and snorkelling",
      "A green, hilly interior",
      "Far fewer visitors than Zanzibar",
    ],
    bestTime: "[Add: best months to visit.]",
    related: ["zanzibar", "mafia-island", "serengeti"],
  },
  {
    slug: "kilimanjaro",
    name: "Kilimanjaro",
    category: "trekking",
    tagline: "Africa's highest peak",
    image: { src: "https://photos.smugmug.com/photos/i-7Z9q5kD/0/MxMwvqJJFLXpq6CRNDzrwTWbZmpdFMKPHFVp4MHvp/X2/i-7Z9q5kD-X2.jpg" },
    blurb: "Africa's highest peak at 5,895 m, climbed by several routes.",
    summary:
      "A bucket-list climb through forest, moorland and alpine desert to the summit. Route and pace matter, so we help you choose.",
    highlights: [
      "Africa's highest peak at 5,895 m",
      "Several routes of different lengths",
      "Climate zones from forest to ice",
    ],
    bestTime: "The drier months, roughly January to March and June to October.",
    related: ["mount-meru", "serengeti", "zanzibar"],
  },
  {
    slug: "mount-meru",
    name: "Mount Meru",
    category: "trekking",
    tagline: "Above Arusha",
    image: { src: "https://photos.smugmug.com/photos/i-7Z9q5kD/0/MxMwvqJJFLXpq6CRNDzrwTWbZmpdFMKPHFVp4MHvp/X2/i-7Z9q5kD-X2.jpg" },
    blurb:
      "Tanzania's second-highest mountain, a steep volcanic climb above Arusha.",
    summary:
      "A rewarding climb that starts in a national park and is often used to prepare for Kilimanjaro.",
    highlights: [
      "A steep volcanic climb above Arusha",
      "Wildlife on the way up",
      "Good preparation for Kilimanjaro",
    ],
    bestTime: "The drier months, roughly January to March and June to October.",
    related: ["kilimanjaro", "usambara-mountains", "tarangire"],
  },
  {
    slug: "usambara-mountains",
    name: "Usambara Mountains",
    category: "trekking",
    tagline: "Highland walking",
    image: { src: "https://photos.smugmug.com/photos/i-7Z9q5kD/0/MxMwvqJJFLXpq6CRNDzrwTWbZmpdFMKPHFVp4MHvp/X2/i-7Z9q5kD-X2.jpg" },
    blurb:
      "Cool, green highlands with village-to-village walking in the north-east.",
    summary:
      "Gentle walking between villages in cool, green hills, a good fit if you prefer paths to summits.",
    highlights: [
      "Cool, green highlands",
      "Village-to-village walking",
      "Views over the plains",
    ],
    bestTime: "[Add: best months to visit.]",
    related: ["mount-meru", "kilimanjaro", "zanzibar"],
  },
];

export const getCategory = (id: CategoryId) =>
  categories.find((c) => c.id === id)!;
export const getDestination = (slug: string) =>
  destinations.find((d) => d.slug === slug);
