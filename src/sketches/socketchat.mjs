import { sketch } from "./lib.mjs";

export default sketch({ lines: 6, seed: 21, alt: "On the same machine, a script, a CI job and another agent push messages through one Unix socket into a running Claude session, which replies through the same socket." }, (s) => {
  s.text(20, 14, "the same machine", { size: 13, color: "pencil", anchor: "start" });
  s.box(20, 30, 116, 30, { label: "a script", size: 14 });
  s.box(20, 72, 116, 30, { label: "a CI job", size: 14 });
  s.box(20, 114, 116, 30, { label: "another agent", size: 14 });
  s.arrow(140, 45, 224, 80);
  s.arrow(140, 87, 222, 87);
  s.arrow(140, 129, 224, 95);

  s.circle(248, 87, 44, { color: "red" });
  s.text(248, 87, "sock", { size: 13, color: "red" });
  s.text(248, 128, "Unix socket", { size: 13, color: "red" });

  s.arrow(274, 80, 340, 80);
  s.text(306, 64, "push", { size: 13 });
  s.arrow(340, 96, 274, 96, { dashed: true });
  s.text(306, 114, "reply", { size: 13, color: "pencil" });

  s.box(344, 52, 176, 72, { label: "running\nClaude session" });
});
