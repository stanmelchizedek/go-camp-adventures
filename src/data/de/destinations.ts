// German copy for the Destinations pages (headings, section intros and the placeholder destinations).
// Real destinations come from WordPress; a German version is a second entry there (see WORDPRESS-START-HERE.md).
import * as en from "../destinations";

export const destinationsHero = {
  label: "Reiseziele",
  title: "Wohin wir Sie führen",
  intro:
    "Von den Ebenen der Serengeti über die Strände Sansibars bis zu den Hängen des Kilimandscharo: Tansania bietet mehr als eine Art von Reise. Wählen Sie einen Ort, um zu sehen, was er zu bieten hat.",
};

export const categories: typeof en.categories = [
  { id: "safari", label: "Safari", title: "Nationalparks und Wildschutzgebiete", intro: "Pirschfahrten mit lokalen Guides, vom berühmten Nordkreis bis zum ruhigeren Süden." },
  { id: "beach", label: "Strand", title: "Entspannte Tage am Indischen Ozean", intro: "Beenden Sie eine Safari an der Küste oder bauen Sie eine Reise darum herum." },
  { id: "trekking", label: "Trekking", title: "Gipfel, Grate und lange Wanderungen", intro: "Besteigen Sie Afrikas höchsten Berg oder wandern Sie von Dorf zu Dorf im kühlen Hochland." },
];

const dryJunOct = "In der Trockenzeit, etwa von Juni bis Oktober";
const todo = "[Ergänzen: Beste Reisezeit.]";
const kiliTime = "In den trockeneren Monaten, etwa von Januar bis März und von Juni bis Oktober.";

const text: Record<string, Partial<en.Destination>> = {
  serengeti: {
    tagline: "Nördlicher Circuit",
    blurb: "Endlose Ebenen und die Große Migration, mit Raubkatzen das ganze Jahr über.",
    summary: "Tansanias berühmtester Nationalpark, Heimat riesiger Herden und der Raubtiere, die ihnen folgen. Die offenen Ebenen machen Pirschfahrten besonders lohnend.",
    highlights: ["Migrationsherden, die dem Regen folgen", "Löwen-, Leoparden- und Geparden-Land", "Pirschfahrten über offene Ebenen"],
    bestTime: "Die Tierbeobachtung ist das ganze Jahr über gut. Die Migration zieht im Lauf des Jahres durch den Park, daher hängen die besten Monate davon ab, wo Sie die Herden sehen möchten.",
  },
  "ngorongoro-crater": {
    name: "Ngorongoro-Krater",
    tagline: "Nördlicher Circuit",
    blurb: "Eine Vulkancaldera, deren Boden eine dichte Konzentration an Wildtieren beherbergt.",
    summary: "Ein riesiger Vulkankrater in einem UNESCO-Schutzgebiet. Sein Boden ist leicht zu erkunden und voller Wildtiere.",
    highlights: ["Wildtiere auf dem Kraterboden", "Eine seltene Chance, Spitzmaulnashörner zu sehen", "Spektakuläre Ausblicke vom Kraterrand"],
    bestTime: "Tierbeobachtung ist das ganze Jahr über möglich. In der Trockenzeit sind die Wege besser befahrbar und die Sicht ist freier.",
  },
  tarangire: {
    tagline: "Nördlicher Circuit",
    blurb: "Große Elefantenherden, Baobab-Bäume und mehr als 550 Vogelarten.",
    summary: "Ein ruhigerer Park als die Serengeti, bekannt für Elefanten, Baobab-Bäume und eine reiche Vogelwelt.",
    highlights: ["Große Elefantenherden", "Landschaft mit Baobab-Bäumen", "Mehr als 550 Vogelarten"],
    bestTime: `${dryJunOct} zieht der Tarangire-Fluss die Tiere an.`,
  },
  "lake-manyara": {
    name: "Manyara-See",
    tagline: "Nördlicher Circuit",
    blurb: "Ein kompakter Park am Fuß der Grabenbruch-Steilwand, bekannt für baumkletternde Löwen.",
    summary: "Ein kleiner, aber abwechslungsreicher Park zwischen Wald, See und Steilwand, leicht mit seinen Nachbarn zu kombinieren.",
    highlights: ["Baumkletternde Löwen", "Die Steilwand des Grabenbruchs als Kulisse", "Reiche Vogelwelt"],
    bestTime: todo,
  },
  nyerere: {
    tagline: "Südlicher Circuit",
    blurb: "Bootssafaris auf dem Rufiji und ein wilder, wenig besuchter Süden.",
    summary: "Ein riesiger Park im Süden, in dem Sie Wildtiere sowohl vom Boot als auch vom Fahrzeug aus sehen können, mit deutlich weniger Besuchern.",
    highlights: ["Bootssafaris auf dem Rufiji", "Fußsafaris", "Deutlich weniger Fahrzeuge als im Norden"],
    bestTime: `${dryJunOct}, wenn sich die Tiere am Fluss sammeln.`,
  },
  ruaha: {
    tagline: "Südlicher Circuit",
    blurb: "Abgelegenes, raues Land mit Elefanten, Löwen und Leoparden, fernab der Massen.",
    summary: "Wild, abgelegen und ruhig: Ruaha belohnt Reisende, die Weite und echte Wildnis suchen.",
    highlights: ["Große Elefanten- und Löwenbestände", "Raue Landschaft mit Baobabs und Flussbetten", "Abgelegen und ruhig"],
    bestTime: `${dryJunOct}, wenn sich die Tierwelt am Great Ruaha River konzentriert.`,
  },
  zanzibar: {
    name: "Sansibar",
    tagline: "Gewürzinsel",
    blurb: "Gewürzfarmen, Stone Town und weiße Sandstrände.",
    summary: "Eine Insel, die Geschichte, Gewürzfarmen und Strände verbindet und sich gut mit Safari-Tagen kombinieren lässt.",
    highlights: ["Die Altstadtgassen und Märkte von Stone Town", "Besuche auf Gewürzfarmen", "Weiße Sandstrände"],
    bestTime: "In den trockeneren Monaten, etwa von Juni bis Oktober und von Dezember bis Februar.",
  },
  "mafia-island": {
    name: "Mafia-Insel",
    tagline: "Ruhige Riffe",
    blurb: "Eine ruhige Insel mit Korallenriffen zum Tauchen und Schnorcheln.",
    summary: "Eine entspannte Insel mit Meeresschutzgebiet und klarem Wasser, für alle, die die Küste ohne Menschenmassen genießen möchten.",
    highlights: ["Korallenriffe zum Tauchen und Schnorcheln", "Ruhige, entspannte Strände", "Ein geschützter Meerespark"],
    bestTime: todo,
  },
  pemba: {
    tagline: "Grün und abgelegen",
    blurb: "Grün, hügelig und deutlich weniger besucht, mit hervorragenden Tauchplätzen.",
    summary: "Sansibars ruhigere Nachbarin, mit grünem Hinterland und einigen der besten Tauchplätze der Region.",
    highlights: ["Hervorragendes Tauchen und Schnorcheln", "Ein grünes, hügeliges Hinterland", "Deutlich weniger Besucher als auf Sansibar"],
    bestTime: todo,
  },
  kilimanjaro: {
    name: "Kilimandscharo",
    tagline: "Afrikas höchster Berg",
    blurb: "Afrikas höchster Berg mit 5.895 m, über mehrere Routen zu besteigen.",
    summary: "Eine Besteigung für die Bucket List, durch Wald, Heide und alpine Wüste bis zum Gipfel. Route und Tempo sind entscheidend, deshalb helfen wir Ihnen bei der Wahl.",
    highlights: ["Afrikas höchster Berg mit 5.895 m", "Mehrere Routen unterschiedlicher Länge", "Klimazonen vom Wald bis zum Eis"],
    bestTime: kiliTime,
  },
  "mount-meru": {
    tagline: "Über Arusha",
    blurb: "Tansanias zweithöchster Berg, ein steiler Vulkanaufstieg über Arusha.",
    summary: "Ein lohnender Aufstieg, der in einem Nationalpark beginnt und oft als Vorbereitung auf den Kilimandscharo genutzt wird.",
    highlights: ["Ein steiler Vulkanaufstieg über Arusha", "Wildtiere auf dem Weg nach oben", "Gute Vorbereitung auf den Kilimandscharo"],
    bestTime: kiliTime,
  },
  "usambara-mountains": {
    name: "Usambara-Berge",
    tagline: "Wandern im Hochland",
    blurb: "Kühle, grüne Hochländer mit Wanderungen von Dorf zu Dorf im Nordosten.",
    summary: "Sanftes Wandern zwischen Dörfern in kühlen, grünen Hügeln, ideal, wenn Sie Wege Gipfeln vorziehen.",
    highlights: ["Kühle, grüne Hochländer", "Wanderungen von Dorf zu Dorf", "Ausblicke über die Ebenen"],
    bestTime: todo,
  },
};

export const destinations: en.Destination[] = en.destinations.map((d) => ({ ...d, ...text[d.slug] }));
