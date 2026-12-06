/* REBEL SETTINGS v1.0 — shared, zero-dependency settings for all six AAA browser games.
   Backwards-compatible with the existing REBEL graphics hooks and legacy localStorage keys. */
(function (w, d) {
  'use strict';
  if (w.RebelSettings && w.RebelSettings.__v1) return;

  var KEY = 'rebel.settings.v1';
  var PRESETS = {
    low:    { pixelRatio: 0.78, shadows: false, shadowMap: 512, drawDistance: 0.62, particles: 0.4 },
    medium: { pixelRatio: 1.0, shadows: true, shadowMap: 1024, drawDistance: 0.85, particles: 0.7 },
    high:   { pixelRatio: 1.35, shadows: true, shadowMap: 2048, drawDistance: 1.0, particles: 1.0 }
  };
  var ORDER = ['low', 'medium', 'high'];
  var DEFAULTS = { quality: 'auto', master: 0.8, sfx: 0.9, music: 0.5, muted: false, showFps: false };
  var state = load(), callbacks = [], audio = null, masterGain = null, musicNodes = [];
  var autoLevel = detectStart(), fps = 0, frames = 0, last = performance.now();
  var lowSeconds = 0, highSeconds = 0, fpsEl = null, panel = null, gameName = '';
  var rendererRef = null, renderWrapped = false, pausedBySettings = false, onOpenCallback = null, onCloseCallback = null;

  function load() {
    try {
      var raw = w.localStorage.getItem(KEY), saved = raw ? JSON.parse(raw) : {};
      var out = {};
      Object.keys(DEFAULTS).forEach(function (k) { out[k] = saved && saved[k] !== undefined ? saved[k] : DEFAULTS[k]; });
      if (!raw) {
        var old = w.localStorage.getItem('rebel-gfx');
        if (old === 'performance') out.quality = 'low';
        else if (old === 'balanced') out.quality = 'medium';
        else if (old === 'ultra') out.quality = 'high';
        out.showFps = w.localStorage.getItem('rebel-fps') === '1';
      }
      if (!/^(auto|low|medium|high)$/.test(out.quality)) out.quality = 'auto';
      ['master', 'sfx', 'music'].forEach(function (k) { out[k] = Math.max(0, Math.min(1, Number(out[k]) || 0)); });
      out.muted = !!out.muted; out.showFps = !!out.showFps;
      return out;
    } catch (e) { return Object.assign({}, DEFAULTS); }
  }
  function save() { try { w.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function detectStart() {
    var cores = navigator.hardwareConcurrency || 4, mem = navigator.deviceMemory || 4;
    var touch = ('ontouchstart' in w) || (navigator.maxTouchPoints || 0) > 0;
    if (cores <= 4 || mem <= 3) return 'low';
    return touch ? 'medium' : 'high';
  }
  function level() { return state.quality === 'auto' ? autoLevel : state.quality; }
  function quality() { return PRESETS[level()]; }
  function legacyQuality() { return level() === 'low' ? 'performance' : level() === 'high' ? 'ultra' : 'balanced'; }
  function syncMusic() {
    var volume = state.muted ? 0 : state.master * state.music;
    musicNodes = musicNodes.filter(function (node) { return node && !node.paused || node && node.isConnected !== false; });
    musicNodes.forEach(function (node) { try { node.volume = volume; } catch (e) {} });
    try { w.dispatchEvent(new CustomEvent('rebel:musicvolumechange', { detail: { volume: volume, muted: state.muted } })); } catch (e) {}
  }
  function notify() {
    syncMusic();
    callbacks.slice().forEach(function (fn) { try { fn(api); } catch (e) {} });
    try { w.dispatchEvent(new CustomEvent('rebel:settingschange', { detail: { state: Object.assign({}, state), quality: quality() } })); } catch (e) {}
  }

  function apply() {
    try { w.localStorage.setItem('rebel-gfx', legacyQuality()); } catch (e) {}
    try { w.__rebelApplyQuality && w.__rebelApplyQuality(legacyQuality()); } catch (e) {}
    try { w.dispatchEvent(new CustomEvent('rebel:qualitychange', { detail: { quality: legacyQuality(), preset: quality() } })); } catch (e) {}
    if (fpsEl) fpsEl.style.display = state.showFps ? 'block' : 'none';
    if (fpsEl) fpsEl.textContent = fps + ' FPS · ' + level().toUpperCase() + (state.quality === 'auto' ? ' AUTO' : '');
    notify();
  }

  function audioReady() {
    if (audio) { if (audio.state === 'suspended') audio.resume(); return true; }
    var AC = w.AudioContext || w.webkitAudioContext;
    if (!AC) return false;
    try { audio = new AC(); masterGain = audio.createGain(); masterGain.connect(audio.destination); setVolume(); return true; }
    catch (e) { return false; }
  }
  function setVolume() { if (masterGain) masterGain.gain.setTargetAtTime(state.muted ? 0 : state.master, audio.currentTime, 0.02); }
  function tone(freq, duration, type, volume, slide, delay) {
    if (!audioReady() || state.muted || state.sfx <= 0) return;
    var t = audio.currentTime + (delay || 0), osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, t);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slide), t + duration);
    gain.gain.setValueAtTime(Math.max(.0001, (volume || .25) * state.sfx), t);
    gain.gain.exponentialRampToValueAtTime(.0001, t + duration);
    osc.connect(gain); gain.connect(masterGain); osc.start(t); osc.stop(t + duration + .02);
  }
  function noise(duration, volume, hp) {
    if (!audioReady() || state.muted || state.sfx <= 0) return;
    var n = Math.max(1, Math.floor(audio.sampleRate * duration)), buffer = audio.createBuffer(1, n, audio.sampleRate), data = buffer.getChannelData(0);
    for (var i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n);
    var src = audio.createBufferSource(), filter = audio.createBiquadFilter(), gain = audio.createGain();
    src.buffer = buffer; filter.type = 'highpass'; filter.frequency.value = hp || 800;
    gain.gain.value = (volume || .25) * state.sfx;
    src.connect(filter); filter.connect(gain); gain.connect(masterGain); src.start();
  }
  var sounds = {
    shoot: function () { noise(.12, .42, 1200); tone(180, .12, 'square', .2, 60); },
    hit: function () { tone(300, .08, 'sawtooth', .25, 120); },
    hurt: function () { tone(140, .25, 'sawtooth', .32, 50); noise(.15, .2, 400); },
    pickup: function () { tone(660, .09, 'triangle', .25); tone(990, .12, 'triangle', .25, null, .08); },
    boost: function () { noise(.45, .3, 300); tone(200, .45, 'sawtooth', .18, 700); },
    ui: function () { tone(520, .05, 'sine', .16); }
  };
  function sfx(name) { if (sounds[name]) sounds[name](); }

  function pauseGame() {
    if (pausedBySettings) return;
    pausedBySettings = true;
    try { w.dispatchEvent(new CustomEvent('rebel:settings-open')); } catch (e) {}
    try { if (onOpenCallback) onOpenCallback(); } catch (e) {}
  }
  function resumeGame() {
    if (!pausedBySettings) return;
    pausedBySettings = false;
    try { w.dispatchEvent(new KeyboardEvent('keydown', { key: 'p', code: 'KeyP', bubbles: true })); } catch (e) {}
    try { w.dispatchEvent(new CustomEvent('rebel:settings-close')); } catch (e) {}
    try { if (onCloseCallback) onCloseCallback(); } catch (e) {}
  }

  function build() {
    if (d.getElementById('rebelSettingsUI')) return;
    var css = d.createElement('style'); css.id = 'rebelSettingsCSS';
    css.textContent =
      '#rebelSettingsUI{position:fixed;z-index:100000;top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));font:12px system-ui;color:#fff}' +
      '#rebelSettingsGear{width:44px;height:44px;border:1px solid #ffffff50;border-radius:50%;background:#080b12d9;color:#fff;font-size:22px;cursor:pointer;backdrop-filter:blur(10px)}' +
      '#rebelSettingsPanel{display:none;position:fixed;inset:0;z-index:100001;align-items:center;justify-content:center;padding:18px;background:#05070be8;color:#fff;font:14px system-ui}' +
      '#rebelSettingsPanel.open{display:flex}#rebelSettingsPanel .rs-box{width:min(92vw,390px);max-height:88vh;overflow:auto;padding:20px;border:1px solid #ffffff2b;border-radius:16px;background:#111722;box-shadow:0 20px 70px #000b}' +
      '#rebelSettingsPanel h2{margin:0 0 5px;font-size:19px;letter-spacing:.12em}#rebelSettingsPanel .rs-sub{margin:0 0 15px;color:#aeb9c8;font-size:11px}' +
      '#rebelSettingsPanel label{display:block;margin:13px 0 6px;color:#c7d0dc;font-size:12px;font-weight:700}' +
      '#rebelSettingsPanel select{width:100%;padding:11px;border:1px solid #ffffff35;border-radius:8px;background:#1a2432;color:#fff}' +
      '#rebelSettingsPanel input[type=range]{width:100%;accent-color:#ed394f}' +
      '#rebelSettingsPanel .rs-row{display:flex;align-items:center;gap:9px;margin:12px 0}#rebelSettingsPanel .rs-row label{margin:0}' +
      '#rebelSettingsPanel button{cursor:pointer}#rebelSettingsPanel .rs-done{width:100%;margin-top:15px;padding:13px;border:0;border-radius:9px;background:#e63850;color:#fff;font-weight:900;letter-spacing:.12em}' +
      '#rebelFps{display:none;position:fixed;z-index:99998;left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));padding:5px 8px;border:1px solid #ffffff30;border-radius:6px;background:#05090ddd;color:#8df0a8;font:700 11px ui-monospace,monospace;pointer-events:none}';
    d.head.appendChild(css);
    var root = d.createElement('div'); root.id = 'rebelSettingsUI';
    root.innerHTML = '<button id="rebelSettingsGear" aria-label="Game settings" title="Game settings">⚙</button>';
    d.body.appendChild(root);
    var fpsBox = d.createElement('div'); fpsBox.id = 'rebelFps'; d.body.appendChild(fpsBox); fpsEl = fpsBox;
    panel = d.createElement('div'); panel.id = 'rebelSettingsPanel';
    panel.innerHTML = '<div class="rs-box"><h2>REBEL SETTINGS</h2><p class="rs-sub">Shared settings · ' + (gameName || 'AAA GAME') + '</p>' +
      '<label for="rs-quality">Graphics quality</label><select id="rs-quality"><option value="auto">AUTO · Recommended</option><option value="low">LOW · Mobile performance</option><option value="medium">MEDIUM · Balanced</option><option value="high">HIGH · Best available</option></select>' +
      '<label for="rs-master">Master volume <span id="rs-master-v"></span></label><input id="rs-master" type="range" min="0" max="1" step=".05">' +
      '<label for="rs-sfx">Sound effects <span id="rs-sfx-v"></span></label><input id="rs-sfx" type="range" min="0" max="1" step=".05">' +
      '<label for="rs-music">Music <span id="rs-music-v"></span></label><input id="rs-music" type="range" min="0" max="1" step=".05">' +
      '<div class="rs-row"><input id="rs-muted" type="checkbox"><label for="rs-muted">Mute all audio</label></div>' +
      '<div class="rs-row"><input id="rs-fps" type="checkbox"><label for="rs-fps">Show FPS monitor</label></div>' +
      '<button class="rs-done" id="rs-done">DONE · RESUME GAME</button></div>';
    d.body.appendChild(panel);
    function $(id) { return panel.querySelector('#' + id); }
    function slider(id, key) {
      $(id).value = state[key]; $(id + '-v').textContent = Math.round(state[key] * 100) + '%';
      $(id).addEventListener('input', function (e) {
        state[key] = Number(e.target.value); $(id + '-v').textContent = Math.round(state[key] * 100) + '%'; save();
        if (key === 'master') setVolume();
        notify();
      });
    }
    $('rs-quality').value = state.quality;
    $('rs-quality').addEventListener('change', function (e) { state.quality = e.target.value; lowSeconds = highSeconds = 0; save(); apply(); });
    slider('rs-master', 'master'); slider('rs-sfx', 'sfx'); slider('rs-music', 'music');
    $('rs-muted').checked = state.muted;
    $('rs-muted').addEventListener('change', function (e) { state.muted = e.target.checked; save(); setVolume(); notify(); });
    $('rs-fps').checked = state.showFps;
    $('rs-fps').addEventListener('change', function (e) { state.showFps = e.target.checked; save(); fpsEl.style.display = state.showFps ? 'block' : 'none'; });
    function close() { panel.classList.remove('open'); resumeGame(); sfx('ui'); }
    root.querySelector('#rebelSettingsGear').addEventListener('click', function () { panel.classList.add('open'); pauseGame(); sfx('ui'); });
    $('rs-done').addEventListener('click', close);
    panel.addEventListener('click', function (e) { if (e.target === panel) close(); });
    w.addEventListener('keydown', function (e) { if (e.key === 'F2' && !e.repeat) { if (panel.classList.contains('open')) close(); else { panel.classList.add('open'); pauseGame(); } } });
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
      w.addEventListener(ev, function unlock() { audioReady(); w.removeEventListener(ev, unlock); }, { passive: true });
    });
    fpsEl.style.display = state.showFps ? 'block' : 'none';
    w.addEventListener('rebel:settingschange', function () {
      if (panel && panel.isConnected) {
        $('rs-quality').value = state.quality;
        $('rs-muted').checked = state.muted;
        ['master','sfx','music'].forEach(function (k) { $('rs-' + k).value = state[k]; $('rs-' + k + '-v').textContent = Math.round(state[k] * 100) + '%'; });
      }
    });
  }

  function tick(now) {
    frames++;
    if (now - last >= 1000) {
      fps = Math.round(frames * 1000 / (now - last)); frames = 0; last = now;
      if (fpsEl) { fpsEl.textContent = fps + ' FPS · ' + level().toUpperCase() + (state.quality === 'auto' ? ' AUTO' : ''); fpsEl.style.display = state.showFps ? 'block' : 'none'; }
      if (state.quality === 'auto' && !d.hidden) {
        if (fps < 28) { lowSeconds++; highSeconds = 0; }
        else if (fps >= 58) { highSeconds++; lowSeconds = 0; }
        else { lowSeconds = 0; highSeconds = 0; }
        var i = ORDER.indexOf(autoLevel), max = ORDER.indexOf(detectStart());
        if (lowSeconds >= 3 && i > 0) { autoLevel = ORDER[i - 1]; lowSeconds = 0; apply(); }
        else if (highSeconds >= 15 && i < max) { autoLevel = ORDER[i + 1]; highSeconds = 0; apply(); }
      }
    }
    w.requestAnimationFrame(tick);
  }

  var api = {
    __v1: true,
    init: function (opts) { opts = opts || {}; gameName = opts.game || gameName; onOpenCallback = opts.onOpen || onOpenCallback; onCloseCallback = opts.onClose || onCloseCallback; build(); apply(); return api; },
    apply: apply, tick: function () {}, sfx: sfx,
    bindMusic: function (media) { if (!media || typeof media.volume !== 'number') return function () {}; if (musicNodes.indexOf(media) < 0) musicNodes.push(media); try { media.volume = state.muted ? 0 : state.master * state.music; } catch (e) {} return function () { musicNodes = musicNodes.filter(function (node) { return node !== media; }); }; },
    onChange: function (fn) { if (typeof fn === 'function') callbacks.push(fn); },
    get state() { return state; }, get q() { return quality(); }, get fps() { return fps; },
    get level() { return level(); }, get musicVolume() { return state.muted ? 0 : state.master * state.music; }
  };
  w.RebelSettings = api;
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', function () { build(); apply(); }, { once: true }); else { build(); apply(); }
  w.requestAnimationFrame(tick);
})(window, document);
