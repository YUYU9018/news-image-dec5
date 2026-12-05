// news-image-dec5 — Sum up 5 December's world news in one image.
// Entry point for the make.fun bounty "news-image-20261205".
// Deterministically copies entry.png to /output/entry.png.
// Node 22, zero dependencies, no network access.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const SRC = path.join(__dirname, "entry.png");
const OUT_DIR = "/output";
const DST = path.join(OUT_DIR, "entry.png");

// The entry image must exist next to this script; fail loudly instead of
// copying nothing and letting the grader read a stale or missing output.
if (!fs.existsSync(SRC)) {
  console.error(`entry image missing: ${SRC}`);
  process.exit(1);
}

// Guard against shipping a wrong file: a PNG always starts with these bytes.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const head = fs.readFileSync(SRC).subarray(0, PNG_MAGIC.length);
if (!head.equals(PNG_MAGIC)) {
  console.error(`entry image is not a PNG: ${SRC}`);
  process.exit(1);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.copyFileSync(SRC, DST);

// The copy must be byte-complete: a truncated output would silently pass.
if (fs.statSync(DST).size !== fs.statSync(SRC).size) {
  console.error(`output size mismatch: ${DST}`);
  process.exit(1);
}

// Size alone cannot catch a same-length corruption: compare content hashes.
const hashOf = (p) => crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
if (hashOf(DST) !== hashOf(SRC)) {
  console.error(`output hash mismatch: ${DST}`);
  process.exit(1);
}
