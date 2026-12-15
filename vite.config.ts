import path from "path";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: "0.0.0.0",
    allowedHosts: [".e2b.app"],
  },
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile(),
    {
      name: "readable-presentation-preview",
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const pathname = req.url?.split("?")[0];
          if (
            pathname !== "/presentation.html" &&
            pathname !== "/presentation.txt"
          )
            return next();
          try {
            const content = await readFile(
              path.join(__dirname, "docs", pathname.slice(1)),
            );
            res.setHeader(
              "Content-Type",
              pathname.endsWith(".html")
                ? "text/html; charset=utf-8"
                : "text/plain; charset=utf-8",
            );
            res.end(content);
          } catch {
            next();
          }
        });
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
