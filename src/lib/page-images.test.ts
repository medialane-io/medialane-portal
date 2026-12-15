import { expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dir, "../..");
const IMAGE = /\/img\/[a-z0-9-]+\.webp/g;

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sources(path);
    return /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) ? [path] : [];
  });
}

const files = sources(join(ROOT, "src")).map((path) => ({ path: relative(ROOT, path), images: [...new Set(readFileSync(path, "utf8").match(IMAGE) ?? [])] }));

test("no page shows more than four photos", () => {
  const crowded = files.filter((file) => file.images.length > 4).map((file) => `${file.path}: ${file.images.length}`);
  expect(crowded).toEqual([]);
});

test("every photo a page names is in public/img, and every photo there is used", () => {
  const used = new Set(files.flatMap((file) => file.images));
  const missing = [...used].filter((image) => !existsSync(join(ROOT, "public", image)));
  const unused = readdirSync(join(ROOT, "public/img"))
    .filter((name) => !name.startsWith("."))
    .map((name) => `/img/${name}`)
    .filter((image) => !used.has(image));
  expect({ missing, unused }).toEqual({ missing: [], unused: [] });
});
