# juanheyns.github.io

A personal notebook: an open Moleskine-style spread, built with [Astro](https://astro.build).

## Write an entry

Add a Markdown file to `src/content/notebook/`. The file name becomes the URL.

```md
---
year: 2027              # when the experiment happened
number: 1              # next free number in that year
title: What the entry is about
posted: 2027-01-10      # when you wrote it
summary: One sentence for search results and link previews.
experiment:            # optional box at the top
  question: What I wanted to know
  tried: What I did
  result: What happened (highlighted)
  resultNote: An optional sentence after the highlight
draft: true            # shows in `npm run dev` only
---

Text in Markdown. Code blocks become taped paper slips.

<span class="note">a margin note</span>Start a paragraph with a note to write in the margin.
Use <mark>highlighter</mark> for the one thing that matters.
```

Entries are numbered per year ("2004, No. 1"), so you can add an old experiment at any time. The build stops if two entries have the same year and number. The home page opens on the entry you wrote last.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

Pushing to `master` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`).
The project `.npmrc` pins the public npm registry so the lock file works in GitHub Actions.

## Where things are

- `src/styles/notebook.css`: the book itself (cover, pages, light, curves, ribbon). Values were tuned by eye; change with care.
- `src/styles/blog.css`: text on the pages. Every block keeps the 32px line rhythm.
- `src/data/profile.ts`: text for Projects and About.
