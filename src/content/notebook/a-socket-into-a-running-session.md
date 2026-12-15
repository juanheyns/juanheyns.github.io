---
year: 2026
number: 6
title: A socket into a running session
posted: 2026-12-15
summary: Claude Code channels push events into a running session. socketchat lets any local process do that, through a Unix socket.
experiment:
  question: Can a Claude Code channel take messages from any source, not just the official ones?
  tried: socketchat, a channel that listens on a Unix socket.
  result: It works,
  resultNote: if you are on the right subscription.
repos:
  - { label: juanheyns/claude-channel-socketchat, href: "https://github.com/juanheyns/claude-channel-socketchat" }
---

Claude Code had just released [channels](https://code.claude.com/docs/en/channels), and I wanted to find out if I could extend the channels interface to receive messages from any source.

<figure class="sketch" data-sketch="socketchat"></figure>

At the time of writing, Claude provides officially sanctioned channels for personal subscriptions. On a Team or Enterprise subscription you can load any channel through managed configuration. Otherwise you have to run it as a development channel:

```sh
claude --dangerously-load-development-channels plugin:socketchat@juanheyns-claude-plugins
```

It works. Integrating with Claude Code this way is feasible, if you are on the right subscription.
