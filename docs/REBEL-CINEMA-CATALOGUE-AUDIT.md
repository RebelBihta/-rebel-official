# REBEL CINEMA — catalogue provenance audit

Audit date: 2026-12-06
Current catalogue baseline before this branch: V11, 36 records. This branch adds five additional full-length Goldmines uploads and source-verifies three legacy entries, bringing the catalogue to 41.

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
| Sembi | Goldmines Telefilms | `2iyH4GMTO98` |
| My Dear Bhootham | Goldmines Telefilms | `WAzAx_iQQt8` |
| Raja The Great | Goldmines Telefilms | `zsLMsPSbHNY` |
| RDX Love | Goldmines Telefilms | `7_1ZGFxX3pI` |
| Uppena | Goldmines Telefilms | `Xojf144alBo` |
| Do Khiladi | Goldmines Telefilms | `uc9wd88XRF8` |
| U Turn 2 | Goldmines Telefilms | `Bon7e5C7KNU` |
| Sarrainodu | Goldmines Telefilms | `B6h-kQLQqec` |
| Magadheera | Goldmines Telefilms | `js4HJnv4Zu4` |
| Yevadu | Goldmines Telefilms | `AgwszFUm_yQ` |
| Dear Comrade | Goldmines Telefilms | `zzhfvt5vZHI` |
| Bheeshma | Goldmines Telefilms | `tAD0VYWEWZk` |
| Musafir (Gulu Gulu) | Goldmines Telefilms | `nWxgK_r4UJY` |
| Oh My Love Guru (Oh My Kadavule) | Goldmines Telefilms | `ZhYM-Dk-lNM` |
| Aranmanai 3 | Goldmines Telefilms | `Y45W4L79YSY` |
| Raja Hindustani | Shemaroo Movies | `jA3nu18WxLo` |
| Singham Returns | Shemaroo Movies | `JtRBRHIiDdg` |
| Khiladi 786 | Shemaroo Movies | `JUeVsALVgU4` |
| Dhol | Shemaroo Movies | `j-MxmDFVuA4` |
| Deewane Huye Paagal | Shemaroo | `VYNLlBqMOgo` |
| Thalaivaa | Goldmines Telefilms | `pvM9jrZFgxQ` |
| Dashing Detective | Goldmines Telefilms | `CmEvS-ovCUM` |
| Theri | Goldmines Telefilms | `vGYc_xVRLnk` |
| Speedunnodu | Goldmines Telefilms | `dwcyjL0Q-P4` |
| Aruvi | Goldmines Telefilms | `Ohk2xfdwYSw` |
| Chandramukhi | Goldmines | `5ovwTN3jlcM` |
| Naayak | Goldmines World | `pbjOKddPUx8` |
| Main Hoon Lucky The Racer | Goldmines Cineplex | `5xsQYwZ-njs` |
| Shikaar (K13) | Goldmines Telefilms | `mJ8cGXi3NoY` |
| RCB: Rowdy Chakravarthy Bhai | Goldmines Telefilms | `01WLDYqDSc8` |
| Krishna The Warrior (Krishnashtami) | Goldmines Telefilms | `Cbjc7m8C_S4` |
| Rowdy Gentlemen (Darvinte Parinamam) | Goldmines Telefilms | `nBxIBjbA2oo` |
| Ek Jwalamukhi (Desamuduru) | Goldmines Telefilms | `Lai07seFk4U` |

## Legacy records requiring individual re-verification

The following five entries still lack a named `source` field after this audit pass. Keep them visible, but do not describe them as newly verified until each video is checked against its rights-holder channel:

- K.G.F: Chapter 1
- DJ
- Arya 2
- Fidaa
- Sivaji: The Boss

## Known data-quality warnings

- Several legacy records use a year that appears to be an upload/release label rather than the film's original theatrical year (for example, `Raja The Great` is listed as 2026). Do not silently correct from memory; confirm title, original release year and exact video first.
- Some titles are generic or alternate-language names. Confirm the actual film shown in the linked upload before revising cast or genre.
- The current catalogue has 41 records. It includes 36 source-attributed records and five legacy entries that still require individual publisher verification. The audit script should flag duplicate video IDs and entries without source attribution, but those warnings are not automatic proof of an invalid listing.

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


## 2026-12-06 — Goldmines channel bulk pass 2 (41-film catalogue)

Added five additional full-length Hindi-dubbed films from the verified Goldmines channel. The entries use the original theatrical year, not the recent YouTube upload year:

| Film | Original year | Runtime listed by channel/source | Video ID |
|---|---:|---:|---|
| Shikaar (K13) | 2019 | 1:32:44 | `mJ8cGXi3NoY` |
| RCB: Rowdy Chakravarthy Bhai | 2017 | 2:04:04 | `01WLDYqDSc8` |
| Krishna The Warrior (Krishnashtami) | 2016 | 1:44:51 | `Cbjc7m8C_S4` |
| Rowdy Gentlemen (Darvinte Parinamam) | 2016 | 2:06:00 | `nBxIBjbA2oo` |
| Ek Jwalamukhi (Desamuduru) | 2007 | 1:52:37 | `Lai07seFk4U` |

Also corrected original theatrical years and added Goldmines publisher attribution for Sarrainodu (2016), Magadheera (2009) and Yevadu (2014). The catalogue now contains 41 unique IDs; 36 records have named source attribution and five legacy records remain flagged.


## 2026-12-07 — targeted source re-verification

- **K.G.F: Chapter 1**: confirmed full-length Hindi movie upload on the verified Goldmines YouTube channel. Catalogue entry retains video ID `ULEQb_l-N08` and now records the official publisher. Evidence: https://www.youtube.com/watch?v=ULEQb_l-N08
- **Arya 2**: replaced the legacy unverified video ID with the current full-length upload on verified Goldmines Comedy (video ID `1PlZGvWN6Pw`). Evidence: https://www.youtube.com/watch?v=1PlZGvWN6Pw
- **DJ (Duvvada Jagannadham)**: historical reporting confirms an official Goldmines Telefilms Hindi upload, but this pass did not identify a stable current official video ID. Keep the existing entry flagged pending exact link verification.
- **Fidaa**: historical reporting identifies an Aditya Movies official upload; current video ID and present availability were not independently verified in this pass. Keep flagged.
- **Sivaji: The Boss**: no sufficiently reliable exact rights-holder upload was verified in this pass. Keep flagged.
- Do not describe these five titles as all newly verified. Two entries are now source-attributed/currently linked; three remain unresolved. Official-channel upload does not guarantee ongoing availability in every region.


## 2026-12-07 — REBEL SERIES ZONE expansion

- Added **Battleground — Season 2** to `series.html` using the official MX Player by Prime Video channel's full-episode uploads.
- Twelve full episodes were individually surfaced in the current official-channel search result; the catalogue labels this as `12 episodes identified`, not as a guarantee that the season is complete.
- Episode actions route to the official publisher channel search, and the provider controls availability, region access and ordering.
- Discovery source: https://www.youtube.com/@MXbyPrimeVideo
- Free-only policy retained: no paid-only exclusives, piracy portals, mirrors or rehosted streams are added.


## 2026-12-07 — REBEL SERIES ZONE free-title discovery

- Added **CO-ED — Season 1** as a free-series discovery entry, based on the official MX Player by Prime Video channel's full-episode upload and its description stating the full series is available free on the official MX Player app.
- Only one full episode is currently independently verified on the official YouTube channel. The website labels it `1 full episode verified` and directs viewers to the official app for the remaining season rather than inventing episode counts or claiming YouTube has the complete season.
- Official evidence: https://www.youtube.com/watch?v=8U8keaYs4GE
- WAVES remains listed as an authorised free public-service platform; Prasar Bharati's official catalogue describes its VOD library and original/archive series. Individual WAVES titles should be added only after title-level free-access and episode verification.
- Free-only and official-source-only policy retained.


## 2026-12-07 — Hindi-dubbed series bulk expansion (27 discovery entries)

Added a dedicated **Hindi Dubbed** language filter and 27 additional international series discovery entries to REBEL SERIES ZONE. All are linked to the official Amazon MX Player app/catalogue rather than third-party mirrors. The entries are:

- Cheer Up; Extraordinary You; Something in the Rain; Tempted; Still 17; She Was Pretty; Weightlifting Fairy Kim Bok-Joo; Suspicious Partner; Come and Hug Me; Wok of Love.
- Lovely Runner; My Lovely Liar; Twinkling Watermelon; Wedding Impossible; Delightfully Deceitful.
- What's Wrong With Secretary Kim?; Daydreamer; Gangnam Beauty; My Girlfriend Is An Alien; Put Your Head On My Shoulder; Our Story.
- Fake It Till You Make It; Wenderella's Diary; Chrysalis; Fish Knows You; Gaus Electronics; Pride and Prejudice.

Verification basis: Amazon's own Hindi K-drama guide lists ten Hindi-dubbed shows and identifies MX Player as free (https://www.aboutamazon.in/news/entertainment/hindi-dubbed-korean-dramas-amazon-mini-tv); Amazon's CJ ENM announcement confirms 18 Korean dramas, including Lovely Runner, My Lovely Liar, Twinkling Watermelon, Wedding Impossible and Delightfully Deceitful, with Hindi audio and free AVOD availability (https://www.aboutamazon.in/news/entertainment/amazon-mx-player-cj-enm-korean-drama-free); Amazon's V-Desi expansion announcement confirms the new Korean/Mandarin/Turkish dubbed slate including Fake It Till You Make It, Wenderella's Diary, Chrysalis, Fish Knows You, Gaus Electronics and Pride and Prejudice (https://www.aboutamazon.in/news/entertainment/amazon-mx-player-waves-2025-announcement); Amazon also lists the six established VDesi titles What's Wrong With Secretary Kim?, Daydreamer, Gangnam Beauty, My Girlfriend Is An Alien, Put Your Head On My Shoulder and Our Story (https://www.aboutamazon.in/news/entertainment/amazon-mx-player-free-streaming-platform).

- The 27 new entries are **discovery links**, not a claim that every season/episode remains available in every region today. Episode counts are deliberately left unasserted until individually verified. Each card explains this and opens the official MX Player catalogue.
- Existing season/episode finder entries remain intact. The language filter separates `Hindi`, `Hindi Dubbed`, and `All languages`.
- Free-only / official-source-only policy retained; no piracy sites, mirrors, scraped links or paid-content bypasses.


## 2026-12-07 — Hindi-dubbed series bulk expansion batch 2 (10 entries)

Added six Thai drama series and four anime series to REBEL SERIES ZONE, with the Hindi Dubbed filter retained:

- Thai dramas: **Good Doctor**, **Dear My Secretary**, **23:23**, **Start-Up**, **Happiness**, **Thank You Teacher**. CJ ENM's 2026 India announcement says all episodes are available on Amazon MX Player free AVOD with Hindi dubbing. Reference: https://newsroom.cj.net/?p=9979; independent coverage: https://www.koreajoongangdaily.com/entertainment/kcontent-triangle-six-thai-remakes-of-korean-dramas-set-for-india-debut/12750359.
- Anime: **Spy × Family**, **Demon Slayer**, **One Punch Man**, **JoJo's Bizarre Adventure**. These are named in Amazon MX Player's official announcement of its free Hindi-dubbed anime category. Reference: https://www.aboutamazon.in/news/entertainment/amazon-mx-player-waves-2025-announcement.

All 10 are marked as official-catalogue discovery entries; episode counts are not asserted and users are directed to the official MX Player / Prime Video free catalogue to confirm current availability and language track. No third-party mirror, unauthorised stream, or paid-content bypass is included. The series catalogue now contains 54 entries (including prior entries).


## 2026-12-07 — REBEL SERIES ZONE official embed-player support

- Added a responsive, lazy-loaded official-player component to the series card expansion UI.
- The player builder accepts only validated provider identifiers for YouTube, Dailymotion (requires the publisher's configured Player ID), and Internet Archive item identifiers. It constructs provider URLs itself; arbitrary third-party iframe URLs are not accepted.
- Added the first series embed candidate: **CO-ED — one full episode** (`8U8keaYs4GE`) from the official MX Player by Prime Video YouTube upload. The official YouTube watch-page link is always shown as a fallback. YouTube may disable embedding, and the site does not bypass that restriction.
- Other series remain official-catalogue links until an exact full episode, publisher attribution and provider embed permission are verified. No search-result URLs or unverified re-uploads are embedded.
- MX Player, Amazon miniTV, JioHotstar, Tubi and Pluto TV remain link-out destinations unless the provider explicitly supplies an authorised embed method.
- Dailymotion's current iframe integration requires a valid configured Player ID; a generic legacy iframe is not used. Internet Archive items must be public-domain or appropriately licensed before adding an embed record.
- QA scope: source-level validation and CI are required; real-device playback, regional availability and publisher-side embed permissions must be checked separately.
- Official implementation references: YouTube IFrame Player docs (https://developers.google.com/youtube/player_parameters), YouTube embed help (https://support.google.com/youtube/answer/171780), Dailymotion iframe docs (https://developers.dailymotion.com/docs/iframe-web), Dailymotion migration requirements (https://developers.dailymotion.com/reference/migration-guide-new-embed-endpoint), and Internet Archive embed guidance (https://archivesupport.zendesk.com/hc/en-us/articles/360016634811-Managing-and-Editing-Your-Items-Tips-Troubleshooting).


## 2026-12-07 — Free Hindi Cinema hub integration

- Integrated a Free Hindi Cinema discovery section into the existing movies.html page instead of creating a duplicate movie page.
- The section routes viewers to the existing Goldmines official-player collection, REBEL SERIES ZONE, the official Goldmines channel and Prime Video's Free with Ads catalogue.
- No placeholder YouTube IDs or unverified iframe sources were added. Existing dedicated movie and series players remain the playback destinations.
- Availability, language, regional access, ads and publisher embed settings remain controlled by the official providers. Discovery links are not a guarantee that every title or episode is currently free in every region.
- Sitemap did not require changes because movies.html, goldmines.html and series.html are already listed.


## 2026-12-07 — MX VDesi catalogue expansion batch 3 and category filter

- Added five international dramas named by the official MX Player by Prime Video channel as part of its free Hindi-dubbed VDesi catalogue: **Golden Boy**, **Hear Me**, **Lost in Love**, **Love Is in the Air**, and **Forbidden Fruit**.
- These are catalogue-discovery entries only. No season or episode totals are claimed; each card directs viewers to the official provider catalogue to confirm current regional availability, Hindi audio and full episode access.
- Added a catalogue-category filter: **Hindi Originals**, **International Dubbed**, and **Anime**. Existing entries are assigned to these categories by language/title, while new entries can specify an explicit category.
- Kept the existing language and genre filters, official embed validation, and publisher-controlled playback model. No unofficial mirrors, invented episode IDs or unauthorised embeds were added.
- Source: official MX Player by Prime Video channel video “Best Vdesi Drama's To Watch on Amazon MX Player | Golden Boy, Hear Me, Chrysalis, Lost In Love” (29 Nov 2025): https://www.youtube.com/watch?v=rIQkwaxKP7Q.
- Current catalogue count: 59 entries (54 existing + 5 new).


## 2026-12-07 — In-page official video playback

- Added an in-page responsive YouTube privacy-enhanced player and episode selector to **Battleground Season 2**.
- Five full episodes currently have individually verified official MX Player by Prime Video uploads and can be played without leaving REBEL SERIES ZONE: Episode 1 (YF1sodshzpk), Episode 2 (Oki_-U1Ucv4), Episode 9 (V3EPRxljdx0), Episode 10 (OYzakWDTOM4), Episode 11 (8Wub9Sg4h6E).
- The episode selector changes the embedded player source and keeps an official watch-page fallback. Playback is still subject to YouTube's embed setting, ads and regional availability.
- Other catalogue records remain official-source discovery links until their exact full-episode uploads and embed availability can be verified. No arbitrary stream extraction, mirrors or embed restriction bypass.
- Source channel: MX Player by Prime Video, https://www.youtube.com/@MXbyPrimeVideo. Video references: https://www.youtube.com/watch?v=YF1sodshzpk ; https://www.youtube.com/watch?v=Oki_-U1Ucv4 ; https://www.youtube.com/watch?v=V3EPRxljdx0 ; https://www.youtube.com/watch?v=OYzakWDTOM4 ; https://www.youtube.com/watch?v=8Wub9Sg4h6E.


## 2026-12-07 — Battleground Season 2 Episode 12 verified

- Added the official MX Player by Prime Video full upload for Battleground Season 2 Episode 12 to the in-page episode selector (video ID `cDc2FIBpGag`).
- The official channel upload is titled “Nikki vs Fukra Massive Fight | Battleground Season 2 Full Episode 12” and is described as streaming free on Amazon MX Player.
- Battleground Season 2 now has six individually verified in-page episode choices: 1, 2, 9, 10, 11 and 12. Episodes 3–8 remain unverified and are not presented as playable.
- Source: https://www.youtube.com/watch?v=cDc2FIBpGag (MX Player by Prime Video, published 19 May 2026).


## 2026-12-07 — Battleground Season 2 Episodes 3–8 official upload verification

- Expanded the in-page official YouTube episode selector from six to twelve entries, adding Episodes 3, 4, 5, 6, 7 and 8.
- Official MX Player by Prime Video uploads: E3 `mM6WH6Xrt4I`; E4 `U6UW8MScaiA`; E5 `Kf6u7lFPVFQ`; E6 `oAmpl9RfWew`; E7 `2wsCHS6bmvc`; E8 `Mnh53O__4rg`.
- Episode 3 is also listed in the official Prime Video season page; the YouTube upload is an official MX Player by Prime Video channel video and is suitable for the existing YouTube embed player.
- Episode 6's official video title and channel playlist identify it as Episode 6; its description text appears to contain a copy/paste reference to Episode 5. Retain the official title/playlist identification and flag this metadata inconsistency for manual review.
- Official channel source: https://www.youtube.com/@MXbyPrimeVideo (featured Battleground Season 2 full-episode playlist). Individual sources: https://www.youtube.com/watch?v=mM6WH6Xrt4I ; https://www.youtube.com/watch?v=U6UW8MScaiA ; https://www.youtube.com/watch?v=Kf6u7lFPVFQ ; https://www.youtube.com/watch?v=oAmpl9RfWew ; https://www.youtube.com/watch?v=2wsCHS6bmvc ; https://www.youtube.com/watch?v=Mnh53O__4rg.
- The website now offers twelve in-page episode selections (all Episodes 1–12 are present); playback remains subject to YouTube embed settings, ads and regional availability.


## 2026-12-07 — Kota Factory Season 1 official in-page player

- Added all five Season 1 full episodes to the in-page official YouTube player in REBEL SERIES ZONE.
- Verified TVF uploads: E1 `JWbnEt3xuos`; E2 `zW-fcAGzEew`; E3 `gIwgSpEg6ZY`; E4 `SaCgKXQiXGE`; E5 `923ks1pc0LQ`.
- The five titles and episode order match the Season 1 episode list; the uploads are attributed to The Viral Fever, the series' official producer/channel.
- Updated the player title to use the current series card name rather than a Battleground-specific hardcoded label, and changed the old hardcoded five-episode warning to a generic verified-episodes note.
- Official channel: https://www.youtube.com/@TheViralFever. Video sources: https://www.youtube.com/watch?v=JWbnEt3xuos ; https://www.youtube.com/watch?v=zW-fcAGzEew ; https://www.youtube.com/watch?v=gIwgSpEg6ZY ; https://www.youtube.com/watch?v=SaCgKXQiXGE ; https://www.youtube.com/watch?v=923ks1pc0LQ.
- Playback remains subject to YouTube embed settings, regional availability and ads. No unofficial streams or mirrors were added.


## 2026-12-07 — Aspirants Season 1 official in-page player

- Added all five Season 1 full episodes to the in-page official YouTube player in REBEL SERIES ZONE.
- Verified TVF uploads: E1 `0Kl1ucZuSZ8`; E2 `7xdt3z85hu4`; E3 `WeWXC_ivl5s`; E4 `MYQB8SNy8Gc`; E5 `5H8xQF0PwvA`.
- Episode titles, order and Season 1 episode count match the official The Viral Fever uploads and season listings.
- Official channel: https://www.youtube.com/@TheViralFever. Individual video sources: https://www.youtube.com/watch?v=0Kl1ucZuSZ8 ; https://www.youtube.com/watch?v=7xdt3z85hu4 ; https://www.youtube.com/watch?v=WeWXC_ivl5s ; https://www.youtube.com/watch?v=MYQB8SNy8Gc ; https://www.youtube.com/watch?v=5H8xQF0PwvA.
- Playback remains subject to YouTube embed settings, regional availability and ads. No unofficial streams or mirrors were added.


## 2026-12-07 — REBEL SERIES ZONE bulk player and catalogue clarity pass

- Corrected a malformed opening object brace in the catalogue JavaScript data array so the page script can parse and render.
- Added five individually verified full episodes of **Saas Bahu Achaar Pvt. Ltd.** to the responsive in-page YouTube player, all published by the verified official The Viral Fever channel:
  - Episode 1 — Hisaab Kitaab: `0oMsVpLvI7I`
  - Episode 2 — Shani Rekha: `3BBiu82oZ1k`
  - Episode 3 — Safed Jhooth: `k2lHbMcTSb0`
  - Episode 4 — Sticker: `wZQYtO4Ud60`
  - Episode 5 — BOGO: `mmg2CGH8TKc`
- Episode 6 is mentioned by TVF as upcoming, but no episode 6 video ID was added; it will be listed only after the official full upload is verified.
- Reworded generic catalogue episode links from **FIND** to **SEARCH OFFICIAL** so search destinations are not confused with playable in-page episodes.
- Official channel: https://www.youtube.com/@TheViralFever. Individual official uploads: https://www.youtube.com/watch?v=0oMsVpLvI7I ; https://www.youtube.com/watch?v=3BBiu82oZ1k ; https://www.youtube.com/watch?v=k2lHbMcTSb0 ; https://www.youtube.com/watch?v=wZQYtO4Ud60 ; https://www.youtube.com/watch?v=mmg2CGH8TKc.
- Episode titles and runtimes are corroborated by the official TVF channel listing and Apple TV season guide. The latter is used only for metadata cross-checking; playback is via TVF's official YouTube uploads.
- Playback remains subject to YouTube embedding, ads and regional availability. No unofficial mirrors or DRM bypasses were added.


## 2026-12-07 — Family Kirana Store Season 3 official in-page player

- Added **Family Kirana Store Season 3** with four official full episodes in the in-page player:
  - Episode 1 — Bohni: `NTfbAIAoc7Y`
  - Episode 2 — Mohalle Mein Gundagardi: `p-7tRYYXZeI`
  - Episode 3 — Naya Grahak: `YtYjP63tLTc`
  - Episode 4 — Dukaan mein CCTV: `3r_5BpDiDIA`
- All four uploads are attributed to The Viral Fever's verified official channel. Episode 4's official upload is dated 4 December 2026; the season continues to receive new weekly episodes, so this is a four-episode current snapshot rather than a claimed completed season.
- Improved catalogue wording: only exact verified video IDs appear as in-page playable choices; generic episode discovery links are explicitly marked **SEARCH OFFICIAL**, not **FIND** or **PLAY**.
- Official channel: https://www.youtube.com/@TheViralFever. Individual uploads: https://www.youtube.com/watch?v=NTfbAIAoc7Y ; https://www.youtube.com/watch?v=p-7tRYYXZeI ; https://www.youtube.com/watch?v=YtYjP63tLTc ; https://www.youtube.com/watch?v=3r_5BpDiDIA.
- Sources: official TVF channel listings and upload descriptions, corroborated by indexed video records: https://subsrank.com/video/NTfbAIAoc7Y ; https://subsrank.com/video/p-7tRYYXZeI ; https://subsrank.com/video/YtYjP63tLTc ; https://zolotube.com/watch?v=3r_5BpDiDIA.
- Playback remains subject to YouTube embedding, ads and regional availability. No unofficial mirrors or DRM bypasses were added.


## 2026-12-07 — Family Kirana Store Seasons 1 and 2 complete in-page players

- Added all five official full episodes for **Family Kirana Store Season 1**:
  - EP1 Jaali Note — `z5orlqLCvv4`
  - EP2 Grahak Ki Gaddari — `3pCtdz1c69Q`
  - EP3 Double Munafa — `t0_9ZA2dkoc`
  - EP4 Dukaan Mein Chori — `0ghJUGxdM_8`
  - EP5 Grahak Hi Bhagwan Hain? — `58Sq2hqB_oY`
- Added all five official full episodes for **Family Kirana Store Season 2**:
  - EP1 Aamdani Athanni — `mNcEHwRysnc`
  - EP2 Expiry Date — `5enla6xnuZA`
  - EP3 Digital Scam — `AXeoYSqFcxU`
  - EP4 Chabi Ka Chakkar — `kSzcwoswAKE`
  - EP5 Mohalle Ki Shaadi — `FRXgVkn7juA`
- All IDs resolve to uploads published by the verified official The Viral Fever channel. Season 1 and 2 are shown as complete five-episode seasons. Season 3 remains separately listed and marked as a current/releasing season.
- Official channel: https://www.youtube.com/@TheViralFever
- Official video sources: https://www.youtube.com/watch?v=z5orlqLCvv4 ; https://www.youtube.com/watch?v=3pCtdz1c69Q ; https://www.youtube.com/watch?v=t0_9ZA2dkoc ; https://www.youtube.com/watch?v=0ghJUGxdM_8 ; https://www.youtube.com/watch?v=58Sq2hqB_oY ; https://www.youtube.com/watch?v=mNcEHwRysnc ; https://www.youtube.com/watch?v=5enla6xnuZA ; https://www.youtube.com/watch?v=AXeoYSqFcxU ; https://www.youtube.com/watch?v=kSzcwoswAKE ; https://www.youtube.com/watch?v=FRXgVkn7juA
- Cross-checks: official TVF video titles/descriptions and season episode guides. YouTube playback remains subject to embedding restrictions, ads and regional availability.


## 2026-12-07 — TVF's Headshot Season 1 official in-page player

- Added all five official full episodes of **TVF's Headshot Season 1**:
  - EP1 Khel Shuru — `nnlulsmothE`
  - EP2 Job Vs Gaming — `jVRfc6x7Ayg`
  - EP3 Aukaat — `FRTxyqgk1QY`
  - EP4 Level Up — `zjwVB_hXV3A`
  - EP5 Ranbhoomi (Season Finale) — `UoWUq5dhTgo`
- Uploads are attributed to The Viral Fever; official channel listing and video descriptions identify the Headshot series and full episodes.
- Official channel: https://www.youtube.com/@TheViralFever
- Individual official uploads: https://www.youtube.com/watch?v=nnlulsmothE ; https://www.youtube.com/watch?v=jVRfc6x7Ayg ; https://www.youtube.com/watch?v=FRTxyqgk1QY ; https://www.youtube.com/watch?v=zjwVB_hXV3A ; https://www.youtube.com/watch?v=UoWUq5dhTgo.
- YouTube playback remains subject to embedding restrictions, ads and regional availability. No unofficial mirrors or DRM bypasses were added.


## 2026-12-07 — Very Parivarik Season 2 complete official in-page player

- Added all ten official full episodes of **Very Parivarik Season 2** to the in-page player:
  - EP1 — The Shoot — `tWUNkqapKmk`
  - EP2 — Flight: The Udaan — `LX4TM0EhWMw`
  - EP3 — Tension: The Tanaav — `8vSfbRZyEVk`
  - EP4 — Twerk: The Thumka — `BuFR-tbtaQ4`
  - EP5 — Payment: The Paisa — `-UFaqYejd5c`
  - EP6 — Village: The Gaon (Part 1) — `AiuLmDXHK80`
  - EP7 — Village: The Gaon (Part 2) — `pkQNJxAkYt4`
  - EP8 — Village: The Gaon (Part 3) — `Qf1OyJQr3lk`
  - EP9 — Kidding: The Mazaak — `-2LFF_ybwKQ`
  - EP10 — Present: The Vartmaan — `uIYPTsB6g8E`
- All ten uploads are attributed to The Viral Fever's verified official YouTube channel. Season 2 is marked complete; the catalogue does not claim Season 3 exists.
- Official channel: https://www.youtube.com/@TheViralFever
- Individual official uploads: https://www.youtube.com/watch?v=tWUNkqapKmk ; https://www.youtube.com/watch?v=LX4TM0EhWMw ; https://www.youtube.com/watch?v=8vSfbRZyEVk ; https://www.youtube.com/watch?v=BuFR-tbtaQ4 ; https://www.youtube.com/watch?v=-UFaqYejd5c ; https://www.youtube.com/watch?v=AiuLmDXHK80 ; https://www.youtube.com/watch?v=pkQNJxAkYt4 ; https://www.youtube.com/watch?v=Qf1OyJQr3lk ; https://www.youtube.com/watch?v=-2LFF_ybwKQ ; https://www.youtube.com/watch?v=uIYPTsB6g8E.
- Episode titles and order cross-checked against the official TVF uploads and season episode guide. Playback remains subject to YouTube embedding restrictions, ads and regional availability. No unofficial mirrors or DRM bypasses were added.


## 2026-12-07 — Cubicles Season 1 partial official in-page player

- Added only the two currently verified full episodes of **Cubicles Season 1**:
  - EP1 — Access Denied: `JbBsqmKclXE`
  - EP5 — System Down (Season Finale): `DQUwWbKCaa8`
- Both uploads are attributed to The Viral Fever's verified official YouTube channel. Episodes 2–4 are deliberately not presented as playable; their exact official video IDs were not verified in this audit.
- Season guide confirms five episodes and the titles CTC, Stand By and Reconfiguration for EP2–4; this metadata does not establish official YouTube video IDs.
- Official uploads: https://www.youtube.com/watch?v=JbBsqmKclXE ; https://www.youtube.com/watch?v=DQUwWbKCaa8.
- Sources: verified TVF channel uploads and season guide: https://www.youtube.com/@TheViralFever ; https://moviesandtv.myvi.in/tvshow/cubicles.
- Playback remains subject to YouTube embedding restrictions, ads and regional availability. No unofficial mirrors or DRM bypasses were added.
