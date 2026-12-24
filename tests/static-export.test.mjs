import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { EXPECTED_HTML_ROUTES } from "../scripts/normalize-export-segments.mjs";

const outDir = path.resolve(import.meta.dirname, "..", "out");

function requireBuildOutput() {
  assert.ok(
    existsSync(path.join(outDir, "index.html")),
    'Static export output not found in "out/". Run "npm run build" before running this test.',
  );
}

async function findNestedNextDirectories(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const found = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const entryPath = path.join(directory, entry.name);
    if (entry.name.startsWith("__next.")) {
      found.push(path.relative(outDir, entryPath).split(path.sep).join("/"));
      continue;
    }
    found.push(...(await findNestedNextDirectories(entryPath)));
  }

  return found;
}

async function findFlatSegmentFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  let count = 0;

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      count += await findFlatSegmentFiles(entryPath);
    } else if (entry.name.startsWith("__next.")) {
      count += 1;
    }
  }

  return count;
}

test("static export contains every expected HTML route", async () => {
  requireBuildOutput();

  const missing = [];
  for (const route of EXPECTED_HTML_ROUTES) {
    if (!existsSync(path.join(outDir, route))) missing.push(route);
  }

  assert.deepEqual(missing, []);
  assert.equal(EXPECTED_HTML_ROUTES.length, 34);
});

test("static export contains required root assets and metadata files", () => {
  requireBuildOutput();

  for (const file of [
    "404.html",
    "sitemap.xml",
    "robots.txt",
    "manifest.webmanifest",
    "favicon.ico",
    "og-image.jpg",
  ]) {
    assert.ok(existsSync(path.join(outDir, file)), `Missing out/${file}`);
  }
});

test("static export manifest is valid JSON with required app fields", async () => {
  requireBuildOutput();

  const manifest = JSON.parse(
    await readFile(path.join(outDir, "manifest.webmanifest"), "utf8"),
  );
  assert.equal(typeof manifest.name, "string");
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0);
});

test("static export has no nested __next.* directories and keeps flat segment files", async () => {
  requireBuildOutput();

  const nested = await findNestedNextDirectories(outDir);
  assert.deepEqual(nested, []);

  const flatSegmentCount = await findFlatSegmentFiles(outDir);
  assert.ok(
    flatSegmentCount > 0,
    "Expected flat dotted __next.* segment files after normalization",
  );
});

test("static export does not contain a backend API directory", () => {
  requireBuildOutput();
  assert.equal(existsSync(path.join(outDir, "api")), false);
});
