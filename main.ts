// "The world in one day — 29 November 2026 world news" (Node 22, stdlib only).
//
// The entry image is the entry.png beside this file: a newspaper front page
// for Sunday 29 November 2026. A navy masthead names the day; the left
// column leads with Spain's snap election (ballot box, 38.7M voters, 350
// seats); the right column stacks the Nvidia AI-server halt (four Asian
// nations, US licence rule, Singapore: unconfirmed) over the blast beside a
// school in Asadabad, Kunar; three cards along the bottom cover Taiwan's
// nuclear referendum, the Los Angeles quake and the Davis Cup final; the
// foot ticker rounds up the US Air Force cloud hack, the Hormuz tanker
// mines, Macy's 100th parade and Netanyahu offering a rival the
// premiership first — the last shortened to "PM job" so the line fits the
// page. Every word on the page was set by the drawing program, so the
// image carries no photograph and no real face.
//
// This program checks the image and copies it unchanged to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR when set). It reads nothing
// else and writes nothing else, so two runs produce identical bytes.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576; // 1 MiB
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dst = join(outDir, "entry.png");

// Read the frame header (SOF0/SOF2) of a JPEG and return its pixel size.
function jpegDimensions(buf: Buffer): { width: number; height: number } {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error("entry.png is not a JPEG (missing SOI marker)");
  }
  if (buf[buf.length - 2] !== 0xff || buf[buf.length - 1] !== 0xd9) {
    throw new Error("entry.png is not a whole JPEG (missing EOI marker)");
  }
  let off = 2;
  while (off + 9 < buf.length) {
    if (buf[off] !== 0xff) {
      throw new Error(`bad JPEG segment marker at offset ${off}`);
    }
    const marker = buf[off + 1]!;
    const len = buf.readUInt16BE(off + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(off + 5), width: buf.readUInt16BE(off + 7) };
    }
    off += 2 + len;
  }
  throw new Error("no JPEG frame header (SOF) found in entry.png");
}

const bytes = statSync(src).size;
if (bytes > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes} bytes (max ${MAX_BYTES})`);
}
const size = jpegDimensions(readFileSync(src));
if (size.width !== WANT_WIDTH || size.height !== WANT_HEIGHT) {
  throw new Error(`entry.png is ${size.width}x${size.height} (want ${WANT_WIDTH}x${WANT_HEIGHT})`);
}

// The grader always provides /output; creating it when missing keeps a
// local run from failing on a missing directory.
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);
console.log(`copied entry.png (${bytes} bytes, ${size.width}x${size.height}) to ${dst}`);
