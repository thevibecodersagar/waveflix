"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const MONETAG_ZONE = "12339261";
const MONETAG_SRC = "https://llvpn.com/tag.min.js";
const REARM_COOLDOWN_MS = 90 * 1000;

/**
 * Re-arms Monetag Onclick Popunder across SPA route changes (with a 90s
 * cooldown so it works on all pages without hijacking every single click).
 */
export default function MonetagOnclick() {
  const pathname = usePathname();
  const lastArmedRef = useRef<number>(Date.now());

  useEffect(() => {
    const now = Date.now();
    if (now - lastArmedRef.current < REARM_COOLDOWN_MS) return;
    lastArmedRef.current = now;

    const existing = document.querySelectorAll(
      `script[data-zone="${MONETAG_ZONE}"]`
    );
    existing.forEach((el) => el.remove());

    const s = document.createElement("script");
    s.dataset.zone = MONETAG_ZONE;
    s.src = MONETAG_SRC;
    s.async = true;
    (document.body || document.documentElement).appendChild(s);
  }, [pathname]);

  return null;
}

