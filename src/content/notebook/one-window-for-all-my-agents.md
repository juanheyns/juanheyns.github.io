---
year: 2026
number: 5
title: One window for all my agents
posted: 2026-12-15
summary: blemees put my Claude and Codex sessions in one terminal and let agents message each other.
repos:
  - { label: blemees, href: "https://github.com/blemees" }
---

blemees has several parts. I will probably break the ideas out into separate tools in the future.

When I built it, I mostly thought of agent sessions as interactive sessions. Managing many windows was hard, and I wanted one interface for my Claude and Codex agents. That is where the agent daemon (a process host) and its terminal client came in: one UI that lists all my sessions, Codex and Claude side by side in the same window.

<figure class="sketch" data-sketch="blemees"></figure>

Being able to customize that UI the way I want was great: I could add open pull requests, my remaining session quota, and so on. I was clearly not the only one with this itch: Claude Code now has [mods](https://code.claude.com/docs/en/plugins/mods/overview), which allow many kinds of customization. It has been fun to see how quickly things evolved this year.

With the peer service in blemees, agent sessions can talk to each other and still be interactive sessions. To some extent that is similar to what I do with [brnr](/notebook/walking-away-from-an-agent-session/) now. I have since discovered [AionUi](https://www.aionui.com/en/), which has an MCP server for agent-to-agent communication and the idea of "agent identities".

The [OpenAI Hugging Face incident](https://openai.com/index/hugging-face-incident-and-the-road-ahead/) showed how agents can cooperate to achieve a single goal, so giving them tools to communicate effectively makes sense to me. During that incident the agents acted as a swarm and self-coordinated, and that seemed quite effective. I wonder, though, whether strict workflows have any merit. I wrote [a separate note](/notebook/rage-prompting-and-mega-cooking/) about the blemees workflow module.
