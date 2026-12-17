import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [react()],
  build: {
    // This server never builds. Vite ignores outDir while emptyOutDir is on,
    // so a rebuild of dist/ kept serving the first copy of the package.
    emptyOutDir: false,
  },
  server: {
    port: 5178,
  },
})
