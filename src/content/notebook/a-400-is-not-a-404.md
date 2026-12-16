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

Many people see a bug in a tool they use, find a workaround and move on. I try to send the fix upstream. Most of my fixes are small, and this is one of them.

`npm audit signatures` checks the registry signatures of the packages you installed. First it asks the registry for its signing keys at `/-/npm/v1/keys`. A registry that does not sign packages answers 404, and npm skips the check for that registry.

Our packages came through Sonatype Nexus, and Nexus answers 400, not 404. npm took that as a real failure and stopped with an error.

The fix is to treat a 400 the same as a 404:

```js
if (err.code === 'E404' || err.code === 'E400') {
```

I [reported the issue](https://github.com/npm/cli/issues/5479), added the condition and a test for it, and the npm team merged it two weeks later.
