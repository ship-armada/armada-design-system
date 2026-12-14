import { rmSync } from "node:fs"
import { resolve } from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import dts from "vite-plugin-dts"

export default defineConfig({
  plugins: [
    {
      name: "clear-stale-react-dts",
      buildStart() {
        rmSync(resolve(import.meta.dirname, "dist/react.d.ts"), { force: true })
      },
    },
    react(),
    dts({
      rollupTypes: true,
      tsconfigPath: "./tsconfig.json",
    }),
  ],
  build: {
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      formats: ["es"],
      fileName: "react",
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime", "@floating-ui/react"],
      output: {
        assetFileNames: "components.css",
      },
    },
  },
})
