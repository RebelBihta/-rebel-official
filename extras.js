(function () {
  'use strict';
  var C = window.SITE || {}, D = document;
  function h(t, a, k) { var e = D.createElement(t), x; for (x in a || {}) { if (x === 'text') e.textContent = a[x]; else e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { e.appendChild(c); }); return e; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  /* preloader */
  var pre = h('div', { id: 'pre', 'aria-hidden': 'true' }, [h('b', { text: 'REBEL' }), h('i')]);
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
