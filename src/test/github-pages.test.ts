import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { photoBytes } from "../../scripts/photo-bytes.mjs";

describe("Credential-free GitHub Pages assets", () => {
  it("preserves every one of the sixteen original photographs", () => {
    expect(Object.keys(photoBytes)).toHaveLength(16);
    for (let index = 1; index <= 16; index++) {
      const filename = `us-${index}.jpg`;
      const encoded = photoBytes[filename];
      expect(encoded, filename).toBeDefined();
      if (!encoded) throw new Error(`Missing ${filename}`);
      const pointer = JSON.parse(readFileSync(resolve(`src/assets/photos/${filename}.asset.json`), "utf8")) as { size: number };
      const bytes = Buffer.from(encoded, "base64");
      expect(bytes.length, filename).toBe(pointer.size);
      expect([...bytes.subarray(0, 2)], filename).toEqual([255, 216]);
    }
  });

  it("exports the static dist folder without publishing a server", () => {
    const directory = mkdtempSync(join(tmpdir(), "rasmalai-pages-"));
    try {
      const html = '<html><script src="/my-rasmalai/assets/site.js"></script></html>';
      for (const route of ["", "letter", "proposal"]) {
        mkdirSync(join(directory, "dist/client", route), { recursive: true });
        writeFileSync(join(directory, "dist/client", route, "index.html"), html);
      }
      mkdirSync(join(directory, "dist/server"), { recursive: true });
      writeFileSync(join(directory, "dist/server/index.js"), "server-only");
      execFileSync(process.execPath, [resolve("scripts/export-pages.mjs")], { cwd: directory });
      for (const route of ["index.html", "letter/index.html", "proposal/index.html", "404.html"]) {
        expect(readFileSync(join(directory, "dist", route), "utf8")).toBe(html);
      }
      expect(existsSync(join(directory, "dist/.nojekyll"))).toBe(true);
      expect(existsSync(join(directory, "dist/server"))).toBe(false);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });
});