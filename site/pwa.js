'use strict';

const offlineStatus = document.getElementById('offline-status');

if (!window.isSecureContext || !('serviceWorker' in navigator)) {
  offlineStatus.textContent = 'Offline setup requires HTTPS and a browser that supports service workers.';
} else {
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
    .then(async registration => {
      function showStatus() {
        offlineStatus.textContent = registration.waiting
          ? 'Update ready. Finish your match, then close all Pongo! tabs and reopen.'
          : 'Ready for offline play on this browser.';
      }

      function watchUpdate() {
        const worker = registration.installing;
        if (worker) worker.addEventListener('statechange', () => {
          if (worker.state === 'installed' || worker.state === 'activated') showStatus();
          if (worker.state === 'redundant' && !registration.active) {
            offlineStatus.textContent = 'Offline setup failed. Reopen Pongo! while online to retry.';
          }
        });
      }

      registration.addEventListener('updatefound', watchUpdate);
      watchUpdate();
      await navigator.serviceWorker.ready;
      showStatus();
    })
    .catch(() => {
      offlineStatus.textContent = 'Offline setup failed. Reopen Pongo! while online to retry.';
    });
}
