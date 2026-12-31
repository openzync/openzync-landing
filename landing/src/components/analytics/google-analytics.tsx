import Script from "next/script";

/**
 * Google Analytics without @next/third-parties: that package emits an inline
 * init snippet. The init lives in the static /ga-init.js file and takes the
 * measurement ID from its data-ga-id attribute — no gaId interpolation into
 * inline code.
 */
export function GaScript() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  if (!gaId) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script
        src="/ga-init.js"
        strategy="afterInteractive"
        data-ga-id={gaId}
      />
    </>
  );
}
