(function () {
  'use strict';
  var C = window.SITE || {}, D = document;
  /* Android APK update notices are handled inside the native app, not on the website. */
  /* Use repository-root URLs so shared assets also resolve from nested pages. */
  function hasAsset(selector) { return !!D.querySelector(selector); }
  if (!hasAsset('script[src*="rebel-browser-bridge.js"]')) {
    var browserBridge = D.createElement('script');
    browserBridge.id = 'rebel-browser-bridge';
    browserBridge.src = '/-rebel-official/rebel-browser-bridge.js?v=2';
    browserBridge.defer = true;
    D.head.appendChild(browserBridge);
  }
  if (!hasAsset('link[href*="device-optimization.css"]')) {
    var deviceCss = D.createElement('link');
    deviceCss.id = 'rebel-device-styles';
    deviceCss.rel = 'stylesheet';
    deviceCss.href = '/-rebel-official/device-optimization.css?v=2';
    D.head.appendChild(deviceCss);
  }
  if (!hasAsset('link[href*="rebel-v16-premium.css"]')) {
    var premiumCss = D.createElement('link');
    premiumCss.id = 'rebel-v16-premium-styles';
    premiumCss.rel = 'stylesheet';
    premiumCss.href = '/-rebel-official/rebel-v16-premium.css?v=1';
    D.head.appendChild(premiumCss);
  }
  if (!hasAsset('script[src*="device-optimization.js"]')) {
    var deviceJs = D.createElement('script');
    deviceJs.id = 'rebel-device-script';
    deviceJs.src = '/-rebel-official/device-optimization.js?v=3';
    deviceJs.defer = true;
    D.head.appendChild(deviceJs);
  }
  /* Some pages include Theme Studio explicitly. Wait until parsing finishes before
     adding a fallback, preventing a second Theme Studio instance on those pages. */
  function ensureThemeAssets() {
    if (!hasAsset('link[href*="rebel-ui-v21.css"]')) {
      var uiCss = D.createElement('link');
      uiCss.id = 'rebel-ui-v21-styles';
      uiCss.rel = 'stylesheet';
      uiCss.href = '/-rebel-official/rebel-ui-v21.css?v=1';
      D.head.appendChild(uiCss);
    }
    if (!hasAsset('link[href*="theme-studio.css"]')) {
      var themeCss = D.createElement('link');
      themeCss.id = 'rebel-theme-styles';
      themeCss.rel = 'stylesheet';
      themeCss.href = '/-rebel-official/theme-studio.css?v=9';
      D.head.appendChild(themeCss);
    }
    if (!hasAsset('script[src*="theme-studio.js"]')) {
      var themeJs = D.createElement('script');
      themeJs.id = 'rebel-theme-script';
      themeJs.src = '/-rebel-official/theme-studio.js?v=10';
      themeJs.defer = true;
      D.head.appendChild(themeJs);
    }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', ensureThemeAssets, { once: true });
  else ensureThemeAssets();
  D.documentElement.classList.add('js');
  if (C.showSetupHints === false) D.documentElement.classList.add('nohints');
  function q(s) { return D.querySelector(s); }
  function qa(s) { return [].slice.call(D.querySelectorAll(s)); }
  function h(tag, attrs, kids) {
    var e = D.createElement(tag), k;
    for (k in attrs || {}) { if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { e.appendChild(c); });
    return e;
  }
  function hint(t) { return h('span', { 'class': 'hint', text: t }); }
  function safeUrl(u) { return typeof u === 'string' && /^https:\/\//.test(u); }
  function imgOk(p) { return typeof p === 'string' && /^[\w\-.\/]+\.(jpe?g|png|webp|gif|avif)$/i.test(p) && p.indexOf('..') < 0; }
  var YT = /^[A-Za-z0-9_-]{11}$/;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- shared: year, social links, menu, scroll ---- */
  qa('.yr').forEach(function (e) { e.textContent = new Date().getFullYear(); });
  qa('[data-link]').forEach(function (a) {
    var u = C.social && C.social[a.getAttribute('data-link')];
    if (safeUrl(u)) a.href = u;
  });
  var menu = q('#menu'), links = q('#links'), topBtn = q('#top');
  menu.onclick = function () { menu.setAttribute('aria-expanded', links.classList.toggle('open')); };
  links.onclick = function (e) { if (e.target.tagName === 'A') links.classList.remove('open'); };
  window.addEventListener('scroll', function () { topBtn.classList.toggle('show', window.scrollY > 600); }, { passive: true });
  topBtn.onclick = function () { window.scrollTo({ top: 0 }); };
  var rv = qa('.rv');
  if ('IntersectionObserver' in window && !calm) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });
  if (q('#role') && !calm) {
    var roles = ['Gaming Creator', 'Music Lover', 'Visual Storyteller'], ri = 0;
    setInterval(function () { ri = (ri + 1) % roles.length; q('#role').textContent = roles[ri]; }, 2800);
  }

  /* ---- YouTube click-to-load ---- */
  function video(id, title) {
    var box = h('div', { 'class': 'ratio' });
    var btn = h('button', { type: 'button', 'class': 'vid', 'aria-label': 'Play video: ' + title }, [
      h('img', { src: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg', alt: 'Thumbnail: ' + title, loading: 'lazy', width: 480, height: 360 }),
      h('span', { 'class': 'play', 'aria-hidden': 'true', text: '\u25B6' })]);
    btn.onclick = function () {
      box.replaceChild(h('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0', title: title, allow: 'autoplay; encrypted-media; picture-in-picture', allowfullscreen: '', referrerpolicy: 'strict-origin-when-cross-origin' }), btn);
    };
    box.appendChild(btn);
    return box;
  }

  /* ---- generic card list (games, bikes, music, travel) ---- */
  function cards(sel, list, empty, setup) {
    var el = q(sel); if (!el) return;
    list = (list || []).filter(function (x) { return x && x.title; });
    if (!list.length) { el.appendChild(h('div', { 'class': 'empty' }, [h('b', { text: empty }), hint(setup)])); return; }
    var g = h('div', { 'class': 'grid3' });
    list.forEach(function (x) {
      var k = [];
      if (YT.test(x.youtubeId || '')) k.push(video(x.youtubeId, x.title));
      else if (imgOk(x.image)) k.push(h('img', { src: x.image, alt: x.title, loading: 'lazy', width: 400, height: 200 }));
      k.push(h('h3', { text: x.title }));
      var meta = [x.place, x.date].filter(Boolean).join(' | ');
      if (meta) k.push(h('p', { 'class': 'meta', text: meta }));
      if (x.note) k.push(h('p', { text: x.note }));
      if (safeUrl(x.link)) k.push(h('a', { 'class': 'btn ghost', href: x.link, target: '_blank', rel: 'noopener noreferrer', text: 'Open', style: 'margin-top:14px;padding:8px 16px' }));
      if (x.links && x.links.length) {
        var row = h('div', { 'class': 'row', style: 'margin-top:14px' });
        x.links.forEach(function (l) { if (l && safeUrl(l.url)) row.appendChild(h('a', { 'class': 'btn ghost', href: l.url, target: '_blank', rel: 'noopener noreferrer', text: l.label || 'Open', style: 'padding:8px 16px' })); });
        k.push(row);
      }
      g.appendChild(h('div', { 'class': 'card item' }, k));
    });
    el.appendChild(g);
  }
  cards('#games', C.games, 'Game showcase coming soon.', 'Setup: add games in config.js.');
  cards('#bikes', C.bikes, 'Bike World is coming soon.', 'Setup: add bikes and rides in bikes in config.js.');
  var sp = q('#spotify');
  if (sp) {
    var sl = [].concat(C.spotifyLinks || [], C.spotifyLink || []);
    sl.forEach(function (lnk) {
      var sm = /^https:\/\/open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|artist|album|track|show)\/([A-Za-z0-9]{10,30})/.exec(String(lnk || ''));
      if (!sm) return;
      sp.appendChild(h('iframe', { src: 'https://open.spotify.com/embed/' + sm[1] + '/' + sm[2], title: 'Spotify player', width: '100%', height: sm[1] === 'track' ? 152 : 352, loading: 'lazy', allow: 'encrypted-media; fullscreen; picture-in-picture', style: 'border:0;border-radius:12px;margin-bottom:24px' }));
    });
  }
  var hasSp = sp && sp.children.length;
  if (!(hasSp && !(C.music || []).length)) cards('#music', C.music, 'Music is coming soon.', 'Setup: add a Spotify link (spotifyLink) or songs in music in config.js.');
  cards('#travel', C.travel, 'Travel stories are coming soon.', 'Setup: add trips in travel in config.js.');

  /* ---- YouTube section (Gaming page) ---- */
  var latest = q('#latest');
  if (latest) {
    if (YT.test(C.latestVideoId || '')) latest.appendChild(video(C.latestVideoId, 'Latest video from The Rebel Official'));
    else latest.appendChild(h('div', { 'class': 'empty' }, [h('b', { text: 'Latest video coming soon.' }), hint('Setup: put a YouTube video ID in latestVideoId in config.js.')]));
    /* Auto-updating channel feeds: UULF = long videos, UUSH = Shorts (from channel ID) */
    var cid = String(C.youtubeChannelId || '');
    if (/^UC[A-Za-z0-9_-]{22}$/.test(cid)) {
      var feed = function (sel, prefix, title, cls) {
        var box = q(sel); if (!box) return;
        box.appendChild(h('div', { 'class': 'ratio ' + cls }, [h('iframe', { src: 'https://www.youtube-nocookie.com/embed/videoseries?list=' + prefix + cid.slice(2), title: title, loading: 'lazy', allow: 'encrypted-media; picture-in-picture; fullscreen', allowfullscreen: '', referrerpolicy: 'strict-origin-when-cross-origin' })]));
        box.appendChild(h('p', { 'class': 'meta', text: 'Updates automatically when you upload on YouTube.' }));
      };
      latest.innerHTML = '';
      feed('#chvideos', 'UULF', 'Latest videos from The Rebel Official', 'wide');
      feed('#chshorts', 'UUSH', 'Shorts from The Rebel Official', 'tall');
    }
    var vl = q('#vlist');
    (C.videos || []).forEach(function (v) {
      if (!v || !YT.test(v.id || '')) return;
      var t = v.title || 'Video';
      vl.appendChild(h('div', {}, [video(v.id, t), h('p', { text: t })]));
    });
    if (!vl.children.length) vl.style.display = 'none';
  }

  /* ---- Instagram reels (Bike World) ---- */
  var rl = q('#reels');
  if (rl) {
    var groups = {}, order = [];
    (C.reels || []).forEach(function (r) {
      if (!r || !/^[A-Za-z0-9_-]{6,20}$/.test(r.id || '')) return;
      var gname = r.group || 'Reels';
      if (!groups[gname]) { groups[gname] = []; order.push(gname); }
      groups[gname].push(r.id);
    });
    order.forEach(function (gname) {
      rl.appendChild(h('h2', { text: gname, style: 'margin-top:50px' }));
      var grid = h('div', { 'class': 'reels' });
      groups[gname].forEach(function (id) {
        grid.appendChild(h('div', { 'class': 'reel' }, [
          h('iframe', { src: 'https://www.instagram.com/reel/' + id + '/embed', title: gname + ' on Instagram', loading: 'lazy', scrolling: 'no', allowfullscreen: '' }),
          h('a', { 'class': 'btn ghost', href: 'https://www.instagram.com/reel/' + id + '/', target: '_blank', rel: 'noopener noreferrer', text: 'Watch on Instagram', style: 'margin-top:10px;padding:8px 16px' })
        ]));
      });
      rl.appendChild(grid);
    });
  }

  /* ---- Quotes ---- */
  var qs = q('#quotes');
  if (qs) (C.quotes || []).forEach(function (x) {
    if (!x || !x.text) return;
    var b = h('blockquote', { 'class': 'quote' }, [h('span', { text: x.text })]);
    if (x.by) b.appendChild(h('cite', { text: x.by }));
    qs.appendChild(b);
  });

  /* ---- Photography + lightbox ---- */
  var gal = q('#gal');
  if (gal) {
    var items = (C.gallery || []).filter(function (p) { return p && imgOk(p.src); }), lb = q('#lb'), idx = 0;
    var show = function (i) {
      idx = (i + items.length) % items.length;
      q('#lbimg').src = items[idx].src; q('#lbimg').alt = items[idx].alt || 'Gallery photo';
      q('#lbc').textContent = (idx + 1) + ' / ' + items.length;
    };
    var close = function () { if (lb.close) lb.close(); else lb.removeAttribute('open'); };
    items.forEach(function (p, i) {
      var b = h('button', { type: 'button', 'aria-label': 'View photo ' + (i + 1) + ': ' + (p.alt || '') }, [h('img', { src: p.src, alt: p.alt || 'Gallery photo', loading: 'lazy', width: 400, height: 500 })]);
      b.onclick = function () { show(i); if (lb.showModal) lb.showModal(); else lb.setAttribute('open', ''); };
      gal.appendChild(b);
    });
    if (items.length > 1) q('#galhint').style.display = 'none'; else q('#lbp').hidden = q('#lbn').hidden = true;
    q('#lbp').onclick = function () { show(idx - 1); };
    q('#lbn').onclick = function () { show(idx + 1); };
    q('#lbx').onclick = close;
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    D.addEventListener('keydown', function (e) {
      if (!lb.hasAttribute('open') || items.length < 2) return;
      if (e.key === 'ArrowLeft') show(idx - 1); else if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* ---- Share (Social Hub) ---- */
  if (q('#shCopy')) {
    var url = location.href.split('#')[0].replace(/[^\/]*$/, ''), msg = q('#shMsg');
    q('#shWa').href = 'https://wa.me/?text=' + encodeURIComponent('The Rebel Official: ' + url);
    q('#shFb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
    if (navigator.share) { q('#shNative').hidden = false; q('#shNative').onclick = function () { navigator.share({ title: 'The Rebel Official', url: url }).catch(function () {}); }; }
    q('#shCopy').onclick = function () {
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { msg.textContent = 'Link copied.'; }, function () { msg.textContent = 'Copy failed. Use the address bar.'; });
      else msg.textContent = 'Copy the link from your address bar.';
    };
  }

  /* ---- Contact ---- */
  if (q('#wa')) {
    var note = q('#cnote');
    var setup = function (t) { note.hidden = false; note.textContent = t; };
    q('#wa').onclick = function () {
      var n = String(C.whatsappNumber || '').replace(/\D/g, ''), t = q('#topic').value;
      if (n.length >= 8 && n.length <= 15) window.open('https://wa.me/' + n + '?text=' + encodeURIComponent((C.whatsappMessage || '') + ' Topic: ' + t), '_blank', 'noopener');
      else setup('Setup needed: open config.js and set whatsappNumber (country code + number, digits only).');
    };
    var mail = q('#mail');
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(C.email || '')) mail.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent('Website enquiry');
    else mail.onclick = function (e) { e.preventDefault(); setup('Setup needed: open config.js and set email to your real address.'); };

    var stats = q('#stats'), n = 0;
    try { n = (parseInt(localStorage.getItem('rebel_visits'), 10) || 0) + 1; localStorage.setItem('rebel_visits', n); } catch (e) { n = 0; }
    if (n) stats.appendChild(h('span', { text: 'Your visits on this device: ' + n + ' (not a global count)' }));
    var code = String(C.goatcounterCode || '');
    if (/^[a-z0-9-]+$/i.test(code)) {
      var line = h('span', { text: 'Total page views (all visitors): loading...' });
      stats.appendChild(line);
      fetch('https://' + code + '.goatcounter.com/counter/TOTAL.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (d) { line.textContent = 'Total page views (all visitors): ' + d.count; })
        .catch(function () { line.textContent = 'Global count unavailable. Enable the public counter in GoatCounter settings.'; });
    } else stats.appendChild(hint('Setup: add goatcounterCode in config.js for a real global count.'));
  }
  /* GoatCounter tracking runs on every page when configured */
  if (/^[a-z0-9-]+$/i.test(String(C.goatcounterCode || ''))) {
    D.head.appendChild(h('script', { async: '', src: 'https://gc.zgo.at/count.js', 'data-goatcounter': 'https://' + C.goatcounterCode + '.goatcounter.com/count' }));
  }
})();
