import { defineConfig } from "astro/config";

// Code in posts is printed on a paper slip, so the highlighting uses the notebook's ink colours.
const notebookInk = {
  name: "notebook-ink",
  type: "light",
  colors: { "editor.background": "#fffdf8", "editor.foreground": "#22201c" },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#b8202c" } },
    { scope: ["string", "string.quoted"], settings: { foreground: "#4f6128" } },
    { scope: ["keyword", "storage", "keyword.control"], settings: { fontStyle: "bold" } },
    { scope: ["constant.numeric", "constant.language"], settings: { foreground: "#8a4b12" } },
    { scope: ["entity.name.function", "support.function"], settings: { foreground: "#22201c", fontStyle: "underline" } },
  ],
};

export default defineConfig({
  site: "https://juanheyns.github.io",
  devToolbar: { enabled: false },
  redirects: {   // old addresses
    "/about": "/about-me/",
    "/notebook/walking-away-from-an-agent-session": "/notebook/a-burner-phone-for-my-agent/",
  },
  markdown: { shikiConfig: { theme: notebookInk } },
});
