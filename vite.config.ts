import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { wgslVitePlugin } from "vgpu/client";
import { defineConfig, loadEnv, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function localApiPlugin(): Plugin {
  return {
    name: "local-api-contact",
    configureServer(server) {
      const env = loadEnv(server.config.mode, __dirname, "");
      for (const [k, v] of Object.entries(env)) {
        if (!(k in process.env)) process.env[k] = v;
      }

      server.middlewares.use("/api/contact", async (req, res, next) => {
        try {
          const mod = await server.ssrLoadModule("/api/contact.ts");
          await mod.default(req, res);
        } catch (err) {
          next(err);
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), wgslVitePlugin({ minify: true }), viteSingleFile(), localApiPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
