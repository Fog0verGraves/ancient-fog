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

const dinoFiles = fs.readdirSync(srcDinos).filter((f) => f.endsWith(".jpg")).sort();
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
beforeBytes += fs.statSync(mapSrc).size;
await sharp(mapSrc).resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 84 }).toFile(mapDst);
const mapAfter = fs.statSync(mapDst).size;

const creatorSrc = path.join(root, "assets/creator-arman.jpg");
const creatorDst = path.join(root, "public/assets/creator-arman.webp");
beforeBytes += fs.statSync(creatorSrc).size;
await sharp(creatorSrc).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 82 }).toFile(creatorDst);
const creatorAfter = fs.statSync(creatorDst).size;

// Lightweight Open Graph social preview (JPG)
const ogDst = path.join(root, "public/assets/og-preview.jpg");
await sharp(mapSrc).resize({ width: 1200, height: 630, fit: "cover", position: "center" }).jpeg({ quality: 80 }).toFile(ogDst);

console.log(
  JSON.stringify(
    {
      dinoCount: dinoFiles.length,
      beforeMB: (beforeBytes / 1048576).toFixed(2),
      afterFullMB: (afterFullBytes / 1048576).toFixed(2),
      afterThumbMB: (afterThumbBytes / 1048576).toFixed(2),
      avgThumbKB: Math.round(afterThumbBytes / dinoFiles.length / 1024),
      avgFullKB: Math.round(afterFullBytes / dinoFiles.length / 1024),
      mapAfterKB: Math.round(mapAfter / 1024),
      creatorAfterKB: Math.round(creatorAfter / 1024),
      totalWebpMB: ((afterFullBytes + afterThumbBytes + mapAfter + creatorAfter) / 1048576).toFixed(2),
    },
    null,
    2
  )
);
