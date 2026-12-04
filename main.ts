// THE WORLD TODAY — Friday 4 December 2026 (make.fun news-image-20261204).
//
// A one-file entry: the front page is rendered in advance (Python PIL +
// photorealistic lead photos) and shipped as entry.png beside this file.
// This program copies it to the grader's output directory, then proves the
// copy is exact by comparing bytes. No network, no randomness: two runs
// write byte-identical output.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const sourcePath = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const destPath = join(outDir, 'entry.png');

const bytes = readFileSync(sourcePath);

// --- Gate-shaped checks, done here so a local run fails loudly first. ---
const problems: string[] = [];
if (bytes.length > MAX_BYTES) {
  problems.push(`entry.png is ${bytes.length} bytes (max ${MAX_BYTES})`);
}
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngMagic.every((v, i) => bytes[i] === v);
const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
if (!isPng && !isJpeg) {
  problems.push('entry.png is neither PNG nor JPEG by its first bytes');
}
const dims = isPng ? pngDims(bytes) : isJpeg ? jpegDims(bytes) : null;
if (dims === null) {
  problems.push('could not read entry.png dimensions from its header');
} else if (dims.width > MAX_SIDE || dims.height > MAX_SIDE) {
  problems.push(`entry.png is ${dims.width}x${dims.height} (max ${MAX_SIDE}x${MAX_SIDE})`);
}
if (problems.length > 0) {
  for (const p of problems) console.error(`main.ts: ${p}`);
  process.exit(1);
}

// --- Copy, then verify the copy byte for byte. ---
mkdirSync(outDir, { recursive: true });
writeFileSync(destPath, bytes);
const copied = readFileSync(destPath);
const srcHash = createHash('sha256').update(bytes).digest('hex');
const dstHash = createHash('sha256').update(copied).digest('hex');
if (srcHash !== dstHash) {
  console.error(`main.ts: output hash mismatch (${srcHash} vs ${dstHash})`);
  process.exit(1);
}
console.error(
  `main.ts: wrote ${destPath} (${bytes.length} bytes, ${dims!.width}x${dims!.height}, ` +
  `sha256 ${srcHash.slice(0, 16)}...)`,
);

/** Width and height from a PNG IHDR chunk, or null. */
function pngDims(b: Buffer): { width: number; height: number } | null {
  if (b.length < 24 || b.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}

/** Width and height from the first JPEG frame header (SOF), or null. */
function jpegDims(b: Buffer): { width: number; height: number } | null {
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) {
      at += 1;
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      at += 2;
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: (b[at + 7]! << 8) | b[at + 8]!, height: (b[at + 5]! << 8) | b[at + 6]! };
    } else if (marker === 0xd9 || marker === 0xda) {
      return null;
    } else {
      at += 2 + ((b[at + 2]! << 8) | b[at + 3]!);
    }
  }
  return null;
}
