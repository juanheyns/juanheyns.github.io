---
year: 2022
number: 2
title: Contracts for more than HTTP
posted: 2026-12-15
summary: We do API-first development with OpenAPI, and wanted the same for services that do not talk over HTTP. AsyncAPI got us most of the way, after I added four flags to its model generator.
experiment:
  question: Can the AsyncAPI CLI generate TypeScript models the way my project needs them?
  tried: Four new flags on the generate models command.
  result: Merged in December 2022.
repos:
  - { label: asyncapi/cli#384, href: "https://github.com/asyncapi/cli/pull/384" }
---

For HTTP APIs, we do API-first development with OpenAPI specs - generating TypeScript types, running validation directly against the spec and generating AWS infrastructure from the spec. Service contracts are necessary, but not everything has to go over HTTP; sometimes other transports are a better fit than just pure HTTP endpoints.

We started introducing AsyncAPI for documenting the contracts between services, looking for the same workflow: define the contract once and generate the TypeScript models from it. We're not completely there yet, I would like to be able to generate the relevant infrastructure too, but at the moment that is defined manually in IaC.

<span class="note">(back in 2022)</span>In AsyncAPI v2, `publish` and `subscribe` are written from the client's perspective - so `publish` means your service consumes messages and `subscribe` means it produces them. Generally I feel like this leads to a lot of confusion.

<span class="note">AsyncAPI 3.0 (released in December 2023) cleared that up by decoupling channels from operations and switching to explicit `send` and `receive` actions describing what your service actually does.
</span>

Coming from OpenAPI spec, I am used to the contract being written from the one perspective only, what the service provides. Defining both what a service produces and what it consumes turns out to be really useful: because each spec declares both sides, you can build a dependency graph of your services directly from the spec.

On the tooling side, `asyncapi generate models typescript` uses Modelina underneath, which can already produce interfaces or classes, enums or unions, ES modules or CommonJS, and default or named exports. The CLI just didn't let you choose, so you were stuck with the defaults.

I [opened an issue](https://github.com/asyncapi/cli/issues/383) and added four optional flags to pass those choices through to Modelina:

```sh
asyncapi generate models typescript asyncapi.yaml \
  --tsModelType=interface --tsEnumType=union \
  --tsModuleSystem=ESM --tsExportType=named
```

Without the flags, nothing changes. The implementation was simple; most of the work was testing the combinations.
