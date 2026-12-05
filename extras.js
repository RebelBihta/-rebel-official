(function () {
  'use strict';
  var C = window.SITE || {}, D = document;
  function h(t, a, k) { var e = D.createElement(t), x; for (x in a || {}) { if (x === 'text') e.textContent = a[x]; else e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { e.appendChild(c); }); return e; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  /* preloader */
  var pre = h('div', { id: 'pre', 'aria-hidden': 'true' }, [h('img', { src: 'images/logo.png', alt: '', width: 180, height: 180 }), h('i')]);
  D.body.appendChild(pre);
  var hide = function () { pre.classList.add('off'); setTimeout(function () { pre.remove(); }, 600); };
  if (D.readyState === 'complete') hide(); else window.addEventListener('load', hide);
  setTimeout(hide, 3000);

  /* scroll progress bar */
  var bar = h('div', { id: 'prog' }); D.body.appendChild(bar);
  window.addEventListener('scroll', function () { var m = D.documentElement.scrollHeight - innerHeight; bar.style.width = (m > 0 ? scrollY / m * 100 : 0) + '%'; }, { passive: true });

  /* dark / light toggle */
  var root = D.documentElement, t = store('rebel_theme');
  if (t === 'light') root.setAttribute('data-theme', 'light');
  var fab = h('button', { 'class': 'fab', type: 'button', 'aria-label': 'Toggle dark or light mode', text: t === 'light' ? '\u263E' : '\u2600' });
  fab.onclick = function () { var l = root.getAttribute('data-theme') !== 'light'; if (l) root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme'); store('rebel_theme', l ? 'light' : 'dark'); fab.textContent = l ? '\u263E' : '\u2600'; };
  D.body.appendChild(fab);

  /* LIVE badge in header */
  var brand = D.querySelector('.brand');
  if (brand && /^https:\/\//.test(C.liveUrl || '')) brand.parentNode.insertBefore(h('a', { 'class': 'live', href: C.liveUrl, target: '_blank', rel: 'noopener noreferrer', text: 'LIVE' }), brand.nextSibling);

  /* subscribe popup (once per session, after 20s) */
  var yt = C.social && C.social.youtube;
  if (/^https:\/\//.test(yt || '') && !sessionStorageGet()) {
    setTimeout(function () {
      var pop = h('div', { id: 'subpop', role: 'dialog', 'aria-label': 'Subscribe' }, [
        h('button', { 'class': 'x', type: 'button', 'aria-label': 'Close', text: '\u00d7' }),
        h('p', { text: 'Gaming videos aur Shorts ke liye YouTube channel subscribe karo!' }),
        h('a', { 'class': 'btn primary', href: yt, target: '_blank', rel: 'noopener noreferrer', text: 'Subscribe', style: 'padding:9px 18px;font-size:14px' })]);
      pop.querySelector('.x').onclick = function () { pop.classList.remove('show'); };
      D.body.appendChild(pop); setTimeout(function () { pop.classList.add('show'); }, 50);
      try { sessionStorage.setItem('rebel_sub', '1'); } catch (e) {}
    }, 20000);
  }
  function sessionStorageGet() { try { return sessionStorage.getItem('rebel_sub'); } catch (e) { return null; } }

  /* quote of the day */
  var qs = D.getElementById('quotes');
  if (qs && (C.quotes || []).length) {
    var d = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5), qt = C.quotes[d % C.quotes.length];
    qs.parentNode.insertBefore(h('div', { 'class': 'qod' }, [h('small', { text: 'QUOTE OF THE DAY' }), h('p', { text: qt.text })]), qs);
  }

  /* contact form -> opens email app with message filled */
  var cf = D.getElementById('cform');
  if (cf) cf.onsubmit = function (e) {
    e.preventDefault();
    var f = cf.elements, n = D.getElementById('cnote');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(C.email || '')) { n.hidden = false; n.textContent = 'Email set nahi hai.'; return; }
    location.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent(f.topic.value + ' - ' + f.name.value) + '&body=' + encodeURIComponent('Name: ' + f.name.value + '\nContact: ' + f.contact.value + '\n\n' + f.message.value);
  };
})();
(function () {
  'use strict';
  var C = window.SITE || {}, D = document;
  function h(t, a, k) { var e = D.createElement(t), x; for (x in a || {}) { if (x === 'text') e.textContent = a[x]; else e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { e.appendChild(c); }); return e; }
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm) return;

  /* cursor glow (desktop) */
  var gl = h('div', { id: 'glow' }); D.body.appendChild(gl);
  addEventListener('mousemove', function (e) { gl.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; }, { passive: true });

  /* 3D tilt on cards (desktop) */
  D.addEventListener('mousemove', function (e) {
    var c = e.target.closest && e.target.closest('.cat,.card.item,.social'); if (!c) return;
    var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = 'perspective(700px) rotateY(' + x * 8 + 'deg) rotateX(' + -y * 8 + 'deg) translateY(-6px)';
  });
  D.addEventListener('mouseout', function (e) { var c = e.target.closest && e.target.closest('.cat,.card.item,.social'); if (c) c.style.transform = ''; });

  /* confetti-style emoji burst on button clicks */
  D.addEventListener('click', function (e) {
    if (!(e.target.closest && e.target.closest('.btn'))) return;
    var em = ['\u2728', '\uD83D\uDD25', '\uD83C\uDFAE', '\uD83C\uDFCD\uFE0F', '\uD83C\uDFB5'];
    for (var i = 0; i < 7; i++) {
      var p = h('span', { 'class': 'pop', text: em[i % em.length], style: 'left:' + e.clientX + 'px;top:' + e.clientY + 'px;--x:' + (Math.random() * 140 - 70) + 'px;--y:' + (Math.random() * -120 - 20) + 'px' });
      D.body.appendChild(p); setTimeout(function (n) { n.remove(); }.bind(null, p), 950);
    }
  });

  /* home page only: particles, ticker, live widgets */
  var hero = D.getElementById('home'); if (!hero) return;
  var lead = D.querySelector('.hero .lead');
  if (lead) {
    var tg = h('p', { 'class': 'tag', 'aria-label': 'Unbreakable. Unstoppable. Unapologetic.' }), txt = 'Unbreakable. Unstoppable. Unapologetic.', ti = 0;
    lead.parentNode.insertBefore(tg, lead.nextSibling);
    (function type() { tg.textContent = txt.slice(0, ti); ti++; if (ti <= txt.length) setTimeout(type, 70); else setTimeout(function () { ti = 0; type(); }, 3500); })();
  }
  var cv = h('canvas', { id: 'fx', 'aria-hidden': 'true' }); hero.insertBefore(cv, hero.firstChild);
  var cx = cv.getContext('2d'), W, H, ps = [], run = true;
  function size() { W = cv.width = hero.offsetWidth; H = cv.height = hero.offsetHeight; }
  size(); addEventListener('resize', size);
  for (var i = 0; i < 55; i++) ps.push({ x: Math.random() * 1500, y: Math.random() * 900, r: Math.random() * 2 + .6, v: Math.random() * .5 + .15, a: Math.random() * .6 + .2 });
  (function draw() {
    if (run) { cx.clearRect(0, 0, W, H); ps.forEach(function (p) { p.y -= p.v; p.x += Math.sin(p.y / 60) * .3; if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; } cx.fillStyle = 'rgba(225,29,42,' + p.a + ')'; cx.beginPath(); cx.arc(p.x % W, p.y, p.r, 0, 6.3); cx.fill(); }); }
    requestAnimationFrame(draw);
  })();
  D.addEventListener('visibilitychange', function () { run = !D.hidden; });

  var words = 'GAMING \u2022 GTA 5 \u2022 GOD OF WAR \u2022 UNCHARTED \u2022 PULSAR N160 \u2022 MUSIC \u2022 TRAVEL \u2022 NOT MADE TO FOLLOW \u2022 OWN YOUR VIBE \u2022 ';
  var tk = h('div', { 'class': 'tick', 'aria-hidden': 'true' }, [h('div', { text: words + words })]);
  hero.parentNode.insertBefore(tk, hero.nextSibling);

  /* live widgets: greeting + clock, real counts, tap challenge */
  var clock = h('span', { 'class': 'big' }), greet = h('small'), best = parseInt((function () { try { return localStorage.getItem('rebel_tap'); } catch (e) { return 0; } })(), 10) || 0;
  function tick() { var d = new Date(), H = d.getHours(); greet.textContent = H < 5 ? 'Night owl mode on' : H < 12 ? 'Good morning, gamer' : H < 17 ? 'Good afternoon, rebel' : H < 21 ? 'Good evening, rider' : 'Late night gaming time'; clock.textContent = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }); }
  tick(); setInterval(tick, 1000);
  var stats = [[(C.games || []).length, 'Games'], [(C.reels || []).length, 'Reels'], [(C.music || []).length, 'Music picks']].filter(function (s) { return s[0] > 0; });
  var sw = h('div', { 'class': 'card' }, [h('small', { text: 'ON THIS SITE' })]);
  stats.forEach(function (s) { var n = h('span', { 'class': 'big', text: '0' }); n.setAttribute('data-to', s[0]); sw.appendChild(n); sw.appendChild(h('small', { text: s[1] })); });
  var tb = h('button', { id: 'tapb', type: 'button', 'class': 'btn primary', text: 'Tap Challenge: START' }), sc = h('span', { 'class': 'big', text: best ? 'Best: ' + best : '10 sec' });
  var taps = 0, on = false;
  tb.onclick = function () {
    if (!on) { on = true; taps = 0; tb.textContent = 'TAP TAP TAP!'; var t0 = Date.now(), iv = setInterval(function () { var l = 10 - (Date.now() - t0) / 1000; sc.textContent = taps + ' taps | ' + Math.max(0, l).toFixed(1) + 's'; if (l <= 0) { clearInterval(iv); on = false; tb.textContent = 'Play again'; if (taps > best) { best = taps; try { localStorage.setItem('rebel_tap', best); } catch (e) {} } sc.textContent = taps + ' taps (Best: ' + best + ')'; } }, 100); }
    else taps++;
  };
  var sec = h('section', {}, [h('div', { 'class': 'wrap rv' }, [h('h2', { text: 'Rebel Zone' }), h('p', { 'class': 'sub', text: 'Live widgets. Beat your own best score!' }),
    h('div', { 'class': 'lw' }, [h('div', { 'class': 'card' }, [h('small', { text: 'YOUR LOCAL TIME' }), clock, greet]), sw, h('div', { 'class': 'card' }, [h('small', { text: 'GAMER REFLEX TEST' }), sc, tb])])])]);
  tk.parentNode.insertBefore(sec, tk.nextSibling);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; io.unobserve(e.target); sec.querySelector('.rv').classList.add('in'); [].forEach.call(sec.querySelectorAll('[data-to]'), function (n) { var to = +n.getAttribute('data-to'), k = 0; var iv = setInterval(function () { k++; n.textContent = k; if (k >= to) clearInterval(iv); }, 120); }); }); }, { threshold: .2 });
    io.observe(sec);
  } else { sec.querySelector('.rv').classList.add('in'); [].forEach.call(sec.querySelectorAll('[data-to]'), function (n) { n.textContent = n.getAttribute('data-to'); }); }
})();

(function () {
  var C = window.SITE || {};
  if (/^[0-9a-f-]{36}$/i.test(C.counterDevId || '')) {
    var s = document.createElement('script');
    s.src = 'https://cdn.counter.dev/script.js'; s.async = true;
    s.setAttribute('data-id', C.counterDevId);
    s.setAttribute('data-utcoffset', String(C.counterDevUtcOffset || '0'));
    document.head.appendChild(s);
  }
})();
