// Copy for the Destinations page. This is a first draft written from general
// knowledge, not from your own site: please check every line and adjust.
// [Bracketed] text is placeholder.

export const destinationsHero = {
  label: "Destinations",
  title: "Where we take you",
  intro:
    "From the plains of the Serengeti to the beaches of Zanzibar and the slopes of Kilimanjaro, Tanzania offers more than one kind of journey. Here is where we go.",
};

// Order of the three sections on the page: move the pieces below to reorder them
// (also reorder the components in src/pages/destinations.astro).
export const jumpLinks = [
  { label: "Safari", href: "#safari" },
  { label: "Beach", href: "#beach" },
  { label: "Trekking", href: "#trekking" },
];

export const safari = {
  id: "safari",
  label: "Safari",
  title: "National parks and game reserves",
  intro: "Game drives with local guides, from the famous northern circuit to the quieter south.",
  cta: "Plan a safari",
  parks: [
    { name: "Serengeti", circuit: "Northern circuit", text: "Endless plains and the Great Migration, with big cats year-round." },
    { name: "Ngorongoro Crater", circuit: "Northern circuit", text: "A volcanic caldera whose floor holds a dense concentration of wildlife." },
    { name: "Tarangire", circuit: "Northern circuit", text: "Large elephant herds, baobab trees and more than 550 bird species." },
    { name: "Lake Manyara", circuit: "Northern circuit", text: "A compact park below the Rift Valley escarpment, known for tree-climbing lions." },
    { name: "Nyerere (Selous)", circuit: "Southern circuit", text: "Boat safaris on the Rufiji River and a wild, uncrowded south." },
    { name: "Ruaha", circuit: "Southern circuit", text: "Remote, rugged country with elephants, lions and leopards, far from the crowds." },
  ],
};

export const beach = {
  id: "beach",
  label: "Beach",
  title: "Slow days on the Indian Ocean",
  intro: "End a safari on the coast, or build a trip around it.",
  cta: "Plan a beach stay",
  places: [
    { name: "Zanzibar", text: "Spice farms, Stone Town and white-sand beaches." },
    { name: "Mafia Island", text: "A quiet island with coral reefs for diving and snorkelling." },
    { name: "Pemba", text: "Green, hilly and far less visited, with strong diving." },
  ],
};

export const trekking = {
  id: "trekking",
  label: "Trekking",
  title: "Summits, ridges and long walks",
  intro: "Climb Africa's highest peak or walk between villages in the cool highlands.",
  cta: "Plan a trek",
  routes: [
    { name: "Kilimanjaro", text: "Africa's highest peak at 5,895 m, climbed by several routes." },
    { name: "Mount Meru", text: "Tanzania's second-highest mountain, a steep volcanic climb above Arusha." },
    { name: "Usambara Mountains", text: "Cool, green highlands with village-to-village walking in the north-east." },
  ],
};
