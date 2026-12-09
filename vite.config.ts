// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { photoBytes } from "./scripts/photo-bytes.mjs";

export default (env: Parameters<ReturnType<typeof defineConfig>>[0]) => {
  const githubPages = env.command === "build" && env.mode !== "development";

  return defineConfig({
    vite: {
      base: githubPages ? "/my-rasmalai/" : "/",
      plugins: githubPages ? [{
        name: "portable-scrapbook-photos",
        generateBundle() {
          if (this.environment.name !== "client") return;
          for (const [filename, encoded] of Object.entries(photoBytes)) {
            this.emitFile({ type: "asset", fileName: `photos/${filename}`, source: Buffer.from(encoded, "base64") });
          }
        },
      }] : [],
    },
    ...(githubPages
      ? { nitro: { preset: "node-server", output: { dir: ".output", publicDir: "dist/client" } } }
      : {}),
    tanstackStart: {
      server: { entry: "server" },
      ...(githubPages
        ? {
            pages: [{ path: "/" }, { path: "/letter" }, { path: "/proposal" }],
            prerender: { enabled: true, autoStaticPathsDiscovery: false, crawlLinks: false, concurrency: 2 },
          }
        : {}),
    },
  })(env);
};
