// German copy for the Accommodation pages. Based on gocampadventures.com/de/accommodation-deutsch
// (the live page switches between "Sie" and "du" in the camping section; here it is "Sie" throughout).
import * as en from "../accommodation-page";

export const accommodationHero = {
  label: "Unterkünfte",
  title: "Lodges und Camps mit Bedacht ausgewählt",
  intro: [
    "Entdecken Sie eine sorgfältig zusammengestellte Auswahl an Safari-Lodges und Zeltcamps im Norden Tansanias. Wir wählen jede Lodge und jedes Camp mit Bedacht aus und achten darauf, dass sie den Geist der tansanischen Landschaft widerspiegeln und gleichzeitig einen Komfort bieten, der sich sowohl sinnvoll als auch authentisch anfühlt.",
    "Ganz gleich, ob Sie ein abenteuerliches Campingerlebnis oder einen komfortablen Aufenthalt in einer Luxuslodge suchen: Wir sorgen dafür, dass wir die perfekte Unterkunft für Ihre Wünsche und Bedürfnisse finden.",
  ],
};

export const stayStyles: en.StayStyle[] = [
  {
    ...en.stayStyles[0],
    label: "Luxus",
    title: "(Premium) Zeltcamps",
    features: ["Elegante Suiten", "Private Veranden", "Gourmetküche und Abende am Lagerfeuer", "Übernachten Sie innerhalb oder in der Umgebung des Nationalparks"],
  },
  {
    ...en.stayStyles[1],
    label: "Mittelklasse",
    title: "Standard-Lodges",
    features: ["Geräumige Zimmer mit eigenem Bad", "Restaurant- und Loungebereiche", "Hervorragende Aussichtspunkte zur Tierbeobachtung", "Gemütliche und einladende Atmosphäre"],
  },
  {
    ...en.stayStyles[2],
    label: "Budget",
    title: "Camping-Abenteuer in der Natur",
    features: ["Eigenes Zelt auf dem Campingplatz", "Übernachten Sie direkt im oder in der Nähe des Nationalparks", "Genießen Sie köstliche Mahlzeiten, zubereitet von Ihrem persönlichen Koch", "Lernen Sie andere Reisende kennen und genießen Sie atemberaubende Ausblicke"],
  },
];
