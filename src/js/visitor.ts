/**
 * Ancient Fog — Global Unique-Explorer Visitor Counter
 * Project by Md Arman Alam (@Fog0verGraves) — Copyright (c) 2026 All Rights Reserved
 */

const COUNTER_NS = "fog0vergraves.github.io";
const COUNTER_KEY = "ancient-fog-visits";
const DEVICE_COUNTED_KEY = "ancient_fog_device_counted_v1";
const CREATOR_IGNORE_KEY = "ancient_fog_ignore_visits_v1";
const CACHE_KEY = "ancient_fog_cached_visits_v1";

function formatVisits(count: number): string {
  return new Intl.NumberFormat("en-US").format(count);
}

export function resolveCounterAction(
  alreadyCounted: boolean,
  creatorIgnored: boolean
): "get" | "hit" {
  return alreadyCounted || creatorIgnored ? "get" : "hit";
}

function renderVisitorText(count: number | null, isLocalPreview: boolean): void {
  const heroEl = document.getElementById("heroVisitorText");
  const footerEl = document.getElementById("footerVisitorBadge");

  if (count !== null && Number.isFinite(count) && count > 0) {
    const formatted = formatVisits(count);
    const label =
      count === 1
        ? "1 unique explorer visited so far"
        : `${formatted} unique explorers visited so far`;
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

function syncCreatorIgnoreFlag(): boolean {
  const params = new URLSearchParams(window.location.search);
  const nocountParam = params.get("nocount");

  try {
    if (nocountParam === "1" || nocountParam === "true") {
      localStorage.setItem(CREATOR_IGNORE_KEY, "1");
    } else if (nocountParam === "0" || nocountParam === "false") {
      localStorage.removeItem(CREATOR_IGNORE_KEY);
    }
  } catch {
    // Ignore storage errors
  }

  if (nocountParam !== null) {
    params.delete("nocount");
    const qs = params.toString();
    const cleanUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    history.replaceState(null, "", cleanUrl);
  }

  try {
    return localStorage.getItem(CREATOR_IGNORE_KEY) === "1" || nocountParam === "1";
  } catch {
    return nocountParam === "1";
  }
}

export async function initVisitorCounter(): Promise<void> {
  const heroBadge = document.getElementById("heroVisitorBadge");
  const footerBadge = document.getElementById("footerVisitorBadge");
  if (!heroBadge && !footerBadge) return;

  const creatorIgnored = syncCreatorIgnoreFlag();
  const host = window.location.hostname;
  const isLocal = host === "localhost" || host === "127.0.0.1" || host === "";

  let cachedCount: number | null = null;
  let alreadyCounted = false;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0) cachedCount = parsed;
    }
    alreadyCounted =
      localStorage.getItem(DEVICE_COUNTED_KEY) === "1" ||
      sessionStorage.getItem(DEVICE_COUNTED_KEY) === "1";
  } catch {
    // Ignore private browsing storage restrictions
  }

  if (isLocal) {
    renderVisitorText(cachedCount, true);
    return;
  }

  const action = resolveCounterAction(alreadyCounted, creatorIgnored);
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
        if (action === "hit") {
          localStorage.setItem(DEVICE_COUNTED_KEY, "1");
          sessionStorage.setItem(DEVICE_COUNTED_KEY, "1");
        }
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
