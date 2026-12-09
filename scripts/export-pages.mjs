import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

// TanStack SPA mode emits one client-rendered shell. Copy it to each route so
// GitHub Pages can serve direct visits and refreshes without a server rewrite.
const source = "dist/client";
const staging = ".output/github-pages";
const shellPath = `${source}/_shell.html`;
const shell = await readFile(shellPath, "utf8");

if (!shell.includes("/my-rasmalai/")) {
  throw new Error("The SPA shell is missing the GitHub Pages repository base path.");
}

await rm(staging, { recursive: true, force: true });
await mkdir(staging, { recursive: true });
await cp(source, staging, { recursive: true });

for (const route of ["index.html", "letter/index.html", "proposal/index.html", "404.html"]) {
  const destination = `${staging}/${route}`;
  await mkdir(destination.slice(0, destination.lastIndexOf("/")), { recursive: true });
  await writeFile(destination, shell);
}

await rm("dist", { recursive: true, force: true });
await cp(staging, "dist", { recursive: true });
await writeFile("dist/.nojekyll", "");
console.log("Exported the SPA shell for all three routes and preserved static assets in dist.");
