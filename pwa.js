(function () {
  'use strict';

  var deferredPrompt = null;
  var installButton = document.getElementById('installApp');

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function (error) {
        console.warn('REBEL offline support unavailable', error);
      });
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
    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
      installButton.hidden = true;
    } else {
      installButton.hidden = false;
    }

    installButton.addEventListener('click', async function () {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        try {
          await deferredPrompt.userChoice;
        } catch (error) {
          // The browser controls the install prompt outcome.
        }
        deferredPrompt = null;
        return;
      }

      alert('Install REBEL OFFICIAL: Chrome menu (⋮) → Install app / Add to Home screen → Install. Open this website in Chrome on Android.');
    });
  }
})();
