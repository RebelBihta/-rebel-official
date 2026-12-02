THE REBEL OFFICIAL - V4 (multi-page)

PAGES (all in the repository ROOT, with style.css, app.js, config.js, profile.jpg, images/)
  index.html       Home with category cards
  about.html       About Me             gaming.html     Gaming Zone
  bike.html        Bike World           photography.html Photography
  social.html      Social Hub           music.html      Music Zone
  quotes.html      Quotes & Attitude    travel.html     Travel Diary
  contact.html     Contact & Collaborations
  robots.txt, sitemap.xml (search engines)

=== A. DEPLOY ON GITHUB PAGES ===
1. Unzip this file.
2. Open your GitHub repository. Add file > Upload files.
3. Upload ALL files and the images folder (replace old index.html / profile.jpg). Commit.
4. SEO step: in every .html file, robots.txt and sitemap.xml, replace
   YOUR-USERNAME with your GitHub username and YOUR-REPO with the repository name
   (if the repo is called USERNAME.github.io, the address is https://USERNAME.github.io/).
   Without this, Google and WhatsApp/Facebook link previews will not work.
   Tip: GitHub's web editor (pencil icon) lets you edit each file; or edit before uploading.
5. Settings > Pages > Source: "Deploy from a branch" > Branch main, folder / (root) > Save.
6. After 1-2 minutes the site is live at https://YOUR-USERNAME.github.io/YOUR-REPO/
All links are relative, so the site works in any repository name.

=== B. EDIT CONTENT (open config.js, edit, commit) ===
Everything below starts EMPTY on purpose. Empty sections show "coming soon".
  Gaming Zone     latestVideoId, videos, games
  Bike World      bikes
  Photography     gallery
  Music Zone      music
  Quotes          quotes (your two site lines are already there)
  Travel Diary    travel
  Contact         whatsappNumber (set to 917004044705), email (empty - add yours)
About Me text: open about.html and edit the paragraphs, skills and interests.
Profile photo: replace profile.jpg with a new file of the same name.
Social links: edit "social" in config.js (must start with https://).

Adding a photo: upload it into images/ (use real photos, under ~300 KB each), then add
  { src: "images/photo2.jpg", alt: "Short description" },
Adding a YouTube video: ID is the part after v= in the link:
  videos: [ { id: "ABCDEFGHIJK", title: "My video" } ],
Same idea for bikes, travel, games (image is optional) and music (youtubeId or link optional).
When finished, set showSetupHints to false to hide the yellow hints.

=== C. VISITOR COUNTER (free, optional) ===
1. Sign up at goatcounter.com and pick a code (example: rebel).
2. In config.js set goatcounterCode: "rebel",
3. In GoatCounter settings enable "Allow adding visitor counts on your website".
Contact page then shows total page views from all visitors. Without it, the site only shows
"Your visits on this device" (a local count, not global).
