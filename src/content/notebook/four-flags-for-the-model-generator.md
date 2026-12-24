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

For HTTP APIs, we do API-first development with OpenAPI specs — generating TypeScript types and running validation directly from the spec. Service boundaries are necessary, but not everything has to go over HTTP; sometimes other transports are a better fit than HTTP endpoints.

We started introducing AsyncAPI for those contracts between services, looking for the same workflow: define the contract once and generate the TypeScript models from it.

One thing that surprised me coming from OpenAPI is that an AsyncAPI spec advertises both what a service produces and what it consumes, whereas an OpenAPI spec only describes what a service exposes, not the APIs it calls. That turns out to be really useful: because each spec declares both sides, you can build a dependency graph of your services directly from the specs. Back in 2022 we were on AsyncAPI v2, where `publish` and `subscribe` were written from the client's perspective — so `publish` meant your service consumed messages and `subscribe` meant it produced them. AsyncAPI 3.0 (released in December 2023) cleared that up by decoupling channels from operations and switching to explicit `send` and `receive` actions describing what your service actually does.

On the tooling side, `asyncapi generate models typescript` used Modelina underneath, which could already produce interfaces or classes, enums or unions, ES modules or CommonJS, and default or named exports. The CLI just didn't let you choose, so you were stuck with the defaults.

I [opened an issue](https://github.com/asyncapi/cli/issues/383) and added four optional flags to pass those choices through to Modelina:

```sh
asyncapi generate models typescript asyncapi.yaml \
  --tsModelType=interface --tsEnumType=union \
  --tsModuleSystem=ESM --tsExportType=named
```

Without the flags, nothing changes. The implementation was simple; most of the work was testing the combinations.
