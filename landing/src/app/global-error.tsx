"use client";

import "./globals.css";

/**
 * Root error boundary. Replaces Next's built-in fallback, whose inline
 * `style="..."` attributes cannot be covered by a hash-only CSP.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-surface-950 p-6 font-sans text-text antialiased">
        <div className="max-w-md rounded-xl border border-line bg-surface-900 p-8">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-dim">
            error — something broke
          </p>
          <h1 className="font-display text-2xl font-medium text-text">
            Something went wrong.
          </h1>
          <p className="mt-3 text-sm text-muted">
            {error.digest ? `Reference: ${error.digest}` : "An unexpected error occurred."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 inline-flex items-center justify-center rounded-md bg-text-primary px-4 py-2 text-sm font-medium text-surface-950 transition-colors hover:bg-signal"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
