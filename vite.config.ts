// @lovable.dev/vite-tanstack-config already includes the required TanStack, React,
// Tailwind, Nitro, path-alias, and development plugins. Do not add duplicate plugins.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { photoBytes } from "./scripts/photo-bytes.mjs";

export default (env: Parameters<ReturnType<typeof defineConfig>>[0]) => {
  const githubPages = env.mode === "github-pages";

  return defineConfig({
    vite: {
      base: githubPages ? "/my-rasmalai/" : "/",
      plugins: githubPages
        ? [
            {
              name: "portable-scrapbook-photos",
              generateBundle() {
                if (this.environment.name !== "client") return;
                for (const [filename, encoded] of Object.entries(photoBytes)) {
                  this.emitFile({
                    type: "asset",
                    fileName: `photos/${filename}`,
                    source: Buffer.from(encoded, "base64"),
                  });
                }
              },
            },
          ]
        : [],
    },
    // TanStack's own preview server renders the pages at build time. Pages
    // serves the resulting HTML/assets only, so no deployment adapter is needed.
    ...(githubPages ? { nitro: false } : {}),
    tanstackStart: {
      server: { entry: "server" },
      ...(githubPages
        ? {
            pages: [{ path: "/" }, { path: "/letter" }, { path: "/proposal" }],
            prerender: {
              enabled: true,
              autoStaticPathsDiscovery: false,
              crawlLinks: false,
              concurrency: 2,
            },
          }
        : {}),
    },
  })(env);
};
