/**
 * Ancient Fog — Type Definitions
 * Project by Md Arman Alam (@Fog0verGraves) — Copyright (c) 2026 All Rights Reserved
 */
export type EraKey = "triassic" | "jurassic" | "cretaceous";
export type EraFilter = "all" | EraKey;
export type DietKey = "carnivore" | "herbivore" | "omnivore" | "debated";
export type DietFilter = "all" | DietKey;
export type SortKey = "plate" | "alpha" | "length-desc" | "length-asc" | "age-desc" | "age-asc";
export type PosterLayout = "classic" | "widescreen";
export type SiteStatus = "active" | "historic";
export type SiteFilter = "all" | SiteStatus;
export type SpotlightKind = "dino" | "site";

export interface MapPosition {
  x: number;
  y: number;
}

export interface PaleontologySite {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  state: string;
  basin: string;
  formation: string;
  age: string;
  status: SiteStatus;
  statusLabel: string;
  leadInstitutions: string;
  findings: string;
  visitInfo: string;
  photoCredit: string;
  mapPos: MapPosition;
  thumbImage: string;
  image: string;
  linkedDinoIds: string[];
  summary: string;
}

export interface Dinosaur {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  group: string;
  taxonomicGroup: string;
  era: string;
  eraKey: EraKey;
  ageMaStart: number;
  ageMaEnd: number;
  region: string;
  basin: string;
  formation: string;
  diet: string;
  dietKey: DietKey;
  length: string;
  lengthMeters: number;
  weight: string;
  weightKg: number;
  named: string;
  fossils: string;
  mapPos: MapPosition;
  thumbImage: string;
  image: string;
  story: string;
  habitat: string;
  discovery: string;
}

export interface AppState {
  era: EraFilter;
  diet: DietFilter;
  taxonomicGroup: string;
  basin: string;
  query: string;
  sort: SortKey;
  bookmarkedOnly: boolean;
  spotlightKind: SpotlightKind;
  activeSpotlightId: string;
  activeSiteId: string;
  siteFilter: SiteFilter;
  showSitesOnMap: boolean;
  clusterPins: boolean;
  openModalId: string | null;
  compareIds: string[];
  examinedIds: string[];
  bookmarkedIds: string[];
  trailEnabled: boolean;
  ambientEnabled: boolean;
  posterLayout: PosterLayout;
}
