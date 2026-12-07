(function () {
  'use strict';
  var scriptUrl = document.currentScript && document.currentScript.src;
  var baseUrl = scriptUrl ? new URL('.', scriptUrl) : new URL('.', location.href);
  var META = new URL('app-update.json', baseUrl).href;
  var DISMISSED = 'rebel-app-update-dismissed-v1:';
  var DOWNLOAD = new URL('download.html#android-mobile', baseUrl).href;
  var checked = false;
  function isNativeRebelApp() { return /REBELAndroidApp\//i.test(navigator.userAgent || ''); }
  function wasDismissed(code) { try { return localStorage.getItem(DISMISSED + code) === '1'; } catch (_) { return false; } }
  function rememberDismissal(code) { try { localStorage.setItem(DISMISSED + code, '1'); } catch (_) {} }
  function addStyles() {
    if (document.getElementById('rebel-web-update-style')) return;
    var style = document.createElement('style');
    style.id = 'rebel-web-update-style';
    style.textContent =
      '#rebel-web-update{position:fixed;inset:0;z-index:2147483600;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.82);backdrop-filter:blur(13px)}' +
      '.rebel-web-update-card{width:min(440px,100%);padding:28px 23px;text-align:center;color:#fff;background:linear-gradient(145deg,#241018,#090b10);border:1px solid #873443;border-radius:22px;box-shadow:0 25px 90px #000c;font-family:Manrope,Arial,sans-serif}' +
      '.rebel-web-update-kicker{font-size:10px;font-weight:900;letter-spacing:.24em;color:#ff7887}' +
      '.rebel-web-update-icon{display:grid;place-items:center;width:58px;height:58px;margin:20px auto 14px;border:1px solid #a63a4c;border-radius:18px;color:#ff5368;font-size:30px}' +
      '.rebel-web-update-card h2{margin:0;font-size:clamp(23px,6vw,32px);line-height:1.08;letter-spacing:-.04em}' +
      '.rebel-web-update-card p{margin:13px 0 20px;color:#c5bbc2;font-size:13px;line-height:1.7}' +
      '#rebel-web-update-now,#rebel-web-update-later{width:100%;min-height:48px;border-radius:9px;font-weight:900;letter-spacing:.1em;cursor:pointer}' +
      '#rebel-web-update-now{border:0;background:linear-gradient(110deg,#f12b40,#a20b1c);color:#fff}' +
      '#rebel-web-update-later{margin-top:9px;background:transparent;color:#aaa;border:1px solid #45313a}';
    document.head.appendChild(style);
  }
  function show(version, notes, code) {
    if (document.getElementById('rebel-web-update') || wasDismissed(code)) return;
    addStyles();
    var overlay = document.createElement('div');
    overlay.id = 'rebel-web-update';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'rebel-web-update-title');
    var card = document.createElement('section'); card.className = 'rebel-web-update-card';
    var kicker = document.createElement('div'); kicker.className = 'rebel-web-update-kicker'; kicker.textContent = 'THE REBEL OFFICIAL · APP UPDATE';
    var icon = document.createElement('div'); icon.className = 'rebel-web-update-icon'; icon.setAttribute('aria-hidden', 'true'); icon.textContent = '↻';
    var title = document.createElement('h2'); title.id = 'rebel-web-update-title'; title.textContent = 'A NEW REBEL VERSION IS HERE.';
    var message = document.createElement('p'); message.textContent = 'Android app v' + version + ' is available. ' + (notes || 'Get the latest REBEL experience.');
    var update = document.createElement('button'); update.type = 'button'; update.id = 'rebel-web-update-now'; update.textContent = 'UPDATE NOW';
    var later = document.createElement('button'); later.type = 'button'; later.id = 'rebel-web-update-later'; later.textContent = 'MAYBE LATER';
    update.addEventListener('click', function () { location.href = DOWNLOAD; });
    later.addEventListener('click', function () { rememberDismissal(code); overlay.remove(); });
    [kicker, icon, title, message, update, later].forEach(function (node) { card.appendChild(node); });
    overlay.appendChild(card); document.body.appendChild(overlay);
  }
  function check() {
    if (checked || isNativeRebelApp()) return;
    checked = true;
    fetch(META + '?ts=' + Date.now(), { cache: 'no-store', credentials: 'same-origin' })
      .then(function (response) { if (!response.ok) throw new Error('Update metadata unavailable'); return response.json(); })
      .then(function (data) {
        var code = Number(data.versionCode), version = String(data.versionName || '');
        var validApk = /^https:\/\/github\.com\/RebelBihta\/-rebel-official\/releases\/download\/app-v[^/]+\/REBEL-OFFICIAL\.apk$/.test(String(data.apkUrl || ''));
        if (!Number.isSafeInteger(code) || code < 1 || !version || !validApk || wasDismissed(code)) return;
        window.setTimeout(function () { show(version, String(data.releaseNotes || ''), code); }, 900);
      }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check, { once: true });
  else check();
})();
