"use client";

import { createContext, useContext } from "react";
import { isEUCountry } from "@/lib/geo";

interface GeoContextValue {
  /** True if the visitor is in an EU/EEA/UK country. */
  isEU: boolean;
}

/** Read the `geo` cookie set by the Netlify edge function. */
function readGeoIsEU(): boolean {
  if (typeof document === "undefined") return true;
  const match = document.cookie.match(/(?:^|;\s*)geo=([^;]+)/);
  // Country codes are ASCII; never decodeURIComponent an untrusted cookie.
  const code = match ? match[1] : null;
  return isEUCountry(code);
}

const GeoContext = createContext<GeoContextValue>({ isEU: true });

export function useGeo(): GeoContextValue {
  return useContext(GeoContext);
}

export function GeoProvider({ children }: { children: React.ReactNode }) {
  // No effect/state: CookieConsent renders null until its own mount effect, so
  // the server fallback (true, strict) and client cookie read cannot mismatch.
  const isEU = readGeoIsEU();
  return <GeoContext.Provider value={{ isEU }}>{children}</GeoContext.Provider>;
}
