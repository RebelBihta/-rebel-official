/* REBEL MOVIE PLAYER UX — Phase 2
 * Adds persistent playback preferences, mobile-friendly speed/volume controls,
 * keyboard shortcuts and clearer native-player error feedback.
 * Does not source, proxy, or unlock third-party media.
 */
(function () {
  'use strict';
  const video = document.getElementById('rmNativeVideo');
  const modal = document.getElementById('rmModal');
  const tools = document.querySelector('.rm-player-tools');
  const status = document.getElementById('rmSourceStatus');
  if (!video || !modal || !tools) return;

  const STORE = { rate: 'rebel-player-rate-v1', volume: 'rebel-player-volume-v1' };
  const rates = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  const savedRate = Number(localStorage.getItem(STORE.rate));
  const savedVolume = Number(localStorage.getItem(STORE.volume));
  video.playbackRate = rates.includes(savedRate) ? savedRate : 1;
  if (Number.isFinite(savedVolume) && savedVolume >= 0 && savedVolume <= 1) video.volume = savedVolume;

  const speedLabel = document.createElement('label');
  speedLabel.className = 'rm-ux-control';
  speedLabel.append(document.createTextNode('SPEED '));
  const speed = document.createElement('select');
  speed.setAttribute('aria-label', 'Playback speed');
  rates.forEach(rate => {
    const option = document.createElement('option');
    option.value = String(rate);
    option.textContent = rate + '×';
    speed.append(option);
  });
  speed.value = String(video.playbackRate);
  speed.addEventListener('change', () => {
    const value = Number(speed.value);
    if (!rates.includes(value)) return;
    video.playbackRate = value;
    localStorage.setItem(STORE.rate, String(value));
  });
  speedLabel.append(speed);

  const volumeLabel = document.createElement('label');
  volumeLabel.className = 'rm-ux-control rm-ux-volume';
  volumeLabel.append(document.createTextNode('VOLUME '));
  const volume = document.createElement('input');
  volume.type = 'range';
  volume.min = '0';
  volume.max = '1';
  volume.step = '0.05';
  volume.value = String(video.volume);
  volume.setAttribute('aria-label', 'Player volume');
  volume.addEventListener('input', () => {
    video.volume = Number(volume.value);
    video.muted = video.volume === 0;
    localStorage.setItem(STORE.volume, String(video.volume));
  });
  volumeLabel.append(volume);

  const controls = document.createElement('div');
  controls.className = 'rm-ux-controls';
  controls.append(speedLabel, volumeLabel);
  tools.insertAdjacentElement('afterend', controls);

  const style = document.createElement('style');
  style.textContent = `
    .rm-ux-controls{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:10px 0;padding:10px 12px;border:1px solid #263d58;border-radius:7px;background:#0b1727}
    .rm-ux-control{display:flex;align-items:center;gap:7px;color:#9fb5ce;font:800 9px/1 Manrope,Arial,sans-serif;letter-spacing:.12em}
    .rm-ux-control select{min-height:34px;padding:0 9px;border:1px solid #34516f;border-radius:5px;background:#12243a;color:#fff;font-weight:800}
    .rm-ux-volume input{width:110px;accent-color:#1687ff}
    @media(max-width:480px){.rm-ux-controls{gap:10px}.rm-ux-volume{flex:1}.rm-ux-volume input{width:min(130px,42vw)}}
  `;
  document.head.append(style);

  video.addEventListener('volumechange', () => {
    volume.value = String(video.volume);
    if (!video.muted && video.volume > 0) localStorage.setItem(STORE.volume, String(video.volume));
  });
  video.addEventListener('ratechange', () => {
    if (rates.includes(video.playbackRate)) speed.value = String(video.playbackRate);
  });

  video.addEventListener('error', () => {
    if (!modal.classList.contains('open') || !status) return;
    const code = video.error && video.error.code;
    const messages = {
      1: 'Playback was cancelled. Select the source again to retry.',
      2: 'Network error while loading this authorised source. Check your connection and retry.',
      3: 'This source could not be decoded by the browser. Try another authorised format.',
      4: 'This media format or source is not supported by this browser.'
    };
    status.textContent = messages[code] || 'Playback could not start. Check the source or open the provider page.';
  });

  video.addEventListener('waiting', () => {
    if (modal.classList.contains('open') && status) status.textContent = 'BUFFERING · Waiting for the authorised stream…';
  });
  video.addEventListener('playing', () => {
    if (modal.classList.contains('open') && status) status.textContent = 'PLAYING · REBEL PLAYER';
  });

  document.addEventListener('keydown', event => {
    if (!modal.classList.contains('open') || event.defaultPrevented) return;
    const target = event.target;
    if (target && /INPUT|SELECT|TEXTAREA|BUTTON/.test(target.tagName)) return;
    if (event.code === 'Space') {
      event.preventDefault();
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    } else if (event.code === 'ArrowRight' && Number.isFinite(video.duration)) {
      video.currentTime = Math.min(video.duration, video.currentTime + 10);
    } else if (event.code === 'ArrowLeft') {
      video.currentTime = Math.max(0, video.currentTime - 10);
    } else if (event.key.toLowerCase() === 'm') {
      video.muted = !video.muted;
    }
  });
})();
