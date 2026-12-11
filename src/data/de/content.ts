// German copy for the homepage and footer. Anything not listed here (links, images, prices) comes from the English file.
import * as en from "../content";

export const stats = [
  { label: "Jahre Erfahrung", value: "10+" },
  { label: "Geplante Reisen", value: "120+" },
  { label: "Zufriedene Gäste", value: "10+" },
];

export const tripFilters = [
  { label: "Alle Reisen", value: "all" },
  { label: "Safari", value: "safari" },
  { label: "Trekking", value: "trekking" },
  { label: "Strand", value: "beach" },
  { label: "Kultur", value: "culture" },
];

const tripText: Record<string, string> = {
  "Serengeti migration camps": "Serengeti: Camps der Großen Migration",
  "Kilimanjaro, Lemosho route": "Kilimandscharo, Lemosho-Route",
  "Zanzibar slow beach week": "Sansibar: eine entspannte Strandwoche",
  "Maasai homestay and walking": "Massai-Homestay und Wanderungen",
  "Ngorongoro and Tarangire": "Ngorongoro und Tarangire",
  "Usambara mountain trek": "Trekking in den Usambara-Bergen",
  "Mafia Island dhow and dive": "Mafia-Insel: Dhow und Tauchen",
  "Stone Town food and history": "Stone Town: Essen und Geschichte",
};
const typeText: Record<string, string> = { Safari: "Safari", Trekking: "Trekking", Beach: "Strand", Culture: "Kultur" };

export const trips = en.trips.map((t) => ({ ...t, title: tripText[t.title] ?? t.title, type: typeText[t.type] ?? t.type }));

const destText: Record<string, { name?: string; note: string }> = {
  Serengeti: { note: "Weite Ebenen und die Große Migration" },
  "Ngorongoro Crater": { name: "Ngorongoro-Krater", note: "Ein Vulkankessel voller Wildtiere" },
  Tarangire: { note: "Elefanten und Baobab-Land" },
  Zanzibar: { name: "Sansibar", note: "Gewürzmärkte und warmes Wasser" },
  Kilimanjaro: { name: "Kilimandscharo", note: "Afrikas höchster Gipfel, zu Fuß" },
  Ruaha: { note: "Abgelegen, rau und ruhig" },
  "Lake Manyara": { name: "Manyara-See", note: "Baumkletternde Löwen und Flamingos" },
};
export const destinations = en.destinations.map((d) => ({ ...d, ...destText[d.name] }));

export const travelStyles = [
  { name: "Safaris", note: "Pirschfahrten und Buschcamps" },
  { name: "Trekking", note: "Gipfel, Grate und lange Wanderungen" },
  { name: "Strandurlaub", note: "Entspannte Tage am Indischen Ozean" },
  { name: "Kultur", note: "Homestays, Märkte und Musik" },
  { name: "Individuelle Reisen", note: "Sagen Sie uns, was Ihnen vorschwebt" },
];

const guestText: { quote: string; trip: string }[] = [
  { quote: "Zu acht, mit zwei Guides, und nicht ein einziges Mal fühlten wir uns wie eine Reisegruppe. Wir verbrachten eine Stunde bei einem Löwenrudel, und niemand drängte.", trip: "Serengeti in sieben Tagen" },
  { quote: "Ich bin allein gereist und war nervös. Am zweiten Tag hatte ich aufgehört, daran zu denken.", trip: "Kilimandscharo, Lemosho-Route" },
  { quote: "Sie haben unsere Route zweimal an die Mittagsschläfchen der Kinder angepasst und es nie wie einen Gefallen wirken lassen.", trip: "Sansibar und Tarangire" },
  { quote: "Unser Guide ist zehn Minuten von dem Dorf entfernt aufgewachsen, in dem wir übernachtet haben. Das hat den Unterschied gemacht.", trip: "Massai-Homestay und Wanderungen" },
  { quote: "Ein echter Mensch hat vor der Buchung jede Frage beantwortet, auch die albernen.", trip: "Ngorongoro und Tarangire" },
];
export const testimonials = en.testimonials.map((t, i) => ({ ...t, ...guestText[i] }));

export const faqs = [
  { q: "Wie groß sind die Gruppen?", a: "Die meisten Abreisen finden mit 8 bis 12 Gästen statt. Das Maximum steht immer auf der Reiseseite, und wir überschreiten es nie." },
  { q: "Was ist im Preis enthalten?", a: "Unterkunft, Mahlzeiten, Parkgebühren, Transport vor Ort und Ihr lokaler Guide sind inbegriffen. Flüge und Reiseversicherung nicht. Auf jeder Reiseseite steht genau, was enthalten ist und was nicht." },
  { q: "Kann ich allein reisen?", a: "Ja. Die meisten Gruppenabreisen haben auch Alleinreisende dabei. Sagen Sie uns Ihre Wünsche, und wir erklären Ihnen die Möglichkeiten für Zimmerteilung und Einzelzimmer bei der gewählten Reise." },
  { q: "Wie fit muss ich sein?", a: "Auf jeder Reiseseite finden Sie eine Aktivitätsstufe und die übliche Geh- oder Fahrzeit pro Tag. Wenn Sie unsicher sind, sagen Sie uns, was Sie sonst so machen, und wir empfehlen Ihnen die passende Reise." },
  { q: "Was passiert, wenn ich stornieren muss?", a: "Die Stornobedingungen hängen von Reise und Saison ab und werden vor der Zahlung angezeigt. Wir empfehlen eine Reiseversicherung, die auch Stornierungen abdeckt." },
  { q: "Können Sie eine private Reise planen?", a: "Ja. Schicken Sie uns eine grobe Idee, Termine und ein Budget. Ein Reisedesigner antwortet innerhalb eines Werktags mit einer ersten Route und einem Festpreis." },
];

const postText: { title: string; excerpt: string; dateLabel: string }[] = [
  { title: "Wann reisen? Ein Monat-für-Monat-Leitfaden für die Serengeti", excerpt: "Wo die Herden sind, wann der Regen kommt und welche Monate am ruhigsten sind.", dateLabel: "12. Nov. 2026" },
  { title: "Was Sie für eine Woche im Buschcamp einpacken sollten", excerpt: "Eine kurze Liste, die in eine weiche Tasche passt, und ein paar Dinge, die Sie zu Hause lassen können.", dateLabel: "21. Okt. 2026" },
  { title: "Die richtige Kilimandscharo-Route wählen", excerpt: "Sieben Routen, unterschiedlich viel Betrieb und unterschiedliche Chancen, den Gipfel zu erreichen.", dateLabel: "30. Sep. 2026" },
];
export const posts = en.posts.map((p, i) => ({ ...p, ...postText[i] }));

export const footerColumns = [
  { title: "Reisen", links: ["Safaris", "Trekking", "Strandurlaub", "Kultur", "Individuelle Reisen"] },
  { title: "Unternehmen", links: ["Über uns", "Warum wir", "Stimmen unserer Gäste", "Blog"] },
  { title: "Hilfe", links: ["Häufige Fragen", "Buchungsbedingungen", "Reiseversicherung", "Kontakt"] },
  { title: "Planen", links: ["Reise zusammenstellen", "Reisen ansehen", "Reiseziele", "Newsletter"] },
];
