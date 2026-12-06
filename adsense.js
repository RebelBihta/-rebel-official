/* Google AdSense loader for THE REBEL OFFICIAL.
   Set SITE.adsenseClientId to your own ca-pub-... ID after adding the site in AdSense.
   This intentionally does nothing until a valid publisher ID is supplied. */
(()=>{'use strict';
 const client=window.SITE&&window.SITE.adsenseClientId;
 if(!/^ca-pub-\d{16}$/.test(client||''))return;
 if(document.querySelector('script[data-rebel-adsense],script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'))return;
 const s=document.createElement('script');
 s.async=true;s.crossOrigin='anonymous';s.dataset.rebelAdsense='true';
 s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(client);
 document.head.appendChild(s);
})();