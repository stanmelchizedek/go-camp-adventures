// Languages the site speaks. To add one (for example Dutch):
//   1. add its code to `locales` and a name to `localeNames` below
//   2. add the same code to `i18n.locales` in astro.config.mjs
//   3. create src/i18n/ui/<code>.ts (UI words) and src/data/<code>/*.ts (page copy)
export const locales = ["en", "de"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "en";

export const localeNames: Record<Lang, string> = { en: "English", de: "Deutsch" };

export const isLang = (value: string | undefined): value is Lang =>
  !!value && (locales as readonly string[]).includes(value);

/** The language of the page being built (from the URL: /de/... is German) */
export function getLang(astro: { currentLocale?: string }): Lang {
  return isLang(astro.currentLocale) ? astro.currentLocale : defaultLang;
}

/** Splits "/de/about-us" into { lang: "de", rest: "/about-us" } */
export function splitLocale(path: string): { lang: Lang; rest: string } {
  const match = path.match(/^\/([a-z]{2})(?=\/|\?|#|$)/);
  if (match && isLang(match[1]) && match[1] !== defaultLang) {
    return { lang: match[1], rest: path.slice(match[0].length) || "/" };
  }
  return { lang: defaultLang, rest: path };
}

/** Adds the language prefix to an internal path. Other links (https:, #, mailto:, tel:) are returned as they are. */
export function localePath(path: string, lang: Lang): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const { rest } = splitLocale(path); // already prefixed? start from the bare path
  if (lang === defaultLang) return rest;
  return rest === "/" ? `/${lang}/` : `/${lang}${rest}`;
}

/** The same page in another language (used by the language switcher) */
export function switchLocalePath(currentPath: string, to: Lang): string {
  return localePath(splitLocale(currentPath).rest, to);
}

/** For pages in src/pages/[...locale]/: build every page once per language */
export function localeStaticPaths() {
  return locales.map((lang) => ({ params: { locale: lang === defaultLang ? undefined : lang } }));
}
