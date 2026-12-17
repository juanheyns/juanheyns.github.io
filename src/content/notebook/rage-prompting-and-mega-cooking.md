---
year: 2026
number: 10
title: Rage prompting and mega cooking
posted: 2026-12-17
summary: A swarm of agents makes fast progress on a personal project. Enterprise work needs a structured workflow that can be measured and improved, and that is what the blemees workflow module is for.
repos:
  - { label: blemees, href: "https://github.com/blemees" }
---

How multiple agents will cooperate to achieve a single goal is still not clear. But I have seen some patterns emerge. For instance, a coding agent should not check its own work; you need a separate reviewer agent. The dynamic of one session working toward the goal and another session checking it for correctness does seem to deliver better results.

For personal workflows, you could probably just run a swarm of 128 subagents and make quick progress on a single task, even a big task like cloning the classic SimCity game. I was amused to see how [xQc uses agents](https://www.youtube.com/watch?v=I_DQY3v5Hfo) to build games (and coin new terms like "rage prompting" and "mega cooking" at the same time). Really entertaining!

But in enterprise environments, where there are more defined processes and specific human-in-the-loop checkpoints, a strict workflow might be more appropriate. This is what I am building with the blemees workflow module: an agent interface to GitHub that enforces a configurable workflow. Frameworks like LangGraph take a similar, more structured approach.

<figure class="sketch" data-sketch="workflow"></figure>

What I like about a structured workflow is that the process is predictable, so you can observe it, measure it and create evals that show what can be improved. Depending on the domain where you want to apply agents, you might need a more or less structured approach. My vision for a software factory is one where everything is measured and incremental improvements are made over time to optimize and streamline the software delivery process.
