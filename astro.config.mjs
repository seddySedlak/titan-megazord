// astro config: tailwind, self-hosted fonts, site url
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

const LATIN = "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";
const LATIN_EXT = "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF";
const dir = "./src/assets/fonts/";

// builds latin + latin-ext variants for one font file name and weight
function variants(file, weight) {
  return [
    { src: [`${dir}${file}-latin-${weight}-normal.woff2`], weight, style: "normal", unicodeRange: [LATIN] },
    { src: [`${dir}${file}-latin-ext-${weight}-normal.woff2`], weight, style: "normal", unicodeRange: [LATIN_EXT] },
  ];
}

export default defineConfig({
  site: "https://titan-megazord.vercel.app",
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Big Shoulders Display",
      cssVariable: "--font-big-shoulders",
      fallbacks: ["Impact", "sans-serif"],
      options: { variants: variants("big-shoulders-display", 900) },
    },
    {
      provider: fontProviders.local(),
      name: "Space Mono",
      cssVariable: "--font-space-mono",
      fallbacks: ["monospace"],
      options: { variants: [...variants("space-mono", 400), ...variants("space-mono", 700)] },
    },
  ],
});
