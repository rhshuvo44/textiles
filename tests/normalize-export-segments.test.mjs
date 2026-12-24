import assert from "node:assert/strict";
import {
  mkdir,
  mkdtemp,
  readFile,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import {
  normalizeExportSegments,
  NormalizationError,
} from "../scripts/normalize-export-segments.mjs";

const EXPECTED_ROUTES = ["index.html", "about/index.html"];

async function pathExists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch (error) {
    if (error && error.code === "ENOENT") return false;
    throw error;
  }
}

async function createExportFixture(t) {
  const workspace = await mkdtemp(path.join(tmpdir(), "textiles-export-"));
  t.after(() => rm(workspace, { recursive: true, force: true }));

  const outDir = path.join(workspace, "out");
  await mkdir(path.join(outDir, "about", "__next.seg"), { recursive: true });
  await writeFile(path.join(outDir, "index.html"), "<html>home</html>");
  await writeFile(
    path.join(outDir, "about", "index.html"),
    "<html>about</html>",
  );
  await writeFile(
    path.join(outDir, "about", "__next.seg", "index.txt"),
    "segment-payload",
  );

  return outDir;
}

test("fails clearly when out/ does not exist", async (t) => {
  const workspace = await mkdtemp(path.join(tmpdir(), "textiles-missing-"));
  t.after(() => rm(workspace, { recursive: true, force: true }));

  await assert.rejects(
    () =>
      normalizeExportSegments(path.join(workspace, "out"), {
        expectedHtmlRoutes: EXPECTED_ROUTES,
      }),
    (error) => {
      assert.ok(error instanceof NormalizationError);
      assert.match(error.message, /Static export directory not found/);
      assert.match(error.message, /npm run build/);
      return true;
    },
  );
});

test("fails clearly when out/ is not a directory", async (t) => {
  const workspace = await mkdtemp(path.join(tmpdir(), "textiles-file-"));
  t.after(() => rm(workspace, { recursive: true, force: true }));
  const outFile = path.join(workspace, "out");
  await writeFile(outFile, "not a directory");

  await assert.rejects(
    () =>
      normalizeExportSegments(outFile, {
        expectedHtmlRoutes: EXPECTED_ROUTES,
      }),
    /not a directory/,
  );
});

test("normalizes nested segment files, reports each move and verifies routes", async (t) => {
  const outDir = await createExportFixture(t);
  const reported = [];

  const result = await normalizeExportSegments(outDir, {
    expectedHtmlRoutes: EXPECTED_ROUTES,
    onNormalized: (move) => reported.push(move),
  });

  assert.equal(result.moved, 1);
  assert.equal(result.verifiedRoutes, 2);
  assert.deepEqual(result.moves, [
    {
      from: "about/__next.seg/index.txt",
      to: "about/__next.seg.index.txt",
    },
  ]);
  assert.deepEqual(reported, result.moves);
  assert.equal(
    await readFile(path.join(outDir, "about", "__next.seg.index.txt"), "utf8"),
    "segment-payload",
  );
  assert.equal(
    await pathExists(path.join(outDir, "about", "__next.seg")),
    false,
  );
});

test("is safe to run repeatedly (idempotent second run)", async (t) => {
  const outDir = await createExportFixture(t);

  const first = await normalizeExportSegments(outDir, {
    expectedHtmlRoutes: EXPECTED_ROUTES,
  });
  const second = await normalizeExportSegments(outDir, {
    expectedHtmlRoutes: EXPECTED_ROUTES,
  });

  assert.equal(first.moved, 1);
  assert.equal(second.moved, 0);
  assert.deepEqual(second.moves, []);
  assert.equal(second.verifiedRoutes, 2);
  assert.equal(
    await readFile(path.join(outDir, "about", "__next.seg.index.txt"), "utf8"),
    "segment-payload",
  );
});

test("never overwrites an existing flat destination and leaves source intact", async (t) => {
  const outDir = await createExportFixture(t);
  const destination = path.join(outDir, "about", "__next.seg.index.txt");
  await writeFile(destination, "existing-file");

  await assert.rejects(
    () =>
      normalizeExportSegments(outDir, {
        expectedHtmlRoutes: EXPECTED_ROUTES,
      }),
    (error) => {
      assert.ok(error instanceof NormalizationError);
      assert.match(error.message, /Collision detected/);
      assert.match(error.message, /refusing to overwrite existing file/);
      return true;
    },
  );

  assert.equal(await readFile(destination, "utf8"), "existing-file");
  assert.equal(
    await readFile(
      path.join(outDir, "about", "__next.seg", "index.txt"),
      "utf8",
    ),
    "segment-payload",
  );
});

test("detects an in-run route/path collision before writing anything", async (t) => {
  const outDir = await createExportFixture(t);
  await mkdir(path.join(outDir, "__next.a"), { recursive: true });
  await mkdir(path.join(outDir, "__next.a.x"), { recursive: true });
  await writeFile(path.join(outDir, "__next.a", "x.txt"), "first");
  await writeFile(path.join(outDir, "__next.a.x", "txt"), "second");

  await assert.rejects(
    () =>
      normalizeExportSegments(outDir, {
        expectedHtmlRoutes: EXPECTED_ROUTES,
      }),
    (error) => {
      assert.ok(error instanceof NormalizationError);
      assert.match(error.message, /Route\/path collision detected/);
      return true;
    },
  );

  assert.equal(await pathExists(path.join(outDir, "__next.a.x.txt")), false);
  assert.equal(await pathExists(path.join(outDir, "__next.a")), true);
  assert.equal(await pathExists(path.join(outDir, "__next.a.x")), true);
  assert.equal(
    await pathExists(path.join(outDir, "about", "__next.seg")),
    true,
  );
});

test("fails before modifying anything when expected HTML routes are missing", async (t) => {
  const outDir = await createExportFixture(t);

  await assert.rejects(
    () =>
      normalizeExportSegments(outDir, {
        expectedHtmlRoutes: [...EXPECTED_ROUTES, "missing/index.html"],
      }),
    (error) => {
      assert.ok(error instanceof NormalizationError);
      assert.match(error.message, /missing expected HTML route file/);
      assert.match(error.message, /missing\/index\.html/);
      return true;
    },
  );

  assert.equal(
    await pathExists(path.join(outDir, "about", "__next.seg")),
    true,
  );
  assert.equal(
    await pathExists(path.join(outDir, "about", "__next.seg.index.txt")),
    false,
  );
});
