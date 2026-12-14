// Text for the About page, and the project list kept for future notebook entries (the Projects page was removed). Entries live in src/content/notebook/.
// A value wrapped in todo("...") renders as a highlighted placeholder until you replace it.

export type Text = string | { todo: string };
export const todo = (note: string): Text => ({ todo: note });

export const person = {
  name: "Juan Heyns",
  hello: "Hi, I'm Juan Heyns.",
  headline: "I build tools that make coding agents easier to live with.",
  intro: [
    "Most of what's here started as something I needed and couldn't find: a way to keep an agent reachable after I close the editor, to let agents talk to each other, or to give one read access to AWS without handing it the keys.",
    "By day I'm a cloud and integration architect in Boston. I've been putting code on the internet since 2004, and I still fix the bugs I find in other people's tools.",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/juanheyns" as Text },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/profile-juanh/" },
  ],
};

export const featured = {
  name: "brnr",
  href: "https://github.com/brnrhq/brnr",
  docs: "https://brnrhq.github.io/brnr/",
  tagline: "A burner phone for your coding agents.",
  meta: "Rust",
  body: [
    "brnr keeps a coding agent reachable outside the editor that started it. Close the window and the session carries on headless. Open a terminal, your phone or another agent, and you can watch it, steer it and approve what it wants to do.",
  ],
  points: [
    "The session outlives the window. Your editor is one way in, not the only one.",
    "One place for many agents, from different vendors, over the Agent Client Protocol.",
    "Agents can start and talk to other agents, so you can build your own crew.",
  ],
  install: "brew install brnrhq/tap/brnr",
};

export type Project = {
  name: string;
  href: string;
  line: string;
  meta: string;
};

export const groups: { title: string; intro: string; projects: Project[] }[] = [
  {
    title: "Running and reaching agents",
    intro: "Earlier experiments and small tools around the same itch as brnr.",
    projects: [
      {
        name: "blemees",
        href: "https://github.com/blemees",
        line: "A family of small daemons: run Claude Code and Codex headless, chat with several sessions side by side in a terminal, and let agents message each other. Container support is on the way.",
        meta: "Python",
      },
      {
        name: "atmux",
        href: "https://github.com/juanheyns/agent-tmux",
        line: "Run several Claude Code agents in one tmux session, with a live dashboard.",
        meta: "Python",
      },
      {
        name: "socketchat",
        href: "https://github.com/juanheyns/claude-channel-socketchat",
        line: "A Unix-socket channel for Claude Code. Local processes push messages into a running session, and the agent replies on the same socket. File permissions are the only auth.",
        meta: "TypeScript",
      },
    ],
  },
  {
    title: "Keeping agents safe",
    intro: "If an agent gets prompt-injected or makes a bad call, the worst it should be able to do is read.",
    projects: [
      {
        name: "agent-aws",
        href: "https://juanheyns.github.io/agent-aws/",
        line: "Gives an agent read-only AWS access, even when you have admin. The catch I found: setting AWS_PROFILE to a read-only role isn't enough, because the cached SSO token can get admin credentials. So the agent runs in a sandbox that can't see it.",
        meta: "Python",
      },
    ],
  },
  {
    title: "Tools and skills for agents",
    intro: "Things that make agents more useful once they're running.",
    projects: [
      {
        name: "New Tricks",
        href: "https://github.com/new-tricks/tricks",
        line: "A workbench for agent skills: find prior art, vendor and customize skills, try them with your agents, lint and publish. CLI plus a VS Code extension.",
        meta: "Rust",
      },
      {
        name: "browse and design",
        href: "https://github.com/juanheyns/gstack-browse",
        line: "Standalone packages of the headless-browser and UI-mockup tools from gstack, installable with Homebrew or as agent skills.",
        meta: "TypeScript",
      },
    ],
  },
];

export const longOne = {
  name: "JDatePicker",
  href: "https://github.com/JDatePicker/JDatePicker",
  body: " is a date picker for Java Swing. I wrote it in 2004, and twenty-two years later I still maintain it. Version 2.0.1 came out in January 2026.",
  meta: "Java, since 2004",
};

export const upstream = {
  intro: "Bugs I hit at work, chased down to the cause, and fixed where they lived.",
  fixes: [
    {
      repo: "aws-cdk",
      href: "https://github.com/aws/aws-cdk/pull/28038",
      line: "RDS instances ignored publiclyAccessible=false when the cluster sat in a public subnet.",
      year: "2023",
    },
    {
      repo: "node-mysql2",
      href: "https://github.com/sidorares/node-mysql2/pull/2376",
      line: "One combination of TLS options made callback code unreachable.",
      year: "2024",
    },
    {
      repo: "npm/cli",
      href: "https://github.com/npm/cli/pull/5480",
      line: "npm audit signatures failed with E400 on third-party registries.",
      year: "2022",
    },
    {
      repo: "asyncapi/cli",
      href: "https://github.com/asyncapi/cli/pull/384",
      line: "Added optional parameters to the TypeScript model generator.",
      year: "2022",
    },
  ],
};

export const footer = {
  line: "Looking for the work history? That lives on LinkedIn.",
};
