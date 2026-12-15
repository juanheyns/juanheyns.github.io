---
year: 2026
number: 7
title: A workspace of repositories
posted: 2026-12-15
summary: atmux ran many Claude Code agents in one tmux window, but the bigger idea was a workspace that gathers the repositories of one application.
repos:
  - { label: juanheyns/agent-tmux, href: "https://github.com/juanheyns/agent-tmux" }
---

With atmux I wanted many agents in one window. But the more important idea was a workspace that collects all the relevant repositories together.

That way I could create several workspaces, each focused on a different application made of services whose code lives in different git repositories. Where I work now, the organization has many repositories that depend on each other, and we compose applications from different APIs and services.

<figure class="sketch" data-sketch="atmux"></figure>

Now I am experimenting with Matt Pocock's [home repo pattern](https://www.aihero.dev/the-home-repo-pattern). I think it is a more flexible, less hands-on way to reach the same goal.
