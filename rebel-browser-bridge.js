/* REBEL global in-site browser routing. External HTTP(S) links open in REBEL Browser unless explicitly opted out. */
(()=>{'use strict';
const SITE_ROOT=new URL('/-rebel-official/',location.origin);const BASE=new URL('rebel-browser.html',SITE_ROOT);
function safe(raw){try{const u=new URL(raw,location.href);if(!['https:','http:'].includes(u.protocol)||u.username||u.password)return null;return u.href}catch(e){return null}}
function open(raw){const url=safe(raw);if(!url)return false;const target=new URL(BASE.href);target.searchParams.set('url',url);location.href=target.href;return true}
window.REBEL=window.REBEL||{};window.REBEL.openInBrowser=open;window.REBEL.browserUrl=raw=>{const url=safe(raw);if(!url)return '';const target=new URL(BASE.href);target.searchParams.set('url',url);return target.href};
document.addEventListener('click',event=>{const a=event.target.closest&&event.target.closest('a[href]');if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;if(a.hasAttribute('download')||a.hasAttribute('data-external')||a.hasAttribute('data-no-rebel-browser'))return;const href=a.getAttribute('href');if(!href||href[0]==='#'||/^(?:javascript:|mailto:|tel:|sms:|upi:|intent:)/i.test(href))return;const dest=safe(a.href);if(!dest)return;const target=new URL(dest);if(target.origin===location.origin)return;if(a.dataset.rebelBrowser==='off')return;event.preventDefault();open(dest)});
})();
