"use client";

export const SMARTLINK = 'https://interventioncopiedloitering.com/g03g5niay?key=52ba61e02cb2350e4750869bcde8f6bb';

declare global {
  interface Window {
    __wfAllowSmartlink?: boolean;
  }
}

/**
 * Opens the Adsterra Smartlink in a new tab on click while letting
 * the user's card/play/episode navigation proceed normally.
 */
export function openSmartlink() {
  if (typeof window === 'undefined') return;

  window.__wfAllowSmartlink = true;
  try {
    window.open(SMARTLINK, '_blank', 'noopener,noreferrer');
  } finally {
    window.__wfAllowSmartlink = false;
  }
}
