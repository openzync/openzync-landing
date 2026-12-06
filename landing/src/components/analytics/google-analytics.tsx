import Script from "next/script";
import { headers } from "next/headers";

/**
 * Google Analytics without @next/third-parties: that package emits an
 * inline init snippet, which a nonce-less static CSP cannot allow. The
 * init lives in the static /ga-init.js file and takes the measurement ID
 * from its data-ga-id attribute — no gaId interpolation into inline code.
 */
export async function GaScript() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  if (!gaId) {
    return null;
  }

  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
        nonce={nonce}
      />
      <Script
        src="/ga-init.js"
        strategy="afterInteractive"
        nonce={nonce}
        data-ga-id={gaId}
      />
    </>
  );
}
