---
year: 2022
number: 1
title: A 400 is not a 404
posted: 2026-12-15
summary: npm audit failed against our Nexus registry, because Nexus answers 400 where npm expected 404. This caused npm to halt, instead of falling back to central npm.
experiment:
  question: Why does npm audit fail on a private registry?
  tried: An issue, then a pull request to npm.
  result: Merged in two weeks.
repos:
  - { label: npm/cli#5480, href: "https://github.com/npm/cli/pull/5480" }
---

Supply chain attacks, hijacking of npm packages or injecting bad code into commonly used packages, are way too common. Just adding a simple audit check to your CI/CD pipeline can easily prevent compromised packages from making it into your build, yet many people don't even go so far. Packages in the npm ecosystem get compromised often enough that blindly pulling whatever was just published is too risky.

We introduced `npm audit` to check the registry signatures and check for known CVEs in the packages we install. First it asks the registry for its signing keys at `/-/npm/v1/keys`. A registry that does not sign packages answers 404, and npm skips the check in that registry.

We proxy our packages through Sonatype Nexus, and Nexus answers 400, and whatever old version we are on, does not return 404. npm took that as a real failure and halted with an error.

The fix was to treat a 400 the same as a 404:

```js
if (err.code === 'E404' || err.code === 'E400') {
```

I [reported the issue](https://github.com/npm/cli/issues/5479), added the condition and a test, and the npm team merged it two weeks later.

<span class="note">2026 update</span>
Since 2022, we moved to pnpm, its option to require a minimum age for packages before installing them has helped us to weed out any compromised packages, those usually get janked quickly after being discovered. In addition, we moved from Nexus to AWS CodeArtifact.
