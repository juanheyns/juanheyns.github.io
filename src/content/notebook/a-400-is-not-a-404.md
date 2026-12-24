---
year: 2022
number: 1
title: A 400 is not a 404
posted: 2026-12-15
summary: npm audit signatures failed against our Nexus registry, because Nexus answers 400 where npm expected 404. The fix was one condition.
experiment:
  question: Why does npm audit signatures fail on a private registry?
  tried: An issue, then a pull request to npm.
  result: Merged in two weeks.
repos:
  - { label: npm/cli#5480, href: "https://github.com/npm/cli/pull/5480" }
---

The real problem we were trying to solve was supply chain risk. Packages in the npm ecosystem get compromised often enough that blindly pulling whatever was just published felt uncomfortable.

At the time, we had just introduced `npm audit signatures` to check the registry signatures of the packages we installed. First it asks the registry for its signing keys at `/-/npm/v1/keys`. A registry that does not sign packages answers 404, and npm skips the check for that registry.

Our packages came through Sonatype Nexus, and Nexus answers 400, not 404. npm took that as a real failure and stopped with an error.

The fix was to treat a 400 the same as a 404:

```js
if (err.code === 'E404' || err.code === 'E400') {
```

I [reported the issue](https://github.com/npm/cli/issues/5479), added the condition and a test, and the npm team merged it two weeks later.

Since then, we moved to pnpm. Its option to require a minimum age for packages before installing them has helped us immensely.
