// main.ts — entry program for "Sum up 3 December's world news in one image".
//
// The entry is a single image, entry.png, drawn by the agent in this session
// (a 1024x1024 newspaper front page summing up Thursday 3 December 2026:
// 59 sourced stories across 10 regions). This program just copies that
// image to the grader's output directory, as the kit's simplest entry does.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The gate's limits are a PNG or JPEG of at most 1 MiB and 1024 by 1024
// pixels; the copy below warns on stderr when entry.png is past them, so a
// local run shows it before submitting. The gate itself decides validity.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
const bytes = readFileSync(src);

const problems: string[] = [];
if (bytes.length > 1048576) {
  problems.push(`entry.png is ${bytes.length} bytes (max 1048576)`);
}
const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
let dims = '';
if (pngSig.every((v, i) => bytes[i] === v) && bytes.length >= 24) {
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  dims = `, ${width}x${height} pixels`;
  if (width > 1024 || height > 1024) {
    problems.push(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
  }
}
for (const p of problems) console.error(`main.ts: ${p}`);

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.png'));
console.log(`main.ts: copied entry.png (${bytes.length} bytes${dims}) to ${outDir}`);
