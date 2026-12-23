/**
 * Ancient Fog — Image Optimization Pipeline
 * Project by Md Arman Alam (@Fog0verGraves) — Copyright (c) 2026 All Rights Reserved
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const srcDinos = path.join(root, "assets/dinosaurs");
const dstDinos = path.join(root, "public/assets/dinosaurs");
fs.mkdirSync(dstDinos, { recursive: true });

let beforeBytes = 0;
let afterFullBytes = 0;
let afterThumbBytes = 0;

const dinoFiles = fs.existsSync(srcDinos)
  ? fs.readdirSync(srcDinos).filter((f) => f.endsWith(".jpg")).sort()
  : [];
for (const file of dinoFiles) {
  const srcPath = path.join(srcDinos, file);
  const base = file.replace(/\.jpg$/, "");
  const fullPath = path.join(dstDinos, `${base}.webp`);
  const thumbPath = path.join(dstDinos, `${base}-thumb.webp`);

  beforeBytes += fs.statSync(srcPath).size;

  await sharp(srcPath).resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 82 }).toFile(fullPath);
  await sharp(srcPath).resize({ width: 560, withoutEnlargement: true }).webp({ quality: 76 }).toFile(thumbPath);

  afterFullBytes += fs.statSync(fullPath).size;
  afterThumbBytes += fs.statSync(thumbPath).size;
}

const mapSrc = path.join(root, "assets/india-map-watercolor.jpg");
const mapDst = path.join(root, "public/assets/india-map-watercolor.webp");
let mapAfter = fs.existsSync(mapDst) ? fs.statSync(mapDst).size : 0;
if (fs.existsSync(mapSrc)) {
  beforeBytes += fs.statSync(mapSrc).size;
  await sharp(mapSrc).resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 84 }).toFile(mapDst);
  mapAfter = fs.statSync(mapDst).size;
}

const creatorSrc = path.join(root, "assets/creator-arman.jpg");
const creatorDst = path.join(root, "public/assets/creator-arman.webp");
let creatorAfter = fs.existsSync(creatorDst) ? fs.statSync(creatorDst).size : 0;
if (fs.existsSync(creatorSrc)) {
  beforeBytes += fs.statSync(creatorSrc).size;
  await sharp(creatorSrc).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 82 }).toFile(creatorDst);
  creatorAfter = fs.statSync(creatorDst).size;
}

// Lightweight Open Graph social preview (JPG)
const ogDst = path.join(root, "public/assets/og-preview.jpg");
if (fs.existsSync(mapSrc)) {
  await sharp(mapSrc).resize({ width: 1200, height: 630, fit: "cover", position: "center" }).jpeg({ quality: 80 }).toFile(ogDst);
}

// Paleontology site images (real CC-licensed photos + geological outcrop scenes)
const srcSites = path.join(root, "assets/sites");
const dstSites = path.join(root, "public/assets/sites");
fs.mkdirSync(dstSites, { recursive: true });
let siteFullBytes = 0;
let siteThumbBytes = 0;
const siteFiles = fs.existsSync(srcSites)
  ? fs.readdirSync(srcSites).filter((f) => f.endsWith(".jpg")).sort()
  : [];

for (const file of siteFiles) {
  const srcPath = path.join(srcSites, file);
  const base = file.replace(/\.jpg$/, "");
  const fullPath = path.join(dstSites, `${base}.webp`);
  const thumbPath = path.join(dstSites, `${base}-thumb.webp`);

  beforeBytes += fs.statSync(srcPath).size;

  await sharp(srcPath)
    .rotate()
    .resize({ width: 1000, height: 700, fit: "cover", position: "center", withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(fullPath);
  await sharp(srcPath)
    .rotate()
    .resize({ width: 560, height: 392, fit: "cover", position: "center", withoutEnlargement: true })
    .webp({ quality: 75 })
    .toFile(thumbPath);

  siteFullBytes += fs.statSync(fullPath).size;
  siteThumbBytes += fs.statSync(thumbPath).size;
}

console.log(
  JSON.stringify(
    {
      dinoCount: dinoFiles.length,
      siteCount: siteFiles.length,
      beforeMB: (beforeBytes / 1048576).toFixed(2),
      afterFullMB: (afterFullBytes / 1048576).toFixed(2),
      afterThumbMB: (afterThumbBytes / 1048576).toFixed(2),
      siteWebpMB: ((siteFullBytes + siteThumbBytes) / 1048576).toFixed(2),
      avgThumbKB: dinoFiles.length ? Math.round(afterThumbBytes / dinoFiles.length / 1024) : 0,
      avgFullKB: dinoFiles.length ? Math.round(afterFullBytes / dinoFiles.length / 1024) : 0,
      mapAfterKB: Math.round(mapAfter / 1024),
      creatorAfterKB: Math.round(creatorAfter / 1024),
      totalWebpMB: (
        (afterFullBytes + afterThumbBytes + siteFullBytes + siteThumbBytes + mapAfter + creatorAfter) /
        1048576
      ).toFixed(2),
    },
    null,
    2
  )
);
