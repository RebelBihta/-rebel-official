# Deployment and Hosting Notes

Last inspected: 2026-12-06.

## Known production URL

GitHub Pages URL recorded in project metadata:
https://rebelbihta.github.io/-rebel-official/

Repository: https://github.com/RebelBihta/-rebel-official
Production branch recorded by project docs: `main`.

## GitHub Actions

- `.github/workflows/site-quality.yml` runs source validation on pull requests, pushes to main and manual dispatch.
- `.github/workflows/android-app.yml` builds the Android app and publishes an APK release from main when triggered by Android source/workflow changes or manually.

These workflows do not by themselves prove that GitHub Pages is configured correctly or that the latest website commit has propagated to the public URL. Check repository Pages settings and the live site after deployment.

## Cloudflare

The repository contains `wrangler.jsonc` with a static assets directory of `./` and project name `rebel-official`, plus `cloudflare-worker/rebel-admin.js`. This is evidence of Cloudflare-related project configuration/code, not proof that Cloudflare Pages/Workers are deployed or connected to the production domain.

Before changing hosting:
1. Inspect GitHub Pages settings and deployment history.
2. Inspect Cloudflare project/worker dashboard and configured routes if access is available.
3. Identify the single intended production deployment path.
4. Avoid enabling two competing deploy pipelines.
5. Verify live homepage, important pages, PWA manifest, sitemap, robots and APK update manifest.

## SEO deployment checks

After adding/removing pages, validate:
- canonical URLs and Open Graph URLs
- page title/description
- sitemap URLs
- robots.txt
- structured data where used
- HTTPS and image URLs

Search Console indexing status is not equivalent to ranking for a brand query.
