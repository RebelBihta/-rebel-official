/* =====================================================================
   THE REBEL OFFICIAL - SITE SETTINGS  (edit ONLY this file for content)
   Keep the quotes "" and commas , exactly as they are.
   Photos go in the /images/ folder; write their path like "images/pic.jpg".
   Nothing here is shown until you add it. Empty lists show "coming soon".
   ===================================================================== */
window.SITE = {

  /* Shows a red LIVE button in the header, opens your YouTube live page. Set "" to hide. */
  liveUrl: "https://www.youtube.com/@GamingR3BEL/live",
  aiApiBase: "https://rebel-admin.shekharsumanbihta.workers.dev",

  /* Social links (your real profiles, must start with https://) */
  social: {
    instagram: "https://www.instagram.com/the_rebel__official?avpt=MXhlcmZ6ZW5zMGtrdQ==",
    youtube:   "https://youtube.com/@gamingr3bel?si=ODC1U0xtLkZEbv_y",
    facebook:  "https://www.facebook.com/share/1Ee6nQdvX6/"
  },

  /* WhatsApp: country code + number, digits only */
  whatsappNumber: "917004044705",
  whatsappMessage: "Hi! I found you through your website.",

  /* Email for enquiries. Leave "" until you add your real email. */
  email: "shekharsumanbihta@gmail.com",

  /* Google AdSense publisher ID. Add your own ca-pub-XXXXXXXXXXXXXXXX after adding this site in AdSense. */
  adsenseClientId: "ca-pub-1172629988143668",

  /* Counter.dev analytics (private dashboard at counter.dev). Leave id "" to turn off. */
  counterDevId: "6c8dfeef-45fe-436e-a82d-1404971db086",
  counterDevUtcOffset: "6",

  /* Optional free global page-view counter (goatcounter.com). Leave "" to turn off. */
  goatcounterCode: "",

  /* YouTube channel ID (auto-shows your latest Videos and Shorts on the Gaming page) */
  youtubeChannelId: "UCffDv3-yV4mv8iPmWGXq-cA",

  /* GAMING ZONE: YouTube video IDs (youtube.com/watch?v=ABCDEFGHIJK -> ABCDEFGHIJK) */
  latestVideoId: "",
  videos: [
    /* { id: "ABCDEFGHIJK", title: "Video title" }, */
  ],
  games: [
    { title: "GTA 5", note: "Open world chaos. PC aur Android pe khelta hoon." },
    { title: "Uncharted", note: "Cinematic action adventure, story aur gameplay dono top level." },
    { title: "God of War", note: "Epic AAA experience. Hardcore gamer ki pehli pasand." },
    { title: "Aur bhi Big AAA Titles", note: "Android aur PC, jahan bhi game wahan Rebel." }
    /* , { title: "Game name", note: "What you do in it", link: "https://...", image: "images/game1.jpg" } */
  ],

  /* BIKE WORLD */
  bikes: [
    { title: "Bajaj Pulsar N160", note: "Meri ride. Naked street fighter, power aur swag ek saath." }
    /* , { title: "Ride name", note: "Details", date: "2026", image: "images/bike1.jpg" } */
  ],

  /* REELS on Bike World (Instagram reel ID = the part after /reel/ in the link) */
  reels: [
    { id: "DfZsK9AufAw", group: "Bike Reels" },
    { id: "DVYd5Rck3KW", group: "Bike Reels" },
    { id: "Dd3iZAlzeXB", group: "Car Reels" },
    { id: "DbdxR_MgsId", group: "Car Reels" },
    { id: "DdYhD-3zJWt", group: "Cars and Bikes" }
  ],

  /* PHOTOGRAPHY (profile photo is included; add your own real photos) */
  gallery: [
    { src: "profile.jpg", alt: "The Rebel Official profile photo" }
    /* , { src: "images/photo2.jpg", alt: "Describe the photo" } */
  ],

  /* MUSIC ZONE - Spotify: paste your Spotify playlist / artist / album link here.
     Example: "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M"
     Leave "" if not using Spotify. Put all your songs in ONE Spotify playlist to show them together. */
  spotifyLink: "",
  /* Several Spotify players: spotifyLinks: ["https://open.spotify.com/artist/...", "https://open.spotify.com/artist/..."], */
  spotifyLinks: ["https://open.spotify.com/artist/4YRxDV8wJFPHPTeXepOstw"],

  /* MUSIC ZONE: youtubeId and link are both optional */
  music: [
    { title: "12 Saal - Bilal Saeed", note: "Bilal Saeed ka famous gaana 12 Saal.", links: [ { label: "Spotify", url: "https://open.spotify.com/search/Bilal%20Saeed%2012%20Saal" }, { label: "YouTube Music", url: "https://music.youtube.com/search?q=Bilal+Saeed+12+Saal" } ] },
    { title: "Falak Shabir", note: "Falak Shabir ke songs.", links: [ { label: "Spotify", url: "https://open.spotify.com/search/Falak%20Shabir%20songs" }, { label: "YouTube Music", url: "https://music.youtube.com/search?q=Falak+Shabir+songs" } ] },
    { title: "Arijit Singh", note: "Arijit Singh ke famous songs (player upar).", links: [ { label: "Spotify", url: "https://open.spotify.com/search/Arijit%20Singh" }, { label: "YouTube Music", url: "https://music.youtube.com/search?q=Arijit+Singh" } ] },
    { title: "Pawan Singh", note: "Pawan Singh ke latest songs.", links: [ { label: "Spotify", url: "https://open.spotify.com/search/Pawan%20Singh%20latest%20songs" }, { label: "YouTube Music", url: "https://music.youtube.com/search?q=Pawan+Singh+latest+songs" } ] },
    { title: "Shubh", note: "Shubh ke songs.", links: [ { label: "Spotify", url: "https://open.spotify.com/search/Shubh" }, { label: "YouTube Music", url: "https://music.youtube.com/search?q=Shubh" } ] },
    { title: "Sidhu Moose Wala", note: "Sidhu Moose Wala ke songs.", links: [ { label: "Spotify", url: "https://open.spotify.com/search/Sidhu%20Moose%20Wala" }, { label: "YouTube Music", url: "https://music.youtube.com/search?q=Sidhu+Moose+Wala" } ] }
  ],

  /* QUOTES & ATTITUDE (these two are from your original site) */
  quotes: [
    { text: "Not made to follow." },
    { text: "Own your vibe." },
    { text: "Bheed mein nahi, history mein milunga." },
    { text: "Attitude meri pehchaan, swag meri style." },
    { text: "Game ho ya zindagi, level full rakho." },
    { text: "Rule follow nahi, rule banata hoon." }
    /* , { text: "Your own quote", by: "The Rebel Official" } */
  ],

  /* TRAVEL DIARY */
  travel: [
    /* { title: "Trip name", place: "Place", date: "Month Year", note: "Your story", image: "images/trip1.jpg" }, */
  ],

  /* Set to false to hide the yellow "Setup" hints once you are done. */
  showSetupHints: true
};
