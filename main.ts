// One Image: A Friendly Robot Trying to Bake Bread — entry program.
//
// The entry is one picture: a tiny, earnest kitchen robot dusted in flour,
// proudly hoisting a hilariously lopsided sourdough loaf bigger than itself
// (one half ballooned round, the other flat and droopy, the scoring slash
// curved like a smile, a heart in the steam). The PNG travels embedded as
// base64 in image-data.ts, so this program is fully self-contained: it
// takes no input, uses no network, reads no sibling files, and writes the
// same bytes to /output/entry.png on every run.
//
// Revision note: the first draft decoded and wrote blindly. This revision
// validates the decoded bytes against the bounty gate before writing —
// PNG signature, a 13-byte IHDR, exactly 1024x1024, at most 1 MiB, and a
// proper IEND trailer — and reads the written file back for a byte-for-byte
// comparison, so a corrupt embed can never silently produce a bad output.
// Any failure is fatal: print why, exit 1, write nothing.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ENTRY_PNG_BASE64 } from "./image-data.ts";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

const MAX_BYTES = 1_048_576; // 1 MiB, the gate's ceiling
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;

// The gate in one function. A PNG starts with the 8-byte signature, then a
// 13-byte IHDR chunk whose width/height sit at offsets 16 and 20, and ends
// with the 12-byte IEND chunk (length 0, type "IEND", CRC AE 42 60 82).
// Anything else is not the picture this entry promises, so reject it
// instead of writing it.
function validatePng(bytes: Buffer): void {
  const fail = (why: string): never => {
    console.error(`embedded entry.png rejected: ${why}`);
    process.exit(1);
  };
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length < 45) fail(`only ${bytes.length} bytes, too short for a PNG`);
  if (!signature.every((b, i) => bytes[i] === b)) {
    fail("missing PNG magic bytes (expected 89 50 4E 47 0D 0A 1A 0A)");
  }
  if (bytes.readUInt32BE(8) !== 13 || bytes.toString("ascii", 12, 16) !== "IHDR") {
    fail("first chunk is not a 13-byte IHDR chunk");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== WANT_WIDTH || height !== WANT_HEIGHT) {
    fail(`image is ${width}x${height} pixels (gate wants ${WANT_WIDTH}x${WANT_HEIGHT})`);
  }
  if (bytes.length > MAX_BYTES) fail(`image is ${bytes.length} bytes (max ${MAX_BYTES})`);
  const trailer = bytes.subarray(bytes.length - 12);
  const iend = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
  if (!trailer.equals(iend)) fail("missing IEND trailer — the PNG is truncated");
}

function writeEntry(): void {
  const bytes = Buffer.from(ENTRY_PNG_BASE64, "base64");
  validatePng(bytes);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(target, bytes);
  // Read the output back and compare bytes: a truncated or altered write
  // must fail loudly instead of shipping a different picture than the one
  // that was validated.
  const written = readFileSync(target);
  if (statSync(target).size !== bytes.length || !written.equals(bytes)) {
    console.error("entry.png write mismatch: output bytes differ from the embedded image");
    process.exit(1);
  }
  console.log(`entry.png written: ${WANT_WIDTH}x${WANT_HEIGHT}, ${bytes.length} bytes`);
}

writeEntry();
