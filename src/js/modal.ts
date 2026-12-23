/**
 * Ancient Fog — Accessible Field Journal Modal
 * Project by Md Arman Alam (@Fog0verGraves) — Copyright (c) 2026 All Rights Reserved
 */
import type { Dinosaur, PosterLayout } from "../types.js";
import type { StateStore } from "./state.js";

export interface ModalCallbacks {
  onDownloadCard: (dino: Dinosaur, layout: PosterLayout, btn: HTMLButtonElement) => void;
  onCopyCardImage: (dino: Dinosaur, layout: PosterLayout, btn: HTMLButtonElement) => void;
}

export function initModal(store: StateStore, callbacks: ModalCallbacks): void {
  const plateModalEl = document.getElementById("plateModal");
  if (!plateModalEl) return;
  const plateModal = plateModalEl;

  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalCloseBtn = document.getElementById("modalCloseBtn") as HTMLButtonElement | null;
  const modalImg = document.getElementById("modalImg") as HTMLImageElement | null;
  const modalCaptionBar = document.getElementById("modalCaptionBar");
  const modalIndex = document.getElementById("modalIndex");
  const modalStatusTag = document.getElementById("modalStatusTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalGroup = document.getElementById("modalGroup");
  const modalEra = document.getElementById("modalEra");
  const modalRegion = document.getElementById("modalRegion");
  const modalFormation = document.getElementById("modalFormation");
  const modalDiet = document.getElementById("modalDiet");
  const modalLength = document.getElementById("modalLength");
  const modalWeight = document.getElementById("modalWeight");
  const modalNamed = document.getElementById("modalNamed");
  const modalFossils = document.getElementById("modalFossils");
  const modalStory = document.getElementById("modalStory");
  const modalHabitat = document.getElementById("modalHabitat");
  const modalDiscovery = document.getElementById("modalDiscovery");

  const modalBookmarkBtn = document.getElementById("modalBookmarkBtn") as HTMLButtonElement | null;
  const modalCompareBtn = document.getElementById("modalCompareBtn") as HTMLButtonElement | null;
  const modalCopyLinkBtn = document.getElementById("modalCopyLinkBtn") as HTMLButtonElement | null;
  const modalLayoutSelect = document.getElementById(
    "modalLayoutSelect"
  ) as HTMLSelectElement | null;
  const modalDownloadBtn = document.getElementById("modalDownloadBtn") as HTMLButtonElement | null;
  const modalCopyImgBtn = document.getElementById("modalCopyImgBtn") as HTMLButtonElement | null;
  const modalPrevBtn = document.getElementById("modalPrevBtn") as HTMLButtonElement | null;
  const modalNextBtn = document.getElementById("modalNextBtn") as HTMLButtonElement | null;

  const dinosaurs = store.getDinosaurs();
  const dinoById = new Map(dinosaurs.map((d) => [d.id, d]));

  let previouslyFocusedEl: HTMLElement | null = null;
  let wasOpen = false;

  function getFocusableElements(): HTMLElement[] {
    const selectors =
      'button:not([disabled]), select:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.from(plateModal.querySelectorAll<HTMLElement>(selectors)).filter(
      (el) => el.offsetParent !== null
    );
  }

  function stepModal(delta: number): void {
    const currentId = store.getState().openModalId;
    if (!currentId) return;
    const idx = dinosaurs.findIndex((d) => d.id === currentId);
    if (idx === -1) return;
    const nextIdx = (idx + delta + dinosaurs.length) % dinosaurs.length;
    store.openModal(dinosaurs[nextIdx].id, false);
  }

  function renderModal(): void {
    const state = store.getState();
    const id = state.openModalId;

    if (!id) {
      if (wasOpen) {
        plateModal.classList.add("hidden");
        document.body.style.overflow = "";
        wasOpen = false;
        if (previouslyFocusedEl && document.contains(previouslyFocusedEl)) {
          previouslyFocusedEl.focus();
          previouslyFocusedEl = null;
        }
      }
      return;
    }

    const dino = dinoById.get(id);
    if (!dino) return;

    if (!wasOpen) {
      previouslyFocusedEl =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      wasOpen = true;
      plateModal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => {
        modalCloseBtn?.focus();
      });
    }

    // Load full-resolution ~1200px WebP on demand when modal opens
    if (modalImg) {
      modalImg.src = dino.image;
      modalImg.alt = `${dino.name} watercolor illustration`;
    }
    if (modalCaptionBar) {
      modalCaptionBar.textContent = `Plate ${dino.id} — ${dino.name} (${dino.named})`;
    }
    if (modalIndex) modalIndex.textContent = `PLATE ${dino.id} OF ${dinosaurs.length}`;
    if (modalStatusTag) modalStatusTag.textContent = dino.diet;
    if (modalTitle) modalTitle.textContent = dino.name;
    if (modalGroup) modalGroup.textContent = dino.group;
    if (modalEra) modalEra.textContent = dino.era;
    if (modalRegion) modalRegion.textContent = dino.region;
    if (modalFormation) modalFormation.textContent = dino.formation;
    if (modalDiet) modalDiet.textContent = dino.diet;
    if (modalLength) modalLength.textContent = dino.length;
    if (modalWeight) modalWeight.textContent = dino.weight;
    if (modalNamed) modalNamed.textContent = dino.named;
    if (modalFossils) modalFossils.textContent = dino.fossils;
    if (modalStory) modalStory.textContent = dino.story;
    if (modalHabitat) modalHabitat.textContent = dino.habitat;
    if (modalDiscovery) modalDiscovery.textContent = dino.discovery;

    if (modalBookmarkBtn) {
      const bookmarked = state.bookmarkedIds.includes(dino.id);
      modalBookmarkBtn.textContent = bookmarked ? "★ Bookmarked" : "☆ Bookmark";
      modalBookmarkBtn.setAttribute("aria-pressed", String(bookmarked));
      modalBookmarkBtn.classList.toggle("active", bookmarked);
    }

    if (modalCompareBtn) {
      const queued = state.compareIds.includes(dino.id);
      modalCompareBtn.textContent = queued ? "✓ In Compare" : "+ Compare";
      modalCompareBtn.classList.toggle("is-queued", queued);
    }

    if (modalLayoutSelect) {
      modalLayoutSelect.value = state.posterLayout;
    }
  }

  modalBackdrop?.addEventListener("click", () => store.closeModal());
  modalCloseBtn?.addEventListener("click", () => store.closeModal());
  modalPrevBtn?.addEventListener("click", () => stepModal(-1));
  modalNextBtn?.addEventListener("click", () => stepModal(1));

  modalBookmarkBtn?.addEventListener("click", () => {
    const id = store.getState().openModalId;
    if (id) store.toggleBookmark(id);
  });

  modalCompareBtn?.addEventListener("click", () => {
    const id = store.getState().openModalId;
    if (!id) return;
    const res = store.toggleCompare(id);
    if (res.limitReached && modalCompareBtn) {
      modalCompareBtn.textContent = "Max 3!";
      setTimeout(() => {
        renderModal();
      }, 1100);
    }
  });

  modalCopyLinkBtn?.addEventListener("click", async () => {
    const id = store.getState().openModalId;
    const dino = id ? dinoById.get(id) : null;
    if (!dino || !modalCopyLinkBtn) return;

    const url = new URL(window.location.href);
    url.searchParams.set("plate", dino.slug);
    try {
      await navigator.clipboard.writeText(url.toString());
      const prev = modalCopyLinkBtn.textContent;
      modalCopyLinkBtn.textContent = "Copied!";
      setTimeout(() => {
        modalCopyLinkBtn.textContent = prev || "Copy Plate Link";
      }, 1400);
    } catch {
      // Ignore if clipboard blocked
    }
  });

  modalLayoutSelect?.addEventListener("change", () => {
    store.setPosterLayout((modalLayoutSelect.value as PosterLayout) || "classic");
  });

  modalDownloadBtn?.addEventListener("click", () => {
    const id = store.getState().openModalId;
    const dino = id ? dinoById.get(id) : null;
    if (dino && modalDownloadBtn) {
      callbacks.onDownloadCard(dino, store.getState().posterLayout, modalDownloadBtn);
    }
  });

  modalCopyImgBtn?.addEventListener("click", () => {
    const id = store.getState().openModalId;
    const dino = id ? dinoById.get(id) : null;
    if (dino && modalCopyImgBtn) {
      callbacks.onCopyCardImage(dino, store.getState().posterLayout, modalCopyImgBtn);
    }
  });

  // Keyboard navigation + Focus trap
  document.addEventListener("keydown", (event) => {
    if (plateModal.classList.contains("hidden")) return;

    if (event.key === "Escape") {
      event.preventDefault();
      store.closeModal();
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepModal(-1);
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepModal(1);
      return;
    }

    if (event.key === "Tab") {
      const focusable = getFocusableElements();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first || !plateModal.contains(document.activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !plateModal.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Touch swipe gestures on mobile inside #plateModal
  let touchStartX = 0;
  let touchStartY = 0;

  plateModal.addEventListener(
    "touchstart",
    (event) => {
      const t = event.touches?.[0];
      if (!t) return;
      touchStartX = t.clientX;
      touchStartY = t.clientY;
    },
    { passive: true }
  );

  plateModal.addEventListener(
    "touchend",
    (event) => {
      if (plateModal.classList.contains("hidden")) return;
      const t = event.changedTouches?.[0];
      if (!t) return;
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        stepModal(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  store.subscribe(renderModal);
  renderModal();
}
