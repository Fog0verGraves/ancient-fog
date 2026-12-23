/**
 * Ancient Fog — Global Explorer Visitor Counter
 * Project by Md Arman Alam (@Fog0verGraves) — Copyright (c) 2026 All Rights Reserved
 */

const COUNTER_NS = "fog0vergraves.github.io";
const COUNTER_KEY = "ancient-fog-visits";
const SESSION_KEY = "ancient_fog_visit_counted_v1";
const CACHE_KEY = "ancient_fog_cached_visits_v1";

function formatVisits(count: number): string {
  return new Intl.NumberFormat("en-US").format(count);
}

function renderVisitorText(count: number | null, isLocalPreview: boolean): void {
  const heroEl = document.getElementById("heroVisitorText");
  const footerEl = document.getElementById("footerVisitorBadge");

  if (count !== null && Number.isFinite(count) && count > 0) {
    const formatted = formatVisits(count);
    const label =
      count === 1 ? "1 explorer visited so far" : `${formatted} explorers visited so far`;
    if (heroEl) heroEl.textContent = label;
    if (footerEl) footerEl.textContent = `Explorers Visited: ${formatted}`;
    return;
  }

  if (isLocalPreview) {
    if (heroEl) heroEl.textContent = "Live visitor counter active on GitHub Pages";
    if (footerEl) footerEl.textContent = "Explorers Visited: Live Preview";
    return;
  }

  // Fallback if third-party counter is blocked by user ad-blocker or offline
  if (heroEl) heroEl.textContent = "Explore 30 species & 11 fossil sites";
  if (footerEl) footerEl.textContent = "Prehistoric India Archive";
}

export async function initVisitorCounter(): Promise<void> {
  const heroBadge = document.getElementById("heroVisitorBadge");
  const footerBadge = document.getElementById("footerVisitorBadge");
  if (!heroBadge && !footerBadge) return;

  const host = window.location.hostname;
  const isLocal = host === "localhost" || host === "127.0.0.1" || host === "";

  let cachedCount: number | null = null;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0) cachedCount = parsed;
    }
  } catch {
    // Ignore private browsing storage restrictions
  }

  if (isLocal) {
    renderVisitorText(cachedCount, true);
    return;
  }

  let alreadyCounted = false;
  try {
    alreadyCounted = sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    alreadyCounted = false;
  }

  const action = alreadyCounted ? "get" : "hit";
  const endpoint = `https://abacus.jasoncameron.dev/${action}/${COUNTER_NS}/${COUNTER_KEY}`;

  try {
    const response = await fetch(endpoint, { mode: "cors", cache: "no-store" });
    if (!response.ok) {
      renderVisitorText(cachedCount, false);
      return;
    }
    const data = (await response.json()) as { value?: unknown };
    const value = typeof data.value === "number" ? data.value : Number(data.value);
    if (Number.isFinite(value) && value >= 0) {
      const normalized = Math.max(1, Math.round(value));
      renderVisitorText(normalized, false);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
        localStorage.setItem(CACHE_KEY, String(normalized));
      } catch {
        // Ignore storage errors
      }
      return;
    }
  } catch {
    // Silently fall back to cached count if network or content blocker intercepts
  }

  renderVisitorText(cachedCount, false);
}
