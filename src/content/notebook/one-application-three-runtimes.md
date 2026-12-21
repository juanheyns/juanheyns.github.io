---
year: 2025
number: 1
title: One application, three runtimes
posted: 2026-12-21
summary: For years I wanted to know if the ideas in our serverless framework would work outside AWS. So I rebuilt them in the open, and deployed one application, unchanged, to Node.js, AWS Lambda and Cloudflare Workers.
experiment:
  question: Can the same application run on AWS Lambda, Cloudflare Workers and Node.js?
  tried: One small HTTP application, with one entry file for each runtime.
  result: It runs on all three, unchanged.
  resultNote: HTTP only, so far.
repos:
  - { label: catalyst-ts/catalyst-ts, href: "https://github.com/catalyst-ts/catalyst-ts" }
  - { label: examples/hello, href: "https://github.com/catalyst-ts/catalyst-ts/tree/main/examples/hello" }
---

Before I started with Node.js and serverless, I worked with Spring and other IoC frameworks. I liked the way they used decorators, and how a class was clearly a service or a repository. When we started developing applications on AWS with Lambda at MIT, I wanted the same in TypeScript. The closest framework we found was [Middy.js](https://middy.js.org), but it only worked for our API Gateway events, and we also used SQS, SNS and EventBridge. So I wrote a framework which is now widely adopted by our application development teams.

We have now iterated on it for six years. It is stable, but not without flaws. It is serverless first, but it also runs on ECS and EC2. It takes care of things like auditing and observability, and has adapters for the databases and other systems we use, on AWS and on campus. We keep external runtime dependencies to a minimum, because each one is a supply chain risk.

I designed the interfaces so that a new platform should only need an adapter. But we never ported it to another platform. That is what this experiment was for.

<span class="note">then nothing for 22 months</span>In January 2025 I started [catalyst-ts](https://github.com/catalyst-ts/catalyst-ts), an open source project, to take the best from our framework and correct some mistakes we made. I worked on it for a few weeks, and then it sat until last week. Today I deployed the same application to all three runtimes.

<figure class="sketch" data-sketch="catalyst"></figure>

The application is one file, and it does not import anything from a platform. Each runtime gets an entry file of less than 15 lines, which sets up the logger and connects the application. This is the important part of each one, a little simplified:

```ts
// node.ts
serve(createApp({ runtime: 'node' }), { port: 3000 })

// lambda.ts
export const handler =
  createLambdaHttpHandler(createApp({ runtime: 'lambda' }))

// worker.ts
export default {
  fetch: createWorkerFetchHandler(createApp({ runtime: 'workers' })),
}
```

The bundle is about 100 KB on each runtime, and the Worker starts in 6 ms.

The differences that remained were outside the application. A public Lambda Function URL now needs two permissions, or it answers 403. CloudWatch and Workers Logs each store a log record in their own way, so the logger has a setting for that.

This was a small application, and HTTP is the easy part. It does not abstract the resources we would use on each platform, like S3 or DynamoDB. There are event adapters for queues and schedules too, but I have not fully built those yet. That is next, and it is a harder test, because queues differ much more between platforms than HTTP does.
