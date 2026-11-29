// DEV-only Cloudflare Worker for https://dev.isolutionspakistan.com (Owner-approved 2026-11-29).
// Serves the DEV build (DEV Supabase acwatgxkcyrdxpcljxjb only) from static assets, behind HTTP Basic Auth.
// - Fail closed: without both DEV_ACCESS_USER and DEV_ACCESS_PASSWORD Worker secrets, every request is refused (503).
// - Never indexed: robots.txt disallows everything and every response carries X-Robots-Tag: noindex.
// - Completely separate from the PROD Worker (isolutions-pakistan-test): its own name, domain, secrets and assets.
const NOINDEX = "noindex, nofollow, noarchive, nosnippet";
const REALM = "iSolutions Pakistan DEV";

const withDevHeaders = (response, extra = {}) => {
  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", NOINDEX);
  headers.set("Cache-Control", headers.get("Cache-Control")?.includes("immutable") ? "private, max-age=31536000, immutable" : "private, no-store");
  headers.set("Referrer-Policy", "no-referrer");
  for (const [name, value] of Object.entries(extra)) headers.set(name, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
};

const digest = async (text) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));

/** Constant-time comparison of the presented and expected "user:password" (both hashed first). */
async function credentialsMatch(presented, expected) {
  const [a, b] = await Promise.all([digest(presented), digest(expected)]);
  let diff = 0;
  for (let index = 0; index < a.length; index += 1) diff |= a[index] ^ b[index];
  return diff === 0;
}

function decodeBasic(header) {
  if (!header || !header.startsWith("Basic ")) return null;
  try {
    return atob(header.slice(6).trim());
  } catch {
    return null;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/robots.txt") {
      return withDevHeaders(new Response("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } }));
    }
    if (!env.DEV_ACCESS_USER || !env.DEV_ACCESS_PASSWORD) {
      return withDevHeaders(new Response("DEV access is not configured.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }));
    }
    const presented = decodeBasic(request.headers.get("Authorization"));
    if (presented === null || !(await credentialsMatch(presented, `${env.DEV_ACCESS_USER}:${env.DEV_ACCESS_PASSWORD}`))) {
      return withDevHeaders(new Response("Authentication required.", { status: 401, headers: { "Content-Type": "text/plain; charset=utf-8" } }), {
        "WWW-Authenticate": `Basic realm="${REALM}", charset="UTF-8"`,
      });
    }
    return withDevHeaders(await env.ASSETS.fetch(request));
  },
};
