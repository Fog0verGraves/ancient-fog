/**
 * Ancient Fog — Prehistoric Scale Comparison Drawer
 * Project by Md Arman Alam (@Fog0verGraves) — Copyright (c) 2026 All Rights Reserved
 */
import type { Dinosaur } from "../types.js";
import type { StateStore } from "./state.js";

const HUMAN_HEIGHT_M = 1.75;
const BUS_LENGTH_M = 10.5;

export function initCompare(store: StateStore): void {
  const compareTrayEl = document.getElementById("compareTray");
  const compareChipsEl = document.getElementById("compareChips");
  const openCompareBtnEl = document.getElementById("openCompareBtn");
  const clearCompareBtnEl = document.getElementById("clearCompareBtn");

  const compareDrawerEl = document.getElementById("compareDrawer");
  const compareBackdrop = document.getElementById("compareBackdrop");
  const compareCloseBtn = document.getElementById("compareCloseBtn");
  const compareStageEl = document.getElementById("compareStage");

  if (
    !compareTrayEl ||
    !compareChipsEl ||
    !openCompareBtnEl ||
    !clearCompareBtnEl ||
    !compareDrawerEl ||
    !compareStageEl
  ) {
    return;
  }

  const compareTray = compareTrayEl;
  const compareChips = compareChipsEl;
  const openCompareBtn = openCompareBtnEl;
  const clearCompareBtn = clearCompareBtnEl;
  const compareDrawer = compareDrawerEl;
  const compareStage = compareStageEl;

  const dinoById = new Map(store.getDinosaurs().map((d) => [d.id, d]));

  function renderTray(compareIds: string[]): void {
    compareTray.classList.toggle("hidden", compareIds.length === 0);
    compareChips.innerHTML = "";

    compareIds.forEach((id) => {
      const dino = dinoById.get(id);
      if (!dino) return;
      const chip = document.createElement("span");
      chip.className = "compare-chip";
      chip.innerHTML = `
        <span>${dino.shortName}</span>
        <button type="button" class="compare-chip-remove" aria-label="Remove ${dino.name} from comparison">&times;</button>
      `;
      chip.querySelector("button")?.addEventListener("click", () => {
        store.toggleCompare(id);
      });
      compareChips.appendChild(chip);
    });

    openCompareBtn.textContent = `Compare (${compareIds.length}/3)`;
    openCompareBtn.toggleAttribute("disabled", compareIds.length === 0);
  }

  function renderDrawer(compareIds: string[]): void {
    const selected = compareIds
      .map((id) => dinoById.get(id))
      .filter((d): d is Dinosaur => Boolean(d));

    const maxLength = Math.max(
      BUS_LENGTH_M,
      ...selected.map((d) => d.lengthMeters),
      HUMAN_HEIGHT_M
    );
    const maxWeight = Math.max(10000, ...selected.map((d) => d.weightKg));

    const rowsHtml: string[] = [];

    // Human & School Bus baselines
    rowsHtml.push(`
      <div class="compare-row compare-baseline">
        <div class="compare-meta">
          <strong>Adult Human</strong>
          <span>1.75 m · ~70 kg</span>
        </div>
        <div class="compare-bar-track">
          <div class="compare-bar bar-ref" style="width: ${Math.max(4, (HUMAN_HEIGHT_M / maxLength) * 100).toFixed(1)}%"></div>
        </div>
      </div>
      <div class="compare-row compare-baseline">
        <div class="compare-meta">
          <strong>School Bus (Reference)</strong>
          <span>10.5 m · ~11,000 kg</span>
        </div>
        <div class="compare-bar-track">
          <div class="compare-bar bar-bus" style="width: ${((BUS_LENGTH_M / maxLength) * 100).toFixed(1)}%"></div>
        </div>
      </div>
    `);

    selected.forEach((dino) => {
      const lengthPct = Math.max(4, (dino.lengthMeters / maxLength) * 100);
      const weightPct = Math.max(3, (dino.weightKg / maxWeight) * 100);
      const humanRatio = (dino.lengthMeters / HUMAN_HEIGHT_M).toFixed(1);

      rowsHtml.push(`
        <div class="compare-row">
          <div class="compare-dino-head">
            <img src="${dino.thumbImage}" alt="${dino.name}" class="compare-thumb" />
            <div>
              <h4 class="compare-dino-name">${dino.name}</h4>
              <p class="compare-dino-sub">${dino.era} · ${dino.length} · ${dino.weight} (${humanRatio}× human length)</p>
            </div>
          </div>
          <div class="compare-bars-group">
            <div class="compare-metric-line">
              <span>Length</span>
              <div class="compare-bar-track">
                <div class="compare-bar bar-length" style="width: ${lengthPct.toFixed(1)}%"></div>
              </div>
              <strong>${dino.lengthMeters} m</strong>
            </div>
            <div class="compare-metric-line">
              <span>Mass</span>
              <div class="compare-bar-track">
                <div class="compare-bar bar-weight" style="width: ${weightPct.toFixed(1)}%"></div>
              </div>
              <strong>${dino.weightKg >= 1000 ? `${(dino.weightKg / 1000).toFixed(1)} t` : `${dino.weightKg} kg`}</strong>
            </div>
          </div>
        </div>
      `);
    });

    compareStage.innerHTML = rowsHtml.join("");
  }

  function openDrawer(): void {
    renderDrawer(store.getState().compareIds);
    compareDrawer.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    compareCloseBtn?.focus();
  }

  function closeDrawer(): void {
    compareDrawer.classList.add("hidden");
    document.body.style.overflow = "";
  }

  openCompareBtn.addEventListener("click", openDrawer);
  clearCompareBtn.addEventListener("click", () => {
    store.clearCompare();
    closeDrawer();
  });
  compareBackdrop?.addEventListener("click", closeDrawer);
  compareCloseBtn?.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !compareDrawer.classList.contains("hidden")) {
      closeDrawer();
    }
  });

  store.subscribe((state) => {
    renderTray(state.compareIds);
    if (!compareDrawer.classList.contains("hidden")) {
      if (state.compareIds.length === 0) {
        closeDrawer();
      } else {
        renderDrawer(state.compareIds);
      }
    }
  });

  renderTray(store.getState().compareIds);
}
