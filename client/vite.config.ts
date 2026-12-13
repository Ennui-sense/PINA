import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";
import { imagetools } from "vite-imagetools";
import { resolve } from "path";

export default defineConfig({
  plugins: [
    react(),
    svgr(),
    imagetools({
      include: /\.(png|jpe?g)$/i,
      defaultDirectives: new URLSearchParams({
        format: "webp",
        quality: "85",
      }),
    }),
  ],

  resolve: {
    alias: {
      "~": resolve(import.meta.dirname, "src"),
    },
  },
});
