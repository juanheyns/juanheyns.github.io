import { getCollection, type CollectionEntry } from "astro:content";

export type Entry = CollectionEntry<"notebook">;

/** All entries in notebook order: by year, then by number within the year. Drafts only in `npm run dev`. */
export async function entries(): Promise<Entry[]> {
  const all = await getCollection("notebook", ({ data }) => import.meta.env.DEV || !data.draft);
  const seen = new Map<string, string>();
  for (const e of all) {
    const key = `${e.data.year}/${e.data.number}`;
    if (seen.has(key)) throw new Error(`Two entries are ${e.data.year}, No. ${e.data.number}: ${seen.get(key)} and ${e.id}`);
    seen.set(key, e.id);
  }
  return all.sort((a, b) => a.data.year - b.data.year || a.data.number - b.data.number);
}

/** The entry written last: the home page opens on it. */
export async function newest(): Promise<Entry | undefined> {
  const all = await entries();
  return [...all].sort((a, b) => b.data.posted.getTime() - a.data.posted.getTime() || b.data.year - a.data.year || b.data.number - a.data.number)[0];
}

/** Entries grouped by year, newest year first. */
export async function byYear(): Promise<[number, Entry[]][]> {
  const groups = new Map<number, Entry[]>();
  for (const e of await entries()) groups.set(e.data.year, [...(groups.get(e.data.year) ?? []), e]);
  return [...groups.entries()].sort((a, b) => b[0] - a[0]);
}

export const entryUrl = (e: Entry) => `/notebook/${e.id}/`;

/** "2004, No. 1" */
export const entryMeta = (e: Entry) => `${e.data.year}, No. ${e.data.number}`;
