"use client";

import { OPEN_COOKIE_SETTINGS } from "@/components/cookie-consent";

/** Footer button that reopens the cookie notice so a visitor can change an earlier answer. */
export function CookieSettingsLink({ label }: { label: string }) {
  return (
    <button type="button" className="cc-footer-link" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>
      {label}
    </button>
  );
}
