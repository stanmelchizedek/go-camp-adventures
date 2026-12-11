// Translating words used in components: tr("Contact us") -> "Kontakt" on German pages.
// English is the key. A missing translation falls back to the English text, so nothing breaks.
import { defaultLang, getLang, type Lang } from "./config";

const modules = import.meta.glob<{ default: Record<string, string> }>("./ui/*.ts", { eager: true });

const dictionaries: Record<string, Record<string, string>> = {};
for (const [path, mod] of Object.entries(modules)) {
  const code = path.match(/\/([\w-]+)\.ts$/)?.[1];
  if (code) dictionaries[code] = mod.default;
}

export type Translate = (text: string, vars?: Record<string, string | number>) => string;

export function translator(lang: Lang): Translate {
  const dictionary = lang === defaultLang ? {} : (dictionaries[lang] ?? {});
  return (text, vars) => {
    const out = dictionary[text] ?? text;
    return vars ? out.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? "")) : out;
  };
}

/** In a component: const tr = useTr(Astro); */
export function useTr(astro: { currentLocale?: string }): Translate {
  return translator(getLang(astro));
}
