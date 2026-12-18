import type { PaleontologySite, SiteFilter } from "../types.js";
import type { StateStore } from "./state.js";

export function filterSites(
  sites: PaleontologySite[],
  filter: SiteFilter,
  basin = "all"
): PaleontologySite[] {
  return sites.filter((site) => {
    if (filter !== "all" && site.status !== filter) return false;
    if (basin !== "all" && site.basin !== basin) return false;
    return true;
  });
}

export function initSitesSection(store: StateStore): void {
  const sitesGrid = document.getElementById("sitesGrid");
  if (!sitesGrid) return;

  const filterPills = document.querySelectorAll<HTMLButtonElement>(".site-filter-pill");
  const sitesCount = document.getElementById("sitesCount");
  const prevBtn = document.getElementById("sitesPrevBtn") as HTMLButtonElement | null;
  const nextBtn = document.getElementById("sitesNextBtn") as HTMLButtonElement | null;
  const mapSection = document.getElementById("indiaMapSection");
  const dinoById = new Map(store.getDinosaurs().map((d) => [d.id, d]));

  function renderSitesRow(): void {
    if (!sitesGrid) return;
    const state = store.getState();
    const visibleSites = filterSites(store.getSites(), state.siteFilter);

    filterPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.siteFilter === state.siteFilter);
    });

    if (sitesCount) {
      const labelMap: Record<SiteFilter, string> = {
        all: `Showing all ${visibleSites.length} Indian dig sites & fossil parks`,
        active: `Showing ${visibleSites.length} active research hubs & protected parks`,
        historic: `Showing ${visibleSites.length} historic 19th–20th-century excavation grounds`,
      };
      sitesCount.textContent = labelMap[state.siteFilter];
    }

    sitesGrid.innerHTML = "";
    visibleSites.forEach((site) => {
      const isSelected = state.spotlightKind === "site" && state.activeSiteId === site.id;

      const card = document.createElement("article");
      card.className = `site-card ${site.status === "active" ? "is-active-site" : "is-historic-site"}`;
      if (isSelected) card.classList.add("is-selected");
      card.dataset.siteId = site.id;

      const imgWrap = document.createElement("div");
      imgWrap.className = "site-card-media";
      const img = document.createElement("img");
      img.src = site.thumbImage;
      img.alt = `${site.name} in ${site.state}`;
      img.loading = "lazy";
      img.decoding = "async";
      img.width = 560;
      img.height = 392;

      const statusBadge = document.createElement("span");
      statusBadge.className = `site-status-badge ${site.status === "active" ? "badge-active" : "badge-historic"}`;
      statusBadge.textContent = site.status === "active" ? "Active Site" : "Historic Site";
      imgWrap.append(img, statusBadge);

      const body = document.createElement("div");
      body.className = "site-card-body";

      const meta = document.createElement("div");
      meta.className = "site-card-meta";
      meta.textContent = `${site.state} · ${site.age}`;

      const titleBtn = document.createElement("button");
      titleBtn.type = "button";
      titleBtn.className = "site-card-title-btn";
      titleBtn.textContent = site.shortName;
      titleBtn.setAttribute("aria-label", `Inspect ${site.name} on the India map`);
      titleBtn.addEventListener("click", () => {
        store.setSiteSpotlight(site.id);
        mapSection?.scrollIntoView({ behavior: "smooth", block: "start" });
      });

      const formationLine = document.createElement("p");
      formationLine.className = "site-card-formation";
      formationLine.textContent = `${site.formation} · ${site.leadInstitutions.split("&")[0].trim()}`;

      const speciesWrap = document.createElement("div");
      speciesWrap.className = "site-card-species";

      const previewIds = site.linkedDinoIds.slice(0, 3);
      previewIds.forEach((dinoId) => {
        const dino = dinoById.get(dinoId);
        if (!dino) return;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "site-dino-chip";
        chip.textContent = dino.shortName;
        chip.title = `Open ${dino.name} plate`;
        chip.addEventListener("click", (e) => {
          e.stopPropagation();
          store.openModal(dino.id);
        });
        speciesWrap.appendChild(chip);
      });

      if (site.linkedDinoIds.length > 3) {
        const more = document.createElement("span");
        more.className = "site-dino-more";
        more.textContent = `+${site.linkedDinoIds.length - 3} more`;
        speciesWrap.appendChild(more);
      }

      body.append(meta, titleBtn, formationLine, speciesWrap);
      card.append(imgWrap, body);
      sitesGrid.appendChild(card);
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const nextFilter = (pill.dataset.siteFilter as SiteFilter) || "all";
      store.setSiteFilter(nextFilter);
      sitesGrid.scrollTo({ left: 0, behavior: "smooth" });
    });
  });

  prevBtn?.addEventListener("click", () => {
    const step = Math.max(320, Math.round(sitesGrid.clientWidth * 0.68));
    sitesGrid.scrollBy({ left: -step, behavior: "smooth" });
  });

  nextBtn?.addEventListener("click", () => {
    const step = Math.max(320, Math.round(sitesGrid.clientWidth * 0.68));
    sitesGrid.scrollBy({ left: step, behavior: "smooth" });
  });

  store.subscribe(() => {
    renderSitesRow();
  });

  renderSitesRow();
}
