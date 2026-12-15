---
year: 2026
number: 1
title: Read-only is harder than it looks
posted: 2026-12-14
summary: I gave a coding agent a read-only AWS profile. The cached SSO token could still get admin credentials.
experiment:
  question: Can an agent use AWS with my login, but only read?
  tried: A read-only profile, then a sandbox.
  result: The profile alone fails.
  resultNote: The sandbox works.
repos:
  - { label: juanheyns/agent-aws, href: "https://github.com/juanheyns/agent-aws" }
related: [one-window-for-all-my-agents]
---

I wanted to give a coding agent read-only access to AWS. I have admin, so I switched the agent to a read-only profile and moved on. That was not enough.

```sh
export AWS_PROFILE=ReadOnly   # not enough
```

<span class="note">this file is the real key</span>The SSO token cached on disk can ask for admin credentials, so anything that can read that file can become admin. The fix was to run the agent in a sandbox that cannot see it. [Here is how agent-aws does it.](https://juanheyns.github.io/agent-aws/)
