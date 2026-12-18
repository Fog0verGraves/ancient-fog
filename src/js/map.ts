import type { Dinosaur, EraFilter, PaleontologySite } from "../types.js";
import { filterAndSortDinosaurs, type StateStore } from "./state.js";

const PICKAXE_SVG = `<svg class="pickaxe-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" fill="currentColor"/></svg>`;

export interface MapCluster {
  x: number;
  y: number;
  items: Dinosaur[];
}

const ERA_TIMELINE_INFO: Record<EraFilter, { ma: string; title: string; summary: string }> = {
  all: {
    ma: "230 Ma → 66 Ma",
    title: "India's Mesozoic Journey",
    summary:
      "Follow 160 million years of fossil history as the Indian landmass rifted from Gondwana, drifted northward across the Tethys Ocean, and nurtured distinct island ecosystems.",
  },
  triassic: {
    ma: "~230 – 201 Ma",
    title: "Late Triassic · Still Joined to Gondwana",
    summary:
      "Connected to Africa, Antarctica, and South America, India's red-bed floodplains in Telangana hosted some of the earliest omnivores and sauropodomorphs on Earth.",
  },
  jurassic: {
    ma: "~201 – 145 Ma",
    title: "Early–Mid Jurassic · River Valleys & Tethys Coasts",
    summary:
      "As Gondwana began rifting apart, lush river troughs in the Kota Basin nurtured early true sauropods like Barapasaurus while western Rajasthan and Kutch bordered warm Tethys lagoons.",
  },
  cretaceous: {
    ma: "~100 – 66 Ma",
    title: "Late Cretaceous · Island Continent Before Deccan Traps",
    summary:
      "Drifting rapidly northward toward Asia as a vast island subcontinent with Madagascar, India supported colossal titanosaurs and horned abelisaurids until the Deccan eruptions and Chicxulub impact.",
  },
};

export function clusterMapMarkers(
  dinosaurs: Dinosaur[],
  thresholdPx = 30,
  mapWidthPx = 680,
  mapHeightPx = 906
): MapCluster[] {
  const clusters: MapCluster[] = [];

  for (const dino of dinosaurs) {
    const px = (dino.mapPos.x / 100) * mapWidthPx;
    const py = (dino.mapPos.y / 100) * mapHeightPx;

    let target: MapCluster | null = null;
    for (const cluster of clusters) {
      const cx = (cluster.x / 100) * mapWidthPx;
      const cy = (cluster.y / 100) * mapHeightPx;
      if (Math.hypot(px - cx, py - cy) <= thresholdPx) {
        target = cluster;
        break;
      }
    }

    if (target) {
      target.items.push(dino);
      const count = target.items.length;
      target.x = target.items.reduce((sum, item) => sum + item.mapPos.x, 0) / count;
      target.y = target.items.reduce((sum, item) => sum + item.mapPos.y, 0) / count;
    } else {
      clusters.push({
        x: dino.mapPos.x,
        y: dino.mapPos.y,
        items: [dino],
      });
    }
  }

  return clusters;
}

export function getTooltipEdgeClass(xPct: number, yPct: number): string {
  const classes: string[] = [];
  if (xPct < 24) classes.push("tip-right");
  else if (xPct > 76) classes.push("tip-left");
  if (yPct < 18) classes.push("tip-bottom");
  return classes.join(" ");
}

export interface MapCallbacks {
  onDownloadCard: (dino: Dinosaur, btn: HTMLButtonElement) => void;
}

export function initMap(store: StateStore, callbacks: MapCallbacks): void {
  const indiaMapCanvasEl = document.getElementById("indiaMapCanvas");
  const mapPinsLayerEl = document.getElementById("mapPinsLayer");
  if (!indiaMapCanvasEl || !mapPinsLayerEl) return;
  const indiaMapCanvas = indiaMapCanvasEl;
  const mapPinsLayer = mapPinsLayerEl;

  const clusterPopover = document.getElementById("clusterPopover");
  const eraPills = document.querySelectorAll<HTMLButtonElement>(".era-pill");
  const basinChips = document.querySelectorAll<HTMLButtonElement>(".basin-chip[data-basin]");

  const timelineRange = document.getElementById("timelineRange") as HTMLInputElement | null;
  const timelineEraTitle = document.getElementById("timelineEraTitle");
  const timelineMaBadge = document.getElementById("timelineMaBadge");
  const timelineSummary = document.getElementById("timelineSummary");

  const spotSpotlightCard = document.getElementById("mapSpotlightCard");
  const spotFrame = document.getElementById("spotFrame");
  const spotImg = document.getElementById("spotImg") as HTMLImageElement | null;
  const spotPhotoCredit = document.getElementById("spotPhotoCredit");
  const spotPlate = document.getElementById("spotPlate");
  const spotEraBadge = document.getElementById("spotEraBadge");
  const spotName = document.getElementById("spotName");
  const spotGroup = document.getElementById("spotGroup");
  const spotStat1Label = document.getElementById("spotStat1Label");
  const spotStat2Label = document.getElementById("spotStat2Label");
  const spotStat3Label = document.getElementById("spotStat3Label");
  const spotStat4Label = document.getElementById("spotStat4Label");
  const spotRegion = document.getElementById("spotRegion");
  const spotFormation = document.getElementById("spotFormation");
  const spotLength = document.getElementById("spotLength");
  const spotDiet = document.getElementById("spotDiet");
  const spotSummary = document.getElementById("spotSummary");
  const spotLinkedWrap = document.getElementById("spotLinkedWrap");
  const spotLinkedList = document.getElementById("spotLinkedList");
  const spotDinoActions = document.getElementById("spotDinoActions");
  const spotSiteActions = document.getElementById("spotSiteActions");
  const spotOpenBookBtn = document.getElementById("spotOpenBookBtn");
  const spotDownloadBtn = document.getElementById("spotDownloadBtn") as HTMLButtonElement | null;
  const spotCompareBtn = document.getElementById("spotCompareBtn") as HTMLButtonElement | null;
  const spotCopyLinkBtn = document.getElementById("spotCopyLinkBtn") as HTMLButtonElement | null;
  const spotViewFoundDinosBtn = document.getElementById("spotViewFoundDinosBtn");
  const spotLocatePickaxeBtn = document.getElementById("spotLocatePickaxeBtn");
  const spotCopySiteLinkBtn = document.getElementById(
    "spotCopySiteLinkBtn"
  ) as HTMLButtonElement | null;
  const spotBackToDinoBtn = document.getElementById("spotBackToDinoBtn");
  const toggleSitesMapBtn = document.getElementById(
    "toggleSitesMapBtn"
  ) as HTMLButtonElement | null;

  const dinoById = new Map(store.getDinosaurs().map((d) => [d.id, d]));
  const siteById = new Map<string, PaleontologySite>(store.getSites().map((s) => [s.id, s]));

  function closeClusterPopover(): void {
    if (!clusterPopover) return;
    clusterPopover.classList.add("hidden");
    clusterPopover.innerHTML = "";
  }

  function openClusterPopover(cluster: MapCluster): void {
    if (!clusterPopover) return;
    const isRightHalf = cluster.x > 55;
    const isBottomHalf = cluster.y > 68;

    clusterPopover.style.left = `${cluster.x}%`;
    clusterPopover.style.top = `${cluster.y}%`;
    clusterPopover.classList.toggle("align-left", isRightHalf);
    clusterPopover.classList.toggle("align-top", isBottomHalf);

    const header = document.createElement("div");
    header.className = "cluster-pop-head";
    header.innerHTML = `<span>${cluster.items.length} Species in This Basin</span>`;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "cluster-pop-close";
    closeBtn.setAttribute("aria-label", "Close cluster list");
    closeBtn.innerHTML = "&times;";
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeClusterPopover();
    });
    header.appendChild(closeBtn);

    const list = document.createElement("div");
    list.className = "cluster-pop-list";

    cluster.items.forEach((dino) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cluster-pop-item";
      if (store.getState().activeSpotlightId === dino.id) {
        btn.classList.add("active");
      }
      btn.innerHTML = `
        <span class="cluster-dot era-${dino.eraKey}"></span>
        <span class="cluster-pop-name">${dino.name}</span>
        <span class="cluster-pop-era">${dino.id}</span>
      `;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        store.setSpotlight(dino.id);
        closeClusterPopover();
      });
      list.appendChild(btn);
    });

    clusterPopover.innerHTML = "";
    clusterPopover.append(header, list);
    clusterPopover.classList.remove("hidden");
  }

  function renderPins(): void {
    const state = store.getState();
    const visible = filterAndSortDinosaurs(store.getDinosaurs(), state);
    const rect = indiaMapCanvas.getBoundingClientRect();
    const mapW = rect.width || 660;
    const mapH = rect.height || 880;
    const clusters = clusterMapMarkers(visible, 26, mapW, mapH);

    mapPinsLayer.innerHTML = "";

    clusters.forEach((cluster) => {
      if (cluster.items.length === 1) {
        const dino = cluster.items[0];
        const pin = document.createElement("button");
        pin.type = "button";
        pin.className = "map-pin";
        pin.dataset.era = dino.eraKey;
        if (state.spotlightKind === "dino" && state.activeSpotlightId === dino.id) {
          pin.classList.add("active");
        }
        pin.style.left = `${dino.mapPos.x}%`;
        pin.style.top = `${dino.mapPos.y}%`;
        pin.setAttribute("aria-label", `${dino.name} — ${dino.region}`);

        const numSpan = document.createElement("span");
        numSpan.textContent = String(Number(dino.id));

        const tooltip = document.createElement("span");
        tooltip.className =
          `pin-tooltip ${getTooltipEdgeClass(dino.mapPos.x, dino.mapPos.y)}`.trim();
        tooltip.textContent = `${dino.shortName} · ${dino.region.split(",")[0]}`;

        pin.append(numSpan, tooltip);
        pin.addEventListener("click", (e) => {
          e.stopPropagation();
          closeClusterPopover();
          store.setSpotlight(dino.id);
        });
        mapPinsLayer.appendChild(pin);
      } else {
        const clusterBtn = document.createElement("button");
        clusterBtn.type = "button";
        clusterBtn.className = "map-pin map-cluster";
        const containsActive = cluster.items.some((d) => d.id === state.activeSpotlightId);
        if (containsActive && state.spotlightKind === "dino") clusterBtn.classList.add("active");

        // Color cluster by dominant era or mixed
        const eras = new Set(cluster.items.map((d) => d.eraKey));
        clusterBtn.dataset.era = eras.size === 1 ? cluster.items[0].eraKey : "mixed";

        clusterBtn.style.left = `${cluster.x}%`;
        clusterBtn.style.top = `${cluster.y}%`;
        clusterBtn.setAttribute(
          "aria-label",
          `Cluster of ${cluster.items.length} dinosaurs near ${cluster.items[0].region}`
        );

        const countSpan = document.createElement("span");
        countSpan.textContent = String(cluster.items.length);

        const tooltip = document.createElement("span");
        tooltip.className = `pin-tooltip ${getTooltipEdgeClass(cluster.x, cluster.y)}`.trim();
        tooltip.textContent = `${cluster.items.length} species · Click to expand`;

        clusterBtn.append(countSpan, tooltip);
        clusterBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openClusterPopover(cluster);
        });
        mapPinsLayer.appendChild(clusterBtn);
      }
    });

    if (state.showSitesOnMap) {
      const visibleSites = store
        .getSites()
        .filter((s) => state.basin === "all" || s.basin === state.basin);

      visibleSites.forEach((site) => {
        const siteBtn = document.createElement("button");
        siteBtn.type = "button";
        siteBtn.className = `map-site-pin ${site.status === "active" ? "is-active" : "is-historic"}`;
        if (state.spotlightKind === "site" && state.activeSiteId === site.id) {
          siteBtn.classList.add("is-selected");
        }
        siteBtn.dataset.siteId = site.id;
        siteBtn.style.left = `${site.mapPos.x}%`;
        siteBtn.style.top = `${site.mapPos.y}%`;
        siteBtn.setAttribute("aria-label", `${site.name} (${site.statusLabel})`);
        siteBtn.innerHTML = PICKAXE_SVG;

        const tooltip = document.createElement("span");
        tooltip.className =
          `pin-tooltip ${getTooltipEdgeClass(site.mapPos.x, site.mapPos.y)}`.trim();
        tooltip.textContent = `${site.status === "active" ? "Active Dig" : "Historic"} · ${site.shortName}`;
        siteBtn.appendChild(tooltip);

        siteBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          closeClusterPopover();
          store.setSiteSpotlight(site.id);
        });

        mapPinsLayer.appendChild(siteBtn);
      });
    }
  }

  function renderSpotlight(): void {
    const state = store.getState();

    if (state.spotlightKind === "site") {
      const site = siteById.get(state.activeSiteId) ?? store.getSites()[0];
      if (site) {
        spotSpotlightCard?.classList.add("is-site-mode");
        spotFrame?.classList.add("is-site");
        if (spotImg) {
          spotImg.src = site.image;
          spotImg.alt = `${site.name} in ${site.state}`;
        }
        if (spotPhotoCredit) {
          spotPhotoCredit.textContent = site.photoCredit;
          spotPhotoCredit.classList.remove("hidden");
        }
        if (spotPlate) {
          spotPlate.textContent = site.status === "active" ? "Active Dig" : "Historic Ground";
          spotPlate.className = `pill-badge ${site.status === "active" ? "pill-active-dig" : "pill-historic-dig"}`;
        }
        if (spotEraBadge) spotEraBadge.textContent = site.age;
        if (spotName) spotName.textContent = site.name;
        if (spotGroup) spotGroup.textContent = `${site.statusLabel} · ${site.state}`;
        if (spotStat1Label) spotStat1Label.textContent = "Basin & State";
        if (spotStat2Label) spotStat2Label.textContent = "Formation";
        if (spotStat3Label) spotStat3Label.textContent = "Institutions";
        if (spotStat4Label) spotStat4Label.textContent = "Visitor Access";
        if (spotRegion) spotRegion.textContent = `${site.state} (${site.basin})`;
        if (spotFormation) spotFormation.textContent = site.formation;
        if (spotLength) spotLength.textContent = site.leadInstitutions;
        if (spotDiet) spotDiet.textContent = site.visitInfo;
        if (spotSummary) spotSummary.textContent = `${site.summary} ${site.findings}`;

        if (spotLinkedList && spotLinkedWrap) {
          spotLinkedList.innerHTML = "";
          site.linkedDinoIds.forEach((dinoId) => {
            const linkedDino = dinoById.get(dinoId);
            if (!linkedDino) return;
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "spotlight-species-chip";
            chip.textContent = linkedDino.name;
            chip.addEventListener("click", () => {
              store.setSpotlight(linkedDino.id);
            });
            spotLinkedList.appendChild(chip);
          });
          spotLinkedWrap.classList.toggle("hidden", site.linkedDinoIds.length === 0);
        }

        spotDinoActions?.classList.add("hidden");
        spotSiteActions?.classList.remove("hidden");
        return;
      }
    }

    const dino = dinoById.get(state.activeSpotlightId) ?? store.getDinosaurs()[0];
    if (!dino) return;

    spotSpotlightCard?.classList.remove("is-site-mode");
    spotFrame?.classList.remove("is-site");
    spotPhotoCredit?.classList.add("hidden");
    spotLinkedWrap?.classList.add("hidden");
    spotDinoActions?.classList.remove("hidden");
    spotSiteActions?.classList.add("hidden");

    if (spotImg) {
      spotImg.src = dino.thumbImage;
      spotImg.alt = `${dino.name} watercolor plate`;
    }
    if (spotPlate) {
      spotPlate.className = "pill-badge";
      spotPlate.textContent = `Plate ${dino.id}`;
    }
    if (spotEraBadge) spotEraBadge.textContent = dino.era;
    if (spotName) spotName.textContent = dino.name;
    if (spotGroup) spotGroup.textContent = dino.group;
    if (spotStat1Label) spotStat1Label.textContent = "Region";
    if (spotStat2Label) spotStat2Label.textContent = "Formation";
    if (spotStat3Label) spotStat3Label.textContent = "Length";
    if (spotStat4Label) spotStat4Label.textContent = "Diet";
    if (spotRegion) spotRegion.textContent = dino.region;
    if (spotFormation) spotFormation.textContent = dino.formation;
    if (spotLength) spotLength.textContent = dino.length;
    if (spotDiet) spotDiet.textContent = dino.diet;
    if (spotSummary) spotSummary.textContent = dino.story;

    if (spotCompareBtn) {
      const inCompare = state.compareIds.includes(dino.id);
      spotCompareBtn.textContent = inCompare ? "✓ In Compare" : "+ Compare";
      spotCompareBtn.classList.toggle("is-queued", inCompare);
    }
  }

  function syncEraAndTimelineUi(): void {
    const state = store.getState();
    eraPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.era === state.era);
    });
    basinChips.forEach((chip) => {
      if (chip.id === "toggleSitesMapBtn") return;
      chip.classList.toggle("active", chip.dataset.basin === state.basin);
    });

    if (toggleSitesMapBtn) {
      toggleSitesMapBtn.classList.toggle("active", state.showSitesOnMap);
      toggleSitesMapBtn.setAttribute("aria-pressed", String(state.showSitesOnMap));
      toggleSitesMapBtn.textContent = state.showSitesOnMap
        ? "Dig Pickaxes: On"
        : "Dig Pickaxes: Off";
    }

    const info = ERA_TIMELINE_INFO[state.era];
    if (timelineEraTitle) timelineEraTitle.textContent = info.title;
    if (timelineMaBadge) timelineMaBadge.textContent = info.ma;
    if (timelineSummary) timelineSummary.textContent = info.summary;

    if (timelineRange) {
      const mapOrder: Record<EraFilter, string> = {
        all: "0",
        triassic: "1",
        jurassic: "2",
        cretaceous: "3",
      };
      timelineRange.value = mapOrder[state.era];
    }
  }

  eraPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const era = (pill.dataset.era as EraFilter) || "all";
      closeClusterPopover();
      store.setEra(era);
      const visible = filterAndSortDinosaurs(store.getDinosaurs(), store.getState());
      if (visible.length > 0 && !visible.some((d) => d.id === store.getState().activeSpotlightId)) {
        store.setSpotlight(visible[0].id);
      }
    });
  });

  basinChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const basin = chip.dataset.basin || "all";
      closeClusterPopover();
      store.setBasin(basin);
      const visible = filterAndSortDinosaurs(store.getDinosaurs(), store.getState());
      if (visible.length > 0 && !visible.some((d) => d.id === store.getState().activeSpotlightId)) {
        store.setSpotlight(visible[0].id);
      }
    });
  });

  timelineRange?.addEventListener("input", () => {
    const lookup: EraFilter[] = ["all", "triassic", "jurassic", "cretaceous"];
    const idx = Number(timelineRange.value) || 0;
    closeClusterPopover();
    store.setEra(lookup[idx] ?? "all");
  });

  spotOpenBookBtn?.addEventListener("click", () => {
    store.openModal(store.getState().activeSpotlightId);
  });

  spotDownloadBtn?.addEventListener("click", () => {
    const dino = dinoById.get(store.getState().activeSpotlightId);
    if (dino && spotDownloadBtn) callbacks.onDownloadCard(dino, spotDownloadBtn);
  });

  spotCompareBtn?.addEventListener("click", () => {
    const res = store.toggleCompare(store.getState().activeSpotlightId);
    if (res.limitReached && spotCompareBtn) {
      const prev = spotCompareBtn.textContent;
      spotCompareBtn.textContent = "Max 3!";
      setTimeout(() => {
        spotCompareBtn.textContent = prev || "+ Compare";
      }, 1200);
    }
  });

  spotCopyLinkBtn?.addEventListener("click", async () => {
    const dino = dinoById.get(store.getState().activeSpotlightId);
    if (!dino || !spotCopyLinkBtn) return;
    const url = new URL(window.location.href);
    url.searchParams.delete("site");
    url.searchParams.set("plate", dino.slug);
    try {
      await navigator.clipboard.writeText(url.toString());
      const prev = spotCopyLinkBtn.textContent;
      spotCopyLinkBtn.textContent = "Copied!";
      setTimeout(() => {
        spotCopyLinkBtn.textContent = prev || "Copy Link";
      }, 1400);
    } catch {
      // Fallback if clipboard permission denied
    }
  });

  toggleSitesMapBtn?.addEventListener("click", () => {
    closeClusterPopover();
    store.setShowSitesOnMap(!store.getState().showSitesOnMap);
  });

  spotBackToDinoBtn?.addEventListener("click", () => {
    store.setSpotlightKind("dino");
  });

  spotLocatePickaxeBtn?.addEventListener("click", () => {
    const activeSiteId = store.getState().activeSiteId;
    if (!store.getState().showSitesOnMap) store.setShowSitesOnMap(true);
    const pin = mapPinsLayer.querySelector<HTMLButtonElement>(
      `.map-site-pin[data-site-id="${activeSiteId}"]`
    );
    if (pin) {
      pin.focus();
      pin.classList.remove("is-pinged");
      void pin.offsetWidth;
      pin.classList.add("is-pinged");
    }
  });

  spotViewFoundDinosBtn?.addEventListener("click", () => {
    const site = siteById.get(store.getState().activeSiteId);
    if (!site) return;
    store.setBasin(site.basin);
    document.getElementById("archive")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  spotCopySiteLinkBtn?.addEventListener("click", async () => {
    const site = siteById.get(store.getState().activeSiteId);
    if (!site || !spotCopySiteLinkBtn) return;
    const url = new URL(window.location.href);
    url.searchParams.delete("plate");
    url.searchParams.set("site", site.slug);
    try {
      await navigator.clipboard.writeText(url.toString());
      const prev = spotCopySiteLinkBtn.textContent;
      spotCopySiteLinkBtn.textContent = "Copied!";
      setTimeout(() => {
        spotCopySiteLinkBtn.textContent = prev || "Copy Site Link";
      }, 1400);
    } catch {
      // Fallback if clipboard permission denied
    }
  });

  document.addEventListener("click", (e) => {
    if (
      clusterPopover &&
      !clusterPopover.classList.contains("hidden") &&
      e.target instanceof Node &&
      !clusterPopover.contains(e.target)
    ) {
      closeClusterPopover();
    }
  });

  window.addEventListener("resize", () => {
    renderPins();
  });

  store.subscribe(() => {
    renderPins();
    renderSpotlight();
    syncEraAndTimelineUi();
  });

  renderPins();
  renderSpotlight();
  syncEraAndTimelineUi();
}
