---
year: 2022
number: 2
title: Four flags for the model generator
posted: 2026-12-15
summary: The AsyncAPI CLI generated TypeScript models with fixed options. I added four flags so you can choose them.
experiment:
  question: Can the AsyncAPI CLI generate TypeScript models the way my project needs them?
  tried: Four new flags on the generate models command.
  result: Merged in December 2022.
repos:
  - { label: asyncapi/cli#384, href: "https://github.com/asyncapi/cli/pull/384" }
---

`asyncapi generate models typescript` turns an AsyncAPI document into TypeScript models. The generator underneath, Modelina, could already make interfaces or classes, enums or unions, ES modules or CommonJS, and default or named exports. The CLI did not let you choose, so you got the defaults.

I [opened an issue](https://github.com/asyncapi/cli/issues/383) and then sent the change: four optional flags that pass the choice through to Modelina.

```sh
asyncapi generate models typescript asyncapi.yaml \
  --tsModelType=interface --tsEnumType=union \
  --tsModuleSystem=ESM --tsExportType=named
```

Without the flags, nothing changes. The implementation was simple. Most of the work was to test the combinations.

It is a small change, but I made it in the CLI and not in a wrapper of my own, so everyone who uses the CLI has these options now.
