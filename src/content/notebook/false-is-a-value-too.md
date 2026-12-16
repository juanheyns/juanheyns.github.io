---
year: 2023
number: 1
title: False is a value too
posted: 2026-12-15
summary: AWS CDK ignored publiclyAccessible false on Aurora instances in a public subnet. The fix was one operator.
experiment:
  question: Can an Aurora cluster sit in a public subnet without public instances?
  tried: publiclyAccessible false on each instance.
  result: CDK ignored it,
  resultNote: until the fix was merged.
repos:
  - { label: aws/aws-cdk#28038, href: "https://github.com/aws/aws-cdk/pull/28038" }
---

There are good reasons to put a database cluster in a public subnet and still not give its instances a public IP address. In AWS CDK you say so with `publiclyAccessible: false` on each instance.

CDK ignored it. When the cluster was in a public subnet, each Aurora instance got `publiclyAccessible` from the subnet type, and the value you set was never read.

The fix is to use the value you set, and to use the subnet type only when you did not set one:

```ts
publiclyAccessible = props.publiclyAccessible ?? isInPublicSubnet;
```

`??` is the important part. It keeps `false`, where `||` would throw it away and fall back to the subnet type.

The change is one line, but the pull request has more than 3,000. CDK asks for an integration test with a fix like this, and the test brings a snapshot of the deployed template. I [reported the issue](https://github.com/aws/aws-cdk/issues/28037) in November 2023, and the fix was merged three weeks later.
