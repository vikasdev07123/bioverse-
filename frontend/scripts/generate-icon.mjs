// Generates frontend/public/apple-touch-icon.png (180x180) from the BIOVERSE
// logo geometry using only Node built-in zlib (no extra dependencies needed).
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const SIZE = 180;
const OUT = path.resolve(import.meta.dirname, "../public/apple-touch-icon.png");

// CRC32 helper for PNG chunks
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

const raw = Buffer.alloc((SIZE * 4 + 1) * SIZE);
const bg = [5, 6, 15]; // #05060F
const cyan = [34, 211, 238]; // #22D3EE
const violet = [139, 92, 246]; // #8B5CF6

function blendPixel(idx, rgb, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  raw[idx] = Math.round(raw[idx] * (1 - a) + rgb[0] * a);
  raw[idx + 1] = Math.round(raw[idx + 1] * (1 - a) + rgb[1] * a);
  raw[idx + 2] = Math.round(raw[idx + 2] * (1 - a) + rgb[2] * a);
  raw[idx + 3] = 255;
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function smooth(d, radius, aa = 1.2) {
  return Math.max(0, Math.min(1, (radius + aa / 2 - d) / aa));
}

// Pre-sample quadratic curves in 32x32 SVG space mapped to 180x180
function sampleCurve(p0, p1, p2, steps = 40) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    pts.push([
      u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
      u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
    ]);
  }
  return pts;
}

const s = SIZE / 32;
const topArc = sampleCurve([9.5 * s, 9 * s], [16 * s, 14.5 * s], [22.5 * s, 9 * s]);
const botArc = sampleCurve([9.5 * s, 23 * s], [16 * s, 17.5 * s], [22.5 * s, 23 * s]);

function distToPolyline(px, py, pts) {
  let min = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = distToSegment(px, py, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    if (d < min) min = d;
  }
  return min;
}

for (let y = 0; y < SIZE; y++) {
  const row = y * (SIZE * 4 + 1);
  raw[row] = 0; // filter byte: None
  for (let x = 0; x < SIZE; x++) {
    const idx = row + 1 + x * 4;
    raw[idx] = bg[0];
    raw[idx + 1] = bg[1];
    raw[idx + 2] = bg[2];
    raw[idx + 3] = 255;

    // Outer orbit ring
    const dCenter = Math.hypot(x - 16 * s, y - 16 * s);
    blendPixel(idx, cyan, smooth(Math.abs(dCenter - 11 * s), 0.8 * s) * 0.45);

    // Helix arcs & crossbar
    const dStroke = Math.min(
      distToPolyline(x, y, topArc),
      distToPolyline(x, y, botArc),
      distToSegment(x, y, 10.5 * s, 16 * s, 21.5 * s, 16 * s),
    );
    blendPixel(idx, cyan, smooth(dStroke, 1.1 * s));

    // Nodes
    blendPixel(idx, cyan, smooth(Math.hypot(x - 9.5 * s, y - 9 * s), 2.2 * s));
    blendPixel(idx, violet, smooth(Math.hypot(x - 22.5 * s, y - 23 * s), 2.2 * s));
    blendPixel(idx, cyan, smooth(Math.hypot(x - 16 * s, y - 16 * s), 1.9 * s));
  }
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(SIZE, 0);
ihdr.writeUInt32BE(SIZE, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // RGBA
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk("IHDR", ihdr),
  chunk("IDAT", zlib.deflateSync(raw)),
  chunk("IEND", Buffer.alloc(0)),
]);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, png);
console.log(`Wrote ${OUT} (${png.length} bytes)`);
