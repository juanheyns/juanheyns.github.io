---
year: 2026
number: 8
title: Small tools from gstack
posted: 2026-12-15
summary: I took the browse and design tools out of Garry Tan's gstack and made them standalone, because small tools are easier to remix.
repos:
  - { label: juanheyns/gstack-browse, href: "https://github.com/juanheyns/gstack-browse" }
  - { label: juanheyns/gstack-design, href: "https://github.com/juanheyns/gstack-design" }
---

I really like the approach Garry Tan takes with [gstack](https://github.com/garrytan/gstack), and I appreciate that he open-sourced it with a permissive license.

But I have to say, I really don't like that it has telemetry built in. I can understand it in a commercial product, perhaps, but I don't like it in open source. I expect the software of the future to be much more focused on local-first, on respecting users' privacy, and on bulletproof security.

I've said my piece. He is still actively committing to gstack, which is great. Thanks, Garry!

To remix and reuse parts of software, I prefer components that are small, do one thing, do it well, and only that thing. So I extracted Garry's design and browse tools into standalone tools that you can install without opting in to his whole stack.

<figure class="sketch" data-sketch="gstack"></figure>

gstack uses [Aside](https://aside.com) as its default browser now, and falls back to its own browser only when Aside is not available. That brings me to another observation about where things are heading: we will increasingly build software for agents to use. MCP servers and CLIs will be essential for any software from now on.
