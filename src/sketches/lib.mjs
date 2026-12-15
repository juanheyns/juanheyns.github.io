// Hand-drawn sketches for the notes: rough.js turns simple shapes into wobbly pen strokes, at build time.
// A fixed seed per sketch: the same drawing on every build. The height is a whole number of ruled lines,
// so the text after a sketch stays on the lines; the drawing scales to the width of the page.
import rough from "roughjs";

export const LH = 28;   // one ruled line, in px (= --lh)
const COLOR = { ink: "var(--ink)", red: "var(--accent-ink)", pencil: "var(--pencil)", hl: "var(--hl)", paper: "var(--paper)" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export function sketch({ lines, width = 540, seed = 1, alt }, draw) {
  const H = lines * LH, gen = rough.generator(), out = [];
  let n = seed;
  const opts = (o = {}) => ({ seed: n++, roughness: 1.1, bowing: 1.2, strokeWidth: 1.4, stroke: o.color || "ink",
    ...(o.fill ? { fill: o.fill, fillStyle: "hachure", hachureGap: 5, fillWeight: 1 } : {}),
    ...(o.bg ? { fill: "paper", fillStyle: "solid" } : {}) });
  const put = (drawable, extra = "") => {
    for (const p of gen.toPaths(drawable)) {
      out.push(`<path d="${p.d}" stroke="${COLOR[p.stroke] || "none"}" stroke-width="${p.strokeWidth}" fill="${COLOR[p.fill] || "none"}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`);
    }
  };
  const s = {
    W: width, H,
    text(x, y, str, { color = "ink", size = 17, anchor = "middle", weight = 400, rotate = 0 } = {}) {
      const tr = rotate ? ` transform="rotate(${rotate} ${x} ${y})"` : "";
      out.push(`<text x="${x}" y="${y}" fill="${COLOR[color]}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" dominant-baseline="middle"${tr}>${esc(str)}</text>`);
    },
    // bg: a paper-coloured inside, so the box hides what lies under it. dashed: a dashed outline.
    box(x, y, w, h, { label, color, fill, bg, dashed, size, labelColor } = {}) {
      put(gen.rectangle(x, y, w, h, opts({ color, fill, bg })), dashed ? ` stroke-dasharray="7 6"` : "");
      if (label) {
        const rows = String(label).split("\n"), lh = (size || 17) * 1.15;
        rows.forEach((r, i) => s.text(x + w / 2, y + h / 2 + (i - (rows.length - 1) / 2) * lh, r, { size, color: labelColor || color || "ink" }));
      }
    },
    circle(cx, cy, d, o = {}) { put(gen.circle(cx, cy, d, opts(o))); },
    line(x1, y1, x2, y2, { color, dashed } = {}) { put(gen.line(x1, y1, x2, y2, opts({ color })), dashed ? ` stroke-dasharray="6 6"` : ""); },
    // An arrow, straight or bent (bend = px off the straight line). head: "end", "start" or "both".
    arrow(x1, y1, x2, y2, { color, dashed, bend = 0, head = "end" } = {}) {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, len = Math.hypot(x2 - x1, y2 - y1) || 1;
      const cx = mx - ((y2 - y1) / len) * bend, cy = my + ((x2 - x1) / len) * bend;
      const dash = dashed ? ` stroke-dasharray="6 6"` : "";
      if (bend) put(gen.curve([[x1, y1], [cx, cy], [x2, y2]], opts({ color })), dash);
      else put(gen.line(x1, y1, x2, y2, opts({ color })), dash);
      const tip = (tx, ty, fx, fy) => {   // two short strokes at the tip, back along the direction it came from
        const a = Math.atan2(ty - fy, tx - fx), k = 11;
        for (const d of [-0.45, 0.45]) put(gen.line(tx, ty, tx - k * Math.cos(a + d), ty - k * Math.sin(a + d), opts({ color })));
      };
      if (head === "end" || head === "both") tip(x2, y2, bend ? cx : x1, bend ? cy : y1);
      if (head === "start" || head === "both") tip(x1, y1, bend ? cx : x2, bend ? cy : y2);
    },
    person(x, y, { color } = {}) {   // a stick figure; (x, y) = top of the head
      s.circle(x, y + 11, 22, { color });
      put(gen.line(x, y + 22, x + 1, y + 58, opts({ color })));
      put(gen.line(x - 17, y + 36, x + 18, y + 35, opts({ color })));
      put(gen.line(x + 1, y + 58, x - 13, y + 82, opts({ color })));
      put(gen.line(x + 1, y + 58, x + 15, y + 81, opts({ color })));
    },
  };
  draw(s);
  return {
    lines, alt,
    svg: `<svg viewBox="0 0 ${width} ${H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${out.join("")}</svg>`,
  };
}
