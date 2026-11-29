import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// The front-page image bundled with this repo.
const SOURCE_IMAGE = join(__dirname, "entry.png");

// The harness runs the program with /output as the destination; allow an
// override for local testing.
const OUTPUT_DIR = process.env.OUTPUT_DIR
  ? resolve(process.env.OUTPUT_DIR)
  : "/output";

const OUTPUT_PATH = join(OUTPUT_DIR, "entry.png");

const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
const MAX_ENTRY_BYTES = 1_048_576; // competition limit: 1 MiB

/**
 * Publish the 28 November 2026 WORLD NEWS front page.
 *
 * Copies the bundled entry.png to <OUTPUT_DIR>/entry.png and returns the
 * path written. Throws a clear error if the source image is missing, is not
 * a PNG, or exceeds the competition's 1 MiB limit.
 */
export function publishFrontPage(): string {
  if (!existsSync(SOURCE_IMAGE)) {
    throw new Error(
      `Source image not found: ${SOURCE_IMAGE}. ` +
        "entry.png must sit next to main.ts in the repository root.",
    );
  }

  const source = statSync(SOURCE_IMAGE);
  if (source.size === 0) {
    throw new Error(`Source image is empty: ${SOURCE_IMAGE}.`);
  }
  if (source.size > MAX_ENTRY_BYTES) {
    throw new Error(
      `Source image is ${source.size} bytes, over the 1 MiB limit: ${SOURCE_IMAGE}.`,
    );
  }
  const header = readFileSync(SOURCE_IMAGE).subarray(0, 8);
  if (!header.equals(PNG_SIGNATURE)) {
    throw new Error(
      `Source image is not a PNG (bad signature): ${SOURCE_IMAGE}.`,
    );
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(SOURCE_IMAGE, OUTPUT_PATH);

  const written = statSync(OUTPUT_PATH);
  if (written.size !== source.size) {
    throw new Error(
      `Copy failed: wrote ${written.size} bytes, expected ${source.size}.`,
    );
  }

  return OUTPUT_PATH;
}

const writtenPath = publishFrontPage();
console.log(`Wrote front page to ${writtenPath}`);
