/**
 * REBEL Admin API — Cloudflare Worker
 * Secrets: ADMIN_PASSWORD, GITHUB_TOKEN
 * Vars: SITE_ORIGIN, GITHUB_OWNER, GITHUB_REPO, GITHUB_BRANCH
 */
const API = "https://api.github.com";
const MANIFEST_PATH = "movie-sources.json";

function json(data, status = 200, origin = "*") {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "GET, POST, OPTIONS",
      "access-control-allow-headers": "content-type, x-rebel-admin-password",
      "vary": "Origin"
    }
  });
}
function safeEqual(a, b) {
  a = String(a || ""); b = String(b || "");
  let diff = a.length ^ b.length;
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}
function validManifest(m) {
  if (!m || typeof m !== "object" || Array.isArray(m) || !m.movies || typeof m.movies !== "object" || Array.isArray(m.movies)) return "Manifest must contain a movies object.";
  if (Object.keys(m.movies).length > 5000) return "Too many movie IDs.";
  for (const [id, sources] of Object.entries(m.movies)) {
    if (!/^\d{1,12}$/.test(id) || !Array.isArray(sources) || sources.length > 20) return "Invalid movie ID or source list.";
    for (const s of sources) {
      if (!s || typeof s !== "object" || !["mp4", "hls"].includes(s.type)) return "Each source must be MP4 or HLS.";
      let u;
      try { u = new URL(s.url); } catch { return "A source URL is invalid."; }
      if (u.protocol !== "https:" || !(s.type === "mp4" ? /\.mp4$/i : /\.m3u8$/i).test(u.pathname)) return "Source URLs must be HTTPS direct .mp4 or .m3u8 files.";
      if (s.subtitles !== undefined) {
        if (!Array.isArray(s.subtitles) || s.subtitles.length > 20) return "Invalid subtitle list.";
        for (const sub of s.subtitles) {
          let su; try { su = new URL(sub.url); } catch { return "Invalid subtitle URL."; }
          if (su.protocol !== "https:" || !/\.vtt$/i.test(su.pathname)) return "Subtitle URLs must be HTTPS .vtt files.";
        }
      }
    }
  }
  return null;
}
async function github(path, env, options = {}) {
  return fetch(API + "/repos/" + env.GITHUB_OWNER + "/" + env.GITHUB_REPO + "/contents/" + path, {
    ...options,
    headers: {
      "accept": "application/vnd.github+json",
      "authorization": "Bearer " + env.GITHUB_TOKEN,
      "x-github-api-version": "2022-11-28",
      "user-agent": "REBEL-Admin-Worker",
      ...(options.headers || {})
    }
  });
}
async function getFile(env) {
  const r = await github(MANIFEST_PATH, env);
  if (!r.ok) throw new Error("GitHub manifest read failed (" + r.status + ").");
  const d = await r.json();
  const binary = atob(d.content.replace(/\n/g, ""));
  const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
  return { sha: d.sha, text: new TextDecoder().decode(bytes) };
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.SITE_ORIGIN || "";
    const corsOrigin = allowed && origin === allowed ? origin : (allowed ? "null" : "*");
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: {
      "access-control-allow-origin": corsOrigin,
      "access-control-allow-methods": "GET, POST, OPTIONS",
      "access-control-allow-headers": "content-type, x-rebel-admin-password",
      "access-control-max-age": "86400", "vary": "Origin"
    }});
    const url = new URL(request.url);
    if (url.pathname === "/api/health" && request.method === "GET") return json({ ok: true, service: "REBEL Admin API" }, 200, corsOrigin);
    if (!["/api/manifest", "/api/publish"].includes(url.pathname)) return json({ error: "Not found" }, 404, corsOrigin);
    if (!allowed || origin !== allowed) return json({ error: "Origin not allowed." }, 403, corsOrigin);
    const supplied = request.headers.get("x-rebel-admin-password");
    if (!env.ADMIN_PASSWORD || !env.GITHUB_TOKEN || !safeEqual(supplied, env.ADMIN_PASSWORD)) return json({ error: "Authentication failed." }, 401, corsOrigin);
    if (url.pathname === "/api/manifest" && request.method === "GET") {
      try { const f = await getFile(env); return new Response(f.text, { headers: { "content-type": "application/json", "cache-control": "no-store", "access-control-allow-origin": corsOrigin, "vary": "Origin" } }); }
      catch (e) { return json({ error: e.message }, 502, corsOrigin); }
    }
    if (url.pathname === "/api/publish" && request.method === "POST") {
      try {
        const raw = await request.text();
        if (raw.length > 2_000_000) return json({ error: "Manifest is too large." }, 413, corsOrigin);
        const manifest = JSON.parse(raw);
        const issue = validManifest(manifest);
        if (issue) return json({ error: issue }, 400, corsOrigin);
        const current = await getFile(env);
        const stamp = new Date().toISOString().replace(/[:.]/g, "-");
        const backupPath = ".rebel-backups/movie-sources-" + stamp + ".json";
        const encode = s => btoa(unescape(encodeURIComponent(s)));
        const backup = await github(backupPath, env, { method: "PUT", body: JSON.stringify({
          message: "backup: movie sources before admin publish",
          content: encode(current.text),
          branch: env.GITHUB_BRANCH || "main"
        }), headers: { "content-type": "application/json" } });
        if (!backup.ok) return json({ error: "Backup failed; publish stopped (" + backup.status + ")." }, 502, corsOrigin);
        const updated = await github(MANIFEST_PATH, env, { method: "PUT", body: JSON.stringify({
          message: "admin: publish authorized movie sources",
          content: encode(JSON.stringify(manifest, null, 2) + "\n"),
          sha: current.sha,
          branch: env.GITHUB_BRANCH || "main"
        }), headers: { "content-type": "application/json" } });
        if (!updated.ok) return json({ error: "Backup created, but manifest update failed (" + updated.status + ")." }, 502, corsOrigin);
        const result = await updated.json();
        return json({ ok: true, message: "Manifest published. GitHub Pages deployment may take a few minutes.", commit: result.commit?.sha || null, backup: backupPath }, 200, corsOrigin);
      } catch (e) { return json({ error: e.message || "Publish failed." }, 500, corsOrigin); }
    }
    return json({ error: "Method not allowed." }, 405, corsOrigin);
  }
};
