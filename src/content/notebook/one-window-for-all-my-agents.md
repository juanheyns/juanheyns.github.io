---
year: 2026
number: 5
title: One window for all my agents
posted: 2026-12-15
summary: blemees put my Claude and Codex sessions in one terminal, let agents message each other, and tried to make agent work a workflow that can be studied and improved.
repos:
  - { label: blemees-agent, href: "https://github.com/blemees/blemees-agent" }
  - { label: blemees-tui, href: "https://github.com/blemees/blemees-tui" }
  - { label: blemees-peer, href: "https://github.com/blemees/blemees-peer" }
  - { label: blemees-container, href: "https://github.com/blemees/blemees-container" }
  - { label: blemees-workflow, href: "https://github.com/blemees/blemees-workflow" }
---

[blemees](https://github.com/blemees) has several parts. I will probably break the ideas out into separate tools in the future.

When I built it, I still thought of agent sessions as interactive only. Managing many windows was hard, and I wanted one interface for my Claude and Codex agents. That is where the [agent daemon](https://github.com/blemees/blemees-agent) (a process host) and its [terminal client](https://github.com/blemees/blemees-tui) came in: one UI that lists all my sessions.

I could add more information to that UI, such as open pull requests. I was clearly not the only one with this itch: Claude Code now has [mods](https://code.claude.com/docs/en/plugins/mods/overview), which allow many kinds of customization.

With the [peer service](https://github.com/blemees/blemees-peer) in blemees, agent sessions can talk to each other and still be interactive sessions. To some extent that is very similar to what I do with [brnr](/notebook/walking-away-from-an-agent-session/) now. I have since discovered [AionUi](https://www.aionui.com/en/), which has an MCP server for agent-to-agent communication and the idea of "agent identities". That is also very much in line with what I was thinking.

The last part of blemees is an attempt at a flexible, configurable [workflow system](https://github.com/blemees/blemees-workflow) for agents. The premise: a workflow with defined steps, transitions, human-in-the-loop touchpoints, metrics and evals is a system that can be studied and improved. So much of how we work with coding agents today has no repeatable workflow that we can optimize over time.

Time will tell how enterprises build agents into their workflows. Maybe there is merit in this idea. I am still unsure.
