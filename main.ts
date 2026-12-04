// THE WORLD TODAY — Friday, 4 December 2026
// make.fun news-image-20261204 entry.
//
// Copies the pre-rendered front page (entry.png, a 1024x1024 JPEG) into
// $MAKEFUN_OUTPUT_DIR/entry.png, then verifies the copy it wrote:
//   - JPEG magic bytes (FF D8 FF) and end marker (FF D9)
//   - dimensions read from the JPEG header (must be exactly 1024x1024)
//   - size under the 1 MiB gate limit
//   - SHA-256 identical to the source file in this repository
// Both runs write byte-identical output.
//
// Node 22, standard library only (node:fs, node:path, node:crypto).
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DAY = "Friday, 4 December 2026";
const STORIES = 30;
const REGIONS = 12;
const CONTINENTS = 6;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const MAX_BYTES = 1048576;

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const destPath = join(outDir, "entry.png");

copyFileSync(sourcePath, destPath);

const sourceBytes = readFileSync(sourcePath);
const outBytes = readFileSync(destPath);
const size = statSync(destPath).size;
const sha256 = createHash("sha256").update(outBytes).digest("hex");
const sourceSha256 = createHash("sha256").update(sourceBytes).digest("hex");

function fail(message: string): never {
  console.error(`verification failed: ${message}`);
  process.exit(1);
}

// --- magic bytes: file must start FF D8 FF and end FF D9 ---
if (outBytes[0] !== 0xff || outBytes[1] !== 0xd8 || outBytes[2] !== 0xff) {
  fail("not a JPEG (bad magic bytes)");
}
if (outBytes[outBytes.length - 2] !== 0xff || outBytes[outBytes.length - 1] !== 0xd9) {
  fail("not a whole JPEG (missing end marker)");
}

// --- dimensions: walk JPEG segments to the Start-Of-Frame marker ---
function jpegDimensions(bytes: Buffer): { width: number; height: number } {
  let i = 2; // skip SOI (FF D8)
  while (i + 9 < bytes.length) {
    if (bytes[i] !== 0xff) fail("corrupt JPEG segment stream");
    const marker = bytes[i + 1];
    // SOF0 (0xC0) and SOF2 (0xC2) carry height then width (big-endian u16)
    if (marker === 0xc0 || marker === 0xc2) {
      const height = (bytes[i + 5] << 8) | bytes[i + 6];
      const width = (bytes[i + 7] << 8) | bytes[i + 8];
      return { width, height };
    }
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2; // standalone markers have no length field
      continue;
    }
    const segLen = (bytes[i + 2] << 8) | bytes[i + 3];
    if (segLen < 2) fail("corrupt JPEG segment length");
    i += 2 + segLen;
  }
  fail("no Start-Of-Frame marker found");
}

const { width, height } = jpegDimensions(outBytes);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(`dimensions ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
}
if (size > MAX_BYTES) {
  fail(`size ${size} bytes exceeds the 1 MiB limit`);
}
if (sha256 !== sourceSha256) {
  fail("output hash differs from the source entry.png");
}

console.log(`THE WORLD TODAY — ${DAY}`);
console.log(`${STORIES} stories, ${REGIONS} regions, ${CONTINENTS} continents`);
console.log(`wrote ${destPath}`);
console.log(`format: JPEG ${width}x${height}, ${size} bytes (limit ${MAX_BYTES})`);
console.log(`sha256: ${sha256}`);
console.log("checks: magic OK, end marker OK, dimensions OK, size OK, hash matches source");
