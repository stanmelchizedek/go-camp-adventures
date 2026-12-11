// Page copy that lives in src/data/*.ts, in the current language.
// German lives in src/data/de/<same file name>.ts and only needs the items that differ:
// anything missing there falls back to the English version.
import * as about from "../data/about";
import * as accommodationPage from "../data/accommodation-page";
import * as buildtrip from "../data/buildtrip";
import * as contact from "../data/contact";
import * as content from "../data/content";
import * as destinations from "../data/destinations";
import * as itineraries from "../data/itineraries";
import * as privacy from "../data/privacy";
import { defaultLang, type Lang } from "./config";

const overrides = import.meta.glob<Record<string, unknown>>("../data/*/*.ts", { eager: true });

function merge<T extends object>(base: T, name: string, lang: Lang): T {
  if (lang === defaultLang) return base;
  const override = overrides[`../data/${lang}/${name}.ts`];
  return override ? ({ ...base, ...override } as T) : base;
}

export const getAbout = (lang: Lang) => merge(about, "about", lang);
export const getContact = (lang: Lang) => merge(contact, "contact", lang);
export const getBuildTrip = (lang: Lang) => merge(buildtrip, "buildtrip", lang);
export const getContent = (lang: Lang) => merge(content, "content", lang);
export const getPrivacy = (lang: Lang) => merge(privacy, "privacy", lang);

export function getAccommodationPage(lang: Lang) {
  const c = merge(accommodationPage, "accommodation-page", lang);
  return { ...c, getStayStyle: (tier: string) => c.stayStyles.find((s) => s.tier === tier) };
}

export function getDestinationsCopy(lang: Lang) {
  const c = merge(destinations, "destinations", lang);
  return { ...c, getCategory: (id: string) => c.categories.find((x) => x.id === id)! };
}

export function getItinerariesCopy(lang: Lang) {
  const c = merge(itineraries, "itineraries", lang);
  return { ...c, getItineraryCategory: (id: string) => c.itineraryCategories.find((x) => x.id === id)! };
}
