import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per notebook entry, in src/content/notebook/.
const notebook = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notebook" }),
  schema: z.object({
    // Numbered per year: "2004, No. 1". The year is when the experiment happened;
    // the number counts up within that year in the order the entries are written.
    year: z.number().int().min(1990).max(2100),
    number: z.number().int().positive(),
    title: z.string(),
    // When the entry was written. The home page opens on the newest one.
    posted: z.coerce.date(),
    summary: z.string(),
    // Optional box at the top: what I wanted to know, what I tried, what happened.
    experiment: z
      .object({
        question: z.string(),
        tried: z.string(),
        result: z.string(), // highlighted
        resultNote: z.string().optional(), // follows the highlight, not highlighted
      })
      .optional(),
    // The experiment's own source code, listed under the entry as "Code".
    repos: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
    // Ids of related entries (file names without .md), listed as "See also". One side is enough:
    // the other entry shows the link back automatically.
    related: z.array(z.string()).default([]),
    // Drafts show with `npm run dev`, never in the built site.
    draft: z.boolean().default(false),
  }),
});

export const collections = { notebook };
