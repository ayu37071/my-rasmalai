import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { verifyPages } from "./verify-pages.mjs";

// Confirmed output of TanStack Start's native prerender with nitro disabled.
// Never substitute an SPA shell or overwrite the independently rendered pages.
const source = "dist/client";
const staging = ".output/github-pages";
await verifyPages(source);

await rm(staging, { recursive: true, force: true });
await mkdir(staging, { recursive: true });
await cp(source, staging, { recursive: true });

await rm("dist", { recursive: true, force: true });
await cp(staging, "dist", { recursive: true });
await writeFile("dist/.nojekyll", "");
await verifyPages("dist");
console.log("Exported the three prerendered pages and static assets to dist; no server is deployed.");
