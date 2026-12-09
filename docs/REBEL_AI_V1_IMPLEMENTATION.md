# REBEL AI V1 — implementation and deployment guide

## Scope
Hindi-first assistant for the GitHub Pages website and Android WebView. Discovery and navigation only; it cannot publish/delete content or access Admin privileges.

## Components
- ai.html, rebel-ai.css, rebel-ai.js: chat interface, local chat history and voice adapters.
- cloudflare-worker/rebel-admin.js: GET /api/ai/status and POST /api/ai/chat.
- cloudflare-worker/wrangler.toml: Workers AI binding named AI.
- Android MainActivity.kt: More-menu shortcut and guarded native Hindi voice bridge.

## Providers
Primary: @cf/google/gemma-4-26b-a4b-it on Workers AI.
Fallback: @cf/zai-org/glm-5.3 on Workers AI.
Optional Claude secondary: set both CLAUDE_API_KEY and CLAUDE_MODEL as Cloudflare Worker secrets/variables. Never commit keys.
Workers AI is subject to account allocation and current pricing; it is not unlimited.

## Deployment
Worker URL from existing project docs: https://rebel-admin.shekharsumanbihta.workers.dev.
The existing deploy workflow uses CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID. Deploy the new [ai] binding in cloudflare-worker/wrangler.toml. Verify /api/health and /api/ai/status from the live site origin.

## Security and privacy
Both AI routes validate exact SITE_ORIGIN and x-rebel-request: 1. Chat payloads are bounded and roles validated. KV rate limit is 24 requests per client IP per 10-minute window; the IP is SHA-256 hashed before writing the key. No server-side chat history is stored; up to 24 turns remain in browser/WebView local storage and can be cleared. Navigation actions use a fixed local HTML allowlist. The Android bridge checks active WebView host. Never expose GitHub OAuth tokens or admin capabilities to AI.

## Voice
Website uses SpeechRecognition/SpeechSynthesis where supported. Android uses RecognizerIntent hi-IN and native TextToSpeech, falling back to English India locale if Hindi voice data is absent. Physical device QA required.

## Release gate
Run site-quality and JS syntax checks, deploy Worker and verify AI binding, test chat/rate limit/fallback, run Android Gradle CI and physical voice QA, then open PR to main. Keep the pre-AI backup branch. A Git commit alone does not mean production deployment or physical-device QA is complete.


## Catalogue grounding
REBEL AI loads the current public featured-poster, wallpaper, live-tile, Hindi-film and music-library metadata from the repository's main branch. It caches the compact metadata in the existing Worker KV namespace for five minutes and sends only relevant text snippets to the model. The model is instructed not to invent site catalogue entries or claim unverified playback availability.


## Private Admin controls
The existing GitHub OAuth-protected Admin dashboard now includes a private REBEL AI status panel and an emergency pause/resume switch. Its endpoints verify the existing four-hour signed Admin session. The switch is stored in the existing SESSION_KV namespace; public AI chat is blocked while paused. Provider keys are never displayed or written by this UI.


## Inference response compatibility fix
Workers AI chat-completion responses may use the OpenAI-compatible choices[0].message.content shape. The Worker parser supports this alongside model-specific response fields. Gemma 4 calls explicitly disable thinking mode to keep normal chat responses concise. Provider failures are written to Worker logs without returning secrets to clients.


## REBEL AI V2 brain improvements (in progress)
- Stronger intent-first system behaviour: handles multi-part requests, uses the user's language, gives practical steps, asks clarifying questions only when needed, and distinguishes verified facts from suggestions.
- Adds explicit user-approved preference memory stored locally on the user's device. Memory is sent as bounded context and treated as untrusted data; users can clear it independently of chat history. Sensitive-looking secrets and personal/health data are not saved by the simple memory trigger.
- Catalogue retrieval no longer falls back to unrelated first entries when there is no keyword match, reducing fabricated or misleading recommendations.
- No new paid provider is required; Workers AI remains primary and existing optional Claude routing is unchanged.
- Release validation still required: JavaScript syntax, Worker smoke test, website deploy, Android WebView behaviour and physical device QA.


## REBEL AI V3 — Web Search and source-aware answers
- Adds an explicit WEB SEARCH toggle to chat. When enabled, the Worker retrieves up to five result snippets and passes them as untrusted evidence to the model; the UI displays clickable HTTPS source links under the answer.
- Search provider priority: optional Tavily (`TAVILY_API_KEY` Worker secret), with a public Wikipedia search fallback when no key is configured. The fallback is encyclopedia-focused and is not a substitute for current-news/general web search.
- Adds `POST /api/ai/search` for bounded, origin-validated searches, with existing hashed-IP rate limiting. The chat route can include the same search context when the user opts in.
- No cross-device conversation or preference sync is claimed. Current preferences remain local to each browser/device; cross-device sync needs an authenticated user identity and a provisioned D1 database with explicit privacy/retention controls.
- Deployment: optional `TAVILY_API_KEY` may be added as a Cloudflare Worker secret; without it, Wikipedia fallback is used. No API key is committed.
- QA gate: verify the explicit toggle, source link rendering, search-provider fallback, CORS/origin validation, rate limiting, site checks and live Worker smoke test.
