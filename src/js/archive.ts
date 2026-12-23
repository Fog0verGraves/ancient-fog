/**
 * Ancient Fog — Searchable Dinosaur Plate Archive
 * Project by Md Arman Alam (@Fog0verGraves) — Copyright (c) 2026 All Rights Reserved
 */
import type { DietFilter, Dinosaur, SortKey } from "../types.js";
import { filterAndSortDinosaurs, type StateStore } from "./state.js";

export interface ArchiveCallbacks {
  onDownloadCard: (dino: Dinosaur, btn: HTMLButtonElement) => void;
}

export function initArchive(store: StateStore, callbacks: ArchiveCallbacks): void {
  const plateGridEl = document.getElementById("plateGrid");
  if (!plateGridEl) return;
  const plateGrid = plateGridEl;

  const archiveCountEl = document.getElementById("archiveCount");
  const passportProgressEl = document.getElementById("passportProgress");
  const resetPassportBtn = document.getElementById("resetPassportBtn");

  const searchInput = document.getElementById("archiveSearchInput") as HTMLInputElement | null;
  const searchClearBtn = document.getElementById("archiveSearchClear");
  const dietFilterSelect = document.getElementById("dietFilterSelect") as HTMLSelectElement | null;
  const groupFilterSelect = document.getElementById(
    "groupFilterSelect"
  ) as HTMLSelectElement | null;
  const sortSelect = document.getElementById("sortSelect") as HTMLSelectElement | null;
  const bookmarkedFilterBtn = document.getElementById("bookmarkedFilterBtn");

  const dinosaurs = store.getDinosaurs();

  // Populate dynamic taxonomic group options
  if (groupFilterSelect) {
    const groups = Array.from(new Set(dinosaurs.map((d) => d.taxonomicGroup))).sort();
    groups.forEach((group) => {
      const opt = document.createElement("option");
      opt.value = group;
      opt.textContent = group;
      groupFilterSelect.appendChild(opt);
    });
  }

  function syncControls(): void {
    const state = store.getState();
    if (searchInput && searchInput.value !== state.query) {
      searchInput.value = state.query;
    }
    if (searchClearBtn) {
      searchClearBtn.classList.toggle("hidden", state.query.trim().length === 0);
    }
    if (dietFilterSelect) dietFilterSelect.value = state.diet;
    if (groupFilterSelect) groupFilterSelect.value = state.taxonomicGroup;
    if (sortSelect) sortSelect.value = state.sort;
    if (bookmarkedFilterBtn) {
      bookmarkedFilterBtn.setAttribute("aria-pressed", String(state.bookmarkedOnly));
      bookmarkedFilterBtn.classList.toggle("active", state.bookmarkedOnly);
      bookmarkedFilterBtn.textContent = `★ Saved (${state.bookmarkedIds.length})`;
    }
    if (passportProgressEl) {
      passportProgressEl.textContent = `Discovered: ${state.examinedIds.length} / ${dinosaurs.length}`;
    }
  }

  function render(): void {
    const state = store.getState();
    const filtered = filterAndSortDinosaurs(dinosaurs, state);

    if (archiveCountEl) {
      archiveCountEl.textContent = `Showing ${filtered.length} of ${dinosaurs.length} plates`;
    }

    plateGrid.innerHTML = "";

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "archive-empty-state";
      empty.innerHTML = `
        <p class="eyebrow">NO SPECIMENS MATCH</p>
        <h3>No fossil plates found in this view</h3>
        <p>Try clearing your search text or switching back to all geological eras and diets.</p>
        <button type="button" class="btn-soft" id="emptyResetFiltersBtn">Reset Filters</button>
      `;
      empty.querySelector("#emptyResetFiltersBtn")?.addEventListener("click", () => {
        store.resetFilters();
      });
      plateGrid.appendChild(empty);
      return;
    }

    const examinedSet = new Set(state.examinedIds);
    const bookmarkedSet = new Set(state.bookmarkedIds);
    const compareSet = new Set(state.compareIds);

    filtered.forEach((dino) => {
      const card = document.createElement("article");
      card.className = "plate-card";
      const isExamined = examinedSet.has(dino.id);
      const isBookmarked = bookmarkedSet.has(dino.id);
      const inCompare = compareSet.has(dino.id);

      card.innerHTML = `
        <div class="plate-cover-wrap">
          <img src="${dino.thumbImage}" alt="${dino.name} watercolor plate" loading="lazy" decoding="async" />
          ${isExamined ? '<span class="plate-examined-pill">Examined</span>' : ""}
        </div>
        <div class="plate-meta">
          <span>Plate ${dino.id} &middot; ${dino.era}</span>
          <span>${dino.diet}</span>
        </div>
        <h3 class="plate-name">
          <button type="button" class="plate-title-trigger" aria-label="Open field journal for ${dino.name}">
            ${dino.name}
          </button>
        </h3>
        <p class="plate-clade">${dino.group}</p>
        <div class="plate-stats-row">
          <div class="plate-stat-cell">
            <span>Length</span>
            <strong>${dino.length}</strong>
          </div>
          <div class="plate-stat-cell">
            <span>Weight</span>
            <strong>${dino.weight}</strong>
          </div>
          <div class="plate-stat-cell">
            <span>Formation</span>
            <strong>${dino.formation.replace(" Formation", "")}</strong>
          </div>
        </div>
        <p class="plate-excerpt">${dino.story}</p>
        <div class="plate-card-footer">
          <div class="plate-region-row">
            <span>${dino.region}</span>
            <button
              type="button"
              class="plate-star-btn ${isBookmarked ? "active" : ""}"
              aria-pressed="${isBookmarked}"
              aria-label="${isBookmarked ? "Remove bookmark" : "Bookmark plate"} for ${dino.name}"
              title="${isBookmarked ? "Bookmarked" : "Bookmark plate"}"
            >${isBookmarked ? "★" : "☆"}</button>
          </div>
          <div class="plate-card-actions">
            <button type="button" class="plate-compare-btn ${inCompare ? "is-queued" : ""}">
              ${inCompare ? "✓ Compared" : "+ Compare"}
            </button>
            <button type="button" class="plate-download-btn">Download Card</button>
          </div>
        </div>
      `;

      const titleTrigger = card.querySelector(".plate-title-trigger") as HTMLButtonElement | null;
      const starBtn = card.querySelector(".plate-star-btn") as HTMLButtonElement | null;
      const compareBtn = card.querySelector(".plate-compare-btn") as HTMLButtonElement | null;
      const downloadBtn = card.querySelector(".plate-download-btn") as HTMLButtonElement | null;

      titleTrigger?.addEventListener("click", () => {
        store.openModal(dino.id);
      });

      starBtn?.addEventListener("click", () => {
        store.toggleBookmark(dino.id);
      });

      compareBtn?.addEventListener("click", () => {
        const res = store.toggleCompare(dino.id);
        if (res.limitReached && compareBtn) {
          compareBtn.textContent = "Max 3!";
          setTimeout(() => {
            compareBtn.textContent = "+ Compare";
          }, 1100);
        }
      });

      downloadBtn?.addEventListener("click", () => {
        if (downloadBtn) callbacks.onDownloadCard(dino, downloadBtn);
      });

      plateGrid.appendChild(card);
    });
  }

  // Debounced live text search (150ms)
  let searchTimer: ReturnType<typeof setTimeout> | null = null;
  searchInput?.addEventListener("input", () => {
    if (searchTimer) clearTimeout(searchTimer);
    const val = searchInput.value;
    searchTimer = setTimeout(() => {
      store.setQuery(val);
    }, 150);
  });

  searchClearBtn?.addEventListener("click", () => {
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    store.setQuery("");
  });

  // `/` shortcut focuses search bar without leaking "/" into the input
  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
    const modal = document.getElementById("plateModal");
    if (modal && !modal.classList.contains("hidden")) return;
    const active = document.activeElement;
    if (
      active instanceof HTMLInputElement ||
      active instanceof HTMLTextAreaElement ||
      active instanceof HTMLSelectElement
    ) {
      return;
    }
    if (searchInput) {
      event.preventDefault();
      event.stopPropagation();
      requestAnimationFrame(() => {
        searchInput.focus();
      });
    }
  });

  dietFilterSelect?.addEventListener("change", () => {
    store.setDiet((dietFilterSelect.value as DietFilter) || "all");
  });

  groupFilterSelect?.addEventListener("change", () => {
    store.setTaxonomicGroup(groupFilterSelect.value || "all");
  });

  sortSelect?.addEventListener("change", () => {
    store.setSort((sortSelect.value as SortKey) || "plate");
  });

  bookmarkedFilterBtn?.addEventListener("click", () => {
    store.setBookmarkedOnly(!store.getState().bookmarkedOnly);
  });

  resetPassportBtn?.addEventListener("click", () => {
    store.resetPassport();
  });

  store.subscribe(() => {
    syncControls();
    render();
  });

  syncControls();
  render();
}
