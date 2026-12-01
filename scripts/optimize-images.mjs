#!/usr/bin/env node
// Image optimization pipeline.
// Reads source photos, optionally crops a bottom strip to remove event
// watermarks, and emits AVIF + WebP at responsive widths under /public/images.
//
// Run: node scripts/optimize-images.mjs
// Add a source: push into SOURCES below and re-run.

import sharp from "sharp";
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_ROOT = path.join(ROOT, "public", "images");

const WIDTHS = [640, 960, 1280, 1920];
const AVIF_QUALITY = 60;
const WEBP_QUALITY = 78;

const SOURCES = [
  {
    src: "/Users/nwannennamani/Downloads/20261010-DSC_9702.jpg",
    name: "stage/keynote",
    cropBottomPct: 12,
    description: "SPROUT keynote, full stage, pink LED",
  },
  {
    src: "/Users/nwannennamani/Downloads/20261010-DSC_9728.jpg",
    name: "fireside/fireside-chat",
    cropBottomPct: 10,
    description: "Fireside Chat, two speakers",
  },
  {
    src: "/Users/nwannennamani/Downloads/BrandX Docs/Brandx sprout/sprout-preview.jpg",
    name: "workspace/laptop",
    cropBottomPct: 14,
    description: "Workspace, purple tee, laptop",
  },
  {
    src: "/Users/nwannennamani/Downloads/BrandX Docs/Brandx sprout/DSC_5030.jpg",
    name: "workspace/portrait",
    cropBottomPct: 14,
    description: "Close-up portrait with red glasses",
  },
  {
    src: "/Users/nwannennamani/Downloads/DSC_5734.jpg",
    name: "stage/workshop",
    cropBottomPct: 10,
    description: "SPROUT May workshop, intimate venue",
  },
];

const fmtKB = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

async function processOne(entry) {
  const { src, name, cropBottomPct = 0, description } = entry;

  const base = sharp(src, { failOn: "none" }).rotate(); // honour EXIF orientation
  const meta = await base.metadata();
  if (!meta.width || !meta.height) throw new Error(`No dimensions for ${src}`);

  const cropPixels = Math.round((cropBottomPct / 100) * meta.height);
  const cropped = cropPixels
    ? base.extract({
        left: 0,
        top: 0,
        width: meta.width,
        height: meta.height - cropPixels,
      })
    : base;

  const outDir = path.join(OUT_ROOT, path.dirname(name));
  await mkdir(outDir, { recursive: true });
  const outName = path.basename(name);

  const results = [];
  for (const width of WIDTHS) {
    if (meta.width < width) continue; // don't upscale

    const resized = cropped.clone().resize({ width, withoutEnlargement: true });

    const avifPath = path.join(outDir, `${outName}-${width}.avif`);
    await resized.clone().avif({ quality: AVIF_QUALITY, effort: 6 }).toFile(avifPath);

    const webpPath = path.join(outDir, `${outName}-${width}.webp`);
    await resized.clone().webp({ quality: WEBP_QUALITY, effort: 6 }).toFile(webpPath);

    const [avifStat, webpStat] = await Promise.all([stat(avifPath), stat(webpPath)]);
    results.push({ width, avif: avifStat.size, webp: webpStat.size });
  }

  const placeholder = await cropped
    .clone()
    .resize({ width: 24 })
    .webp({ quality: 40 })
    .toBuffer();
  const placeholderData = `data:image/webp;base64,${placeholder.toString("base64")}`;

  return { name, description, cropBottomPct, results, placeholderData };
}

async function main() {
  console.log(`Optimizing ${SOURCES.length} source images → ${OUT_ROOT}\n`);

  const summary = [];
  for (const entry of SOURCES) {
    process.stdout.write(`  ${entry.name} … `);
    try {
      const r = await processOne(entry);
      summary.push(r);
      const total = r.results.reduce((s, x) => s + x.avif + x.webp, 0);
      process.stdout.write(`${r.results.length} sizes, ${fmtKB(total)} total\n`);
    } catch (err) {
      process.stdout.write(`FAILED: ${err.message}\n`);
    }
  }

  console.log("\nPlaceholders (blur-up base64, use as next/image placeholder=\"blur\"):\n");
  for (const r of summary) {
    console.log(`  ${r.name}:`);
    console.log(`    ${r.placeholderData.slice(0, 80)}…`);
  }

  console.log("\nPer-image breakdown:");
  for (const r of summary) {
    console.log(`\n  ${r.name} (${r.description}) — cropped ${r.cropBottomPct}% from bottom`);
    for (const row of r.results) {
      console.log(
        `    ${String(row.width).padStart(5)}w   avif ${fmtKB(row.avif).padStart(8)}   webp ${fmtKB(row.webp).padStart(8)}`
      );
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
