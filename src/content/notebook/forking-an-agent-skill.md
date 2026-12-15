---
year: 2026
number: 4
title: Forking an agent skill
posted: 2026-12-15
summary: New Tricks tracks where my agent skills came from, so I can change someone else's skill and still get their updates.
repos:
  - { label: new-tricks/tricks, href: "https://github.com/new-tricks/tricks" }
related: [one-window-for-all-my-agents]
---

With New Tricks I wanted to track the provenance of agent skills. Copying someone's skill into my own skill repository is easy. But what if I want to make changes? How do I still get the upstream updates then?

Some skills are updated and refined all the time, like [Matt Pocock's skills](https://github.com/mattpocock/skills). I don't want to adopt all of them, and I want to make some adjustments to the ones I do take. How do I manage that?

When I work alone with my own skills, I can keep track of it myself. In a team it is harder: how do we take a skill, adopt it and remix it, but still keep a reference back to the original?

So I started to think of skills as software. You can fork a skill and make your own changes, and you can send suggested changes back upstream.

<figure class="sketch" data-sketch="new-tricks"></figure>

Then the idea grew: how do I find good skills to build my library from in the first place? That is where the VS Code extension came in. It brings together data from several skill directories and shows it in one view.

### Still to explore

- The whole skill authoring life cycle, including benchmarks and evals.

[Read the New Tricks docs.](https://new-tricks.github.io/tricks/)
