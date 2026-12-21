// The sketches, by name: <figure class="sketch" data-sketch="NAME"></figure> in a note becomes the drawing.
import brnr from "./brnr.mjs";
import socketchat from "./socketchat.mjs";
import atmux from "./atmux.mjs";
import newTricks from "./new-tricks.mjs";
import gstack from "./gstack.mjs";
import blemees from "./blemees.mjs";
import sessionTemplate from "./session-template.mjs";
import workflow from "./workflow.mjs";
import catalyst from "./catalyst.mjs";

export const sketches = { brnr, socketchat, atmux, "new-tricks": newTricks, gstack, blemees, "session-template": sessionTemplate, workflow, catalyst };

// In a note's HTML: fill each sketch figure with its drawing.
export function fillSketches(html) {
  return html.replace(/<figure class="sketch" data-sketch="([\w-]+)"><\/figure>/g, (_, name) => {
    const sk = sketches[name];
    if (!sk) throw new Error(`unknown sketch "${name}"`);
    return `<figure class="sketch" role="img" aria-label="${sk.alt.replace(/"/g, "&quot;")}" style="--lines: ${sk.lines}">${sk.svg}</figure>`;
  });
}
