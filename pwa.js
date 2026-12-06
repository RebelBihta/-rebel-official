(function () {
  'use strict';
  var deferredPrompt = null;
  var installButton = document.getElementById('installApp');
  var registration = null;
  var updatePromptShown = false;
  var reloading = false;

  function isInstalledApp() {
    return window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
  }

  function showUpdatePrompt() {
    if (!isInstalledApp() || updatePromptShown || !registration || !registration.waiting) return;
    updatePromptShown = true;

    var overlay = document.createElement('div');
    overlay.id = 'rebel-app-update-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'rebel-update-title');
    overlay.innerHTML = '<section class="rebel-update-card">' +
      '<div class="rebel-update-kicker">THE REBEL OFFICIAL</div>' +
      '<div class="rebel-update-icon" aria-hidden="true">↻</div>' +
      '<h2 id="rebel-update-title">A NEW EXPERIENCE IS READY.</h2>' +
      '<p>REBEL has an update with the latest improvements. Refresh the app to start using it.</p>' +
      '<button type="button" id="rebel-update-now">UPDATE NOW</button>' +
      '<button type="button" id="rebel-update-later">LATER</button>' +
      '</section>';
    document.body.appendChild(overlay);

    document.getElementById('rebel-update-now').addEventListener('click', function () {
      var button = this;
      button.disabled = true;
      button.textContent = 'UPDATING…';
      if (registration.waiting) registration.waiting.postMessage({ type: 'SKIP_WAITING' });
    });
    document.getElementById('rebel-update-later').addEventListener('click', function () {
      overlay.remove();
      updatePromptShown = false;
    });
  }

  function addUpdateStyles() {
    if (document.getElementById('rebel-update-styles')) return;
    var style = document.createElement('style');
    style.id = 'rebel-update-styles';
    style.textContent = '#rebel-app-update-overlay{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:22px;background:rgba(0,0,0,.82);backdrop-filter:blur(12px)}' +
      '.rebel-update-card{width:min(440px,100%);padding:30px 24px;text-align:center;color:#fff;background:linear-gradient(145deg,#211018,#090b10);border:1px solid #873443;border-radius:22px;box-shadow:0 25px 90px #000c;font-family:Manrope,Arial,sans-serif}' +
      '.rebel-update-kicker{font-size:10px;font-weight:900;letter-spacing:.24em;color:#ff7887}' +
      '.rebel-update-icon{display:grid;place-items:center;width:58px;height:58px;margin:22px auto 14px;border:1px solid #a63a4c;border-radius:18px;color:#ff5368;font-size:32px}' +
      '.rebel-update-card h2{margin:0;font-size:clamp(24px,6vw,34px);line-height:1.05;letter-spacing:-.04em}' +
      '.rebel-update-card p{margin:14px 0 22px;color:#c5bbc2;font-size:13px;line-height:1.7}' +
      '#rebel-update-now,#rebel-update-later{width:100%;min-height:48px;border:0;border-radius:9px;font-weight:900;letter-spacing:.1em;cursor:pointer}' +
      '#rebel-update-now{background:linear-gradient(110deg,#f12b40,#a20b1c);color:#fff}' +
      '#rebel-update-now:disabled{opacity:.7}#rebel-update-later{margin-top:9px;background:transparent;color:#aaa;border:1px solid #45313a}';
    document.head.appendChild(style);
  }

  function watchRegistration(reg) {
    registration = reg;
    if (reg.waiting && navigator.serviceWorker.controller) showUpdatePrompt();
    reg.addEventListener('updatefound', function () {
      var worker = reg.installing;
      if (!worker) return;
      worker.addEventListener('statechange', function () {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) showUpdatePrompt();
      });
    });
    reg.update().catch(function () {});
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      addUpdateStyles();
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then(watchRegistration)
        .catch(function (error) { console.warn('REBEL offline support unavailable', error); });
    });
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (reloading) return;
      reloading = true;
      window.location.reload();
    });
  }

  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    deferredPrompt = event;
    if (installButton) {
      installButton.hidden = false;
      installButton.textContent = 'INSTALL REBEL APP';
    }
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    if (installButton) installButton.hidden = true;
  });

  if (installButton) {
    if (isInstalledApp()) installButton.hidden = true;
    else installButton.hidden = false;

    installButton.addEventListener('click', async function () {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        try { await deferredPrompt.userChoice; } catch (error) {}
        deferredPrompt = null;
        return;
      }
      alert('Install REBEL OFFICIAL: Chrome menu (⋮) → Install app / Add to Home screen → Install. Open this website in Chrome on Android.');
    });
  }
})();
