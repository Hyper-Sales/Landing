"use client";

/**
 * Collects client session data.
 * @returns A promise that resolves to an object containing session data.
 */
export async function collectClientSessionData() {
  const data = {
    page_url: window.location.href,
    referrer: document.referrer,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    language: navigator.language,
    screen_resolution: `${window.screen.width}x${window.screen.height}`,
  };
  return data;
}
