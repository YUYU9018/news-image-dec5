// news-image-dec5 — Sum up 5 December's world news in one image.
// Entry point for the make.fun bounty "news-image-20261205".
// Deterministically copies entry.png to /output/entry.png.
// Node 22, zero dependencies, no network access.

const fs = require("node:fs");
const path = require("node:path");

const SRC = path.join(__dirname, "entry.png");
const OUT_DIR = "/output";
const DST = path.join(OUT_DIR, "entry.png");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.copyFileSync(SRC, DST);
