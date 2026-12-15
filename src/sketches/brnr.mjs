import { sketch } from "./lib.mjs";

export default sketch({ lines: 7, seed: 11, alt: "I talk to a session in the brnr host over ACP; a supervisor agent talks to the same session through the command line." }, (s) => {
  s.person(64, 34);
  s.text(64, 150, "me");
  s.arrow(96, 84, 186, 86, { head: "both" });
  s.text(141, 68, "ACP", { size: 15 });
  s.text(141, 108, "drop in", { size: 14, color: "red" });
  s.text(141, 126, "any time", { size: 14, color: "red" });

  s.box(192, 30, 160, 124);
  s.text(272, 54, "brnr host", { weight: 700 });
  s.box(218, 80, 108, 50, { label: "session", color: "red", labelColor: "ink" });

  s.arrow(410, 86, 356, 88, { head: "both" });
  s.text(383, 68, "CLI", { size: 15 });
  s.box(414, 56, 112, 64, { label: "supervisor\nagent", size: 16 });
  s.text(470, 146, "Claude, Codex", { size: 13, color: "pencil" });
  s.text(470, 164, "or Cursor", { size: 13, color: "pencil" });
});
