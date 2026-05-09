// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only, optional),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// Cloudflare Workers: set `cloudflare: true` (or remove `cloudflare: false`) so the build emits
// `dist/server` + worker assets for wrangler; static hosts (Vercel/Render) keep it off so
// `npm run build` writes a prerendered SPA into `dist/`.
export default defineConfig({
  cloudflare: false,
  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: true,
      crawlLinks: true,
    },
  },
  vite: {
    build: {
      outDir: "dist",
    },
    environments: {
      client: {
        build: {
          outDir: "dist",
        },
      },
      ssr: {
        build: {
          // Keep SSR chunks out of the static publish root (`dist/`) for Vercel/Render static hosting.
          outDir: ".tanstack/server-build",
        },
      },
    },
    server: {
      allowedHosts: true,
    },
    preview: {
      allowedHosts: true,
      host: true,
    },
  },
});
