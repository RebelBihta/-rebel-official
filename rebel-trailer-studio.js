/* REBEL TRAILER STUDIO v2 — curated poster discovery and official trailer routing */
(function () {
  'use strict';
  let items = [
    {title:'Dune: Part Two',kind:'SCI-FI',year:'2024',copy:'The desert calls. Return to Arrakis.',poster:'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',query:'Dune Part Two official trailer Warner Bros'},
    {title:'Deadpool & Wolverine',kind:'ACTION',year:'2024',copy:'Maximum chaos. Maximum attitude.',poster:'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg',query:'Deadpool and Wolverine official trailer Marvel'},
    {title:'Solo Leveling',kind:'ANIME',year:'2024',copy:'The hunter who rises above all.',poster:'https://image.tmdb.org/t/p/w500/geCRueV3ElhRTr0xtjuEWJt6dJ1.jpg',query:'Solo Leveling official anime trailer Aniplex'},
    {title:'Demon Slayer',kind:'ANIME',year:'2024',copy:'A breathtaking journey of swords and courage.',poster:'https://image.tmdb.org/t/p/w500/xUfRZu2mi8jH6SzQEJGP6awsKxL.jpg',query:'Demon Slayer official trailer Aniplex'},
    {title:'Avatar: The Way of Water',kind:'SCI-FI',year:'2022',copy:'Return to the world of Pandora.',poster:'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',query:'Avatar The Way of Water official trailer 20th Century Studios'},
    {title:'Stranger Things',kind:'SERIES',year:'2025',copy:'A mystery that pulls you into the unknown.',poster:'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',query:'Stranger Things official trailer Netflix'},
    {title:'John Wick: Chapter 4',kind:'ACTION',year:'2023',copy:'One man. One impossible path.',poster:'https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQs8xS3iZ.jpg',query:'John Wick Chapter 4 official trailer Lionsgate'},
    {title:'Jujutsu Kaisen',kind:'ANIME',year:'2023',copy:'Curses, battles and supernatural power.',poster:'https://image.tmdb.org/t/p/w500/h8Vw3n2g2X3sPq9a4Z6WzM4Y7cQ.jpg',query:'Jujutsu Kaisen official trailer TOHO animation'},
    {title:'Oppenheimer',kind:'DRAMA',year:'2023',copy:'The story behind a world-changing moment.',poster:'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJ9pMsa8f8e6x.jpg',query:'Oppenheimer official trailer Universal Pictures'},
    {title:'The Batman',kind:'ACTION',year:'2022',copy:'Unmask the truth in Gotham City.',poster:'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',query:'The Batman official trailer Warner Bros'},
    {title:'Wednesday',kind:'SERIES',year:'2022',copy:'Dark humour. Stranger mysteries.',poster:'https://image.tmdb.org/t/p/w500/jeGtaMwGxPmQN5xM4ClnwPQcNQz.jpg',query:'Wednesday official trailer Netflix'},
    {title:'Spider-Man: Across the Spider-Verse',kind:'ANIMATION',year:'2023',copy:'Miles Morales swings beyond every universe.',poster:'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',query:'Spider Man Across the Spider Verse official trailer Sony Pictures'}
  ];
  const old = document.querySelector('.grid');
  if (!old) return;
  const style = document.createElement('style');
  style.textContent = `
    .rebel-trailer-tools{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0}
    .rebel-filter{border:1px solid var(--rebel-border,#34465d);background:var(--rebel-surface,#101a29);color:var(--rebel-text,#cbd5e1);padding:9px 13px;border-radius:30px;font-size:10px;font-weight:800;letter-spacing:.08em;cursor:pointer}
    .rebel-filter[aria-pressed=true]{background:var(--rebel-accent,#e50914);border-color:var(--rebel-accent,#e50914);color:#fff}
    .rebel-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
    .rebel-poster{position:relative;min-height:330px;overflow:hidden;border:1px solid var(--rebel-border,#2c4059);border-radius:12px;background:var(--rebel-surface,#121c2a);isolation:isolate;transition:transform .25s,border-color .25s}
    .rebel-poster:hover,.rebel-poster:focus-within{transform:translateY(-6px) scale(1.012);border-color:var(--rebel-accent,#f34a59)}
    .rebel-poster img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform .5s}
    .rebel-poster:hover img{transform:scale(1.06)}
    .rebel-poster:after{content:"";position:absolute;inset:20% 0 0;background:linear-gradient(transparent,#080b12 85%);z-index:-1}
    .rebel-poster.poster-missing:before{content:"REBEL CINEMA";position:absolute;inset:18px auto auto 16px;color:var(--rebel-accent-2,#ff8993);font-size:10px;font-weight:900;letter-spacing:.2em}
    .rebel-poster-copy{position:absolute;inset:auto 0 0;padding:15px}
    .rebel-poster small{font-size:9px;letter-spacing:.15em;color:var(--rebel-accent-2,#ff8993);font-weight:900}
    .rebel-poster h3{font-size:19px;margin:7px 0 5px}
    .rebel-poster p{font-size:10px;color:var(--rebel-muted,#c1cbd8);line-height:1.45;margin:0 0 12px}
    .rebel-poster .play{min-height:35px;padding:0 13px;background:var(--rebel-accent,#e50914);color:#fff;border:0;cursor:pointer}
    .rebel-poster .play:focus-visible,.rebel-filter:focus-visible{outline:3px solid var(--rebel-accent-2,#fff);outline-offset:3px}
    .rebel-empty{grid-column:1/-1;padding:30px;text-align:center;color:var(--rebel-muted,#aab3c1);border:1px dashed var(--rebel-border,#34465d);border-radius:10px}
    @media(max-width:800px){.rebel-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.rebel-poster{min-height:300px}}
    @media(max-width:560px){.rebel-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.rebel-poster{min-height:265px}.rebel-poster-copy{padding:11px}.rebel-poster h3{font-size:16px}}
    @media(max-width:360px){.rebel-grid{grid-template-columns:1fr}.rebel-poster{min-height:350px}}
    @media(prefers-reduced-motion:reduce){.rebel-poster,.rebel-poster img{transition:none}}
  `;
  document.head.appendChild(style);
  const tools = document.createElement('div');
  tools.className = 'rebel-trailer-tools';
  tools.setAttribute('aria-label', 'Filter trailers by category');
  const grid = document.createElement('div');
  grid.className = 'rebel-grid';
  grid.setAttribute('aria-live', 'polite');
  old.replaceWith(tools, grid);
  const categories = ['ALL','ACTION','SCI-FI','SERIES','ANIME','DRAMA','ANIMATION'];
  let active = 'ALL';
  const searchInput = document.getElementById('query');
  const initialQuery = new URLSearchParams(location.search).get('q');
  if (searchInput && initialQuery) searchInput.value = initialQuery.slice(0, 120);
  function openTrailer(query) {
    const target = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query);
    if (window.REBEL && typeof window.REBEL.openInBrowser === 'function') {
      window.REBEL.openInBrowser(target);
      return;
    }
    const browserPath = 'rebel-browser.html?url=' + encodeURIComponent(target);
    if (location.protocol === 'https:' && !location.pathname.endsWith('/rebel-browser.html')) {
      location.href = browserPath;
      return;
    }
    window.open(target, '_blank', 'noopener,noreferrer');
  }
  function render() {
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const filtered = items.filter(x => (active === 'ALL' || x.kind === active) && (!q || (x.title+' '+x.kind+' '+x.copy+' '+x.year).toLowerCase().includes(q)));
    grid.replaceChildren();
    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'rebel-empty';
      empty.textContent = 'No matching trailers. Try another title or category.';
      grid.appendChild(empty);
      return;
    }
    filtered.forEach(x => {
      const card = document.createElement('article');
      card.className = 'rebel-poster';
      const img = document.createElement('img');
      img.src = x.poster;
      img.alt = x.title + ' poster';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.onerror = function () { this.remove(); card.classList.add('poster-missing'); };
      const copy = document.createElement('div');
      copy.className = 'rebel-poster-copy';
      const meta = document.createElement('small');
      meta.textContent = x.kind + '  ·  ' + x.year;
      const title = document.createElement('h3');
      title.textContent = x.title;
      const desc = document.createElement('p');
      desc.textContent = x.copy;
      const btn = document.createElement('button');
      btn.className = 'play';
      btn.type = 'button';
      btn.textContent = '▶  OFFICIAL TRAILER';
      btn.addEventListener('click', () => openTrailer(x.query));
      copy.append(meta, title, desc, btn);
      card.append(img, copy);
      grid.appendChild(card);
    });
  }
  categories.forEach((name, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'rebel-filter';
    b.textContent = name;
    b.setAttribute('aria-pressed', String(i === 0));
    b.addEventListener('click', () => {
      active = name;
      tools.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      render();
    });
    tools.appendChild(b);
  });
  if (searchInput) searchInput.addEventListener('input', render);
  const form = document.getElementById('search');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const q = searchInput ? searchInput.value.trim() : '';
    if (q) openTrailer(q + ' official trailer');
  });
  render();
  const status = document.querySelector('.kicker');
  if (status) status.textContent = 'REBEL CINEMA  ·  REMOTE CURATED CATALOGUE';

  fetch('content/featured-posters.json', { cache: 'no-store' })
    .then(response => { if (!response.ok) throw new Error('Featured catalogue unavailable'); return response.json(); })
    .then(data => {
      if (!data || data.schema !== 'rebel-featured-catalogue-v1' || !Array.isArray(data.items)) return;
      const remote = data.items.slice(0, 16).map(item => ({
        title: String(item.title || '').trim(),
        kind: String(item.category || 'FEATURED').trim().toUpperCase(),
        year: String(item.year || '').trim(),
        copy: String(item.subtitle || '').trim(),
        poster: String(item.posterUrl || '').trim(),
        query: String(item.trailerQuery || item.title || '').trim()
      })).filter(item => item.title && item.title.length <= 70 &&
        /^https:\/\//i.test(item.poster) && item.query && item.query.length <= 120 &&
        categories.includes(item.kind));
      if (!remote.length) return;
      items = remote;
      render();
      if (status) status.textContent = 'REBEL CINEMA  ·  CATALOGUE UPDATED ' + String(data.updatedAt || '').slice(0, 10);
    })
    .catch(() => {
      if (status) status.textContent = 'REBEL CINEMA  ·  CURATED OFFLINE PICKS';
    });
})();