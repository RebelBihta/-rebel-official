# REBEL CINEMA — catalogue provenance audit

Audit date: 2026-12-06
Current catalogue baseline before this branch: V11, 31 records. This branch adds five more verified official full-movie uploads, bringing the catalogue to 36.

## Audit rules

- A movie is marked **studio-attributed** only when its record includes a named rights-holder/source and the video is confirmed on that publisher's official channel.
- A YouTube video ID and a working thumbnail do not prove that the uploader owns distribution rights.
- Entries without a `source` field are **legacy / provenance not yet re-certified**. They remain in the catalogue for now; this audit does not assert that they are unauthorized or that they are verified.
- Full-length duration, title, year, cast, language, current availability and embed permission must be checked against the actual publisher video before changing metadata.
- Do not integrate piracy portals, scraped stream links, download mirrors, third-party players, DRM bypasses or rehosted copies. Continue using official publisher embeds and their watch-page fallback.

## Studio-attributed entries currently recorded

| Film | Publisher recorded | Video ID |
|---|---|---|
| Bhuj: The Pride of India | Shemaroo Movies | `iy5YmXmhkWY` |
| The Vaccine War | Shemaroo Movies | `oWsbhJ9rYzI` |
| Nadiya Ke Paar | Rajshri | `D4dsSqRuQsg` |
| Musafir (Gulu Gulu) | Goldmines Telefilms | `nWxgK_r4UJY` |
| Oh My Love Guru (Oh My Kadavule) | Goldmines Telefilms | `ZhYM-Dk-lNM` |
| Aranmanai 3 | Goldmines Telefilms | `Y45W4L79YSY` |
| Raja Hindustani | Shemaroo Movies | `jA3nu18WxLo` |
| Singham Returns | Shemaroo Movies | `JtRBRHIiDdg` |
| Khiladi 786 | Shemaroo Movies | `JUeVsALVgU4` |
| Dhol | Shemaroo Movies | `j-MxmDFVuA4` |
| Deewane Huye Paagal | Shemaroo | `VYNLlBqMOgo` |
| Sembi | Goldmines Telefilms | `2iyH4GMTO98` |
| My Dear Bhootham | Goldmines Telefilms | `WAzAx_iQQt8` |
| Raja The Great | Goldmines Telefilms | `zsLMsPSbHNY` |
| RDX Love | Goldmines Telefilms | `7_1ZGFxX3pI` |
| Uppena | Goldmines Telefilms | `Xojf144alBo` |
| Do Khiladi | Goldmines Telefilms | `uc9wd88XRF8` |
| U Turn 2 | Goldmines Telefilms | `Bon7e5C7KNU` |
| Bheeshma | Goldmines Telefilms | `tAD0VYWEWZk` |
| Dear Comrade | Goldmines Telefilms | `zzhfvt5vZHI` |
| Thalaivaa | Goldmines Telefilms | `pvM9jrZFgxQ` |
| Dashing Detective | Goldmines Telefilms | `CmEvS-ovCUM` |
| Theri | Goldmines Telefilms | `vGYc_xVRLnk` |

## Legacy records requiring individual re-verification

The following eight entries still lack a named `source` field after this audit pass: Keep them visible, but do not describe them as newly verified until each video is checked against its rights-holder channel:

- Sarrainodu
- Magadheera
- Yevadu
- K.G.F: Chapter 1
- DJ
- Arya 2
- Fidaa
- Sivaji: The Boss



## Known data-quality warnings

- Several legacy records use a year that appears to be an upload/release label rather than the film's original theatrical year (for example, `Raja The Great` is listed as 2026). Do not silently correct from memory; confirm title, original release year and exact video first.
- Some titles are generic or alternate-language names. Confirm the actual film shown in the linked upload before revising cast or genre.
- The current catalogue has 36 records. It includes 28 source-attributed records and eight legacy entries that still require individual publisher verification. The audit script should flag duplicate video IDs and entries without source attribution, but those warnings are not automatic proof of an invalid listing.

## Legal discovery publishers to check next

Prioritize the rights-holder channels for each individual title: Shemaroo Movies, Shemaroo, Goldmines Telefilms, Rajshri, Ultra Movie Parlour, NH Studioz, B4U Movies and Pen Movies. A channel being official does not mean every film is available there; verify each upload individually.

## Playback and QA status

- Official YouTube privacy-enhanced embed and direct official watch-page fallback remain the only playback paths.
- Provider-controlled embedding, ads, account gates, region restrictions and video removal can affect playback.
- Automated source-code validation and deployment checks are separate from real-device playback checks.
- Physical Android and desktop playback/visual checks are **not yet performed** for this audit.


## 2026-12-06 — second verification pass (proposed branch)

- Reconciled nine legacy IDs against the verified Goldmines channel catalogue: Sembi, My Dear Bhootham, Raja The Great, RDX Love, Uppena, Do Khiladi, U Turn 2, Bheeshma and Dear Comrade.
- Added three new full-length Goldmines entries with exact publisher video IDs: Thalaivaa, Dashing Detective and Theri.
- Remaining un-attributed legacy records: Sarrainodu, Magadheera, Yevadu, K.G.F: Chapter 1, DJ, Arya 2, Fidaa and Sivaji: The Boss.
- Goldmines source discovery confirms full-length durations and official channel attribution for the added titles. YouTube embed availability remains separately controlled by YouTube.
- Proposed total: 31 movies; 23 records carry source attribution; eight legacy records still need exact publisher verification.


## 2026-12-06 — Goldmines channel bulk pass (36-film catalogue)

Five additional full-length uploads were matched to official Goldmines-owned channels and added to the catalogue:

| Film | Publisher | Video ID | Evidence |
|---|---|---|---|
| Speedunnodu (2016) | Goldmines | `dwcyjL0Q-P4` | https://www.youtube.com/watch?v=dwcyjL0Q-P4 |
| Aruvi (2016) | Goldmines | `Ohk2xfdwYSw` | https://www.youtube.com/watch?v=Ohk2xfdwYSw |
| Chandramukhi (2005) | Goldmines | `5ovwTN3jlcM` | https://www.youtube.com/watch?v=5ovwTN3jlcM |
| Naayak (2013) | Goldmines World | `pbjOKddPUx8` | https://www.youtube.com/watch?v=pbjOKddPUx8 |
| Main Hoon Lucky The Racer (2014) | Goldmines Cineplex | `5xsQYwZ-njs` | https://www.youtube.com/watch?v=5xsQYwZ-njs |

- Catalogue total: 36 unique video IDs.
- Source-attributed entries: 28. Legacy entries still needing individual rights-holder verification: eight.
- This is a verified expansion pass, not a claim that all videos on every Goldmines channel are films. Clips, songs, trailers, shorts and unrelated uploads are excluded.
- Official video embeds and official watch-page fallback remain the only playback paths.
