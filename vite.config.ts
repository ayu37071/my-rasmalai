// @lovable.dev/vite-tanstack-config already includes the required TanStack, React,
// Tailwind, Nitro, path-alias, and development plugins. Do not add duplicate plugins.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { photoBytes } from "./scripts/photo-bytes.mjs";

export default (env: Parameters<ReturnType<typeof defineConfig>>[0]) => {
  const githubPages = env.command === "build" && env.mode !== "development";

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
    tanstackStart: {
      server: { entry: "server" },
      ...(githubPages ? { spa: { enabled: true } } : {}),
    },
  })(env);
};
