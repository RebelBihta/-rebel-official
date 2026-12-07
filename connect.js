'use strict';
/* REBEL CONNECT — PeerJS 1.5.4 / WebRTC. No custom application backend.
   PeerJS public cloud is used for signalling; chat and media use WebRTC peer transport.
   Contacts may be stored locally. Message bodies/call media are never persisted. */
(() => {
  const $ = id => document.getElementById(id);
  const PREFIX = 'wapp-';
  const MAX_MESSAGE = 4000;
  const HISTORY_KEY = 'rebel-connect-chat-history-v1';
  const MAX_HISTORY_PER_CHAT = 100;
  const MAX_HISTORY_TOTAL_CHARS = 350000;
  let peer = null, myNumber = '', activeNumber = '', activeConnection = null;
  let activeCall = null, localStream = null, pendingCall = null;
  let contacts = [], connections = Object.create(null), online = Object.create(null), unread = Object.create(null);
  let pingTimer = null, ringTimer = null, destroyed = false;
  const liveMessages = Object.create(null);
  function readHistory(number) {
    if (liveMessages[number]) return liveMessages[number];
    try {
      const all = JSON.parse(localStorage.getItem(HISTORY_KEY) || '{}');
      const rows = Array.isArray(all[number]) ? all[number] : [];
      liveMessages[number] = rows.filter(row => row && typeof row.message === 'string' && row.message.length <= MAX_MESSAGE && typeof row.outgoing === 'boolean').slice(-MAX_HISTORY_PER_CHAT);
    } catch (_) { liveMessages[number] = []; }
    return liveMessages[number];
  }
  function persistHistory(number) {
    try {
      const all = JSON.parse(localStorage.getItem(HISTORY_KEY) || '{}');
      all[number] = (liveMessages[number] || []).slice(-MAX_HISTORY_PER_CHAT);
      let serialized = JSON.stringify(all);
      while (serialized.length > MAX_HISTORY_TOTAL_CHARS && Object.keys(all).length) {
        const oldest = Object.keys(all).sort((a,b) => (all[a]?.[0]?.createdAt || 0) - (all[b]?.[0]?.createdAt || 0))[0];
        if (!oldest) break;
        delete all[oldest]; serialized = JSON.stringify(all);
      }
      localStorage.setItem(HISTORY_KEY, serialized);
    } catch (_) { status('Chat history could not be saved on this device.', true); }
  }
  let replyDraft = '';

  const cleanNumber = value => {
    const raw = String(value || '').trim();
    if (!/^\+[0-9\s().-]+$/.test(raw)) return '';
    const digits = raw.replace(/\D/g, '');
    return digits.length >= 8 && digits.length <= 15 ? digits : '';
  };
  const peerId = number => PREFIX + number;
  const displayNumber = number => '+' + number;
  const status = (message, error = false) => {
    if ($('account-state')) { $('account-state').textContent = message; $('account-state').classList.toggle('error', error); }
    if ($('connection-state')) $('connection-state').textContent = message;
  };
  const showScreen = () => {}; // Single responsive workspace.
  const safeName = number => (contacts.find(item => item.num === number) || {}).name || displayNumber(number);
  const setButton = (id, disabled) => { if ($(id)) $(id).disabled = !!disabled; };

  function loadContacts() {
    try {
      const saved = JSON.parse(localStorage.getItem('rebel-connect-contacts-v1') || '[]');
      if (Array.isArray(saved)) contacts = saved.filter(c => c && /^\d{8,15}$/.test(c.num) && typeof c.name === 'string').slice(0, 300);
    } catch (_) { contacts = []; }
  }
  function saveContacts() {
    try { localStorage.setItem('rebel-connect-contacts-v1', JSON.stringify(contacts)); }
    catch (_) { status('Contacts could not be saved on this device.', true); }
  }
  function ensureContact(number) {
    if (!contacts.some(c => c.num === number)) {
      contacts.push({ name: displayNumber(number), num: number });
      saveContacts();
      renderContacts();
    }
  }
  function renderContacts() {
    const list = $('contact-list');
    if (!list) return;
    list.replaceChildren();
    const query = ($('contact-search')?.value || '').toLowerCase();
    const visible = contacts.filter(c => (c.name + c.num).toLowerCase().includes(query));
    if (!visible.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-list';
      empty.innerHTML = '<div class="empty-icon">✦</div><strong>No contacts yet</strong><p>Add a contact using their country-code mobile number.</p>';
      list.appendChild(empty);
      return;
    }
    visible.forEach(contact => {
      const item = document.createElement('button');
      item.type = 'button'; item.className = 'contact-item';
      item.addEventListener('click', () => connectTo(contact.num, true));
      const avatar = document.createElement('span'); avatar.className = 'avatar';
      avatar.textContent = (contact.name || '+').trim().charAt(0).toUpperCase();
      const info = document.createElement('span'); info.className = 'contact-info';
      const name = document.createElement('b'); name.textContent = contact.name;
      const sub = document.createElement('small'); const last=(liveMessages[contact.num]||[]).slice(-1)[0]; sub.textContent = last ? last.message.slice(0,42) : (online[contact.num] ? 'ONLINE' : displayNumber(contact.num));
      info.append(name, sub);
      const dot = document.createElement('i'); dot.className = 'contact-dot' + (online[contact.num] ? ' online' : '');
      const badge = document.createElement('span'); badge.className = 'unread-badge';
      const count = unread[contact.num] || 0; badge.textContent = count > 99 ? '99+' : String(count);
      badge.hidden = count < 1;
      item.append(avatar, info, badge, dot); list.appendChild(item);
    });
  }
  function addContact() {
    const number = cleanNumber($('newnum')?.value);
    if (!number) return status('Enter a valid number with country code.', true);
    const name = $('newname').value.trim().slice(0, 40) || displayNumber(number);
    const found = contacts.find(c => c.num === number);
    if (found) found.name = name; else contacts.push({ name, num: number });
    saveContacts(); $('newname').value = ''; $('newnum').value = '';
    renderContacts(); pingAll();
  }
  function updateChatControls(connected) {
    setButton('send-message', !connected);
    if ($('message-text')) $('message-text').disabled = !connected;
    setButton('voice-call', !connected);
    setButton('video-call', !connected);
    setButton('disconnect-peer', !connected);
  }
  function renderMessage(item, index) {
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble ' + (item.outgoing ? 'outgoing' : 'incoming');
    const body = document.createElement('div'); body.className = 'message-body'; body.textContent = item.message;
    const meta = document.createElement('span'); meta.className = 'message-time';
    meta.textContent = new Date(item.createdAt || Date.now()).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
    const tools = document.createElement('div'); tools.className = 'message-tools';
    const reply = document.createElement('button'); reply.type='button'; reply.textContent='Reply';
    reply.addEventListener('click',()=>{replyDraft=item.message.slice(0,180);$('reply-preview-text').textContent='Replying to: '+replyDraft;$('reply-preview').hidden=false;$('message-text').focus();});
    const copy = document.createElement('button'); copy.type='button'; copy.textContent='Copy';
    copy.addEventListener('click',()=>{if(navigator.clipboard?.writeText)navigator.clipboard.writeText(item.message).catch(()=>status('Copy is unavailable in this browser.',true));else status('Copy is unavailable in this browser.',true);});
    const remove = document.createElement('button'); remove.type='button'; remove.textContent='Delete for me';
    remove.addEventListener('click',()=>{const rows=readHistory(activeNumber);rows.splice(index,1);persistHistory(activeNumber);renderActiveMessages();});
    tools.append(reply,copy,remove); bubble.append(body,meta,tools); return bubble;
  }
  function renderActiveMessages() {
    const list=$('chat-messages'); if(!list)return; list.replaceChildren();
    readHistory(activeNumber).forEach((item,index)=>list.appendChild(renderMessage(item,index)));
    list.scrollTop=list.scrollHeight;
  }
  function appendMessage(message, outgoing) {
    if (!liveMessages[activeNumber]) liveMessages[activeNumber] = readHistory(activeNumber);
    liveMessages[activeNumber].push({ message, outgoing, createdAt:Date.now() });
    if (liveMessages[activeNumber].length > MAX_HISTORY_PER_CHAT) liveMessages[activeNumber].shift();
    persistHistory(activeNumber);
    renderActiveMessages();
  }
  function clearChat() {
    if ($('chat-messages')) $('chat-messages').replaceChildren();
    if ($('message-text')) $('message-text').value = '';
  }
  function setActiveChat(number) {
    activeNumber = number;
    readHistory(number);
    unread[number] = 0;
    renderContacts();
    if ($('cname')) $('cname').textContent = safeName(number);
    if ($('conversation-title-name')) $('conversation-title-name').textContent = safeName(number);
    if ($('conversation-avatar')) $('conversation-avatar').textContent = safeName(number).charAt(0).toUpperCase();
    showScreen('s-chat');
    clearChat();
    renderActiveMessages();
    $('workspace')?.classList.add('chat-open');
    updateChatControls(!!connections[number]?.open);
  }
  function openConnection(connection) {
    const number = connection.peer.startsWith(PREFIX) ? connection.peer.slice(PREFIX.length) : '';
    if (!/^\d{8,15}$/.test(number)) { connection.close(); return; }
    // Only accept inbound channels from numbers the user explicitly saved.
    // Abuse-reduction only: public PeerJS IDs are not proof of identity.
    if (!contacts.some(item => item.num === number)) { connection.close(); return; }
    if (connection.metadata && connection.metadata.ping) {
      connection.on('open', () => { online[number] = true; renderContacts(); connection.close(); });
      return;
    }
    if (connections[number]?.open) { connection.close(); return; }
    ensureContact(number);
    connections[number] = connection;
    online[number] = true;
    connection.on('open', () => {
      if (activeNumber === number) updateChatControls(true);
      status('Connected with ' + safeName(number));
      renderContacts();
    });
    connection.on('data', data => {
      if (typeof data !== 'string' || data.length > MAX_MESSAGE) return;
      if (activeNumber !== number) {
        // Keep messages only in this page session so switching contacts does not lose them.
        // This is not offline delivery: the recipient must be online and the page must remain open.
        if (!liveMessages[number]) liveMessages[number] = readHistory(number);
        liveMessages[number].push({ message: data, outgoing: false, createdAt:Date.now() });
        if (liveMessages[number].length > MAX_HISTORY_PER_CHAT) liveMessages[number].shift();
        persistHistory(number);
        unread[number] = Math.min(999, (unread[number] || 0) + 1);
        renderContacts();
        notify(safeName(number), 'New message received. Open REBEL CONNECT to view it.');
        return;
      }
      appendMessage(data, false);
      if (document.hidden) notify(safeName(number), 'New message received.');
    });
    connection.on('close', () => {
      if (connections[number] === connection) delete connections[number];
      delete liveMessages[number];
      delete unread[number];
      online[number] = false;
      if (activeNumber === number) updateChatControls(false);
      renderContacts();
    });
    connection.on('error', () => { online[number] = false; renderContacts(); });
  }
  function connectTo(number, openAfter = false) {
    if (!peer || peer.destroyed) return status('Activate your number first.', true);
    if (number === myNumber) return status('You cannot connect to your own number.', true);
    ensureContact(number);
    if (connections[number]?.open) {
      if (openAfter) setActiveChat(number);
      return;
    }
    status('Connecting to ' + displayNumber(number) + '…');
    const connection = peer.connect(peerId(number), {
      reliable: true,
      metadata: { app: 'rebel-connect', version: 1 }
    });
    openConnection(connection);
    if (openAfter) setActiveChat(number);
    const timeout = window.setTimeout(() => {
      if (!connection.open) {
        status('This number is offline or unavailable. No message was queued.', true);
        connection.close();
      }
    }, 12000);
    connection.on('open', () => window.clearTimeout(timeout));
  }
  function pingAll() {
    if (!peer || peer.destroyed) return;
    contacts.forEach(contact => {
      if (connections[contact.num]?.open) { online[contact.num] = true; return; }
      const ping = peer.connect(peerId(contact.num), { reliable: false, metadata: { ping: true } });
      let opened = false;
      ping.on('open', () => { opened = true; online[contact.num] = true; renderContacts(); ping.close(); });
      ping.on('error', () => { online[contact.num] = false; renderContacts(); });
      window.setTimeout(() => {
        if (!opened) { online[contact.num] = false; renderContacts(); try { ping.close(); } catch (_) {} }
      }, 5000);
    });
  }
  function sendMessage() {
    const input = $('message-text');
    let message = (input?.value || '').trim();
    if(replyDraft){message='↪ '+replyDraft+'\n'+message;}
    const connection = connections[activeNumber];
    if (!message || message.length > MAX_MESSAGE || !connection?.open) return;
    try {
      connection.send(message);
      appendMessage(message, true);
      input.value = ''; replyDraft=''; if($('reply-preview'))$('reply-preview').hidden=true;
    } catch (_) { status('Message could not be sent. Reconnect and try again.', true); }
  }
  function notify(title, body) {
    playBeep();
    if ('Notification' in window && Notification.permission === 'granted') {
      try { const notification = new Notification(title, { body, tag: 'rebel-connect' }); notification.onclick = () => { window.focus(); notification.close(); }; } catch (_) {}
    }
  }
  let audioContext;
  function playBeep() {
    try {
      audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator(), gain = audioContext.createGain();
      oscillator.frequency.value = 760; gain.gain.value = 0.08;
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(); oscillator.stop(audioContext.currentTime + 0.18);
    } catch (_) {}
  }
  async function acquireMedia(video) {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error('This browser does not support camera/microphone access.');
    return navigator.mediaDevices.getUserMedia({ audio: true, video: !!video });
  }
  function showCallStage() {
    if ($('media-stage')) $('media-stage').hidden = false;
    if ($('vids')) $('vids').style.display = 'flex';
  }
  function stopMediaTracks() {
    if (localStream) localStream.getTracks().forEach(track => track.stop());
    localStream = null;
    if ($('local-video')) $('local-video').srcObject = null;
    if ($('remote-video')) $('remote-video').srcObject = null;
    if ($('remote-audio')) $('remote-audio').srcObject = null;
    if ($('media-stage')) $('media-stage').hidden = true;
    if ($('vids')) $('vids').style.display = 'none';
  }
  function finishCall(closePeerCall = true) {
    if (ringTimer) window.clearInterval(ringTimer);
    ringTimer = null;
    const current = activeCall; activeCall = null;
    if (closePeerCall && current) { try { current.close(); } catch (_) {} }
    stopMediaTracks();
    setButton('end-call', true);
    setButton('accept-call', true); setButton('reject-call', true);
    if ($('inc')) $('inc').style.display = 'none';
    if ($('call-state')) $('call-state').textContent = 'Call ended';
    status('Call ended');
  }
  async function startCall(video) {
    if (!activeNumber) return status('Open a contact first.', true);
    try {
      localStream = await acquireMedia(video);
      $('local-video').srcObject = localStream;
      $('local-video').hidden = !video;
      showCallStage();
      const call = peer.call(peerId(activeNumber), localStream, { metadata: { video: !!video } });
      if (!call) throw new Error('PeerJS could not start the call.');
      activeCall = call;
      bindCall(call, activeNumber, video);
      setButton('end-call', false);
      if ($('call-state')) $('call-state').textContent = video ? 'Calling · video' : 'Calling · voice';
      status('Calling ' + safeName(activeNumber) + '…');
    } catch (error) {
      finishCall(false);
      status(error.message || 'Microphone/camera permission denied.', true);
    }
  }
  function bindCall(call, number, video) {
    call.on('stream', remote => {
      $('remote-video').srcObject = remote;
      $('remote-video').muted = true;
      $('remote-audio').srcObject = remote;
      $('remote-audio').play().catch(() => status('Tap once to enable incoming audio.'));
      $('remote-video').hidden = !remote.getVideoTracks().length;
      showCallStage();
      if ($('call-state')) $('call-state').textContent = video ? 'Video call connected' : 'Voice call connected';
    });
    call.on('close', () => { if (activeCall === call) finishCall(false); });
    call.on('error', error => { status('Call error: ' + (error.type || 'network issue'), true); if (activeCall === call) finishCall(false); });
  }
  async function acceptCall() {
    const call = pendingCall;
    if (!call) return;
    const number = call.peer.slice(PREFIX.length);
    const video = !!call.metadata?.video;
    try {
      localStream = await acquireMedia(video);
      $('local-video').srcObject = localStream;
      $('local-video').hidden = !video;
      call.answer(localStream);
      activeCall = call; pendingCall = null;
      bindCall(call, number, video);
      showCallStage();
      setButton('end-call', false);
      if ($('inc')) $('inc').style.display = 'none';
      if (ringTimer) window.clearInterval(ringTimer);
      ringTimer = null;
      status('Call connected with ' + safeName(number));
    } catch (error) {
      status(error.message || 'Microphone/camera permission denied.', true);
      rejectCall();
    }
  }
  function rejectCall() {
    if (ringTimer) window.clearInterval(ringTimer);
    ringTimer = null;
    if (pendingCall) { try { pendingCall.close(); } catch (_) {} }
    pendingCall = null;
    if ($('inc')) $('inc').style.display = 'none';
    setButton('accept-call', true); setButton('reject-call', true);
  }
  function onIncomingCall(call) {
    const number = call.peer.startsWith(PREFIX) ? call.peer.slice(PREFIX.length) : '';
    if (!/^\d{8,15}$/.test(number) || number === myNumber || !contacts.some(item => item.num === number)) {
      // Unknown callers are rejected; save a contact manually before expecting calls.
      call.close();
      return;
    }
    if (pendingCall) { try { pendingCall.close(); } catch (_) {} }
    pendingCall = call;
    if ($('incName')) $('incName').textContent = safeName(number);
    if ($('incType')) $('incType').textContent = (call.metadata?.video ? 'Video' : 'Voice') + ' call incoming';
    if ($('inc')) $('inc').style.display = 'flex';
    setButton('accept-call', false); setButton('reject-call', false);
    if (ringTimer) window.clearInterval(ringTimer);
    ringTimer = window.setInterval(playBeep, 1200);
    notify('Incoming REBEL CONNECT call', safeName(number) + ' is calling.');
    call.on('close', () => { if (pendingCall === call) rejectCall(); });
  }
  async function copyConnectId() {
    if (!myNumber) return status('Activate your Connect ID first.', true);
    const value = displayNumber(myNumber);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const field = document.createElement('textarea');
        field.value = value; field.setAttribute('readonly', '');
        field.style.position = 'fixed'; field.style.opacity = '0';
        document.body.appendChild(field); field.select();
        const copied = document.execCommand('copy'); field.remove();
        if (!copied) throw new Error('Copy unavailable');
      }
      status('Your REBEL CONNECT ID was copied.');
    } catch (_) {
      status('Could not copy automatically. Your ID is ' + value, true);
    }
  }
  async function shareConnectId() {
    if (!myNumber) return status('Activate your Connect ID first.', true);
    const value = displayNumber(myNumber);
    const payload = {
      title: 'REBEL CONNECT',
      text: 'Connect with me on REBEL CONNECT. My Connect ID: ' + value,
      url: 'https://rebelbihta.github.io/-rebel-official/connect.html'
    };
    try {
      if (navigator.share) await navigator.share(payload);
      else await copyConnectId();
    } catch (error) {
      if (error?.name !== 'AbortError') status('Sharing is unavailable. Use Copy My Connect ID.', true);
    }
  }
  function reconnectPeer() {
    if (!myNumber) return status('Activate your Connect ID first.', true);
    try {
      if (peer && !peer.destroyed) {
        if (!peer.disconnected) return status('Your signalling connection is already active.');
        peer.reconnect();
        status('Trying to reconnect to PeerJS signalling…');
      } else {
        activate(myNumber);
      }
    } catch (_) {
      activate(myNumber);
    }
  }

  function activate(number) {
    if (!window.Peer) return status('PeerJS library did not load. Refresh and try again.', true);
    if (peer) { try { peer.destroy(); } catch (_) {} }
    myNumber = number; destroyed = false;
    status('Connecting to PeerJS signalling…');
    const instance = new Peer(peerId(number), { debug: 1 });
    peer = instance;
    instance.on('open', id => {
      if (peer !== instance || destroyed) return;
      if ($('me')) $('me').textContent = displayNumber(number);
      $('account-state').textContent = 'Online · Peer ID: ' + id;
      $('account-state').classList.remove('error');
      $('setup-status').textContent = 'PEERJS CONNECTED';
      $('setup-status').classList.add('ready');
      setButton('copy-my-id', false); setButton('share-my-id', false); setButton('reconnect-peer', true);
      showScreen('s-list');
      renderContacts(); pingAll();
      if (pingTimer) window.clearInterval(pingTimer);
      pingTimer = window.setInterval(pingAll, 20000);
      if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
    });
    instance.on('connection', openConnection);
    instance.on('call', onIncomingCall);
    instance.on('disconnected', () => {
      setButton('reconnect-peer', false);
      status('Signalling disconnected · reconnecting…', true);
      window.setTimeout(() => { if (peer === instance && !destroyed && !instance.destroyed) { try { instance.reconnect(); } catch (_) {} } }, 1500);
    });
    instance.on('close', () => { if (peer === instance) { setButton('reconnect-peer', false); status('Peer connection closed. Tap Reconnect Signal to retry.', true); } });
    instance.on('error', error => {
      if (peer !== instance) return;
      if (error.type === 'network' || error.type === 'server-error') setButton('reconnect-peer', false);
      const messages = {
        'unavailable-id': 'This number is already active on another device. Close that session first.',
        'peer-unavailable': 'That number is not online. No offline message will be delivered.',
        'network': 'Network error. Check your connection and retry.',
        'server-error': 'PeerJS signalling server error. Try again later.'
      };
      status(messages[error.type] || ('PeerJS error: ' + error.type), true);
    });
  }
  function login(event) {
    event?.preventDefault();
    const number = cleanNumber($('own-phone')?.value);
    if (!number) return status('Enter a valid international number, e.g. +91 9876543210.', true);
    if (number.length < 8) return status('Number is too short.', true);
    if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
    activate(number);
  }
  function disconnect() {
    destroyed = true;
    if (pingTimer) window.clearInterval(pingTimer);
    pingTimer = null;
    rejectCall(); finishCall();
    Object.values(connections).forEach(connection => { try { connection.close(); } catch (_) {} });
    connections = Object.create(null); online = Object.create(null);
    if (peer) { try { peer.destroy(); } catch (_) {} }
    peer = null; myNumber = ''; activeNumber = '';
    clearChat(); Object.keys(liveMessages).forEach(key => delete liveMessages[key]); unread = Object.create(null); showScreen('s-login');
    $('setup-status').textContent = 'DISCONNECTED';
    $('setup-status').classList.remove('ready');
    setButton('copy-my-id', true); setButton('share-my-id', true); setButton('reconnect-peer', true);
    status('Disconnected. Your in-memory messages have been cleared.');
  }

  loadContacts();
  $('identity-form')?.addEventListener('submit', login);
  $('connect-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const number = cleanNumber($('peer-phone')?.value);
    if (!number) return status('Enter a valid friend number with country code.', true);
    $('peer-phone').value = '';
    connectTo(number, true);
  });
  $('add-contact-form')?.addEventListener('submit', event => { event.preventDefault(); addContact(); });
  $('contact-search')?.addEventListener('input', renderContacts);
  $('account-toggle')?.addEventListener('click',()=>{const panel=$('account-panel');const open=!panel.classList.contains('open');panel.classList.toggle('open',open);$('account-toggle').setAttribute('aria-expanded',String(open));});
  $('emoji-toggle')?.addEventListener('click',()=>{$('emoji-panel').hidden=!$('emoji-panel').hidden;});
  $('emoji-panel')?.addEventListener('click',event=>{const button=event.target.closest('button');if(!button)return;const input=$('message-text');if(input&&!input.disabled){input.value+=button.textContent;input.focus();}$('emoji-panel').hidden=true;});
  $('cancel-reply')?.addEventListener('click',()=>{replyDraft='';$('reply-preview').hidden=true;});
  $('send-message')?.addEventListener('click', sendMessage);
  $('clear-chat-history')?.addEventListener('click', () => {
    if (!activeNumber) return;
    if (!window.confirm('Delete this conversation history from this device? This will not delete the other person’s copy.')) return;
    liveMessages[activeNumber] = [];
    persistHistory(activeNumber);
    renderActiveMessages();
    status('This conversation history was cleared on this device.');
  });
  $('message-text')?.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); sendMessage(); } });
  $('voice-call')?.addEventListener('click', () => startCall(false));
  $('video-call')?.addEventListener('click', () => startCall(true));
  $('end-call')?.addEventListener('click', () => finishCall());
  $('accept-call')?.addEventListener('click', acceptCall);
  $('reject-call')?.addEventListener('click', rejectCall);
  $('disconnect-peer')?.addEventListener('click', () => {
    if (activeNumber && connections[activeNumber]) connections[activeNumber].close();
    delete connections[activeNumber]; updateChatControls(false); status('Disconnected from contact.');
  });
  $('back')?.addEventListener('click', () => { activeNumber = ''; updateChatControls(false); $('workspace')?.classList.remove('chat-open'); });
  $('logout')?.addEventListener('click', disconnect);
  $('copy-my-id')?.addEventListener('click', copyConnectId);
  $('share-my-id')?.addEventListener('click', shareConnectId);
  $('reconnect-peer')?.addEventListener('click', reconnectPeer);
  $('workspace')?.setAttribute('id','workspace');
  window.addEventListener('pagehide', () => {
    destroyed = true;
    if (pingTimer) window.clearInterval(pingTimer);
    if (ringTimer) window.clearInterval(ringTimer);
    if (localStream) localStream.getTracks().forEach(track => track.stop());
    if (peer) { try { peer.destroy(); } catch (_) {} }
  });
  renderContacts();
})();