/**
 * Ancient Fog — Offscreen Canvas Card & Passport Generator
 * Project by Md Arman Alam (@Fog0verGraves) — Copyright (c) 2026 All Rights Reserved
 */
import type { Dinosaur, PosterLayout } from "../types.js";

function loadImageAsync(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

function traceRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 10
): number {
  const words = String(text).split(/\s+/);
  let line = "";
  let currentY = y;
  let linesDrawn = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      linesDrawn++;
      if (linesDrawn >= maxLines) {
        ctx.fillText(`${line}...`, x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function drawMapWithPin(
  ctx: CanvasRenderingContext2D,
  mapImg: HTMLImageElement,
  dino: Dinosaur,
  mapX: number,
  mapY: number,
  mapW: number,
  mapH: number
): void {
  ctx.save();
  traceRoundRect(ctx, mapX, mapY, mapW, mapH, 12);
  ctx.clip();
  ctx.drawImage(mapImg, mapX, mapY, mapW, mapH);

  const pinX = mapX + (dino.mapPos.x / 100) * mapW;
  const pinY = mapY + (dino.mapPos.y / 100) * mapH;

  ctx.fillStyle = "rgba(169, 103, 73, 0.28)";
  ctx.beginPath();
  ctx.arc(pinX, pinY, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#a96749";
  ctx.beginPath();
  ctx.arc(pinX, pinY, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#fdfaf3";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const tagText = dino.region.split(",")[0];
  ctx.font = '600 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
  const tagW = ctx.measureText(tagText).width + 18;
  const tagH = 24;
  const tagX = Math.max(mapX + 8, Math.min(mapX + mapW - tagW - 8, pinX - tagW / 2));
  const tagY = pinY > mapY + 46 ? pinY - 38 : pinY + 16;

  ctx.fillStyle = "#2c2721";
  traceRoundRect(ctx, tagX, tagY, tagW, tagH, 6);
  ctx.fill();
  ctx.fillStyle = "#f6f1e6";
  ctx.fillText(tagText, tagX + 9, tagY + 16);
  ctx.restore();

  ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
  ctx.lineWidth = 1.5;
  traceRoundRect(ctx, mapX, mapY, mapW, mapH, 12);
  ctx.stroke();
}

export async function renderDinoPosterCanvas(
  dino: Dinosaur,
  layout: PosterLayout = "classic"
): Promise<HTMLCanvasElement> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const [dinoImg, mapImg] = await Promise.all([
    loadImageAsync(dino.image),
    loadImageAsync("assets/india-map-watercolor.webp"),
  ]);

  if (layout === "widescreen") {
    return renderWidescreenPoster(dino, dinoImg, mapImg);
  }
  return renderClassicPoster(dino, dinoImg, mapImg);
}

function renderClassicPoster(
  dino: Dinosaur,
  dinoImg: HTMLImageElement,
  mapImg: HTMLImageElement
): HTMLCanvasElement {
  const W = 1400;
  const H = 1740;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  ctx.fillStyle = "#f6f1e6";
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(44, 39, 33, 0.18)";
  ctx.lineWidth = 2;
  traceRoundRect(ctx, 28, 28, W - 56, H - 56, 22);
  ctx.stroke();

  ctx.fillStyle = "#597058";
  ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("ANCIENT FOG  ·  PREHISTORIC INDIA ARCHIVE", 68, 86);

  ctx.textAlign = "right";
  ctx.fillStyle = "#a96749";
  ctx.fillText(`PLATE ${dino.id}  ·  ${dino.diet.toUpperCase()}`, W - 68, 86);
  ctx.textAlign = "left";

  ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 104);
  ctx.lineTo(W - 68, 104);
  ctx.stroke();

  // TOP-LEFT PANEL
  const leftX = 68;
  const topY = 124;
  const leftW = 760;
  const topH = 668;

  ctx.fillStyle = "#fcf9f2";
  traceRoundRect(ctx, leftX, topY, leftW, topH, 18);
  ctx.fill();
  ctx.strokeStyle = "rgba(44, 39, 33, 0.14)";
  ctx.stroke();

  ctx.fillStyle = "#2c2721";
  ctx.font = '500 42px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(dino.name, leftX + 26, topY + 54);

  ctx.fillStyle = "#a96749";
  ctx.font = 'italic 400 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(dino.group, leftX + 26, topY + 86);

  const dinoImgX = leftX + 24;
  const dinoImgY = topY + 108;
  const dinoImgW = 712;
  const dinoImgH = 534;

  ctx.save();
  traceRoundRect(ctx, dinoImgX, dinoImgY, dinoImgW, dinoImgH, 12);
  ctx.clip();
  ctx.drawImage(dinoImg, dinoImgX, dinoImgY, dinoImgW, dinoImgH);
  ctx.restore();

  ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
  traceRoundRect(ctx, dinoImgX, dinoImgY, dinoImgW, dinoImgH, 12);
  ctx.stroke();

  // TOP-RIGHT PANEL
  const rightX = 852;
  const rightW = 480;

  ctx.fillStyle = "#fcf9f2";
  traceRoundRect(ctx, rightX, topY, rightW, topH, 18);
  ctx.fill();
  ctx.strokeStyle = "rgba(44, 39, 33, 0.14)";
  ctx.stroke();

  ctx.fillStyle = "#597058";
  ctx.font = '600 15px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("WHERE IT WAS FOUND", rightX + 26, topY + 40);

  ctx.fillStyle = "#2c2721";
  ctx.font = '500 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(dino.region, rightX + 26, topY + 72);

  const mapW = 372;
  const mapH = 496;
  const mapX = rightX + (rightW - mapW) / 2;
  const mapY = topY + 96;
  drawMapWithPin(ctx, mapImg, dino, mapX, mapY, mapW, mapH);

  ctx.fillStyle = "#6a6154";
  ctx.font = 'italic 400 20px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = "center";
  ctx.fillText(dino.formation, rightX + rightW / 2, topY + topH - 28);
  ctx.textAlign = "left";

  // BOTTOM PANEL
  const detX = 68;
  const detY = 816;
  const detW = 1264;
  const detH = 824;

  ctx.fillStyle = "#fcf9f2";
  traceRoundRect(ctx, detX, detY, detW, detH, 18);
  ctx.fill();
  ctx.strokeStyle = "rgba(44, 39, 33, 0.14)";
  ctx.stroke();

  ctx.fillStyle = "#597058";
  ctx.font = '600 15px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("FIELD SPECIMEN DETAILS", detX + 34, detY + 44);

  const specs: Array<[string, string]> = [
    ["GEOLOGICAL ERA", dino.era],
    ["FOSSIL REGION", dino.region],
    ["FORMATION", dino.formation],
    ["DIET", dino.diet],
    ["EST. LENGTH", dino.length],
    ["EST. WEIGHT", dino.weight],
    ["NAMED BY", dino.named],
    ["FOSSIL MATERIAL", dino.fossils],
  ];

  const colW = (detW - 68) / 4;
  specs.forEach(([label, value], i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const sx = detX + 34 + col * colW;
    const sy = detY + 86 + row * 94;

    ctx.fillStyle = "#597058";
    ctx.font = '600 13px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(label, sx, sy);

    ctx.fillStyle = "#2c2721";
    ctx.font = '500 19px "Plus Jakarta Sans", system-ui, sans-serif';
    drawWrappedText(ctx, value, sx, sy + 27, colW - 22, 24, 2);
  });

  const divY = detY + 266;
  ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
  ctx.beginPath();
  ctx.moveTo(detX + 34, divY);
  ctx.lineTo(detX + detW - 34, divY);
  ctx.stroke();

  ctx.fillStyle = "#597058";
  ctx.font = '600 14px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("FIELD NOTES & ANATOMY", detX + 34, divY + 38);

  ctx.fillStyle = "#3f3830";
  ctx.font = '400 20.5px "Plus Jakarta Sans", system-ui, sans-serif';
  let nextY = drawWrappedText(ctx, dino.story, detX + 34, divY + 68, detW - 68, 30, 5);

  nextY += 18;
  ctx.fillStyle = "#597058";
  ctx.font = '600 14px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("PREHISTORIC HABITAT & COEXISTING FAUNA", detX + 34, nextY);

  ctx.fillStyle = "#3f3830";
  ctx.font = '400 20.5px "Plus Jakarta Sans", system-ui, sans-serif';
  const habitatEndY = drawWrappedText(ctx, dino.habitat, detX + 34, nextY + 30, detW - 68, 30, 4);

  const boxY = Math.max(detY + 644, habitatEndY + 14);
  const boxH = detY + detH - 24 - boxY;
  if (boxH >= 96) {
    ctx.fillStyle = "#f3ede0";
    traceRoundRect(ctx, detX + 34, boxY, detW - 68, boxH, 12);
    ctx.fill();
    ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
    ctx.stroke();

    ctx.fillStyle = "#a96749";
    ctx.font = '600 13.5px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText("DISCOVERY & SCIENTIFIC SIGNIFICANCE", detX + 54, boxY + 30);

    ctx.fillStyle = "#2c2721";
    ctx.font = '500 18.5px "Plus Jakarta Sans", system-ui, sans-serif';
    drawWrappedText(ctx, dino.discovery, detX + 54, boxY + 58, detW - 108, 26, 3);
  }

  ctx.fillStyle = "#6a6154";
  ctx.font = '500 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("Ancient Fog  ·  Indian Dinosaur Field Archive", 68, H - 56);

  ctx.textAlign = "right";
  ctx.fillText("Curated by Md Arman Alam", W - 68, H - 56);
  ctx.textAlign = "left";

  return canvas;
}

function renderWidescreenPoster(
  dino: Dinosaur,
  dinoImg: HTMLImageElement,
  mapImg: HTMLImageElement
): HTMLCanvasElement {
  const W = 1920;
  const H = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  ctx.fillStyle = "#f6f1e6";
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(44, 39, 33, 0.16)";
  ctx.lineWidth = 2;
  traceRoundRect(ctx, 32, 32, W - 64, H - 64, 24);
  ctx.stroke();

  // Left giant plate
  const artX = 72;
  const artY = 98;
  const artW = 1040;
  const artH = 780;

  ctx.fillStyle = "#fcf9f2";
  traceRoundRect(ctx, artX - 18, artY - 18, artW + 36, artH + 116, 20);
  ctx.fill();
  ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
  ctx.stroke();

  ctx.save();
  traceRoundRect(ctx, artX, artY, artW, artH, 14);
  ctx.clip();
  ctx.drawImage(dinoImg, artX, artY, artW, artH);
  ctx.restore();

  ctx.fillStyle = "#2c2721";
  ctx.font = '500 44px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(dino.name, artX + 8, artY + artH + 46);

  ctx.fillStyle = "#a96749";
  ctx.font = 'italic 400 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`${dino.group}  ·  ${dino.era}`, artX + 8, artY + artH + 78);

  // Right specimen sidebar + map
  const sideX = 1152;
  const sideW = 696;
  ctx.fillStyle = "#fcf9f2";
  traceRoundRect(ctx, sideX, 80, sideW, 896, 20);
  ctx.fill();
  ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
  ctx.stroke();

  ctx.fillStyle = "#597058";
  ctx.font = '600 15px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`ANCIENT FOG  ·  PLATE ${dino.id}`, sideX + 32, 126);

  // Mini India map on top right of sidebar
  const mapW = 240;
  const mapH = 320;
  drawMapWithPin(ctx, mapImg, dino, sideX + sideW - mapW - 30, 114, mapW, mapH);

  // Stats beside map
  const miniSpecs: Array<[string, string]> = [
    ["REGION", dino.region],
    ["FORMATION", dino.formation],
    ["DIET", dino.diet],
    ["LENGTH / WEIGHT", `${dino.length} · ${dino.weight}`],
    ["NAMED BY", dino.named],
  ];

  miniSpecs.forEach(([label, val], idx) => {
    const sy = 166 + idx * 58;
    ctx.fillStyle = "#597058";
    ctx.font = '600 12px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(label, sideX + 32, sy);

    ctx.fillStyle = "#2c2721";
    ctx.font = '500 17px "Plus Jakarta Sans", system-ui, sans-serif';
    drawWrappedText(ctx, val, sideX + 32, sy + 22, sideW - mapW - 76, 22, 2);
  });

  ctx.strokeStyle = "rgba(44, 39, 33, 0.12)";
  ctx.beginPath();
  ctx.moveTo(sideX + 32, 466);
  ctx.lineTo(sideX + sideW - 32, 466);
  ctx.stroke();

  ctx.fillStyle = "#597058";
  ctx.font = '600 14px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("FIELD NOTES & ANATOMY", sideX + 32, 504);

  ctx.fillStyle = "#3f3830";
  ctx.font = '400 19px "Plus Jakarta Sans", system-ui, sans-serif';
  let yAfter = drawWrappedText(ctx, dino.story, sideX + 32, 534, sideW - 64, 28, 6);

  yAfter += 18;
  ctx.fillStyle = "#597058";
  ctx.font = '600 14px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("DISCOVERY & HABITAT", sideX + 32, yAfter);

  ctx.fillStyle = "#3f3830";
  ctx.font = '400 18.5px "Plus Jakarta Sans", system-ui, sans-serif';
  drawWrappedText(
    ctx,
    `${dino.discovery} ${dino.habitat}`,
    sideX + 32,
    yAfter + 28,
    sideW - 64,
    27,
    6
  );

  ctx.fillStyle = "#6a6154";
  ctx.font = '500 15px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText("Ancient Fog  ·  https://fog0vergraves.github.io/ancient-fog/", 72, H - 56);
  ctx.textAlign = "right";
  ctx.fillText("Curated by Md Arman Alam", W - 72, H - 56);
  ctx.textAlign = "left";

  return canvas;
}

async function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Canvas export failed"));
    }, "image/png");
  });
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function downloadDinoCard(
  dino: Dinosaur,
  layout: PosterLayout,
  triggerBtn?: HTMLButtonElement | null
): Promise<void> {
  const originalLabel = triggerBtn ? triggerBtn.textContent : "";
  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.textContent = "Rendering...";
  }

  try {
    const canvas = await renderDinoPosterCanvas(dino, layout);
    const blob = await canvasToBlob(canvas);
    const suffix = layout === "widescreen" ? "wallpaper" : "field-card";
    triggerBlobDownload(blob, `${dino.id}-${dino.slug}-${suffix}.png`);

    if (triggerBtn) {
      triggerBtn.textContent = "Saved!";
      setTimeout(() => {
        triggerBtn.textContent = originalLabel;
        triggerBtn.disabled = false;
      }, 1200);
      return;
    }
  } catch {
    const link = document.createElement("a");
    link.href = dino.image;
    link.download = `${dino.id}-${dino.slug}.webp`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  if (triggerBtn) {
    triggerBtn.textContent = originalLabel;
    triggerBtn.disabled = false;
  }
}

export async function copyDinoCardToClipboard(
  dino: Dinosaur,
  layout: PosterLayout,
  triggerBtn?: HTMLButtonElement | null
): Promise<void> {
  const originalLabel = triggerBtn ? triggerBtn.textContent : "";
  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.textContent = "Copying...";
  }

  try {
    const canvas = await renderDinoPosterCanvas(dino, layout);
    const blob = await canvasToBlob(canvas);

    if (navigator.clipboard && typeof ClipboardItem !== "undefined") {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      if (triggerBtn) triggerBtn.textContent = "Copied!";
    } else {
      triggerBlobDownload(blob, `${dino.id}-${dino.slug}-field-card.png`);
      if (triggerBtn) triggerBtn.textContent = "Downloaded!";
    }
  } catch {
    await downloadDinoCard(dino, layout, triggerBtn);
    return;
  }

  if (triggerBtn) {
    setTimeout(() => {
      triggerBtn.textContent = originalLabel;
      triggerBtn.disabled = false;
    }, 1400);
  }
}

export async function downloadPassportCertificate(
  stats: {
    examinedCount: number;
    totalCount: number;
    bookmarkedCount: number;
    quizScore: number;
    quizTotal: number;
  },
  triggerBtn?: HTMLButtonElement | null
): Promise<void> {
  const original = triggerBtn ? triggerBtn.textContent : "";
  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.textContent = "Minting...";
  }

  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    const mapImg = await loadImageAsync("assets/india-map-watercolor.webp");

    const W = 1400;
    const H = 980;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context missing");

    ctx.fillStyle = "#f6f1e6";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "#a96749";
    ctx.lineWidth = 3;
    traceRoundRect(ctx, 28, 28, W - 56, H - 56, 22);
    ctx.stroke();

    ctx.strokeStyle = "rgba(44, 39, 33, 0.16)";
    ctx.lineWidth = 1.5;
    traceRoundRect(ctx, 42, 42, W - 84, H - 84, 16);
    ctx.stroke();

    // Map emblem on right
    const mapW = 390;
    const mapH = 520;
    ctx.save();
    ctx.globalAlpha = 0.92;
    traceRoundRect(ctx, W - mapW - 92, 190, mapW, mapH, 16);
    ctx.clip();
    ctx.drawImage(mapImg, W - mapW - 92, 190, mapW, mapH);
    ctx.restore();

    ctx.fillStyle = "#597058";
    ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText("ANCIENT FOG  ·  NATURALIST FIELD PASSPORT", 92, 120);

    const rank =
      stats.quizScore >= 4 && stats.examinedCount >= 10
        ? "Chief Paleontologist"
        : stats.quizScore >= 3 || stats.examinedCount >= 5
          ? "Field Naturalist"
          : "Gondwana Explorer";

    ctx.fillStyle = "#2c2721";
    ctx.font = '500 62px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Certificate of Expedition", 92, 200);

    ctx.fillStyle = "#a96749";
    ctx.font = 'italic 500 32px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(`Awarded Rank: ${rank}`, 92, 250);

    const metrics: Array<[string, string]> = [
      ["PLATES EXAMINED", `${stats.examinedCount} / ${stats.totalCount} Species`],
      ["FIELD QUIZ SCORE", `${stats.quizScore} / ${stats.quizTotal} Correct`],
      ["SAVED BOOKMARKS", `${stats.bookmarkedCount} Plates`],
      ["DATE ISSUED", new Date().toLocaleDateString("en-IN", { dateStyle: "medium" })],
    ];

    metrics.forEach(([label, val], idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 92 + col * 370;
      const y = 340 + row * 126;

      ctx.fillStyle = "#fcf9f2";
      traceRoundRect(ctx, x, y, 340, 96, 14);
      ctx.fill();
      ctx.strokeStyle = "rgba(44, 39, 33, 0.14)";
      ctx.stroke();

      ctx.fillStyle = "#597058";
      ctx.font = '600 13px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(label, x + 22, y + 34);

      ctx.fillStyle = "#2c2721";
      ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(val, x + 22, y + 68);
    });

    ctx.fillStyle = "#3f3830";
    ctx.font = '400 20px "Plus Jakarta Sans", system-ui, sans-serif';
    drawWrappedText(
      ctx,
      "This passport certifies exploration across India's Triassic, Jurassic, and Late Cretaceous fossil formations—from the Godavari Valley and Kutch to the Narmada River.",
      92,
      642,
      740,
      30,
      4
    );

    ctx.fillStyle = "#6a6154";
    ctx.font = '500 16px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText("Ancient Fog  ·  Prehistoric India Archive", 92, H - 84);
    ctx.textAlign = "right";
    ctx.fillText("Curated by Md Arman Alam", W - 92, H - 84);
    ctx.textAlign = "left";

    const blob = await canvasToBlob(canvas);
    triggerBlobDownload(blob, "ancient-fog-field-passport.png");
    if (triggerBtn) triggerBtn.textContent = "Downloaded!";
  } catch {
    if (triggerBtn) triggerBtn.textContent = "Failed";
  }

  if (triggerBtn) {
    setTimeout(() => {
      triggerBtn.textContent = original;
      triggerBtn.disabled = false;
    }, 1400);
  }
}
