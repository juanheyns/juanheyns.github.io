import { sketch } from "./lib.mjs";

export default sketch({ lines: 7, seed: 83, alt: "One application, app.ts, connects through three small adapters to three runtimes: Node.js, AWS Lambda and Cloudflare Workers." }, (s) => {
  s.box(14, 68, 112, 60, { label: "app.ts", size: 18, color: "red" });
  s.text(70, 148, "never changes", { size: 13, color: "pencil" });

  const rows = [["node.ts", "Node.js"], ["lambda.ts", "AWS Lambda"], ["worker.ts", "Cloudflare\nWorkers"]];
  rows.forEach(([entry, runtime], i) => {
    const y = 50 + i * 50;
    s.arrow(132, 98 + (i - 1) * 12, 206, y);
    s.box(212, y - 17, 104, 34, { label: entry, size: 15 });
    s.arrow(322, y, 378, y);
    s.box(384, y - 20, 140, 40, { label: runtime, size: 15 });
  });
  s.text(264, 16, "adapter", { size: 13, color: "pencil" });
  s.text(454, 16, "runtime", { size: 13, color: "pencil" });
});
