'use strict';
/* REBEL CONNECT: Firebase OTP + ephemeral invites + P2P WebRTC.
   Messages and media travel over a DTLS-protected peer connection, never through a database.
   No localStorage/sessionStorage, message archive, offline queue, or call recording is used.
   Users must compare the DTLS fingerprint safety code out-of-band before chat/calls unlock. */
(() => {
  const $ = id => document.getElementById(id);
  const cfg = window.REBEL_CONNECT_CONFIG;
  const valid = cfg && cfg.firebase &&
    ['apiKey','authDomain','projectId','appId'].every(k => cfg.firebase[k] && !String(cfg.firebase[k]).startsWith('REPLACE_')) &&
    cfg.supabaseUrl && !cfg.supabaseUrl.includes('REPLACE_') &&
    cfg.supabaseAnonKey && !cfg.supabaseAnonKey.includes('REPLACE_') &&
    cfg.connectFunctionUrl && !cfg.connectFunctionUrl.includes('REPLACE_');
  let confirmation = null, user = null, sessionId = null, peerUid = null;
  let channel = null, recaptcha = null, supabase = null, pc = null, dataChannel = null;
  let localStream = null, remoteStream = null, tokenRefreshTimer = null;
  let localVerified = false, peerVerified = false, fingerprintCode = null, pendingPeerCode = null;
  let candidateQueue = [], initiator = false, connected = false;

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
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + idToken },
      cache: 'no-store', body: JSON.stringify({ action, ...payload })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'Connect service request failed.');
    return result;
  }
  function sendSignal(signal) {
    if (!channel) return Promise.reject(new Error('Private signalling channel is not connected.'));
    return channel.send({ type: 'broadcast', event: 'signal', payload: { from: user.uid, signal } });
  }
  function appendMessage(text, outgoing) {
    const list = $('chat-messages');
    if (!list) return;
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble ' + (outgoing ? 'outgoing' : 'incoming');
    bubble.textContent = text;
    list.appendChild(bubble);
    while (list.children.length > 120) list.removeChild(list.firstChild);
    list.scrollTop = list.scrollHeight;
  }
  function updateUnlockState() {
    const unlocked = localVerified && peerVerified && dataChannel && dataChannel.readyState === 'open';
    if ($('message-text')) $('message-text').disabled = !unlocked;
    if ($('send-message')) $('send-message').disabled = !unlocked;
    if ($('voice-call')) $('voice-call').disabled = !unlocked || !pc || pc.connectionState !== 'connected';
    if ($('video-call')) $('video-call').disabled = !unlocked || !pc || pc.connectionState !== 'connected';
    if ($('end-call')) $('end-call').disabled = !localStream;
    if ($('verification-state')) {
      $('verification-state').textContent = unlocked
        ? 'Both devices verified. Messages and calls are peer-to-peer.'
        : 'Both people must compare and confirm the same code before using chat or calls.';
    }
  }
  async function makeFingerprintCode() {
    if (!pc || !pc.localDescription || !pc.remoteDescription || !peerUid || !user) return;
    const getFingerprint = sdp => {
      const match = String(sdp).match(/a=fingerprint:sha-256 ([0-9A-F:]+)/i);
      return match ? match[1].toUpperCase() : null;
    };
    const localFp = getFingerprint(pc.localDescription.sdp);
    const remoteFp = getFingerprint(pc.remoteDescription.sdp);
    if (!localFp || !remoteFp) return;
    const canonical = user.uid < peerUid
      ? user.uid + ':' + localFp + '|' + peerUid + ':' + remoteFp
      : peerUid + ':' + remoteFp + '|' + user.uid + ':' + localFp;
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(canonical)));
    fingerprintCode = Array.from(digest.slice(0, 6), b => b.toString(16).padStart(2, '0')).join('').toUpperCase().match(/.{1,3}/g).join(' ');
    $('verification-panel').hidden = false;
    $('fingerprint-code').textContent = fingerprintCode;
    $('verify-check').disabled = !(dataChannel && dataChannel.readyState === 'open');
    if (pendingPeerCode) applyPeerVerification(pendingPeerCode);
    updateUnlockState();
  }
  function applyPeerVerification(code) {
    if (!fingerprintCode) { pendingPeerCode = code; return; }
    if (code !== fingerprintCode) {
      peerVerified = false;
      status('Fingerprint mismatch · disconnect and create a new invite', true);
      if ($('verification-state')) $('verification-state').textContent = 'Verification code mismatch. Do not send messages or start calls.';
      updateUnlockState();
      return;
    }
    peerVerified = true;
    updateUnlockState();
    status(localVerified ? 'Both devices verified · private chat ready' : 'Friend confirmed the code · confirm yours too');
  }
  function setupDataChannel(dc) {
    dataChannel = dc;
    dc.onopen = () => {
      if ($('verify-check')) $('verify-check').disabled = !fingerprintCode;
      if ($('verification-panel')) $('verification-panel').hidden = false;
      updateUnlockState();
      if (fingerprintCode) status('Peer connected · compare the safety code before chatting');
    };
    dc.onclose = () => { updateUnlockState(); status('Peer chat connection closed', true); };
    dc.onmessage = event => {
      let packet;
      try { packet = JSON.parse(event.data); } catch (_) { return; }
      if (packet.kind === 'text' && typeof packet.text === 'string' && packet.text.length <= 4000 && localVerified && peerVerified) appendMessage(packet.text, false);
      if (packet.kind === 'verify' && typeof packet.code === 'string') applyPeerVerification(packet.code);
      if (packet.kind === 'call-ended') stopLocalCall(false);
    };
  }
  async function handleSignal(signal) {
    if (!pc || !signal) return;
    if (signal.description) {
      const description = signal.description;
      await pc.setRemoteDescription(description);
      if (description.type === 'offer') {
        pc.getTransceivers().forEach(t => {
          if (t.receiver && ['audio','video'].includes(t.receiver.track.kind)) t.direction = 'sendrecv';
        });
        await pc.setLocalDescription(await pc.createAnswer());
        await sendSignal({ description: pc.localDescription });
      }
      while (candidateQueue.length) {
        const candidate = candidateQueue.shift();
        try { await pc.addIceCandidate(candidate); } catch (_) {}
      }
      await makeFingerprintCode();
    } else if (signal.candidate) {
      if (pc.remoteDescription) {
        try { await pc.addIceCandidate(signal.candidate); } catch (_) {}
      } else candidateQueue.push(signal.candidate);
    }
  }
  async function startPeerConnection(iceServers) {
    if (pc) { try { pc.close(); } catch (_) {} }
    pc = new RTCPeerConnection({ iceServers });
    remoteStream = new MediaStream();
    pc.onicecandidate = event => {
      if (event.candidate) sendSignal({ candidate: event.candidate.toJSON() }).catch(() => {});
    };
    pc.ontrack = event => {
      remoteStream.addTrack(event.track);
      $('remote-video').muted = true;
      $('remote-video').srcObject = remoteStream;
      $('remote-audio').srcObject = remoteStream;
      $('remote-audio').play().catch(() => status('Tap the screen once to enable incoming audio'));
      $('media-stage').hidden = false;
      const syncRemoteVideo = () => { $('remote-video').hidden = !remoteStream.getVideoTracks().some(t => t.readyState === 'live' && !t.muted); };
      event.track.onunmute = syncRemoteVideo;
      event.track.onmute = syncRemoteVideo;
      syncRemoteVideo();
      updateUnlockState();
    };
    pc.ondatachannel = event => setupDataChannel(event.channel);
    pc.onconnectionstatechange = async () => {
      connected = pc.connectionState === 'connected';
      if (connected) {
        await makeFingerprintCode();
        status('Peer transport connected · verify the safety code');
      } else if (pc.connectionState === 'failed' || pc.connectionState === 'disconnected') {
        status('Peer network disconnected · check TURN/network and reconnect', true);
      }
      updateUnlockState();
    };
    if (initiator) {
      pc.addTransceiver('audio', { direction: 'sendrecv' });
      pc.addTransceiver('video', { direction: 'sendrecv' });
      setupDataChannel(pc.createDataChannel('rebel-chat', { ordered: true }));
      await pc.setLocalDescription(await pc.createOffer());
      await sendSignal({ description: pc.localDescription });
    }
  }
  async function attachRealtime(session, token, peer, isInitiator) {
    sessionId = session; peerUid = peer; initiator = isInitiator;
    const ice = await api('get_ice', { session_id: session });
    if (channel) { try { await channel.unsubscribe(); } catch (_) {} channel = null; }
    supabase.realtime.setAuth(token);
    channel = supabase.channel('connect:' + session, { config: { private: true, broadcast: { self: false } } });
    channel.on('broadcast', { event: 'signal' }, async ({ payload }) => {
      if (!payload || payload.from !== peerUid) return;
      try { await handleSignal(payload.signal); }
      catch (error) { status('Peer negotiation failed · ' + (error.message || 'retry'), true); }
    });
    channel.subscribe(async state => {
      if (state === 'SUBSCRIBED') {
        status('Private signalling connected · establishing peer transport');
        try { await startPeerConnection(ice.ice_servers || [{ urls: ['stun:stun.l.google.com:19302'] }]); }
        catch (error) { status('WebRTC setup failed · ' + (error.message || 'check permissions/network'), true); }
      } else if (state === 'CHANNEL_ERROR' || state === 'TIMED_OUT') status('Private signalling unavailable. Check backend setup.', true);
    });
    if (tokenRefreshTimer) window.clearInterval(tokenRefreshTimer);
    tokenRefreshTimer = window.setInterval(async () => {
      try {
        const fresh = await api('refresh_token', { session_id: session });
        supabase.realtime.setAuth(fresh.realtime_token);
      } catch (_) {
        status('Private session expired · sign in and reconnect', true);
        window.clearInterval(tokenRefreshTimer);
        stopLocalCall(false);
        if (dataChannel) { try { dataChannel.close(); } catch (_) {} }
        if (pc) { try { pc.close(); } catch (_) {} }
        if (channel) { try { channel.unsubscribe(); } catch (_) {} }
        localVerified = false; peerVerified = false; updateUnlockState();
      }
    }, 8 * 60 * 1000);
  }
  async function startCall(kind) {
    if (!localVerified || !peerVerified || !pc || pc.connectionState !== 'connected') return;
    try {
      if (localStream) stopLocalCall(false);
      localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: kind === 'video' });
      for (const track of localStream.getTracks()) {
        const transceiver = pc.getTransceivers().find(t => t.receiver && t.receiver.track.kind === track.kind);
        if (!transceiver) throw new Error('Peer did not negotiate ' + track.kind + ' media.');
        await transceiver.sender.replaceTrack(track);
      }
      $('local-video').srcObject = localStream;
      $('local-video').hidden = kind !== 'video';
      $('media-stage').hidden = false;
      $('call-state').textContent = kind === 'video' ? 'Video call active' : 'Voice call active';
      if ($('end-call')) $('end-call').disabled = false;
      updateUnlockState();
    } catch (error) {
      status('Microphone/camera unavailable · ' + (error.message || 'permission denied'), true);
      stopLocalCall(false);
    }
  }
  function stopLocalCall(notify = true) {
    if (notify && dataChannel && dataChannel.readyState === 'open') {
      try { dataChannel.send(JSON.stringify({ kind: 'call-ended' })); } catch (_) {}
    }
    if (localStream) {
      localStream.getTracks().forEach(track => track.stop());
      localStream = null;
    }
    if (pc) pc.getTransceivers().forEach(t => {
      if (t.sender && t.sender.track) t.sender.replaceTrack(null).catch(() => {});
    });
    if ($('local-video')) $('local-video').srcObject = null;
    if ($('remote-audio')) $('remote-audio').srcObject = null;
    if ($('remote-video')) $('remote-video').srcObject = null;
    if ($('media-stage')) $('media-stage').hidden = true;
    if ($('call-state')) $('call-state').textContent = 'Call ended';
    updateUnlockState();
  }
  function sendMessage() {
    const input = $('message-text');
    const text = input?.value.trim();
    if (!text || text.length > 4000 || !localVerified || !peerVerified || !dataChannel || dataChannel.readyState !== 'open') return;
    dataChannel.send(JSON.stringify({ kind: 'text', text }));
    appendMessage(text, true);
    input.value = '';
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
    return;
  }
  try {
    if (!firebase.apps.length) firebase.initializeApp(cfg.firebase);
    const auth = firebase.auth();
    const persistenceReady = auth.setPersistence(firebase.auth.Auth.Persistence.NONE);
    supabase = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      realtime: { params: { eventsPerSecond: 5 } }
    });
    $('send-otp').disabled = false;
    status('Ready · phone verification configured');
    const setupTag = document.querySelector('.setup-tag');
    if (setupTag) setupTag.textContent = 'PROVIDERS CONFIGURED · LIVE TEST REQUIRED';
    $('otp-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      const phone = $('phone').value.trim().replace(/[\s()-]/g, '');
      if (!/^\+[1-9]\d{7,14}$/.test(phone)) { status('Enter a valid number with country code, e.g. +91…', true); return; }
      try {
        await persistenceReady;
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
        await attachRealtime(sessionId, result.realtime_token, result.peer_uid, true);
      } catch (error) { status(error.message, true); }
    });
    $('accept-invite-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      try {
        const code = $('invite-code').value.trim().toLowerCase();
        const result = await api('accept_invite', { invite_code: code });
        sessionId = result.session_id;
        await attachRealtime(sessionId, result.realtime_token, result.peer_uid, false);
        $('invite-code').value = '';
        status('Invite accepted · private peer connection starting');
      } catch (error) { status(error.message, true); }
    });
    $('verify-check')?.addEventListener('change', event => {
      localVerified = event.target.checked;
      if (localVerified && dataChannel && dataChannel.readyState === 'open' && fingerprintCode) {
        dataChannel.send(JSON.stringify({ kind: 'verify', code: fingerprintCode }));
      }
      updateUnlockState();
    });
    $('send-message')?.addEventListener('click', sendMessage);
    $('message-text')?.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); sendMessage(); } });
    $('voice-call')?.addEventListener('click', () => startCall('voice'));
    $('video-call')?.addEventListener('click', () => startCall('video'));
    $('end-call')?.addEventListener('click', () => stopLocalCall(true));
    window.addEventListener('pagehide', () => {
      if (tokenRefreshTimer) window.clearInterval(tokenRefreshTimer);
      stopLocalCall(false);
      if (pc) { try { pc.close(); } catch (_) {} }
      if (channel) { try { channel.unsubscribe(); } catch (_) {} }
      if (user) { try { auth.signOut(); } catch (_) {} }
    });
  } catch (error) {
    status('Client setup error · ' + (error.message || 'unknown error'), true);
  }
})();