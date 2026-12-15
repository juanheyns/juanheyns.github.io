import { sketch } from "./lib.mjs";

export default sketch({ lines: 7, seed: 41, alt: "A skill as software: I fork the original skill into my own remix and keep pulling its updates; I send suggested changes back upstream." }, (s) => {
  s.box(28, 22, 170, 50, { label: "the original skill" });
  s.box(342, 116, 170, 50, { label: "my remix", color: "red", labelColor: "ink" });

  s.arrow(202, 40, 424, 110, { bend: -46 });
  s.text(436, 52, "fork, then pull", { size: 14, anchor: "start" });
  s.text(436, 70, "its updates", { size: 14, anchor: "start" });

  s.arrow(338, 148, 110, 78, { bend: -46, dashed: true, color: "red" });
  s.text(150, 140, "send changes", { size: 14, color: "red" });
  s.text(150, 158, "back upstream", { size: 14, color: "red" });
});
