// Light lookups (post ID -> slug) so linked content can be turned into slugs.
// A missing content type (e.g. Accommodations not created yet) is skipped with a warning.
import type { IdMaps } from "./acf";
import { fetchAll, wpEnabled } from "./wordpress";

async function slugMap(path: string) {
  try {
    const rows = await fetchAll<{ id: number; slug: string }>(path, { _fields: "id,slug" });
    return new Map(rows.map((r) => [r.id, r.slug] as [number, string]));
  } catch (e) {
    console.warn(`[wordpress] Could not load "${path}": ${(e as Error).message}`);
    return new Map<number, string>();
  }
}

async function load(): Promise<IdMaps> {
  if (!wpEnabled) return { destinations: new Map(), accommodations: new Map() };
  const [destinations, accommodations] = await Promise.all([slugMap("destinations"), slugMap("accommodations")]);
  return { destinations, accommodations };
}

let cache: Promise<IdMaps> | undefined;

export function getIdMaps(): Promise<IdMaps> {
  if (import.meta.env.DEV) return load();
  cache ??= load();
  return cache;
}
