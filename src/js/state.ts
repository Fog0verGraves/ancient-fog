import type { AppState, DietFilter, Dinosaur, EraFilter, PosterLayout, SortKey } from "../types.js";

const PASSPORT_STORAGE_KEY = "ancient_fog_passport_v1";

interface StoredPassport {
  examinedIds: string[];
  bookmarkedIds: string[];
}

export function createInitialState(dinosaurs: Dinosaur[], reducedMotion = false): AppState {
  const passport = loadPassport();
  const validIds = new Set(dinosaurs.map((d) => d.id));

  const initial: AppState = {
    era: "all",
    diet: "all",
    taxonomicGroup: "all",
    basin: "all",
    query: "",
    sort: "plate",
    bookmarkedOnly: false,
    activeSpotlightId: dinosaurs[0]?.id ?? "01",
    openModalId: null,
    compareIds: [],
    examinedIds: passport.examinedIds.filter((id) => validIds.has(id)),
    bookmarkedIds: passport.bookmarkedIds.filter((id) => validIds.has(id)),
    trailEnabled: !reducedMotion,
    ambientEnabled: false,
    posterLayout: "classic",
  };

  return hydrateStateFromSearch(initial, window.location.search, dinosaurs);
}

export function loadPassport(): StoredPassport {
  try {
    const raw = localStorage.getItem(PASSPORT_STORAGE_KEY);
    if (!raw) return { examinedIds: [], bookmarkedIds: [] };
    const parsed = JSON.parse(raw) as Partial<StoredPassport>;
    return {
      examinedIds: Array.isArray(parsed.examinedIds)
        ? parsed.examinedIds.filter((x): x is string => typeof x === "string")
        : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds)
        ? parsed.bookmarkedIds.filter((x): x is string => typeof x === "string")
        : [],
    };
  } catch {
    return { examinedIds: [], bookmarkedIds: [] };
  }
}

export function savePassport(state: Pick<AppState, "examinedIds" | "bookmarkedIds">): void {
  try {
    localStorage.setItem(
      PASSPORT_STORAGE_KEY,
      JSON.stringify({
        examinedIds: state.examinedIds,
        bookmarkedIds: state.bookmarkedIds,
      })
    );
  } catch {
    // Ignore storage errors in private browsing
  }
}

export function hydrateStateFromSearch(
  base: AppState,
  search: string,
  dinosaurs: Dinosaur[]
): AppState {
  const params = new URLSearchParams(search);
  const next: AppState = { ...base };

  const eraParam = params.get("era");
  if (
    eraParam === "all" ||
    eraParam === "triassic" ||
    eraParam === "jurassic" ||
    eraParam === "cretaceous"
  ) {
    next.era = eraParam;
  }

  const dietParam = params.get("diet");
  if (
    dietParam === "all" ||
    dietParam === "carnivore" ||
    dietParam === "herbivore" ||
    dietParam === "omnivore" ||
    dietParam === "debated"
  ) {
    next.diet = dietParam;
  }

  const groupParam = params.get("group");
  if (groupParam) next.taxonomicGroup = groupParam;

  const basinParam = params.get("basin");
  if (basinParam) next.basin = basinParam;

  const qParam = params.get("q");
  if (qParam !== null) next.query = qParam;

  const sortParam = params.get("sort");
  if (
    sortParam === "plate" ||
    sortParam === "alpha" ||
    sortParam === "length-desc" ||
    sortParam === "length-asc" ||
    sortParam === "age-desc" ||
    sortParam === "age-asc"
  ) {
    next.sort = sortParam;
  }

  if (params.get("saved") === "1") {
    next.bookmarkedOnly = true;
  }

  const plateParam = params.get("plate");
  if (plateParam) {
    const match = dinosaurs.find((d) => d.slug === plateParam || d.id === plateParam);
    if (match) {
      next.openModalId = match.id;
      next.activeSpotlightId = match.id;
    }
  } else {
    next.openModalId = null;
  }

  return next;
}

export function serializeStateToQuery(state: AppState, dinosaurs: Dinosaur[]): string {
  const params = new URLSearchParams();
  if (state.era !== "all") params.set("era", state.era);
  if (state.diet !== "all") params.set("diet", state.diet);
  if (state.taxonomicGroup !== "all") params.set("group", state.taxonomicGroup);
  if (state.basin !== "all") params.set("basin", state.basin);
  if (state.query.trim()) params.set("q", state.query.trim());
  if (state.sort !== "plate") params.set("sort", state.sort);
  if (state.bookmarkedOnly) params.set("saved", "1");

  if (state.openModalId) {
    const match = dinosaurs.find((d) => d.id === state.openModalId);
    if (match) params.set("plate", match.slug);
  }

  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export function syncUrlWithState(state: AppState, dinosaurs: Dinosaur[], push = false): void {
  const qs = serializeStateToQuery(state, dinosaurs);
  const nextUrl = `${window.location.pathname}${qs}${window.location.hash}`;
  if (push) {
    history.pushState(null, "", nextUrl);
  } else {
    history.replaceState(null, "", nextUrl);
  }
}

export function filterAndSortDinosaurs(
  dinosaurs: Dinosaur[],
  state: Pick<
    AppState,
    | "era"
    | "diet"
    | "taxonomicGroup"
    | "basin"
    | "query"
    | "sort"
    | "bookmarkedOnly"
    | "bookmarkedIds"
  >
): Dinosaur[] {
  const needle = state.query.trim().toLowerCase();
  const bookmarkedSet = new Set(state.bookmarkedIds);

  const filtered = dinosaurs.filter((d) => {
    if (state.era !== "all" && d.eraKey !== state.era) return false;
    if (state.diet !== "all" && d.dietKey !== state.diet) return false;
    if (state.taxonomicGroup !== "all" && d.taxonomicGroup !== state.taxonomicGroup) {
      return false;
    }
    if (state.basin !== "all" && d.basin !== state.basin) return false;
    if (state.bookmarkedOnly && !bookmarkedSet.has(d.id)) return false;

    if (needle) {
      const haystack =
        `${d.name} ${d.shortName} ${d.group} ${d.taxonomicGroup} ${d.region} ${d.basin} ${d.formation} ${d.fossils}`.toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (state.sort) {
      case "alpha":
        return a.name.localeCompare(b.name);
      case "length-desc":
        return b.lengthMeters - a.lengthMeters || a.id.localeCompare(b.id);
      case "length-asc":
        return a.lengthMeters - b.lengthMeters || a.id.localeCompare(b.id);
      case "age-desc":
        return b.ageMaStart - a.ageMaStart || a.id.localeCompare(b.id);
      case "age-asc":
        return a.ageMaStart - b.ageMaStart || a.id.localeCompare(b.id);
      case "plate":
      default:
        return Number(a.id) - Number(b.id);
    }
  });

  return sorted;
}

export class StateStore {
  private state: AppState;
  private dinosaurs: Dinosaur[];
  private listeners = new Set<(state: AppState) => void>();

  constructor(dinosaurs: Dinosaur[], reducedMotion = false) {
    this.dinosaurs = dinosaurs;
    this.state = createInitialState(dinosaurs, reducedMotion);
  }

  getState(): AppState {
    return this.state;
  }

  getDinosaurs(): Dinosaur[] {
    return this.dinosaurs;
  }

  subscribe(listener: (state: AppState) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(syncUrl = false, pushHistory = false): void {
    if (syncUrl) {
      syncUrlWithState(this.state, this.dinosaurs, pushHistory);
    }
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  setEra(era: EraFilter): void {
    this.state = { ...this.state, era };
    this.emit(true);
  }

  setDiet(diet: DietFilter): void {
    this.state = { ...this.state, diet };
    this.emit(true);
  }

  setTaxonomicGroup(taxonomicGroup: string): void {
    this.state = { ...this.state, taxonomicGroup };
    this.emit(true);
  }

  setBasin(basin: string): void {
    this.state = { ...this.state, basin };
    this.emit(true);
  }

  setQuery(query: string): void {
    this.state = { ...this.state, query };
    this.emit(true);
  }

  setSort(sort: SortKey): void {
    this.state = { ...this.state, sort };
    this.emit(true);
  }

  setBookmarkedOnly(bookmarkedOnly: boolean): void {
    this.state = { ...this.state, bookmarkedOnly };
    this.emit(true);
  }

  resetFilters(): void {
    this.state = {
      ...this.state,
      era: "all",
      diet: "all",
      taxonomicGroup: "all",
      basin: "all",
      query: "",
      sort: "plate",
      bookmarkedOnly: false,
    };
    this.emit(true);
  }

  setSpotlight(id: string): void {
    if (this.state.activeSpotlightId === id) return;
    this.state = { ...this.state, activeSpotlightId: id };
    this.emit(false);
  }

  openModal(id: string, pushHistory = true): void {
    const examined = this.state.examinedIds.includes(id)
      ? this.state.examinedIds
      : [...this.state.examinedIds, id];
    this.state = {
      ...this.state,
      openModalId: id,
      activeSpotlightId: id,
      examinedIds: examined,
    };
    savePassport(this.state);
    this.emit(true, pushHistory);
  }

  closeModal(pushHistory = false): void {
    if (!this.state.openModalId) return;
    this.state = { ...this.state, openModalId: null };
    this.emit(true, pushHistory);
  }

  toggleBookmark(id: string): void {
    const exists = this.state.bookmarkedIds.includes(id);
    const bookmarkedIds = exists
      ? this.state.bookmarkedIds.filter((item) => item !== id)
      : [...this.state.bookmarkedIds, id];
    this.state = { ...this.state, bookmarkedIds };
    savePassport(this.state);
    this.emit(false);
  }

  resetPassport(): void {
    this.state = {
      ...this.state,
      examinedIds: [],
      bookmarkedIds: [],
      bookmarkedOnly: false,
    };
    savePassport(this.state);
    this.emit(true);
  }

  toggleCompare(id: string): { added: boolean; limitReached: boolean } {
    if (this.state.compareIds.includes(id)) {
      this.state = {
        ...this.state,
        compareIds: this.state.compareIds.filter((item) => item !== id),
      };
      this.emit(false);
      return { added: false, limitReached: false };
    }
    if (this.state.compareIds.length >= 3) {
      return { added: false, limitReached: true };
    }
    this.state = {
      ...this.state,
      compareIds: [...this.state.compareIds, id],
    };
    this.emit(false);
    return { added: true, limitReached: false };
  }

  clearCompare(): void {
    this.state = { ...this.state, compareIds: [] };
    this.emit(false);
  }

  setTrailEnabled(trailEnabled: boolean): void {
    this.state = { ...this.state, trailEnabled };
    this.emit(false);
  }

  setAmbientEnabled(ambientEnabled: boolean): void {
    this.state = { ...this.state, ambientEnabled };
    this.emit(false);
  }

  setPosterLayout(posterLayout: PosterLayout): void {
    this.state = { ...this.state, posterLayout };
    this.emit(false);
  }

  hydrateFromPopstate(): void {
    this.state = hydrateStateFromSearch(this.state, window.location.search, this.dinosaurs);
    this.emit(false);
  }
}
