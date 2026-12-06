# REBEL Admin Backend (Cloudflare Worker)

This backend lets the private Admin Console publish `movie-sources.json` and lets Creator Studio publish `content/rebel-content.json` to the GitHub Pages repository. GitHub credentials stay in Cloudflare Worker secrets, never in browser JavaScript.

## 1. Create the Worker

1. Open the Cloudflare dashboard → **Workers & Pages** → **Create** → **Create Worker**.
2. Name it `rebel-admin`.
3. Open **Edit code**, replace the starter code with `cloudflare-worker/rebel-admin.js`, and deploy.

## 2. Configure Worker variables and secrets

In Worker → Settings → Variables and Secrets, add:

**Secrets** (mark as Secret):
- `ADMIN_PASSWORD`: choose a long unique password (at least 20 characters).
- `GITHUB_TOKEN`: a fine-grained GitHub personal access token restricted to repository `RebelBihta/-rebel-official`, with **Contents: Read and write** only. Do not paste it into this repository, this website, or chat.

**Variables**:
- `SITE_ORIGIN` = `https://rebelbihta.github.io` (the origin, no trailing slash)
- `GITHUB_OWNER` = `RebelBihta`
- `GITHUB_REPO` = `-rebel-official`
- `GITHUB_BRANCH` = `main` (change only if your default branch differs)

Save and redeploy after changing settings.

## 3. Use the Admin Console

Open `https://rebelbihta.github.io/-rebel-official/admin.html`.
Enter your Worker URL (for example `https://rebel-admin.YOUR-SUBDOMAIN.workers.dev`) and your private admin password. Use **Load Live Manifest**, edit/import JSON, then **Publish to Website**.

The Worker checks the request origin, validates direct HTTPS MP4/HLS URLs and VTT subtitles, reads the current manifest, creates a timestamped backup under `.rebel-backups/`, then commits the new `movie-sources.json`. GitHub Pages deployment can take a few minutes.

## 4. Publish Creator Studio content

Open `https://rebelbihta.github.io/-rebel-official/creator-studio.html`. In **Secure Live Publish**, enter the same Worker base URL and the private `ADMIN_PASSWORD`, then choose **PUBLISH APPROVED CONTENT**. The page sends only items marked `published` to `POST /api/content/publish`. The Worker validates the `rebel-content-v1` schema, creates a timestamped backup under `.rebel-backups/`, and updates `content/rebel-content.json`. The password is not saved by Creator Studio. The public feed is read from GitHub Pages; deployment may take a few minutes.

If the Worker has not been deployed or its secrets/variables are missing, secure publishing will fail safely; local drafts, JSON export and backup remain available.

## Security notes

- Never put the GitHub token in HTML, JavaScript, a public repository file, or a phone app.
- The password is sent only to your HTTPS Worker and is not persisted by the Admin Console or Creator Studio.
- Restrict the GitHub token to this repository and Contents read/write.
- This is a single-admin password gate, not multi-user account management. Rotate the Worker password/token if exposed.
- Configure Cloudflare rate limiting/WAF for the Worker if the endpoint becomes publicly used.
- The backend does not host video files. Add only media you own or are explicitly licensed/authorized to stream.
- No Worker can be live until you create/deploy it and add the two secrets in your Cloudflare account.
