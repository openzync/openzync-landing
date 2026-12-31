// Netlify Edge Function (Deno runtime). Runs before the static HTML response:
// hashes every inline <script>/<style> into a strict CSP and sets a readable
// `geo` cookie for the consent default + client geo context.
// Declared in openzync-landing/netlify.toml as `[[edge_functions]]`.

interface EdgeContext {
  next: () => Promise<Response>;
  geo?: { country?: { code?: string } };
}

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

async function sha256(content: string): Promise<string> {
  const data = new TextEncoder().encode(content);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return `sha256-${toBase64(new Uint8Array(digest))}`;
}

async function collectHashes(
  html: string,
): Promise<{ scriptHashes: string[]; styleHashes: string[] }> {
  const scriptHashes = new Set<string>();
  const styleHashes = new Set<string>();

  // shortcut: regex tag matching mis-handles a quoted ">" inside attributes;
  // upgrade to an HTML parser if inline scripts ever carry such attributes.
  const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
  for (const match of html.matchAll(scriptRe)) {
    const attrs = match[1] ?? "";
    const body = match[2] ?? "";
    // External scripts are governed by script-src 'self' / allowlist.
    if (/(?:^|\s)src\s*=/i.test(attrs)) continue;
    if (!body.trim()) continue;
    scriptHashes.add(await sha256(body));
  }

  const styleRe = /<style\b([^>]*)>([\s\S]*?)<\/style\s*>/gi;
  for (const match of html.matchAll(styleRe)) {
    const body = match[2] ?? "";
    if (!body.trim()) continue;
    styleHashes.add(await sha256(body));
  }

  return {
    scriptHashes: [...scriptHashes],
    styleHashes: [...styleHashes],
  };
}

function buildCsp(scriptHashes: string[], styleHashes: string[]): string {
  const scriptSources = [
    "'self'",
    ...scriptHashes,
    "https://www.googletagmanager.com",
    "https://*.google-analytics.com",
  ].join(" ");
  const styleSources = ["'self'", ...styleHashes].join(" ");

  return [
    "default-src 'self'",
    `script-src ${scriptSources}`,
    `style-src ${styleSources}`,
    "img-src 'self' data: blob: https://api.producthunt.com https://*.google-analytics.com https://*.googletagmanager.com",
    "font-src 'self' data:",
    "media-src 'self' https://media.openzync.tech",
    "connect-src 'self' https://*.google-analytics.com https://*.googletagmanager.com",
    "frame-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}

function readCookie(header: string | null, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(";")) {
    const [key, ...value] = part.trim().split("=");
    if (key === name) return value.join("=");
  }
  return null;
}

export default async function security(
  request: Request,
  context: EdgeContext,
): Promise<Response> {
  const response = await context.next();
  const contentType = (response.headers.get("content-type") ?? "").toLowerCase();

  if (!contentType.includes("text/html")) {
    return response;
  }

  const html = await response.text();
  const { scriptHashes, styleHashes } = await collectHashes(html);
  const headers = new Headers(response.headers);
  headers.set("Content-Security-Policy", buildCsp(scriptHashes, styleHashes));
  // Body is reconstructed from decoded text — let the runtime recompute framing.
  headers.delete("content-length");
  headers.delete("content-encoding");

  const rawCountry = context.geo?.country?.code ?? "XX";
  const country = /^[A-Za-z]{2}$/.test(rawCountry) ? rawCountry.toUpperCase() : "XX";
  if (readCookie(request.headers.get("cookie"), "geo") !== country) {
    headers.append(
      "Set-Cookie",
      `geo=${country}; Path=/; Max-Age=86400; SameSite=Lax; Secure`,
    );
  }

  return new Response(html, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
