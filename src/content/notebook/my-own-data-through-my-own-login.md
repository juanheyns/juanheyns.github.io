---
year: 2026
number: 9
title: My own data, through my own login
posted: 2026-12-16
summary: Four small tools read my work apps through my browser login, so my agents can too. They were mostly the same program, so I made a template from them.
experiment:
  question: Can my agents read my work apps without an app registration?
  tried: Four tools that reuse my browser login, then a template made from them.
  result: It works,
  resultNote: for my own data.
repos:
  - { label: juanheyns/session-mcp-template, href: "https://github.com/juanheyns/session-mcp-template" }
---

At work I spend my day in several tools: email, ticketing and messaging. I wanted my agents to read them too: the thread someone asked me about, the notes from this morning's meeting, the incidents assigned to me.

All of these services have APIs, but to use them, I need an app registration, or an admin's approval. I could give my agent full control of my signed-in browser, but then I have no control over what my agent is allowed to do. I really just want my agent to read, and not act on my behalf.

So I wrote four small tools, one for each app. Each one opens a real browser once. I sign in as I always do, with SSO and MFA, and the tool keeps the session. After that, it calls the same internal API that the web page calls. I get a CLI, and my agents get an MCP server, and I have full control over what my agent is allowed to do.

<figure class="sketch" data-sketch="session-template"></figure>

For some apps, the saved cookies are enough, and each call is plain HTTP. Others keep their tokens in the browser, so these need to run a small daemon that keeps a headless browser signed in and sends every request from inside it. When a session ends, the browser profile still remembers my device. The tool opens it headless, the identity provider signs me in again, and I never notice.

These MCP servers all share the same structure. The login, the session store, the refresh, the CLI and the MCP server were the same each time. Only three things changed: where the service is, how to tell that I am signed in, and which endpoints to call.

So I took the shared part out and made [session-mcp-template](https://github.com/juanheyns/session-mcp-template). You can fork it and tell your coding agent which service you use and what you want to read. You sign in, then use the site for a minute while the template records the site's own API calls. The agent reads that recording and writes the rest. I added a small demo site, so it works before you change anything. Try it out.

Please check your organization's policies, and products' terms of service. Google, for instance, [will require agents to use its official MCP servers or CLI, not its REST APIs](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html), from February 2027. Other services are surely going to restrict how agents are allowed to interact with them.

These tools act as you. They can only do what you can already do in the browser, but they skip the approval that the service may expect. Use them for your own data, and keep them read-only unless you need more.
