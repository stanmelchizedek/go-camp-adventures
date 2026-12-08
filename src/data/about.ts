// Copy for the About page, taken from gocampadventures.com/about-us.
// [Bracketed] text is placeholder: replace with real content.

export const aboutHero = {
  label: "About us",
  title: "A family-run safari company based in Arusha, Tanzania",
  intro:
    "We are a small team of Tanzanians and Germans who deeply care about cultural exchange, and we want to share our love for Tanzania and its wildlife with you.",
    image: "https://images.unsplash.com/photo-1627394678482-833a3d8d10f5?q=80&w=2354&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    imageAlt: "Elephant in Tarangire National Park, Tanzania",
};

export const facts = [
  { label: "Based in", value: "Arusha, Tanzania" },
  { label: "Our team", value: "Tanzanians and Germans" },
  { label: "Languages we guide in", value: "German, English, French" },
  { label: "Founder in the safari industry since", value: "2016" },
];

export const story = {
  label: "Who we are",
  title: "Family-run, rooted in Arusha",
  paragraphs: [
    "Go Camp Adventures is a family-run company. Our team brings Tanzanian and German perspectives together, so you get local knowledge and the option of German-speaking safaris and tours.",
    "[Add: how the company started, in your own words.]",
  ],
};

export const vision = {
  label: "Vision",
  statement:
    "Authentic safari journeys that connect you with wildlife, culture and the raw beauty of nature.",
  paragraphs: [
    "We honour our responsibility to protect this land for generations to come. Our vision is to craft sustainable, unforgettable experiences where adventure meets meaning.",
    "Through our safaris, we foster genuine connection, cultural understanding, and a lasting bond with Tanzania's landscapes, wildlife and people.",
  ],
};

export const values = {
  label: "What we care about",
  title: "Three things we protect on every trip",
  items: [
    { title: "Wildlife", text: "[Add: how you keep wildlife viewing respectful.]" },
    { title: "Culture", text: "Cultural exchange sits at the heart of how we work, between our team, our guides and you." },
    { title: "The land", text: "We honour our responsibility to protect Tanzania's landscapes for generations to come." },
  ],
};

export const contacts = {
  label: "Go Camp Adventures",
  title: "Your contact persons",
  people: [
    {
      role: "Founder and director",
      name: "Jaffary Mhina",
      bio: "Lives between Tanzania and Germany and knows both countries and cultures well, which lets him offer German-speaking safaris and tours. He has worked in the safari industry since 2016, from guiding to management and quality control. His passion for wildlife and cultural exchange inspired Go Camp Adventures.",
    },
    {
      role: "Coordinator, your first point of contact",
      name: "Lisa Wrede",
      bio: "Her skills in multicultural understanding, and her German, English and French, let her guide you from the first email all the way through to your safari journey.",
    },
  ],
};

export const languageTip = {
  label: "Tip",
  text: "Want a guide who speaks a language other than English or German? Let us know and we will try to accommodate your request.",
  cta: "Tell us your language",
};

export const steps = {
  label: "How planning works",
  title: "From first email to first game drive",
  items: [
    { title: "Get in touch", text: "Send us your dates, interests and a rough budget." },
    { title: "First route", text: "[Add: how quickly you reply and what you send back.]" },
    { title: "Fine-tune with Lisa", text: "Lisa guides you from the first email to the day you travel." },
    { title: "Travel with a local guide", text: "[Add: arrival, pick-up and guide languages.]" },
  ],
};

export const reviews = {
  label: "Guest reviews",
  title: "What guests say",
  items: [
    { quote: "[Guest quote.]", name: "[Name]", trip: "[Trip]" },
    { quote: "[Guest quote.]", name: "[Name]", trip: "[Trip]" },
    { quote: "[Guest quote.]", name: "[Name]", trip: "[Trip]" },
  ],
};

export const contactPanel = {
  label: "Get in touch",
  title: "Do you have any questions? Contact us!",
  phone: "01758132276", // consider the international format, e.g. +49 ...
  email: "info.gocampadventures@gmail.com",
  location: "Arusha, Tanzania",
  formHref: "/contact-us",
};
