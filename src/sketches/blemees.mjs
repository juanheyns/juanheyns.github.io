import { sketch } from "./lib.mjs";

export default sketch({ lines: 7, seed: 61, alt: "Many terminal windows with Claude and Codex agents go through the blemees agent daemon into one window that lists all the sessions." }, (s) => {
  const pile = [["claude", 18, 30], ["codex", 34, 50], ["claude", 50, 70], ["codex", 66, 90]];
  for (const [name, x, y] of pile) {
    s.box(x, y, 98, 58, { bg: true });
    s.line(x + 4, y + 18, x + 94, y + 18);
    s.text(x + 10, y + 10, name, { size: 12, anchor: "start" });
  }
  s.text(92, 174, "too many windows", { size: 13, color: "pencil" });

  s.arrow(170, 118, 214, 104);
  s.box(218, 72, 94, 56, { label: "agent\ndaemon", size: 15 });
  s.arrow(316, 100, 352, 100);

  s.box(356, 30, 168, 140, { color: "red" });
  s.line(360, 54, 520, 54, { color: "red" });
  s.text(440, 43, "one window", { size: 14, color: "red" });
  ["claude", "codex", "claude", "codex"].forEach((name, i) => {
    const y = 76 + i * 24;
    s.circle(376, y, 8);
    s.text(390, y, name + " session", { size: 13, anchor: "start" });
  });
});
