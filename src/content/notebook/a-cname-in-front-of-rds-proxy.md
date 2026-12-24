---
year: 2024
number: 1
title: A CNAME in front of RDS Proxy
posted: 2026-12-15
summary: RDS Proxy cannot serve a certificate for your own domain name, so TLS behind a CNAME means skipping the host name check. In node-mysql2, the option for that had no effect.
experiment:
  question: Why does verifyIdentity false still check the host name?
  tried: An issue, then a three-line fix to node-mysql2.
  result: Merged within a day.
repos:
  - { label: sidorares/node-mysql2#2376, href: "https://github.com/sidorares/node-mysql2/pull/2376" }
---

We put custom domain names (CNAMEs) in front of our database endpoints so we can change or swap out the underlying infrastructure without impacting clients.

With AWS RDS Proxy, you can require TLS so plaintext connections are rejected, which we want. The catch is that RDS Proxy serves an AWS-managed certificate for its `*.rds.amazonaws.com` endpoint and doesn't let you attach a custom domain certificate. You can still point a CNAME at the proxy, but TLS hostname verification will fail because the certificate doesn't match your CNAME.

So the compromise is to verify that the certificate came from Amazon's root CA (`VERIFY_CA`), while skipping the hostname check. In `node-mysql2`, that's supposed to be two options: `rejectUnauthorized: true` and `verifyIdentity: false`.

It still failed with `Hostname/IP does not match certificate's altnames`. When I looked at the code, the branch that should skip the hostname check could never be reached, so `verifyIdentity` had no effect.

The fix gives Node's TLS layer its own identity check, and makes it a no-op when `verifyIdentity` is false:

```js
checkServerIdentity: verifyIdentity
  ? Tls.checkServerIdentity
  : function() { return undefined; },
```

I [reported the issue](https://github.com/sidorares/node-mysql2/issues/2375) and sent the fix the same day, and the maintainer merged it within a day. Two older issues had hit the same error.

What would actually solve this cleanly is if RDS Proxy let you [load your own certificate](https://repost.aws/questions/QU62b3R8mNSdyIBkuWcf2l4w/feature-request-custom-domain-names-and-custom-tls-certificates-acm-for-amazon-rds-proxy) and attach a custom domain directly. Until it does, verifying Amazon's root CA while skipping the hostname check is the workaround.

<span class="note">2026 update</span> Another way that might achieve the same goal is to create an NLB which terminates the custom domain name and cert and then connects to the RDS proxy, as described in this blog post: [Preserving custom domain names for Amazon RDS for Db2](https://aws.amazon.com/blogs/database/preserving-custom-domain-names-for-amazon-rds-for-db2/). That post is about Db2 though. MySQL negotiates TLS inside its own protocol, after a plaintext greeting, so an NLB may not be able to terminate it in the same way. It might be a solution to explore further.
