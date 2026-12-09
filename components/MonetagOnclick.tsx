"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const MONETAG_ZONE = "12339261";
const MONETAG_SRC = "https://llvpn.com/tag.min.js";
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

/** Neutralize any invisible full-screen click-jacking overlay injected by ad scripts during cooldown. */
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

/**
 * Manages Monetag Onclick Popunder across all pages with a strict 1-minute
 * cooldown so popunders never fire back-to-back or hijack site clicks.
 */
export default function MonetagOnclick() {
  const pathname = usePathname();

  // Install global popunder cooldown guard & overlay cleaner once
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

    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", onPointerDown, true);
    };
  }, []);

  // Arm / re-arm Monetag script across route changes only when 1-minute cooldown has elapsed
  useEffect(() => {
    if (isInCooldown()) return;

    const existing = document.querySelectorAll(
      `script[data-zone="${MONETAG_ZONE}"]`
    );
    if (existing.length > 0) {
      existing.forEach((el) => el.remove());
    }

    const s = document.createElement("script");
    s.dataset.zone = MONETAG_ZONE;
    s.src = MONETAG_SRC;
    s.async = true;
    (document.body || document.documentElement).appendChild(s);
  }, [pathname]);

  return null;
}

