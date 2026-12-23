/**
 * Ancient Fog — Hero Watercolor Trail
 * Project by Md Arman Alam (@Fog0verGraves) — Copyright (c) 2026 All Rights Reserved
 */
import type { Dinosaur } from "../types.js";
import type { StateStore } from "./state.js";

interface TrailSlot {
  dino: Dinosaur;
  card: HTMLDivElement;
  img: HTMLImageElement;
  anim: Animation | null;
  loaded: boolean;
}

export function initTrail(store: StateStore): void {
  const heroZoneEl = document.getElementById("heroZone");
  const trailStageEl = document.getElementById("trailStage");
  const toggleTrailBtnEl = document.getElementById("toggleTrailBtn");
  const cursorHint = document.getElementById("cursorHint");
  const plateModal = document.getElementById("plateModal");

  if (!heroZoneEl || !trailStageEl || !toggleTrailBtnEl) return;
  const heroZone = heroZoneEl;
  const trailStage = trailStageEl;
  const toggleTrailBtn = toggleTrailBtnEl;

  const dinosaurs = store.getDinosaurs();
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const saveData = Boolean(conn?.saveData);

  const SPAWN_DISTANCE_PX = 118;
  const MIN_SPAWN_INTERVAL_MS = 85;
  const MAX_ACTIVE_CARDS = 8;
  const CARD_DURATION_MS = 980;
  const INITIAL_IDLE_PRELOAD = 6;

  let dinoCursorIndex = 0;
  let zStackCounter = 1;
  let lastX: number | null = null;
  let lastY: number | null = null;
  let lastSpawnTime = 0;
  let hasMovedOnce = false;
  let hasWarmedPool = false;
  const activeQueue: TrailSlot[] = [];

  // Build empty pooled card nodes without eagerly decoding all 30 images on boot
  const trailPool: TrailSlot[] = dinosaurs.map((dino) => {
    const card = document.createElement("div");
    card.className = "trail-card";

    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";

    const caption = document.createElement("div");
    caption.className = "trail-caption";
    caption.textContent = `${dino.id} · ${dino.shortName}`;

    card.append(img, caption);
    trailStage.appendChild(card);

    return { dino, card, img, anim: null, loaded: false };
  });

  function ensureSlotImageLoaded(slot: TrailSlot): void {
    if (slot.loaded) return;
    slot.loaded = true;
    slot.img.src = slot.dino.thumbImage;
    if (typeof slot.img.decode === "function") {
      slot.img.decode().catch(() => {});
    }
  }

  function warmInitialHeroThumbs(): void {
    if (hasWarmedPool || saveData || !store.getState().trailEnabled) return;
    hasWarmedPool = true;
    const subset = trailPool.slice(0, INITIAL_IDLE_PRELOAD);
    subset.forEach(ensureSlotImageLoaded);
  }

  if (!saveData && store.getState().trailEnabled) {
    if (typeof requestIdleCallback === "function") {
      requestIdleCallback(() => warmInitialHeroThumbs(), { timeout: 1800 });
    } else {
      setTimeout(warmInitialHeroThumbs, 600);
    }
  }

  function clearTrail(): void {
    activeQueue.length = 0;
    trailPool.forEach((slot) => {
      if (slot.anim) {
        slot.anim.cancel();
        slot.anim = null;
      }
      slot.card.style.visibility = "hidden";
      slot.card.style.opacity = "0";
    });
  }

  function syncButton(enabled: boolean): void {
    toggleTrailBtn.setAttribute("aria-pressed", String(enabled));
    toggleTrailBtn.textContent = enabled ? "Trail: On" : "Trail: Off";
    if (!enabled) clearTrail();
  }

  syncButton(store.getState().trailEnabled);
  store.subscribe((state) => {
    syncButton(state.trailEnabled);
  });

  toggleTrailBtn.addEventListener("click", () => {
    const next = !store.getState().trailEnabled;
    store.setTrailEnabled(next);
    if (next) warmInitialHeroThumbs();
  });

  function spawnTrailCard(localX: number, localY: number, dx: number, dy: number): void {
    if (!store.getState().trailEnabled) return;
    if (plateModal && !plateModal.classList.contains("hidden")) return;

    if (activeQueue.length >= MAX_ACTIVE_CARDS) {
      const oldest = activeQueue.shift();
      if (oldest) {
        if (oldest.anim) {
          oldest.anim.cancel();
          oldest.anim = null;
        }
        oldest.card.style.visibility = "hidden";
        oldest.card.style.opacity = "0";
      }
    }

    const slot = trailPool[dinoCursorIndex];
    dinoCursorIndex = (dinoCursorIndex + 1) % trailPool.length;
    ensureSlotImageLoaded(slot);

    // Pre-warm the next slot gently for the user's next stroke
    const nextSlot = trailPool[dinoCursorIndex];
    if (!saveData) ensureSlotImageLoaded(nextSlot);

    if (slot.anim) {
      slot.anim.cancel();
      slot.anim = null;
    }

    const cardWidth = window.innerWidth <= 720 ? 132 : 164;
    const cardHeight = cardWidth * 0.88;
    const startX = localX - cardWidth / 2;
    const startY = localY - cardHeight / 2;
    const tilt = (Math.random() - 0.5) * 12;
    const driftX = Math.max(-22, Math.min(22, dx * 0.14));
    const driftY = Math.max(-18, Math.min(18, dy * 0.14)) + 10;

    slot.card.style.zIndex = String(++zStackCounter);
    slot.card.style.visibility = "visible";
    activeQueue.push(slot);

    if (typeof slot.card.animate === "function") {
      const anim = slot.card.animate(
        [
          {
            opacity: 0,
            transform: `translate3d(${startX}px, ${startY}px, 0) scale(0.82) rotate(${tilt * 0.5}deg)`,
          },
          {
            opacity: 1,
            offset: 0.18,
            transform: `translate3d(${startX + driftX * 0.35}px, ${startY + driftY * 0.25}px, 0) scale(1) rotate(${tilt}deg)`,
          },
          {
            opacity: 0.92,
            offset: 0.55,
            transform: `translate3d(${startX + driftX * 0.7}px, ${startY + driftY * 0.65}px, 0) scale(0.98) rotate(${tilt * 1.05}deg)`,
          },
          {
            opacity: 0,
            transform: `translate3d(${startX + driftX}px, ${startY + driftY + 12}px, 0) scale(0.9) rotate(${tilt * 1.12}deg)`,
          },
        ],
        {
          duration: CARD_DURATION_MS,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "none",
        }
      );

      slot.anim = anim;
      anim.onfinish = () => {
        slot.anim = null;
        slot.card.style.visibility = "hidden";
        slot.card.style.opacity = "0";
        const idx = activeQueue.indexOf(slot);
        if (idx !== -1) activeQueue.splice(idx, 1);
      };
    }
  }

  function handleHeroPointerMove(
    clientX: number,
    clientY: number,
    target: EventTarget | null
  ): void {
    if (!store.getState().trailEnabled) return;
    if (plateModal && !plateModal.classList.contains("hidden")) return;
    if (target instanceof Element && target.closest("a, button")) return;

    const rect = heroZone.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;

    if (!hasMovedOnce && cursorHint) {
      hasMovedOnce = true;
      cursorHint.style.opacity = "0.55";
    }

    const now = performance.now();
    if (lastX === null || lastY === null) {
      lastX = localX;
      lastY = localY;
      lastSpawnTime = now;
      spawnTrailCard(localX, localY, 0, 0);
      return;
    }

    const dx = localX - lastX;
    const dy = localY - lastY;
    const dist = Math.hypot(dx, dy);

    if (dist >= SPAWN_DISTANCE_PX && now - lastSpawnTime >= MIN_SPAWN_INTERVAL_MS) {
      lastX = localX;
      lastY = localY;
      lastSpawnTime = now;
      spawnTrailCard(localX, localY, dx, dy);
    }
  }

  heroZone.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return;
      handleHeroPointerMove(event.clientX, event.clientY, event.target);
    },
    { passive: true }
  );

  heroZone.addEventListener("pointerleave", () => {
    lastX = null;
    lastY = null;
  });

  heroZone.addEventListener(
    "touchmove",
    (event) => {
      const touch = event.touches?.[0];
      if (!touch) return;
      handleHeroPointerMove(touch.clientX, touch.clientY, event.target);
    },
    { passive: true }
  );
}
