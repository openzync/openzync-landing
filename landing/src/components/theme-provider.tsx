"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes";

/**
 * Theme provider wrapping next-themes for the landing site.
 * Dark-first, matching the dashboard's design language. No nonce prop:
 * next-themes' inline script is hashed by the edge CSP function.
 */
export function ThemeProvider({
  children,
  ...props
}: Omit<ThemeProviderProps, "nonce">) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
