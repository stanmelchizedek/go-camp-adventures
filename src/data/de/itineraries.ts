// German copy for the Itineraries pages (headings and the placeholder trips).
// Real trips come from WordPress; a German version is a second entry there.
import * as en from "../itineraries";

export const itinerariesHero = {
  label: "Reiserouten",
  title: "Liebevoll gestaltete Reiserouten für jeden Reisenden",
  intro:
    "Wählen Sie eine Reise so, wie sie ist, oder nutzen Sie sie als Ausgangspunkt. Jede Reiseroute lässt sich an Ihre Termine, Ihr Tempo und Ihr Budget anpassen.",
};

export const itineraryCategories: typeof en.itineraryCategories = [
  { id: "safari", label: "Safari", title: "Safarireisen", intro: "Pirschfahrten und Buschcamps mit lokalen Guides." },
  { id: "trekking", label: "Trekking", title: "Trekkingreisen", intro: "Gipfel, Grate und lange Wanderungen." },
  { id: "beach", label: "Strand", title: "Strandurlaub", intro: "Entspannte Tage am Indischen Ozean." },
  { id: "culture", label: "Kultur", title: "Kulturreisen", intro: "Homestays, Märkte und Musik." },
];

const text: Record<string, Partial<en.Itinerary>> = {
  "serengeti-migration-camps": {
    title: "Serengeti: Camps der Großen Migration",
    blurb: "Eine Woche den Herden durch die Serengeti folgen und in Camps nah an der Tierwelt übernachten.",
    summary: "Eine Woche rund um die Serengeti, mit Pirschfahrten an jedem Tag und Nächten in Camps statt in großen Lodges.",
    highlights: ["Pirschfahrten durch die Serengeti", "Nächte in Camps nah an der Tierwelt", "Ein lokaler Guide während der gesamten Reise"],
  },
  "kilimanjaro-lemosho-route": {
    title: "Kilimandscharo, Lemosho-Route",
    blurb: "Afrikas höchster Berg, in Ruhe bestiegen über die Lemosho-Route.",
    summary: "Eine gleichmäßige, gut getaktete Besteigung des Kilimandscharo mit lokalen Guides, die den Berg kennen.",
    highlights: ["Der Gipfel des Kilimandscharo", "Wald, Heide und alpine Wüste", "Lokale Guides und Träger"],
  },
  "zanzibar-slow-beach-week": {
    title: "Sansibar: eine entspannte Strandwoche",
    blurb: "Fünf unaufgeregte Tage an den Stränden Sansibars, mit Stone Town und einer Gewürzfarm nebenbei.",
    summary: "Eine entspannte Küstenwoche mit Zeit zum Schwimmen, Schnorcheln und Bummeln, ohne Hetze zwischen den Stationen.",
    highlights: ["Strandzeit am Indischen Ozean", "Die Altstadtgassen von Stone Town", "Ein Besuch auf einer Gewürzfarm"],
  },
  "maasai-homestay-and-walking": {
    title: "Massai-Homestay und Wanderungen",
    blurb: "Vier Tage wandern und bei einer Massai-Familie wohnen.",
    summary: "Eine langsamere Art zu reisen: Wanderungen durch die Landschaft und Abende mit Ihren Gastgebern.",
    highlights: ["Ein Homestay bei einer einheimischen Familie", "Geführte Wanderungen", "Mahlzeiten und Geschichten mit Ihren Gastgebern"],
  },
  "ngorongoro-and-tarangire": {
    title: "Ngorongoro und Tarangire",
    blurb: "Eine kürzere Safari mit dem Kraterboden sowie Tarangires Elefanten und Baobabs.",
    summary: "Fünf Tage, die zu Safari-Neulingen passen, mit viel Zeit in zwei sehr unterschiedlichen Parks.",
    highlights: ["Ein Tag auf dem Boden des Ngorongoro-Kraters", "Elefanten und Baobabs im Tarangire", "Ein lokaler Guide während der gesamten Reise"],
  },
  "usambara-mountain-trek": {
    title: "Trekking in den Usambara-Bergen",
    blurb: "Vier Tage Wandern von Dorf zu Dorf im kühlen Usambara-Hochland.",
    summary: "Ein sanfteres Trekking für alle, die Wege und Ausblicke Gipfeln vorziehen.",
    highlights: ["Wandern von Dorf zu Dorf", "Kühle, grüne Hochländer", "Ausblicke über die Ebenen"],
  },
  "mafia-island-dhow-and-dive": {
    title: "Mafia-Insel: Dhow und Tauchen",
    blurb: "Sechs ruhige Tage mit Tauchen, Schnorcheln und Dhow-Ausflügen rund um die Mafia-Insel.",
    summary: "Eine Küstenreise für alle, die klares Wasser und ruhige Strände statt Menschenmassen wollen.",
    highlights: ["Tauchen und Schnorcheln an den Riffen", "Ein Dhow-Ausflug", "Ruhige, entspannte Strände"],
  },
  "stone-town-food-and-history": {
    title: "Stone Town: Essen und Geschichte",
    blurb: "Drei Tage essen und spazieren durch Stone Town.",
    summary: "Eine kurze Städtereise rund um Essen, Märkte und die Geschichte der Altstadt von Sansibar.",
    highlights: ["Geführte Spaziergänge durch Stone Town", "Stopps an Märkten und Essensständen", "Lokale Geschichten und Geschichte"],
  },
};

export const itineraries: en.Itinerary[] = en.itineraries.map((t) => ({
  ...t,
  priceNote: t.priceNote ? "pro Person" : undefined,
  groupSize: t.groupSize?.startsWith("[") ? "[Ergänzen: Maximale Gruppengröße]" : t.groupSize,
  ...text[t.slug],
}));
