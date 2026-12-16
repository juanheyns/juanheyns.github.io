---
year: 2024
number: 1
title: An option that did nothing
posted: 2026-12-15
summary: In node-mysql2, verifyIdentity false had no effect. The code that should skip the host name check could never run.
experiment:
  question: Why does verifyIdentity false still check the host name?
  tried: An issue, then a three-line fix to node-mysql2.
  result: Merged the same day.
repos:
  - { label: sidorares/node-mysql2#2376, href: "https://github.com/sidorares/node-mysql2/pull/2376" }
---

I connected to MySQL through RDS Proxy with TLS. I wanted Node to check that the certificate came from Amazon's root CA, but not to compare the host name. node-mysql2 has two options for that: `rejectUnauthorized: true` and `verifyIdentity: false`.

It still failed with `Hostname/IP does not match certificate's altnames`. When I looked at the code, the branch that should skip the host name check could never be reached, so `verifyIdentity` had no effect.

The fix gives Node's TLS layer its own identity check, and makes it do nothing when `verifyIdentity` is false:

```js
checkServerIdentity: verifyIdentity
  ? Tls.checkServerIdentity
  : function() { return undefined; },
```

I [reported the issue](https://github.com/sidorares/node-mysql2/issues/2375) and sent the fix the same day, and the maintainer merged it within a day. I was not the only one with this problem: two older issues show the same error.
