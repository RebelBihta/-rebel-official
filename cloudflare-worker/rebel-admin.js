/**
 * REBEL Admin API — Cloudflare Worker
 * Secrets: ADMIN_PASSWORD, GITHUB_TOKEN
 * Vars: SITE_ORIGIN, GITHUB_OWNER, GITHUB_REPO, GITHUB_BRANCH
 */
const API = "https://api.github.com";
const MANIFEST_PATH = "movie-sources.json";
const CONTENT_PATH = "content/rebel-content.json";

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
function validContent(feed) {
  if (!feed || typeof feed !== "object" || Array.isArray(feed) || feed.schema !== "rebel-content-v1" || !Array.isArray(feed.items)) return "Content feed schema is invalid.";
  if (feed.items.length > 500) return "Too many content items (maximum 500).";
  for (const item of feed.items) {
    if (!item || typeof item !== "object" || Array.isArray(item)) return "Each content item must be an object.";
    if (!["quote", "shayari", "music"].includes(item.type)) return "Unsupported content type.";
    if (typeof item.title !== "string" || !item.title.trim() || item.title.length > 90) return "Each item needs a title of at most 90 characters.";
    if (typeof item.body !== "string" || !item.body.trim() || item.body.length > 1200) return "Each item needs text of at most 1200 characters.";
    if (item.status !== "published") return "Only published items may be sent to the live feed.";
    if (item.image !== undefined && item.image !== "") {
      const image = String(item.image);
      const dataImage = /^data:image\\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(image) && image.length <= 260000;
      let imageUrl = false;
      try { imageUrl = new URL(image).protocol === "https:"; } catch {}
      if (!dataImage && !imageUrl) return "Images must be HTTPS URLs or small supported image data URLs.";
    }
    if (item.link) { try { if (new URL(item.link).protocol !== "https:") return "Music links must use HTTPS."; } catch { return "A music link is invalid."; } }
    if (item.tags !== undefined && (!Array.isArray(item.tags) || item.tags.length > 12 || item.tags.some(tag => typeof tag !== "string" || tag.length > 40))) return "Invalid tags list.";
    if (item.artist !== undefined && (typeof item.artist !== "string" || item.artist.length > 90)) return "Invalid artist field.";
  }
  return null;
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
async function getFileAt(path, env) {
  const r = await github(path, env);
  if (!r.ok) throw new Error("GitHub manifest read failed (" + r.status + ").");
  const d = await r.json();
  const binary = atob(d.content.replace(/\n/g, ""));
  const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
  return { sha: d.sha, text: new TextDecoder().decode(bytes) };
}
async function getFile(env) { return getFileAt(MANIFEST_PATH, env); }
async function getContentFile(env) { return getFileAt(CONTENT_PATH, env); }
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
    if (!["/api/manifest", "/api/publish", "/api/content/publish"].includes(url.pathname)) return json({ error: "Not found" }, 404, corsOrigin);
    if (!allowed || origin !== allowed) return json({ error: "Origin not allowed." }, 403, corsOrigin);
    const supplied = request.headers.get("x-rebel-admin-password");
    if (!env.ADMIN_PASSWORD || !env.GITHUB_TOKEN || !safeEqual(supplied, env.ADMIN_PASSWORD)) return json({ error: "Authentication failed." }, 401, corsOrigin);
    if (url.pathname === "/api/content/publish" && request.method === "POST") {
      try {
        const raw = await request.text();
        if (raw.length > 2_000_000) return json({ error: "Content feed is too large." }, 413, corsOrigin);
        const feed = JSON.parse(raw);
        const issue = validContent(feed);
        if (issue) return json({ error: issue }, 400, corsOrigin);
        const current = await getContentFile(env);
        const stamp = new Date().toISOString().replace(/[:.]/g, "-");
        const backupPath = ".rebel-backups/rebel-content-" + stamp + ".json";
        const encode = value => btoa(unescape(encodeURIComponent(value)));
        const backup = await github(backupPath, env, { method: "PUT", body: JSON.stringify({
          message: "backup: creator content before publish",
          content: encode(current.text),
          branch: env.GITHUB_BRANCH || "main"
        }), headers: { "content-type": "application/json" } });
        if (!backup.ok) return json({ error: "Content backup failed; publish stopped (" + backup.status + ")." }, 502, corsOrigin);
        const updated = await github(CONTENT_PATH, env, { method: "PUT", body: JSON.stringify({
          message: "creator studio: publish content feed",
          content: encode(JSON.stringify(feed, null, 2) + "\\n"),
          sha: current.sha,
          branch: env.GITHUB_BRANCH || "main"
        }), headers: { "content-type": "application/json" } });
        if (!updated.ok) return json({ error: "Backup created, but content publish failed (" + updated.status + ")." }, 502, corsOrigin);
        const result = await updated.json();
        return json({ ok: true, message: "Content published. Website deployment may take a few minutes.", commit: result.commit?.sha || null, backup: backupPath, published: feed.items.length }, 200, corsOrigin);
      } catch (e) { return json({ error: e.message || "Content publish failed." }, 500, corsOrigin); }
    }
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
