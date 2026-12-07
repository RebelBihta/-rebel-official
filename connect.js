'use strict';
/* Live identity + ephemeral invite/session bootstrap. No chat history or message persistence.
   WebRTC chat/calling is intentionally gated until peer transport + identity verification is completed. */
(() => {
  const $ = id => document.getElementById(id);
  const cfg = window.REBEL_CONNECT_CONFIG;
  const valid = cfg && cfg.firebase && !String(cfg.firebase.apiKey).startsWith('REPLACE_') &&
    !String(cfg.firebase.projectId).startsWith('REPLACE_') &&
    cfg.supabaseUrl && !cfg.supabaseUrl.includes('REPLACE_') &&
    cfg.supabaseAnonKey && !cfg.supabaseAnonKey.includes('REPLACE_') &&
    cfg.connectFunctionUrl && !cfg.connectFunctionUrl.includes('REPLACE_');
  let confirmation = null;
  let user = null;
  let sessionId = null;
  let channel = null;
  let recaptcha = null;
  let supabase = null;\n  let tokenRefreshTimer = null;

  const status = (message, bad = false) => {
    const el = $('account-state');
    if (el) { el.textContent = message; el.classList.toggle('error', bad); }
    const header = $('connection-state');
    if (header) header.textContent = message;
  };
  const setAuthedControls = enabled => {
    if ($('create-invite')) $('create-invite').disabled = !enabled;
    const join = $('accept-invite-form')?.querySelector('button');
    if (join) join.disabled = !enabled;
  };
  async function api(action, payload = {}) {
    if (!user) throw new Error('Please sign in first.');
    const idToken = await user.getIdToken();
    const response = await fetch(cfg.connectFunctionUrl, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + idToken },
      cache: 'no-store', body: JSON.stringify({ action, ...payload })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'Connect service request failed.');
    return result;
  }
  async function attachRealtime(session, token) {
    if (!supabase) throw new Error('Realtime client is not configured.');
    if (channel) { try { await channel.unsubscribe(); } catch (_) {} channel = null; }
    supabase.realtime.setAuth(token);
    channel = supabase.channel('connect:' + session, { config: { private: true, broadcast: { self: false } } });
    channel.subscribe(state => {
      if (state === 'SUBSCRIBED') status('Private session established · chat transport awaiting final security gate');
      else if (state === 'CHANNEL_ERROR' || state === 'TIMED_OUT') status('Private relay unavailable. Check backend setup.', true);
    });
  }
  function showInvite(code, expiry) {
    const box = $('invite-result');
    if (!box) return;
    box.hidden = false;
    box.innerHTML = '<strong>Share this one-time invite code</strong><code></code><small></small>';
    box.querySelector('code').textContent = code;
    box.querySelector('small').textContent = 'Expires in ' + expiry + ' seconds. Share privately; anyone holding it can redeem it once.';
    const copy = document.createElement('button');
    copy.type = 'button'; copy.className = 'secondary'; copy.textContent = 'COPY INVITE';
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(code); copy.textContent = 'COPIED'; }
      catch (_) { copy.textContent = 'SELECT CODE TO COPY'; }
    });
    box.appendChild(copy);
  }

  if (!valid || !window.firebase || !window.supabase) {
    status('Provider setup required · configure connect-config.js and deploy Supabase function', true);
    if ($('send-otp')) $('send-otp').disabled = true;
    return;
  }

  try {
    if (!firebase.apps.length) firebase.initializeApp(cfg.firebase);
    const auth = firebase.auth();
    auth.setPersistence(firebase.auth.Auth.Persistence.NONE);
    supabase = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      realtime: { params: { eventsPerSecond: 5 } }
    });
    if ($('send-otp')) $('send-otp').disabled = false;
    status('Ready · phone verification configured');\n    const setupTag = document.querySelector('.setup-tag');\n    if (setupTag) setupTag.textContent = 'PROVIDERS CONFIGURED · CHAT/CALL TRANSPORT PENDING';
    $('otp-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      const phone = $('phone').value.trim().replace(/[\s()-]/g, '');
      if (!/^\+[1-9]\d{7,14}$/.test(phone)) { status('Enter a valid number with country code, e.g. +91…', true); return; }
      try {
        $('send-otp').disabled = true;
        recaptcha = recaptcha || new firebase.auth.RecaptchaVerifier('recaptcha-container', { size: 'invisible' });
        await recaptcha.render();
        confirmation = await auth.signInWithPhoneNumber(phone, recaptcha);
        $('verify-otp-form').hidden = false;
        status('OTP sent by Firebase · enter the SMS code');
      } catch (error) {
        status(error.message || 'OTP could not be sent. Check Firebase SMS quota and allowed regions.', true);
        $('send-otp').disabled = false;
        if (recaptcha) { try { recaptcha.clear(); } catch (_) {} recaptcha = null; }
      }
    });
    $('verify-otp-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      try {
        const code = $('otp-code').value.trim();
        if (!/^\d{6}$/.test(code) || !confirmation) throw new Error('Enter the six-digit OTP first.');
        const result = await confirmation.confirm(code);
        user = result.user;
        $('verify-otp-form').hidden = true;
        $('otp-form').hidden = true;
        setAuthedControls(true);
        status('Signed in · create an invite or redeem a friend’s invite');
      } catch (error) { status(error.message || 'OTP verification failed.', true); }
    });
    $('create-invite')?.addEventListener('click', async () => {
      try {
        if (!sessionId) {
          const result = await api('create_invite');
          sessionId = result.session_id;
          showInvite(result.invite_code, result.expires_in_seconds);
          $('create-invite').textContent = 'CHECK INVITE / CONNECT';
          status('Invite created · waiting for your friend to accept');
          return;
        }
        const result = await api('refresh_token', { session_id: sessionId });
        await attachRealtime(sessionId, result.realtime_token);
      } catch (error) { status(error.message, true); }
    });
    $('accept-invite-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      try {
        const code = $('invite-code').value.trim().toLowerCase();
        const result = await api('accept_invite', { invite_code: code });
        sessionId = result.session_id;
        await attachRealtime(sessionId, result.realtime_token);
        $('invite-code').value = '';
        status('Invite accepted · private relay joined');
      } catch (error) { status(error.message, true); }
    });
    window.addEventListener('pagehide', () => {
      if (channel) { try { channel.unsubscribe(); } catch (_) {} }
      if (user) { try { auth.signOut(); } catch (_) {} }
    });
  } catch (error) {
    status('Client setup error · ' + (error.message || 'unknown error'), true);
  }
})();