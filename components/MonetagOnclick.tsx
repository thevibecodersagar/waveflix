"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const MONETAG_ZONE = "12339261";
const MONETAG_SRC = "https://llvpn.com/tag.min.js";

/**
 * Re-arms Monetag Onclick Popunder on every SPA route change (Home, Movies,
 * TV Shows, Anime, Search, Details, Watch, OTT) so impressions fire across
 * all pages and tabs, not just on the initial hard load.
 */
export default function MonetagOnclick() {
  const pathname = usePathname();

  useEffect(() => {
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

