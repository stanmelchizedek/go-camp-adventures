// German copy for the About page. Based on gocampadventures.com/de/about-us-deutsch.
// [In Klammern] steht Platzhaltertext.
import * as en from "../about";

export const aboutHero = {
  ...en.aboutHero,
  label: "Über uns",
  title: "Ein familiengeführtes Safari-Unternehmen mit Sitz in Arusha, Tansania",
  intro:
    "Wir sind ein kleines Team aus Tansaniern und Deutschen, denen der kulturelle Austausch sehr am Herzen liegt, und wir möchten unsere Liebe zu Tansania und seiner Tierwelt mit Ihnen teilen.",
  imageAlt: "Elefant im Tarangire-Nationalpark, Tansania",
};

export const facts = [
  { label: "Sitz in", value: "Arusha, Tansania" },
  { label: "Unser Team", value: "Tansanier und Deutsche" },
  { label: "Wir führen Safaris auf", value: "Deutsch, Englisch, Französisch" },
  { label: "Gründer in der Safari-Branche seit", value: "2016" },
];

export const story = {
  label: "Wer wir sind",
  title: "Familiengeführt, in Arusha verwurzelt",
  paragraphs: [
    "Go Camp Adventures ist ein familiengeführtes Unternehmen. Unser Team vereint tansanische und deutsche Perspektiven, sodass Sie lokales Wissen und die Möglichkeit deutschsprachiger Safaris und Touren erhalten.",
    "[Ergänzen: Wie das Unternehmen entstanden ist, in Ihren eigenen Worten.]",
  ],
};

export const vision = {
  label: "Vision",
  statement:
    "Authentische Safarireisen, die Sie mit Tierwelt, Kultur und der unberührten Schönheit der Natur verbinden.",
  paragraphs: [
    "Wir stehen zu unserer Verantwortung, dieses Land für künftige Generationen zu schützen. Unsere Vision ist es, nachhaltige, unvergessliche Erlebnisse zu schaffen, bei denen Abenteuer und Bedeutung aufeinandertreffen.",
    "Durch unsere Safaris fördern wir echte Begegnungen, kulturelles Verständnis und eine bleibende Verbundenheit mit den Landschaften, der Tierwelt und den Menschen Tansanias.",
  ],
};

export const values = {
  label: "Was uns wichtig ist",
  title: "Drei Dinge, die wir auf jeder Reise schützen",
  items: [
    { title: "Tierwelt", text: "[Ergänzen: Wie Sie eine respektvolle Tierbeobachtung sicherstellen.]" },
    { title: "Kultur", text: "Der kulturelle Austausch steht im Mittelpunkt unserer Arbeit, zwischen unserem Team, unseren Guides und Ihnen." },
    { title: "Das Land", text: "Wir stehen zu unserer Verantwortung, Tansanias Landschaften für künftige Generationen zu schützen." },
  ],
};

export const contacts = {
  label: "Go Camp Adventures",
  title: "Ihre Kontaktpersonen",
  people: [
    {
      role: "Gründer und Geschäftsführer",
      name: "Jaffary Mhina",
      bio: "Lebt zwischen Tansania und Deutschland und kennt beide Länder und Kulturen wie seine Westentasche. Dadurch kann er deutschsprachige Safaris und Touren anbieten. Er ist seit 2016 in der Safari-Branche tätig, von der Reiseleitung bis zu Management und Qualitätskontrolle. Seine Leidenschaft für Wildtiere und den kulturellen Austausch inspirierte ihn zur Gründung von Go Camp Adventures.",
    },
    {
      role: "Koordinatorin, Ihre erste Ansprechpartnerin",
      name: "Lisa Wrede",
      bio: "Dank ihres multikulturellen Verständnisses sowie ihrer sozialen und sprachlichen Kompetenzen (Deutsch, Englisch, Französisch) begleitet sie Sie von der ersten E-Mail bis zu Ihrer Safari-Reise.",
    },
  ],
};

export const languageTip = {
  ...en.languageTip,
  label: "Tipp",
  text: "Wenn Sie einen Guide wünschen, der eine andere Sprache als Englisch oder Deutsch spricht, teilen Sie uns dies bitte mit; wir werden versuchen, Ihrem Wunsch nachzukommen.",
  cta: "Sagen Sie uns Ihre Sprache",
};

export const steps = {
  label: "So läuft die Planung",
  title: "Von der ersten E-Mail bis zur ersten Pirschfahrt",
  items: [
    { title: "Kontakt aufnehmen", text: "Schicken Sie uns Ihre Termine, Interessen und ein grobes Budget." },
    { title: "Erste Route", text: "[Ergänzen: Wie schnell Sie antworten und was Sie zurückschicken.]" },
    { title: "Feinabstimmung mit Lisa", text: "Lisa begleitet Sie von der ersten E-Mail bis zum Reisetag." },
    { title: "Reisen mit einem lokalen Guide", text: "[Ergänzen: Ankunft, Abholung und Sprachen der Guides.]" },
  ],
};

export const reviews = {
  label: "Gästebewertungen",
  title: "Was unsere Gäste sagen",
  items: [
    { quote: "[Gästezitat.]", name: "[Name]", trip: "[Reise]" },
    { quote: "[Gästezitat.]", name: "[Name]", trip: "[Reise]" },
    { quote: "[Gästezitat.]", name: "[Name]", trip: "[Reise]" },
  ],
};

export const contactPanel = {
  ...en.contactPanel,
  label: "Kontakt aufnehmen",
  title: "Haben Sie Fragen? Sprechen Sie uns an!",
  location: "Arusha, Tansania",
};
