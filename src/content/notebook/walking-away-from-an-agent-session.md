---
year: 2026
number: 3
title: Walking away from an agent session
posted: 2026-12-15
summary: brnr lets me talk to an agent, walk away, and leave a supervisor agent to keep the session working. I can take control back at any time.
experiment:
  question: Can a supervisor agent keep my agent sessions working while I am away?
  tried: brnr, a host for agent sessions. I use it from an editor; the supervisor uses it from the command line.
  result: I can drop into a session at any time,
  resultNote: and hand control back to the supervisor.
repos:
  - { label: brnrhq/brnr, href: "https://github.com/brnrhq/brnr" }
related: [one-window-for-all-my-agents]
---

[brnr](https://github.com/brnrhq/brnr) is part of my ongoing experiments with agents in my personal workflow.

The main goal was to start an agent session, have a conversation, and then go away and let a supervisor agent poll the session and keep it working without me.

brnr runs each session behind a host. I talk to it from an [ACP](https://agentclientprotocol.com/) client, interactively, and the supervisor agent talks to it through the command line. That gives me the flexibility I wanted: I can drop into a session any time I want, and hand control back to the supervisor when I am done.

This makes every session a full session, not just a subagent. It had another benefit too. I have a few subscriptions (Claude, Codex and Cursor), so I can use an agent from one vendor to monitor agents from the others.

I was already thinking in this direction earlier in the year, when I built [blemees](/notebook/one-window-for-all-my-agents/) in Python. But for this tool I felt Rust was the best choice. Agents also do very well with Rust, so unless there is a good reason not to, I now look at Rust first for tools like this.

[Read the brnr docs.](https://brnrhq.github.io/brnr/)
