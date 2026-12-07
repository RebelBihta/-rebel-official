'use strict';
/* Fail-closed foundation: no OTP, chat, presence, uploads or calls are simulated.
   Enable a real adapter only after docs/REBEL_CONNECT_PLAN.md security gates pass. */
(() => {
  const search = document.getElementById('contact-search');
  const form = document.getElementById('otp-form');
  const phone = document.getElementById('phone');
  const state = document.getElementById('connection-state');
  if (search) search.addEventListener('input', () => {
    const list = document.getElementById('contact-list');
    if (!list) return;
    list.innerHTML = search.value.trim()
      ? '<div class="empty-icon">⌕</div><strong>No contacts loaded</strong><p>Contacts are not uploaded or searched before secure setup.</p>'
      : '<div class="empty-icon">✦</div><strong>Your chats will appear here</strong><p>Sign in and connect with someone to start a private conversation.</p>';
  });
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (phone && phone.value.trim()) {
      if (state) state.textContent = 'Authentication provider setup required';
      window.alert('REBEL CONNECT OTP is not enabled yet. No SMS was sent. Provider configuration and abuse protection are required before login can be activated.');
    }
  });
})();