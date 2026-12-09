"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ADSTERRA_POPUNDER_SRC =
  "https://aarems.org/1/ea0b6624392f4516e561df54bbceefaf";
const POPUNDER_COOLDOWN_MS = 60 * 1000;
const POPUNDER_STORAGE_KEY = "wf_popunder_last";

function getLastPopunder(): number {
  try {
    return Number(window.sessionStorage.getItem(POPUNDER_STORAGE_KEY) || 0);
  } catch {
    return 0;
  }
}

function setLastPopunder(ts: number) {
  try {
    window.sessionStorage.setItem(POPUNDER_STORAGE_KEY, String(ts));
  } catch {
    // Ignore storage errors
  }
}

function isInCooldown(): boolean {
  return Date.now() - getLastPopunder() < POPUNDER_COOLDOWN_MS;
}

/** Neutralize any invisible full-screen click-jacking overlay during cooldown. */
function clearClickOverlays() {
  if (!isInCooldown()) return;
  const children = document.body?.children;
  if (!children) return;

  for (let i = 0; i < children.length; i++) {
    const el = children[i] as HTMLElement;
    if (!el || el.tagName === "SCRIPT" || el.tagName === "MAIN" || el.tagName === "NAV") continue;
    const style = window.getComputedStyle(el);
    const z = Number(style.zIndex) || 0;
    if (style.position === "fixed" && z >= 999999) {
      el.style.pointerEvents = "none";
      el.remove();
    }
  }
}

function armAdsterraPopunder() {
  if (isInCooldown()) return;

  const existing = document.querySelectorAll(
    `script[data-adsterra-popunder="true"]`
  );
  existing.forEach((el) => el.remove());

  const s = document.createElement("script");
  s.dataset.adsterraPopunder = "true";
  s.setAttribute("data-cfasync", "false");
  s.src = ADSTERRA_POPUNDER_SRC;
  s.async = true;
  (document.body || document.documentElement).appendChild(s);
}

/**
 * Manages Adsterra Popunder across all pages with a 1-minute cooldown
 * so it triggers once every 60 seconds without blocking site clicks.
 */
export default function AdsterraPopunder() {
  const pathname = usePathname();

  useEffect(() => {
    const win = window as Window & { __wfOrigOpen?: typeof window.open };
    if (!win.__wfOrigOpen) {
      win.__wfOrigOpen = window.open.bind(window);
      window.open = function (
        url?: string | URL,
        target?: string,
        features?: string
      ) {
        if (win.__wfAllowSmartlink) {
          return win.__wfOrigOpen!(url, target, features);
        }
        if (isInCooldown()) {
          return null;
        }
        setLastPopunder(Date.now());
        const res = win.__wfOrigOpen!(url, target, features);
        setTimeout(clearClickOverlays, 50);
        return res;
      };
    }

    const observer = new MutationObserver(() => {
      clearClickOverlays();
    });
    if (document.body) {
      observer.observe(document.body, { childList: true });
    }

    const onPointerDown = () => {
      clearClickOverlays();
    };
    document.addEventListener("pointerdown", onPointerDown, true);

    // Re-arm popunder every 1 minute after cooldown elapses
    const interval = setInterval(() => {
      armAdsterraPopunder();
    }, POPUNDER_COOLDOWN_MS);

    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", onPointerDown, true);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    armAdsterraPopunder();
  }, [pathname]);

  return null;
}

