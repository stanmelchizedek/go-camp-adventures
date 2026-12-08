// src/i18n/content/de.ts
// German translation. Shapes mirror src/i18n/content/en.ts.

export const stats = [
  { label: "Jahre Erfahrung", value: "10+" },
  { label: "Geplante Reisen", value: "120+" },
  { label: "Zufriedene Kunden", value: "1.000+" },
  { label: "Reiseziele", value: "15+" },
];

export const tripFilters = [
  { label: "Alle Reisen", value: "all" },
  { label: "Safari", value: "safari" },
  { label: "Trekking", value: "trekking" },
  { label: "Strand", value: "beach" },
  { label: "Kultur", value: "culture" },
];

export const trips = [
  {
    title: "Serengeti-Migrationssafari",
    category: "safari",
    type: "Safari",
    days: 7,
    price: "US$2.950",
    href: "#",
    description:
      "Erleben Sie die große Migration in der Serengeti – ein unvergessliches Naturschauspiel mit unseren erfahrenen Guides.",
  },
  {
    title: "Kilimandscharo-Besteigung – Machame-Route",
    category: "trekking",
    type: "Trekking",
    days: 8,
    price: "US$2.150",
    href: "#",
    description:
      "Erklimmen Sie den höchsten Berg Afrikas auf der landschaftlich schönsten Route – inklusive vollständiger Akklimatisierung.",
  },
  {
    title: "Sansibar-Strandurlaub",
    category: "beach",
    type: "Strand",
    days: 5,
    price: "US$1.490",
    href: "#",
    description:
      "Entspannen Sie an den weißen Sandstränden Sansibars und tauchen Sie ein in die Geschichte der Gewürzinsel.",
  },
  {
    title: "Maasai-Kulturreise",
    category: "culture",
    type: "Kultur",
    days: 4,
    price: "US$980",
    href: "#",
    description:
      "Lernen Sie die Maasai-Kultur kennen und übernachten Sie in einem traditionellen Dorf in der Nähe des Ngorongoro-Kraters.",
  },
];

export const destinations = [
  {
    name: "Serengeti-Nationalpark",
    region: "Tansania",
    image: "/images/serengeti.jpg",
    description:
      "Heimat der großen Migration und einer der bekanntesten Nationalparks der Welt.",
    href: "#",
  },
  {
    name: "Ngorongoro-Krater",
    region: "Tansania",
    image: "/images/ngorongoro.jpg",
    description:
      "Ein atemberaubender Vulkankrater mit einer außergewöhnlichen Tierwelt.",
    href: "#",
  },
  {
    name: "Sansibar",
    region: "Tansania",
    image: "/images/zanzibar.jpg",
    description:
      "Tropische Insel mit Traumstränden und reicher Geschichte.",
    href: "#",
  },
  {
    name: "Kilimandscharo",
    region: "Tansania",
    image: "/images/kilimanjaro.jpg",
    description:
      "Der höchste Berg Afrikas – ein Ziel für Abenteurer aus aller Welt.",
    href: "#",
  },
];

export const testimonials = [
  {
    name: "Anna Müller",
    country: "Deutschland",
    rating: 5,
    text: "Eine fantastische Reise! Die Guides waren unglaublich freundlich und wussten alles über die Tiere. Gerne wieder!",
  },
  {
    name: "Thomas Schmidt",
    country: "Österreich",
    rating: 5,
    text: "Die Kilimandscharo-Besteigung war ein einmaliges Erlebnis. Das Team hat uns sicher auf den Gipfel gebracht.",
  },
  {
    name: "Lisa Weber",
    country: "Schweiz",
    rating: 5,
    text: "Sansibar war ein Traum! Perfekt organisierte Reise mit viel Zeit zum Entspannen.",
  },
];

export const faqs = [
  {
    question: "Wann ist die beste Reisezeit für eine Safari in Tansania?",
    answer:
      "Die Trockenzeit von Juni bis Oktober ist ideal für Pirschfahrten, da die Tiere sich dann an Wasserstellen konzentrieren.",
  },
  {
    question: "Welche Impfungen brauche ich für Tansania?",
    answer:
      "Gelbfieber und Malariaprophylaxe werden empfohlen. Bitte konsultieren Sie vor der Reise einen Tropenarzt.",
  },
  {
    question: "Sind Ihre Reisen für Familien geeignet?",
    answer:
      "Ja, wir bieten familienfreundliche Safaris mit kinderfreundlichen Unterkünften und kürzeren Fahrtzeiten.",
  },
  {
    question: "Wie groß sind die Reisegruppen?",
    answer:
      "Unsere Gruppen umfassen in der Regel 2–8 Personen, damit ein persönliches Erlebnis gewährleistet ist.",
  },
];

export const posts = [
  {
    title: "Die große Migration – ein Naturschauspiel",
    date: "2025-06-15",
    excerpt:
      "Jedes Jahr wandern über zwei Millionen Tiere durch die Serengeti – ein Spektakel, das Sie nicht verpassen sollten.",
    href: "/de/blog/grosse-migration",
  },
  {
    title: "10 Tipps für Ihre erste Safari",
    date: "2025-05-02",
    excerpt:
      "Von der richtigen Kleidung bis zur Kameraeinstellung – so wird Ihre erste Safari unvergesslich.",
    href: "/de/blog/safari-tipps",
  },
  {
    title: "Kilimandscharo: Route, Kosten, Vorbereitung",
    date: "2025-04-10",
    excerpt:
      "Alles, was Sie vor der Besteigung des höchsten Bergs Afrikas wissen müssen.",
    href: "/de/blog/kilimandscharo-guide",
  },
];

export const footerColumns = [
  {
    title: "Unternehmen",
    links: [
      { label: "Über uns", href: "/de/about-us" },
      { label: "Kontakt", href: "/de/contact" },
      { label: "Reisen", href: "/de/tours" },
    ],
  },
  {
    title: "Ressourcen",
    links: [
      { label: "FAQ", href: "/de/faq" },
      { label: "Blog", href: "/de/blog" },
      { label: "Reiseziele", href: "/de/destinations" },
    ],
  },
  {
    title: "Rechtliches",
    links: [
      { label: "Impressum", href: "/de/imprint" },
      { label: "Datenschutz", href: "/de/privacy" },
      { label: "AGB", href: "/de/terms" },
    ],
  },
];

export const nav = [
  { label: "Startseite", href: "/de" },
  { label: "Reisen", href: "/de/tours" },
  { label: "Reiseziele", href: "/de/destinations" },
  { label: "Über uns", href: "/de/about-us" },
  { label: "Kontakt", href: "/de/contact" },
];

export const cta = {
  heading: "Ihr nächstes Abenteuer wartet",
  subtitle:
    "Planen Sie mit uns die Reise Ihres Lebens – maßgeschneidert und unvergesslich.",
  buttonLabel: "Jetzt anfragen",
  buttonHref: "/de/contact",
};