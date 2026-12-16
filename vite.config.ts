import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFile } from "node:fs/promises";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "shader-source",
      enforce: "pre",
      async load(id) {
        if (/\.(glsl|frag|vert)$/.test(id))
          return "export default " + JSON.stringify(await readFile(id, "utf8"));
      },
    },
  ],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  base: "./",
  build: { outDir: "release", emptyOutDir: true },
});
