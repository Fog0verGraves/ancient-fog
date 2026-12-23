/*!
 * Ancient Fog — Main Entry Point
 * Original concept, design & curation by Md Arman Alam (@Fog0verGraves)
 * https://github.com/Fog0verGraves/ancient-fog
 * Copyright (c) 2026 Md Arman Alam. All Rights Reserved.
 */
import "./style.css";
import type { Dinosaur, PaleontologySite } from "./types.js";
import { StateStore } from "./js/state.js";
import { initTrail } from "./js/trail.js";
import { initMap } from "./js/map.js";
import { initSitesSection } from "./js/sites.js";
import { initArchive } from "./js/archive.js";
import { initModal } from "./js/modal.js";
import {
  copyDinoCardToClipboard,
  downloadDinoCard,
  downloadPassportCertificate,
} from "./js/poster.js";
import { initCompare } from "./js/compare.js";
import { initQuiz } from "./js/quiz.js";
import { initAmbientAudio } from "./js/ambient.js";
import { initVisitorCounter } from "./js/visitor.js";

async function loadDinosaurs(): Promise<Dinosaur[]> {
  const response = await fetch("data/dinosaurs.json", { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} loading data/dinosaurs.json`);
  }
  const data = (await response.json()) as Dinosaur[];
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("Dinosaur archive payload is empty");
  }
  return data;
}

async function loadExpeditions(): Promise<PaleontologySite[]> {
  const response = await fetch("data/expeditions.json", { cache: "no-cache" });
  if (!response.ok) {
    return [];
  }
  const data = (await response.json()) as PaleontologySite[];
  return Array.isArray(data) ? data : [];
}

function setupMobileNav(): void {
  const toggleBtn = document.getElementById("mobileMenuToggle");
  const navLinks = document.getElementById("primaryNavLinks");
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("mobile-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("mobile-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

async function bootstrap(): Promise<void> {
  setupMobileNav();

  const loadingSkeleton = document.getElementById("loadingSkeleton");
  const errorBanner = document.getElementById("errorBanner");
  const retryLoadBtn = document.getElementById("retryLoadBtn");
  const mainContent = document.getElementById("mainContent");

  const reducedMotionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = Boolean(reducedMotionQuery?.matches);
  document.body.classList.toggle("reduced-motion", prefersReducedMotion);

  async function initApp(): Promise<void> {
    loadingSkeleton?.classList.remove("hidden");
    errorBanner?.classList.add("hidden");

    try {
      const [dinosaurs, sites] = await Promise.all([loadDinosaurs(), loadExpeditions()]);
      const store = new StateStore(dinosaurs, prefersReducedMotion, sites);

      initTrail(store);
      initAmbientAudio(store);
      initMap(store, {
        onDownloadCard: (dino, btn) => downloadDinoCard(dino, store.getState().posterLayout, btn),
      });
      initSitesSection(store);
      initArchive(store, {
        onDownloadCard: (dino, btn) => downloadDinoCard(dino, store.getState().posterLayout, btn),
      });
      initModal(store, {
        onDownloadCard: (dino, layout, btn) => downloadDinoCard(dino, layout, btn),
        onCopyCardImage: (dino, layout, btn) => copyDinoCardToClipboard(dino, layout, btn),
      });
      initCompare(store);
      initQuiz(store, {
        onDownloadPassport: (stats, btn) => downloadPassportCertificate(stats, btn),
      });
      void initVisitorCounter();

      window.addEventListener("popstate", () => {
        store.hydrateFromPopstate();
      });

      loadingSkeleton?.classList.add("hidden");
      mainContent?.classList.remove("is-loading");
    } catch {
      loadingSkeleton?.classList.add("hidden");
      errorBanner?.classList.remove("hidden");
    }
  }

  retryLoadBtn?.addEventListener("click", () => {
    void initApp();
  });

  await initApp();
}

void bootstrap();
