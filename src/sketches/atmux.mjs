import { sketch } from "./lib.mjs";

export default sketch({ lines: 7, seed: 31, alt: "One workspace per application: it gathers the api, web and infra repositories, with an agent on each. Another application gets its own workspace." }, (s) => {
  s.box(16, 26, 330, 150, { color: "red" });
  s.text(181, 46, "one application", { color: "red", weight: 700 });
  for (const [i, name] of ["api", "web", "infra"].entries()) {
    const x = 36 + i * 102;
    s.box(x, 64, 86, 38, { label: name, size: 15 });
    s.line(x + 43, 104, x + 43, 120);
    s.circle(x + 43, 131, 20);
    s.text(x + 43, 158, "agent", { size: 12, color: "pencil" });
  }
  s.box(372, 50, 152, 104, { color: "pencil" });
  s.text(448, 70, "another app", { size: 15, color: "pencil" });
  s.box(386, 92, 56, 34, { label: "api", size: 13, color: "pencil" });
  s.box(454, 92, 56, 34, { label: "jobs", size: 13, color: "pencil" });
});
