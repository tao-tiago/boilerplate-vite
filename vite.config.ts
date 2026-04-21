import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import tsconfigPaths from "vite-tsconfig-paths"

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    port: 3000,
    host: "127.0.0.1"
  },
  plugins: [react(), tsconfigPaths()],
  build: {
    chunkSizeWarningLimit: 5000
  }
})
