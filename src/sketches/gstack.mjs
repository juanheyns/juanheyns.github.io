import { sketch } from "./lib.mjs";

export default sketch({ lines: 6, seed: 51, alt: "gstack is a whole stack of skills; I lifted two of them, browse and design, out into small tools that install on their own." }, (s) => {
  s.text(30, 86, "gstack", { weight: 700, rotate: -90 });
  const rows = ["plan", "review", "ship", "qa", "browse", "design"];
  rows.forEach((r, i) => {
    const out = r === "browse" || r === "design";
    s.box(48, 12 + i * 24, 140, 24, { label: r, size: 14, color: out ? "red" : "ink", labelColor: out ? "red" : "ink" });
  });
  s.arrow(192, 120, 336, 52, { bend: -20 });
  s.arrow(192, 146, 336, 118, { bend: -14 });
  s.box(340, 30, 150, 44, { label: "browse" });
  s.box(340, 96, 150, 44, { label: "design" });
  s.text(415, 158, "each one on its own", { size: 13, color: "pencil" });
});
