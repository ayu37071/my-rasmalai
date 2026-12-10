import { readFile, readdir, stat } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { photoBytes } from "./photo-bytes.mjs";

const base = "/my-rasmalai/";

export async function verifyPages(directory) {
  const root = resolve(directory);
  const titles = new Set();
  let javascript = false;
  let stylesheet = false;
  for (const route of ["index.html", "letter/index.html", "proposal/index.html"]) {
    const html = await readFile(resolve(root, route), "utf8");
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    if (!title || titles.has(title) || !html.includes("<h1")) {
      throw new Error(`Missing distinct prerendered page content: ${route}`);
    }
    titles.add(title);
    for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      const url = match[1];
      if (!url || /^(?:https?:|data:|#)/.test(url)) continue;
      if (!url.startsWith(base)) throw new Error(`Wrong repository asset path in ${route}: ${url}`);
      const relative = decodeURIComponent(url.slice(base.length).split(/[?#]/)[0]);
      const target = resolve(root, relative);
      if (target !== root && !target.startsWith(root + sep)) throw new Error(`Unsafe asset path: ${url}`);
      await stat(target);
      javascript ||= relative.endsWith(".js");
      stylesheet ||= relative.endsWith(".css");
    }
  }
  if (!javascript || !stylesheet) throw new Error("Missing JavaScript or CSS references");
  for (let index = 1; index <= 16; index++) {
    const filename = `us-${index}.jpg`;
    const encoded = photoBytes[filename];
    if (!encoded) throw new Error(`Missing original photograph: ${filename}`);
    const actual = await readFile(resolve(root, "photos", filename));
    if (!actual.equals(Buffer.from(encoded, "base64"))) throw new Error(`Changed photograph: ${filename}`);
  }
  const entries = await readdir(root);
  if (entries.includes("server")) throw new Error("The static artifact contains a server bundle");
  console.log(`Verified ${directory}: three distinct pages, repository asset paths, JavaScript, CSS, and all 16 original photos.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await verifyPages(process.argv[2] ?? "dist");
}