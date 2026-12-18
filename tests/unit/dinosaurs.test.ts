import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { Dinosaur, PaleontologySite } from "../../src/types.js";

const rootDir = process.cwd();
const jsonPath = path.join(rootDir, "public/data/dinosaurs.json");
const sitesPath = path.join(rootDir, "public/data/expeditions.json");
const dinosaurs = JSON.parse(fs.readFileSync(jsonPath, "utf8")) as Dinosaur[];
const sites = JSON.parse(fs.readFileSync(sitesPath, "utf8")) as PaleontologySite[];

describe("dinosaurs.json dataset integrity", () => {
  it("contains 30 species with unique IDs and slugs", () => {
    expect(dinosaurs).toHaveLength(30);
    const ids = new Set(dinosaurs.map((d) => d.id));
    const slugs = new Set(dinosaurs.map((d) => d.slug));
    expect(ids.size).toBe(30);
    expect(slugs.size).toBe(30);
  });

  it("has valid required fields, numeric metrics, and coordinates within 0-100", () => {
    const validEras = new Set(["triassic", "jurassic", "cretaceous"]);
    const validDiets = new Set(["carnivore", "herbivore", "omnivore", "debated"]);

    for (const dino of dinosaurs) {
      expect(dino.name.trim().length).toBeGreaterThan(0);
      expect(dino.shortName.trim().length).toBeGreaterThan(0);
      expect(dino.region.trim().length).toBeGreaterThan(0);
      expect(dino.formation.trim().length).toBeGreaterThan(0);
      expect(dino.story.trim().length).toBeGreaterThan(40);
      expect(dino.habitat.trim().length).toBeGreaterThan(30);
      expect(dino.discovery.trim().length).toBeGreaterThan(20);
      expect(validEras.has(dino.eraKey)).toBe(true);
      expect(validDiets.has(dino.dietKey)).toBe(true);
      expect(dino.lengthMeters).toBeGreaterThan(0);
      expect(dino.weightKg).toBeGreaterThan(0);
      expect(dino.ageMaStart).toBeGreaterThan(0);
      expect(dino.mapPos.x).toBeGreaterThanOrEqual(0);
      expect(dino.mapPos.x).toBeLessThanOrEqual(100);
      expect(dino.mapPos.y).toBeGreaterThanOrEqual(0);
      expect(dino.mapPos.y).toBeLessThanOrEqual(100);
    }
  });

  it("matches exact era counts (4 Triassic, 7 Jurassic, 19 Cretaceous)", () => {
    const counts = dinosaurs.reduce<Record<string, number>>((acc, d) => {
      acc[d.eraKey] = (acc[d.eraKey] || 0) + 1;
      return acc;
    }, {});

    expect(counts.triassic).toBe(4);
    expect(counts.jurassic).toBe(7);
    expect(counts.cretaceous).toBe(19);
  });

  it("points to existing WebP thumbnail and full-resolution files", () => {
    for (const dino of dinosaurs) {
      expect(dino.thumbImage.endsWith("-thumb.webp")).toBe(true);
      expect(dino.image.endsWith(".webp")).toBe(true);
      expect(fs.existsSync(path.join(rootDir, "public", dino.thumbImage))).toBe(true);
      expect(fs.existsSync(path.join(rootDir, "public", dino.image))).toBe(true);
    }
    expect(fs.existsSync(path.join(rootDir, "public/assets/india-map-watercolor.webp"))).toBe(true);
    expect(fs.existsSync(path.join(rootDir, "public/assets/creator-arman.webp"))).toBe(true);
  });
});

describe("expeditions.json dataset integrity", () => {
  it("contains 11 sites (5 active, 6 historic) with valid fields, linked dinos, and WebP photos", () => {
    expect(sites).toHaveLength(11);
    const activeCount = sites.filter((s) => s.status === "active").length;
    const historicCount = sites.filter((s) => s.status === "historic").length;
    expect(activeCount).toBe(5);
    expect(historicCount).toBe(6);

    const dinoIds = new Set(dinosaurs.map((d) => d.id));
    const siteIds = new Set<string>();

    for (const site of sites) {
      expect(siteIds.has(site.id)).toBe(false);
      siteIds.add(site.id);
      expect(site.name.trim().length).toBeGreaterThan(0);
      expect(site.formation.trim().length).toBeGreaterThan(0);
      expect(site.mapPos.x).toBeGreaterThanOrEqual(0);
      expect(site.mapPos.x).toBeLessThanOrEqual(100);
      expect(site.mapPos.y).toBeGreaterThanOrEqual(0);
      expect(site.mapPos.y).toBeLessThanOrEqual(100);
      expect(site.linkedDinoIds.length).toBeGreaterThan(0);
      for (const linkedId of site.linkedDinoIds) {
        expect(dinoIds.has(linkedId)).toBe(true);
      }
      expect(fs.existsSync(path.join(rootDir, "public", site.thumbImage))).toBe(true);
      expect(fs.existsSync(path.join(rootDir, "public", site.image))).toBe(true);
    }
  });
});
