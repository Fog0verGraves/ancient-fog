import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { AppState, Dinosaur, PaleontologySite } from "../../src/types.js";
import {
  filterAndSortDinosaurs,
  hydrateStateFromSearch,
  serializeStateToQuery,
} from "../../src/js/state.js";
import { clusterMapMarkers, getTooltipEdgeClass } from "../../src/js/map.js";
import { filterSites } from "../../src/js/sites.js";
import { resolveCounterAction } from "../../src/js/visitor.js";

const dinosaurs = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "public/data/dinosaurs.json"), "utf8")
) as Dinosaur[];

const sites = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "public/data/expeditions.json"), "utf8")
) as PaleontologySite[];

const baseState: AppState = {
  era: "all",
  diet: "all",
  taxonomicGroup: "all",
  basin: "all",
  query: "",
  sort: "plate",
  bookmarkedOnly: false,
  spotlightKind: "dino",
  activeSpotlightId: "01",
  activeSiteId: "01-jaisalmer-thaiat",
  siteFilter: "all",
  showSitesOnMap: true,
  clusterPins: true,
  openModalId: null,
  compareIds: [],
  examinedIds: [],
  bookmarkedIds: ["01", "12"],
  trailEnabled: true,
  ambientEnabled: false,
  posterLayout: "classic",
};

describe("search, filter, and sort logic", () => {
  it("filters by era, diet, basin, and search query", () => {
    const triassic = filterAndSortDinosaurs(dinosaurs, { ...baseState, era: "triassic" });
    expect(triassic).toHaveLength(4);

    const narmada = filterAndSortDinosaurs(dinosaurs, {
      ...baseState,
      era: "cretaceous",
      query: "narmada",
    });
    expect(narmada.some((d) => d.id === "01")).toBe(true);

    const saved = filterAndSortDinosaurs(dinosaurs, { ...baseState, bookmarkedOnly: true });
    expect(saved.map((d) => d.id)).toEqual(["01", "12"]);
  });

  it("sorts by length descending and age descending", () => {
    const largest = filterAndSortDinosaurs(dinosaurs, { ...baseState, sort: "length-desc" });
    expect(largest[0].lengthMeters).toBeGreaterThanOrEqual(largest[1].lengthMeters);

    const oldest = filterAndSortDinosaurs(dinosaurs, { ...baseState, sort: "age-desc" });
    expect(oldest[0].eraKey).toBe("triassic");
    expect(oldest[0].ageMaStart).toBeGreaterThanOrEqual(oldest[oldest.length - 1].ageMaStart);
  });
});

describe("URL search parameter hydration & serialization", () => {
  it("hydrates filters and modal slug from URLSearchParams", () => {
    const hydrated = hydrateStateFromSearch(
      baseState,
      "?era=cretaceous&q=narmada&plate=01-rajasaurus-narmadensis&sort=alpha",
      dinosaurs
    );
    expect(hydrated.era).toBe("cretaceous");
    expect(hydrated.query).toBe("narmada");
    expect(hydrated.sort).toBe("alpha");
    expect(hydrated.openModalId).toBe("01");
  });

  it("serializes active state cleanly", () => {
    const qs = serializeStateToQuery(
      { ...baseState, era: "jurassic", query: "kutch", openModalId: "20" },
      dinosaurs
    );
    expect(qs).toContain("era=jurassic");
    expect(qs).toContain("q=kutch");
    expect(qs).toContain("plate=20-ceratocaudia-antiqua");
  });
});

describe("map clustering and edge-aware tooltips", () => {
  it("clusters markers within proximity threshold and keeps distant sites separate", () => {
    const clusters = clusterMapMarkers(dinosaurs, 28, 660, 880);
    expect(clusters.length).toBeLessThan(dinosaurs.length);
    const totalItems = clusters.reduce((sum, c) => sum + c.items.length, 0);
    expect(totalItems).toBe(30);
  });

  it("flips tooltips near map edges", () => {
    expect(getTooltipEdgeClass(15, 40)).toContain("tip-right");
    expect(getTooltipEdgeClass(85, 40)).toContain("tip-left");
    expect(getTooltipEdgeClass(50, 10)).toContain("tip-bottom");
  });
});

describe("paleontology sites filtering & deep linking", () => {
  it("filters active vs historic sites and basins", () => {
    expect(filterSites(sites, "active")).toHaveLength(5);
    expect(filterSites(sites, "historic")).toHaveLength(6);
    expect(filterSites(sites, "all", "Lameta / Narmada").length).toBeGreaterThan(2);
  });

  it("hydrates and serializes site spotlight URL parameter", () => {
    const hydrated = hydrateStateFromSearch(
      baseState,
      "?site=02-balasinor-raiyoli",
      dinosaurs,
      sites
    );
    expect(hydrated.spotlightKind).toBe("site");
    expect(hydrated.activeSiteId).toBe("02-balasinor-raiyoli");

    const qs = serializeStateToQuery(hydrated, dinosaurs, sites);
    expect(qs).toContain("site=02-balasinor-raiyoli");
  });
});

describe("visitor counter deduplication", () => {
  it("only increments on first unignored device visit", () => {
    expect(resolveCounterAction(false, false)).toBe("hit");
    expect(resolveCounterAction(true, false)).toBe("get");
    expect(resolveCounterAction(false, true)).toBe("get");
    expect(resolveCounterAction(true, true)).toBe("get");
  });
});
