import { sketch } from "./lib.mjs";

export default sketch({ lines: 7, seed: 33, alt: "I sign in once in a real browser, with SSO and MFA. The saved session serves a CLI for me and an MCP server for my agents. When it expires, a headless browser renews it with no input." }, (s) => {
  s.person(34, 34);
  s.text(34, 142, "me", { size: 13, color: "pencil" });
  s.box(70, 42, 124, 54, { label: "browser\nSSO, MFA", size: 15 });

  s.arrow(198, 69, 262, 69);
  s.text(230, 52, "sign in once", { size: 13 });

  s.circle(298, 69, 58, { color: "red" });
  s.text(298, 69, "session", { size: 13, color: "red" });

  s.arrow(326, 58, 362, 44);
  s.arrow(326, 80, 362, 104);
  s.box(366, 24, 156, 38, { label: "CLI: for me", size: 14 });
  s.box(366, 86, 156, 38, { label: "MCP: my agents", size: 14 });

  s.arrow(290, 104, 150, 104, { dashed: true, bend: -30, color: "pencil" });
  s.text(220, 156, "expired? renewed headless, no input", { size: 13, color: "pencil" });
});
