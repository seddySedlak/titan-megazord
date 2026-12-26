// measures display text widths at build time so headings can fill their container with pure css
import * as fontkit from "fontkit";
import { resolve } from "node:path";

const font = fontkit.openSync(resolve("src/assets/fonts/big-shoulders-display-latin-900-normal.woff2"));

// returns the font size that makes uppercase text exactly as wide as its container
export function fitSize(text) {
  const width = font.layout(text.toUpperCase()).advanceWidth / font.unitsPerEm;
  return `calc(100cqi / ${width.toFixed(4)})`;
}
