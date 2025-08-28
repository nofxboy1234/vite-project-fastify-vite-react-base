import { join } from "path";

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import viteFastifyReact from "@fastify/react/plugin";

// https://vite.dev/config/
export default defineConfig({
  root: join(import.meta.dirname, "src", "client"),
  build: {
    emptyOutDir: true,
    outDir: join(import.meta.dirname, "dist"),
  },
  plugins: [react(), viteFastifyReact({ ts: true })],
});
