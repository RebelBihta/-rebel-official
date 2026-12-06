# REBEL CINEMA — catalogue provenance audit

Audit date: 2026-12-06
Production baseline: V11, 28 movie records in `goldmines.js`.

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

## Legacy records requiring individual re-verification

The following entries currently lack a named `source` field. Keep them visible, but do not describe them as newly verified until each video is checked against its rights-holder channel:

- Sembi
- My Dear Bhootham
- Raja The Great
- RDX Love
- Uppena
- Do Khiladi
- U Turn 2
- Sarrainodu
- Magadheera
- Yevadu
- K.G.F: Chapter 1
- Dear Comrade
- DJ
- Bheeshma
- Arya 2
- Fidaa
- Sivaji: The Boss

Note: the record also contains the following three additional legacy entries with no `source` field: review them using the same provenance rules; no rights-holder conclusion is made from the current metadata alone.

## Known data-quality warnings

- Several legacy records use a year that appears to be an upload/release label rather than the film's original theatrical year (for example, `Raja The Great` is listed as 2026). Do not silently correct from memory; confirm title, original release year and exact video first.
- Some titles are generic or alternate-language names. Confirm the actual film shown in the linked upload before revising cast or genre.
- The current catalogue has 28 records. The audit script should flag duplicate video IDs and entries without source attribution, but those warnings are not automatic proof of an invalid listing.

## Legal discovery publishers to check next

Prioritize the rights-holder channels for each individual title: Shemaroo Movies, Shemaroo, Goldmines Telefilms, Rajshri, Ultra Movie Parlour, NH Studioz, B4U Movies and Pen Movies. A channel being official does not mean every film is available there; verify each upload individually.

## Playback and QA status

- Official YouTube privacy-enhanced embed and direct official watch-page fallback remain the only playback paths.
- Provider-controlled embedding, ads, account gates, region restrictions and video removal can affect playback.
- Automated source-code validation and deployment checks are separate from real-device playback checks.
- Physical Android and desktop playback/visual checks are **not yet performed** for this audit.
