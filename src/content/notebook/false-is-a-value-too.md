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

The fix was one line. The pull request was more than 3,000.

We hit a small bug in AWS CDK: if you put an Aurora cluster in a public subnet and explicitly set `publiclyAccessible: false` on its instances, CDK ignored it and went by the subnet type instead. The fix was one operator — using `??` so `false` stays `false` instead of falling back:

```ts
publiclyAccessible = props.publiclyAccessible ?? isInPublicSubnet;
```

What made it memorable wasn't the bug, though — it was what it takes to land a one-line change in CDK. For a fix like this, CDK requires an integration test, and that test brings a full snapshot of the deployed CloudFormation template along with it. So one operator turned into a 3,000+ line diff.

I [reported the issue](https://github.com/aws/aws-cdk/issues/28037) in November 2023, and the fix was merged three weeks later.
