import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

// TanStack prerenders into its client output; the runtime bundle is never deployed.
const source = "dist/client";
const staging = ".output/github-pages";
for (const route of ["index.html", "letter/index.html", "proposal/index.html"]) {
  const html = await readFile(`${source}/${route}`, "utf8");
  if (!html.includes("/my-rasmalai/")) {
    throw new Error(`Missing repository base in prerendered ${route}`);
  }
}
await rm(staging, { recursive: true, force: true });
await mkdir(staging, { recursive: true });
await cp(source, staging, { recursive: true });
await rm("dist", { recursive: true, force: true });
await cp(staging, "dist", { recursive: true });
await writeFile("dist/.nojekyll", "");
await cp("dist/index.html", "dist/404.html");
console.log("Exported three prerendered pages and all assets to dist; no server is deployed.");