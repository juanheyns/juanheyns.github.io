import { sketch } from "./lib.mjs";

export default sketch({ lines: 6, seed: 71, alt: "A workflow: ready for dev, then implement, then review, then merge. A review that asks for changes goes back to implement." }, (s) => {
  const steps = [["ready\nfor dev", 10], ["implement", 148], ["review", 286], ["merge", 424]];
  const y = 88, w = 104, h = 52;
  steps.forEach(([label, x], i) => {
    s.box(x, y, w, h, { label, size: 16, color: label === "merge" ? "red" : undefined, labelColor: "ink" });
    if (i < steps.length - 1) s.arrow(x + w + 4, y + h / 2, steps[i + 1][1] - 4, y + h / 2);
  });

  s.arrow(338, y - 4, 200, y - 4, { bend: 42, color: "red" });
  s.text(269, 30, "changes requested", { size: 14, color: "red" });
});
