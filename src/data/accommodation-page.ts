// Copy for the Accommodation pages, taken from gocampadventures.com/accommodation.
import type { Img } from "../lib/types";
import type { TierId } from "./accommodations";

export const accommodationHero = {
  label: "Accommodation",
  title: "Lodges and camps chosen with care",
  intro: [
    "Discover a curated collection of safari lodges and tented camps across Northern Tanzania. We select every lodge and camp with care, ensuring it reflects the spirit of Tanzania's landscapes while providing a level of comfort that feels both meaningful and authentic.",
    "Whether you would like an adventurous camping experience or a comfortable stay at a luxury lodge, we ensure that we will find the perfect accommodation for your wishes and needs.",
  ],
};

export interface StayStyle {
  tier: TierId; // links the style to the Budget / Mid-range / Luxury pricing on trip pages
  label: string;
  title: string;
  features: string[];
  image?: Img;
}

// Same order as your live page. Your page doesn't use the words Budget / Mid-range / Luxury,
// so the matching below is an assumption: change `tier` if you see it differently.
export const stayStyles: StayStyle[] = [
  {
    tier: "luxury", label: "Luxury", title: "(Premium) Tented Camps",
    features: ["Elegant suites", "Private verandas", "Fine dining and campfire evenings", "Stay inside or around the National Park"],
    // image: { src: "/images/tented-camp.jpg", alt: "A premium tented camp" },
  },
  {
    tier: "mid", label: "Mid-range", title: "Standard Lodges",
    features: ["Spacious en-suite rooms", "Restaurant and lounge areas", "Great wildlife viewing locations", "Comfortable and welcoming atmosphere"],
    // image: { src: "/images/lodge.jpg", alt: "A standard lodge" },
  },
  {
    tier: "budget", label: "Budget", title: "Camping Adventure in Nature",
    features: ["Private tent on camping ground", "Stay inside or nearby the National Park", "Enjoy delicious meals from your private cook", "Meet other travellers and enjoy incredible views"],
    // image: { src: "/images/camping.jpg", alt: "A private tent on a camping ground" },
  },
];

export const getStayStyle = (tier: TierId) => stayStyles.find((s) => s.tier === tier);
