"use client";

export const SMARTLINK = 'https://interventioncopiedloitering.com/g03g5niay?key=52ba61e02cb2350e4750869bcde8f6bb';

const AD_COOLDOWN_MS = 5 * 60 * 1000;
const AD_STORAGE_KEY = 'wf_smartlink_last';

/**
 * Opens the Smartlink ad in a new tab at most once per cooldown window
 * so users aren't spammed on every Play or Episode click.
 */
export function openSmartlink() {
  if (typeof window === 'undefined') return;

  try {
    const last = Number(window.sessionStorage.getItem(AD_STORAGE_KEY) || 0);
    const now = Date.now();
    if (now - last < AD_COOLDOWN_MS) return;
    window.sessionStorage.setItem(AD_STORAGE_KEY, String(now));
  } catch {
    // Ignore storage errors in restricted/private browsing contexts
  }

  window.open(SMARTLINK, '_blank', 'noopener,noreferrer');
}
