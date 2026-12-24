/* global console */
import { constants } from "node:fs";
import { copyFile, lstat, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Route HTML files that must exist after a successful static export.
 * Keep this list in sync when routes are intentionally added or removed.
 */
export const EXPECTED_HTML_ROUTES = [
  "index.html",
  "404.html",
  "about/index.html",
  "blog/index.html",
  "blog/choosing-knit-fabrics-for-your-collection/index.html",
  "blog/from-sketch-to-shipment-sampling-workflow/index.html",
  "blog/understanding-yarn-options-for-knit-production/index.html",
  "career/index.html",
  "certifications/index.html",
  "clients/index.html",
  "contact/index.html",
  "customers/index.html",
  "gallery/index.html",
  "gallery/cargo-pant/index.html",
  "gallery/polo-shirt/index.html",
  "gallery/sweat-shirt/index.html",
  "gallery/t-shirt/index.html",
  "gallery/tank-top/index.html",
  "manufacturing-process/index.html",
  "merchandising/index.html",
  "privacy-policy/index.html",
  "products/index.html",
  "products/cargo-pant/index.html",
  "products/polo-shirt/index.html",
  "products/sweat-shirt/index.html",
  "products/t-shirt/index.html",
  "products/tank-top/index.html",
  "quality-control/index.html",
  "services/index.html",
  "services/custom-fashion-design-development/index.html",
  "services/knit-garments-manufacturer-exporter/index.html",
  "services/wholesale-export/index.html",
  "services/yarn-wholesaler/index.html",
  "sustainability/index.html",
];

export class NormalizationError extends Error {
  constructor(message) {
    super(message);
    this.name = "NormalizationError";
  }
}

function isPathInside(parent, candidate) {
  const relative = path.relative(parent, candidate);
  return (
    relative !== "" && !relative.startsWith("..") && !path.isAbsolute(relative)
  );
}

function displayPath(outDir, filePath) {
  return path.relative(outDir, filePath).split(path.sep).join("/");
}

async function pathExists(filePath) {
  try {
    await lstat(filePath);
    return true;
  } catch (error) {
    if (error && error.code === "ENOENT") return false;
    throw error;
  }
}

async function collectFiles(directory, outDir) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);

    if (entry.isSymbolicLink()) {
      throw new NormalizationError(
        `Refusing to normalize symbolic link inside nested export directory: "${displayPath(outDir, entryPath)}".`,
      );
    }

    if (entry.isDirectory()) {
      files.push(...(await collectFiles(entryPath, outDir)));
    } else if (entry.isFile()) {
      if (!isPathInside(outDir, entryPath)) {
        throw new NormalizationError(
          `Source path escapes the static export directory: "${entryPath}".`,
        );
      }
      files.push(entryPath);
    }
  }

  return files;
}

async function findSegmentDirectories(directory, outDir, result = []) {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const entryPath = path.join(directory, entry.name);
    if (!isPathInside(outDir, entryPath)) {
      throw new NormalizationError(
        `Nested directory escapes the static export directory: "${entryPath}".`,
      );
    }

    if (entry.name.startsWith("__next.")) {
      result.push(entryPath);
      continue;
    }

    await findSegmentDirectories(entryPath, outDir, result);
  }

  return result;
}

async function verifyExpectedRoutes(outDir, expectedHtmlRoutes) {
  const missing = [];

  for (const route of expectedHtmlRoutes) {
    const routePath = path.resolve(outDir, route);
    if (!isPathInside(outDir, routePath)) {
      throw new NormalizationError(
        `Expected HTML route resolves outside the static export directory: "${route}".`,
      );
    }

    try {
      const routeStats = await stat(routePath);
      if (!routeStats.isFile()) missing.push(route);
    } catch (error) {
      if (error && error.code === "ENOENT") {
        missing.push(route);
      } else {
        throw error;
      }
    }
  }

  if (missing.length > 0) {
    throw new NormalizationError(
      `Static export is missing expected HTML route file(s): ${missing
        .map((route) => `"${route}"`)
        .join(
          ", ",
        )}. Build may have failed or routes changed; update EXPECTED_HTML_ROUTES if the change was intentional.`,
    );
  }
}

async function planMoves(outDir, segmentDirectories) {
  const moves = [];
  const destinationSources = new Map();

  for (const segmentDirectory of segmentDirectories) {
    const parentDirectory = path.dirname(segmentDirectory);

    if (!isPathInside(outDir, parentDirectory) && parentDirectory !== outDir) {
      throw new NormalizationError(
        `Parent directory escapes the static export directory: "${parentDirectory}".`,
      );
    }

    const files = await collectFiles(segmentDirectory, outDir);

    for (const source of files) {
      if (!isPathInside(segmentDirectory, source)) {
        throw new NormalizationError(
          `Source file is outside its nested export directory: "${source}".`,
        );
      }

      const relativeFromParent = path.relative(parentDirectory, source);
      const flatName = relativeFromParent.split(path.sep).join(".");

      if (
        !flatName ||
        flatName === "." ||
        flatName === ".." ||
        path.basename(flatName) !== flatName ||
        flatName.includes("/") ||
        flatName.includes("\\")
      ) {
        throw new NormalizationError(
          `Refusing unsafe normalized filename "${flatName}" derived from "${displayPath(
            outDir,
            source,
          )}".`,
        );
      }

      const destination = path.resolve(parentDirectory, flatName);
      if (!isPathInside(outDir, destination)) {
        throw new NormalizationError(
          `Destination path escapes the static export directory: "${displayPath(
            outDir,
            destination,
          )}".`,
        );
      }

      const plannedSource = destinationSources.get(destination);
      if (plannedSource && plannedSource !== source) {
        throw new NormalizationError(
          `Route/path collision detected: "${displayPath(
            outDir,
            plannedSource,
          )}" and "${displayPath(
            outDir,
            source,
          )}" both normalize to "${displayPath(outDir, destination)}".`,
        );
      }

      if (await pathExists(destination)) {
        throw new NormalizationError(
          `Collision detected: refusing to overwrite existing file "${displayPath(
            outDir,
            destination,
          )}" while normalizing "${displayPath(outDir, source)}".`,
        );
      }

      destinationSources.set(destination, source);
      moves.push({
        source,
        destination,
        from: displayPath(outDir, source),
        to: displayPath(outDir, destination),
        segmentDirectory,
      });
    }
  }

  return moves;
}

/**
 * Normalize Next.js 16.5.3 Windows static export output.
 *
 * Next.js writes RSC segment data into nested `__next.*` directories on
 * Windows because `path.relative()` yields backslashes. The client requests
 * flat dotted filenames instead. This function pre-validates every move,
 * refuses to overwrite existing files, reports collisions before changing
 * anything, and is safe to run repeatedly.
 */
export async function normalizeExportSegments(outDir, options = {}) {
  const { expectedHtmlRoutes = EXPECTED_HTML_ROUTES, onNormalized } = options;
  const resolvedOutDir = path.resolve(outDir);

  let outStats;
  try {
    outStats = await stat(resolvedOutDir);
  } catch (error) {
    if (error && error.code === "ENOENT") {
      throw new NormalizationError(
        `Static export directory not found: "${resolvedOutDir}". Run "npm run build" first.`,
      );
    }
    throw error;
  }

  if (!outStats.isDirectory()) {
    throw new NormalizationError(
      `Static export path is not a directory: "${resolvedOutDir}".`,
    );
  }

  // Pre-check expected routes before changing anything.
  await verifyExpectedRoutes(resolvedOutDir, expectedHtmlRoutes);

  const segmentDirectories = await findSegmentDirectories(
    resolvedOutDir,
    resolvedOutDir,
  );
  const moves = await planMoves(resolvedOutDir, segmentDirectories);

  for (const move of moves) {
    try {
      await copyFile(move.source, move.destination, constants.COPYFILE_EXCL);
    } catch (error) {
      if (error && error.code === "EEXIST") {
        throw new NormalizationError(
          `Collision detected: destination "${move.to}" appeared before copy and was not overwritten.`,
        );
      }
      throw new NormalizationError(
        `Failed to normalize "${move.from}" -> "${move.to}": ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
    if (typeof onNormalized === "function") {
      onNormalized({ from: move.from, to: move.to });
    }
  }

  for (const segmentDirectory of segmentDirectories) {
    await rm(segmentDirectory, { recursive: true });
  }

  // Verify again after normalization and directory cleanup.
  await verifyExpectedRoutes(resolvedOutDir, expectedHtmlRoutes);

  return {
    moved: moves.length,
    moves: moves.map(({ from, to }) => ({ from, to })),
    verifiedRoutes: expectedHtmlRoutes.length,
  };
}

async function main() {
  const outDir = path.resolve(import.meta.dirname, "..", "out");

  try {
    const result = await normalizeExportSegments(outDir, {
      onNormalized: ({ from, to }) => {
        console.log(`Normalized: ${from} -> ${to}`);
      },
    });

    if (result.moved === 0) {
      console.log(
        "Static export already normalized; no nested Next.js segment files found.",
      );
    } else {
      console.log(
        `Normalized ${result.moved} nested Next.js segment export file(s).`,
      );
    }
    console.log(
      `Verified ${result.verifiedRoutes} expected HTML route file(s).`,
    );
  } catch (error) {
    console.error(
      error instanceof Error
        ? error.message
        : `Normalization failed: ${String(error)}`,
    );
    process.exitCode = 1;
  }
}

const isMain =
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) ===
    path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  await main();
}
