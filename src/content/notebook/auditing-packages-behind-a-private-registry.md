---
year: 2022
number: 1
title: Auditing packages behind a private registry
posted: 2026-12-15
summary: An audit check in the pipeline keeps compromised npm packages out of the build. Ours failed against our Nexus registry, because Nexus answers 400 where npm expected 404.
experiment:
  question: Why does npm audit signatures fail on a private registry?
  tried: An issue, then a pull request to npm.
  result: Merged in two weeks.
repos:
  - { label: npm/cli#5480, href: "https://github.com/npm/cli/pull/5480" }
---

Supply chain attacks, hijacking of npm packages or injecting bad code into commonly used packages, are way too common. Just adding a simple audit check to your CI/CD pipeline can easily prevent compromised packages from making it into your build, yet many people don't even go so far.

We introduced `npm audit` to check for known CVEs in the packages we install, and `npm audit signatures` to check the registry signatures. The signature check first asks the registry for its signing keys at `/-/npm/v1/keys`. A registry that does not sign packages answers 404, and npm skips the check for that registry.

We proxy our packages through Sonatype Nexus, and the old version we are on answers 400 instead of 404. npm took that as a real failure and halted with an error.

The fix was to treat a 400 the same as a 404:

```js
if (err.code === 'E404' || err.code === 'E400') {
```

I [reported the issue](https://github.com/npm/cli/issues/5479), added the condition and a test, and the npm team merged it two weeks later.

<span class="note">2026 update</span>
Since 2022, we moved to pnpm. Its `minimumReleaseAge` setting, which requires a package to be a minimum age before it is installed, has helped us to weed out compromised packages, since those usually get yanked quickly after being discovered. In addition, we moved from Nexus to AWS CodeArtifact.
