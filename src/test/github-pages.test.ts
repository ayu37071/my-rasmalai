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
      const pages = new Map<string, string>();
      for (const route of ["", "letter", "proposal"]) {
        const html = `<html><head><title>${route || "home"}</title><link href="/my-rasmalai/assets/site.css" rel="stylesheet"></head><body><h1>${route || "home"}</h1><script src="/my-rasmalai/assets/site.js"></script></body></html>`;
        pages.set(route, html);
        mkdirSync(join(directory, "dist/client", route), { recursive: true });
        writeFileSync(join(directory, "dist/client", route, "index.html"), html);
      }
      mkdirSync(join(directory, "dist/client/assets"), { recursive: true });
      writeFileSync(join(directory, "dist/client/assets/site.js"), "export {};");
      writeFileSync(join(directory, "dist/client/assets/site.css"), "body {}");
      mkdirSync(join(directory, "dist/client/photos"), { recursive: true });
      for (const [filename, encoded] of Object.entries(photoBytes)) {
        writeFileSync(join(directory, "dist/client/photos", filename), Buffer.from(encoded, "base64"));
      }
      mkdirSync(join(directory, "dist/server"), { recursive: true });
      writeFileSync(join(directory, "dist/server/index.js"), "server-only");
      execFileSync(process.execPath, [resolve("scripts/export-pages.mjs")], { cwd: directory });
      for (const [route, html] of pages) {
        expect(readFileSync(join(directory, "dist", route, "index.html"), "utf8")).toBe(html);
      }
      expect(existsSync(join(directory, "dist/.nojekyll"))).toBe(true);
      expect(existsSync(join(directory, "dist/server"))).toBe(false);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });

  it("refuses a shell-only build instead of manufacturing missing route pages", () => {
    const directory = mkdtempSync(join(tmpdir(), "rasmalai-shell-"));
    try {
      mkdirSync(join(directory, "dist/client"), { recursive: true });
      writeFileSync(join(directory, "dist/client/_shell.html"), "shell");
      expect(() => execFileSync(process.execPath, [resolve("scripts/export-pages.mjs")], { cwd: directory, stdio: "pipe" })).toThrow();
      expect(existsSync(join(directory, "dist/client/_shell.html"))).toBe(true);
      expect(existsSync(join(directory, "dist/letter/index.html"))).toBe(false);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });
});