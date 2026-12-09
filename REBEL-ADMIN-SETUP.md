# REBEL Admin Backend — GitHub OAuth (Cloudflare Workers)

This Worker protects Admin Console, Movie Source publishing and Creator Studio publishing with GitHub OAuth and a Cloudflare KV-backed revocable session registry. Only the GitHub login named in `ALLOWED_GITHUB_LOGIN` can obtain a short-lived session. The Worker signs a four-hour bearer session and records its nonce in KV so Sign Out can revoke it immediately; the token stays in page memory and is not written to localStorage. Every protected API checks the session, exact site Origin and a custom request header.

## 1. Create the Worker (no custom domain required)

1. In Cloudflare Dashboard open **Workers & Pages → Create → Worker**.
2. Name it `rebel-admin`, open **Edit code**, replace the starter source with `cloudflare-worker/rebel-admin.js`, and deploy.
3. In Worker **Settings → Domains & Routes**, enable the free `workers.dev` subdomain if Cloudflare asks. Your Worker URL will look like `https://rebel-admin.YOUR-SUBDOMAIN.workers.dev`.

## 2. Create a GitHub OAuth App

While signed into the GitHub account that owns this repository:
1. Open GitHub **Settings → Developer settings → OAuth Apps → New OAuth App**.
2. Application name: `REBEL Official Admin`.
3. Homepage URL: `https://rebelbihta.github.io/-rebel-official/`.
4. Authorization callback URL: `https://YOUR-WORKER-HOST.workers.dev/auth/callback` (replace with the exact Worker URL from step 1).
5. Register the app. Copy its Client ID and generate a Client Secret. Never put the secret in website files or chat.

## 3. Add Worker variables and secrets

In Worker **Settings → Variables and Secrets**, add these variables:

| Variable | Value |
|---|---|
| `SITE_ORIGIN` | `https://rebelbihta.github.io` |
| `GITHUB_OWNER` | `RebelBihta` |
| `GITHUB_REPO` | `-rebel-official` |
| `GITHUB_BRANCH` | `main` |
| `GITHUB_CLIENT_ID` | Client ID from the OAuth App |
| `ALLOWED_GITHUB_LOGIN` | `RebelBihta` |

Create a Cloudflare **KV namespace** named `REBEL_SESSIONS`. In Worker **Settings → Bindings**, add a KV Namespace binding with variable name `SESSION_KV` and select that namespace. The Worker requires this binding to create, validate and revoke sessions.

Add these as **Secrets** (not plain variables):

- `GITHUB_CLIENT_SECRET`: OAuth App client secret.
- `GITHUB_TOKEN`: fine-grained GitHub PAT restricted to repository `RebelBihta/-rebel-official`, with **Contents: Read and write** only.
- `SESSION_SECRET`: a new random secret of at least 32 random bytes. Generate it in a password manager; do not reuse the GitHub token or OAuth secret.

Save and deploy after adding all settings. Do not send any of these values to ChatGPT or commit them to GitHub.

## 4. Use the Admin Console

Open `https://rebelbihta.github.io/-rebel-official/admin.html`. Enter the public Worker base URL and choose **Sign in with GitHub**. GitHub will authenticate the account; the Worker accepts only `ALLOWED_GITHUB_LOGIN`. The callback returns to the website with a four-hour signed bearer session. The page strips the session from the URL and holds it in memory only; refreshing the page requires signing in again.

Creator Studio uses the same login flow from `creator-studio.html`. The Worker validates the content feed, creates a timestamped backup under `.rebel-backups/`, and updates `content/rebel-content.json`. Admin Console does the same for `movie-sources.json`.

## Security and deployment boundaries

- The static `admin.html` URL itself remains publicly reachable on GitHub Pages. It contains no secret or private data; all sensitive reads and publishing actions are blocked server-side until a valid GitHub session is supplied.
- Every protected API requires the exact configured site Origin, the `x-rebel-request: 1` header, and a valid signed session. OAuth state is checked during login. Sessions expire after four hours.
- The GitHub OAuth App secret, GitHub PAT and session signing key exist only as Cloudflare Worker secrets.
- The Worker is not live until you create it, enable its `workers.dev` URL, create the OAuth App, add all variables/secrets and deploy. The repository change alone does not deploy Cloudflare.
- GitHub Pages remains on the free project URL; no custom domain or paid service is required.
- Backups are timestamped and never overwrite previous backup files. Keep regular offline exports as an additional precaution.


## 5. Admin Dashboard update — 2026-12-08

The main `admin.html` page is now a mobile-friendly control-room dashboard. It provides:
- Quick navigation to Creator Studio, Movie Source Studio, REBEL Arcade, Music, Quotes/Shayari and project documentation.
- Worker connection test, GitHub OAuth sign-in, session check and sign-out.
- A read-only live-feed summary showing total published items and counts for quotes, Shayari and music, loaded from `content/rebel-content.json`.
- The existing movie manifest editor with load, JSON import/export and protected publish actions.

Use **Creator Studio** for creating and editing quote, Shayari and music entries. Drafts remain in that device's browser storage until exported; approved posts are sent to the Worker for protected publishing. Use **Movie Source Studio** for the movie-source workflow. The dashboard does not bypass either tool's publishing validation.

### Release note
- Updated `admin.html` in commit `f3716f745cd4e59ab268dd9e1d4eed54c9d8829c`.
- Existing Worker endpoints and OAuth/session design were not changed by this dashboard update.
- GitHub Pages deployment is automatic after the commit, but Cloudflare Worker deployment/configuration remains a separate step.


## 6. Automated Cloudflare Worker deployment — 2026-12-09

A separate GitHub Actions workflow now deploys only the JavaScript Worker in `cloudflare-worker/`:

- Worker config: `cloudflare-worker/wrangler.toml`.
- Entry point: `cloudflare-worker/rebel-admin.js`.
- KV binding: `SESSION_KV` → `REBEL_SESSIONS`.
- Workflow: `.github/workflows/deploy-rebel-admin.yml`.
- GitHub Actions repository secrets required: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- The workflow runs on changes under `cloudflare-worker/**` and can also be started manually with **Actions → Deploy REBEL Admin Worker → Run workflow**.
- Deployment uses Wrangler's `--keep-vars` option so dashboard-managed variables and secrets are retained. The KV binding is declared in the dedicated Worker config.
- This workflow does not deploy GitHub Pages assets and does not modify the existing Android or site-quality workflows.

After the first successful deployment, verify `https://rebel-admin.shekharsumanbihta.workers.dev/api/health`, then test Music Search from the live website. Do not test the music endpoint by opening its URL directly because it requires the website Origin and `x-rebel-request: 1` header.
