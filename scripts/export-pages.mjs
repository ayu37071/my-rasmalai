import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

// Prefer TanStack's SPA shell when present; otherwise use the generated root
// HTML entry. GitHub Pages serves the same client app for each app route.
const source = "dist/client";
const staging = ".output/github-pages";
let shell;
try {
  shell = await readFile(`${source}/_shell.html`, "utf8");
} catch {
  shell = await readFile(`${source}/index.html`, "utf8");
}

if (!shell.includes("/my-rasmalai/")) {
  throw new Error("The HTML entry is missing the GitHub Pages repository base path.");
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
console.log("Exported the client app for all three routes and preserved static assets in dist.");
