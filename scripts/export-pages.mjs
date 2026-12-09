import { access, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

// TanStack/Nitro writes the client site to .output/public. The dist/client
// fallback keeps the export script independently testable.
async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

const source = (await exists(".output/public/index.html"))
  ? ".output/public"
  : "dist/client";
const staging = ".output/github-pages";
const shell = await readFile(`${source}/index.html`, "utf8");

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
console.log(`Exported the client site from ${source} for all three routes; static assets are preserved in dist.`);
