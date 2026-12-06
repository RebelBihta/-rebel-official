(() => {
const $ = id => document.getElementById(id);
const video = $('live-video');
let hls = null, channels = [];
const GITHUB_PLAYLIST = 'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlists/playlist_india.m3u8';
const HINDI_CHANNELS = new Set(['ndtv india','abp news','dd national','dd news','dd india','dd bharati','dd kisan','dd urdu','india today','aaj tak','india tv','tv9 bharatvarsh','republic bharat','news18 india','news18 up uttarakhand','zee news','news24','good news today','abp ganga']);
const validStream = value => {
  try {
    const u = new URL(value.trim());
    return u.protocol === 'https:' && !u.username && !u.password && /\.m3u8(?:$|[?#])/i.test(u.pathname + u.search + u.hash) && !/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/i.test(u.hostname);
  } catch (_) { return false; }
};
function play(url, title) {
  if (!validStream(url)) { $('player-status').textContent = 'ENTER A VALID HTTPS M3U8 URL'; return; }
  if (hls) { hls.destroy(); hls = null; }
  video.pause(); video.removeAttribute('src'); video.load();
  $('player-placeholder').hidden = true;
  $('player-status').textContent = 'LOADING';
  if (window.Hls && Hls.isSupported()) {
    hls = new Hls({ enableWorker: true, lowLatencyMode: true });
    hls.loadSource(url); hls.attachMedia(video);
    hls.on(Hls.Events.MANIFEST_PARSED, () => { $('player-status').textContent = 'READY · TAP PLAY'; video.play().catch(() => {}); });
    hls.on(Hls.Events.ERROR, (_, data) => { if (data.fatal) $('player-status').textContent = 'STREAM ERROR / CORS / UNAVAILABLE'; });
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = url; video.play().then(() => $('player-status').textContent = 'PLAYING').catch(() => $('player-status').textContent = 'TAP PLAY');
  } else $('player-status').textContent = 'HLS NOT SUPPORTED ON THIS DEVICE';
  $('stream-url').value = url;
}
function isYoutubeUrl(value) {
  try { const u=new URL(value); return u.protocol==='https:' && (u.hostname==='youtube.com'||u.hostname.endsWith('.youtube.com')||u.hostname==='youtu.be'); } catch (_) { return false; }
}
function parseGithubHindiM3U(text) {
  const lines=text.replace(/^\\uFEFF/,'').split(/\\r?\\n/); const parsed=[]; let name='Live channel';
  for(const raw of lines){const line=raw.trim();if(!line)continue;
    if(line.startsWith('#EXTINF')){const comma=line.lastIndexOf(',');name=comma>=0?line.slice(comma+1).replace(/Ⓨ/g,'').trim():'Live channel';}
    else if(!line.startsWith('#')){
      const key=name.toLowerCase();
      if(HINDI_CHANNELS.has(key)&&(validStream(line)||isYoutubeUrl(line))) parsed.push({name,url:line,type:validStream(line)?'hls':'youtube'});
      name='Live channel';
    }
  }
  return parsed;
}
async function loadHindiGithub(){
  const button=$('load-hindi-github');button.disabled=true;button.textContent='LOADING GITHUB PLAYLIST…';$('player-status').textContent='FETCHING PUBLIC HINDI CHANNEL LIST';
  try{
    const response=await fetch(GITHUB_PLAYLIST,{cache:'no-store'});
    if(!response.ok)throw new Error('Playlist request failed');
    const text=await response.text();const imported=parseGithubHindiM3U(text);
    if(!imported.length)throw new Error('No matching channels found');
    channels=imported;render();$('player-status').textContent=channels.length+' HINDI CHANNELS LOADED FROM GITHUB';
  }catch(error){
    $('player-status').textContent='GITHUB LIST UNAVAILABLE · OPEN SOURCE PLAYLIST';
    const status=$('channel-list');status.replaceChildren();const p=document.createElement('p');p.className='empty';p.textContent='GitHub playlist could not be fetched in this browser. Use SOURCE PLAYLIST to view the public M3U, or try again later.';status.append(p);
  }finally{button.disabled=false;button.textContent='LOAD HINDI CHANNELS FROM GITHUB';}
}
function render() {
  const root = $('channel-list'); root.replaceChildren();
  if (!channels.length) { const p=document.createElement('p');p.className='empty';p.textContent='No channels loaded. Import your authorised M3U playlist.';root.append(p);return; }
  channels.forEach(ch => { const b=document.createElement('button');b.className='channel-item';b.type='button';b.textContent=ch.name;const s=document.createElement('small');s.textContent=ch.type==='youtube'?'OFFICIAL YOUTUBE LIVE · OPEN ↗':'HLS STREAM · PLAY HERE';b.append(s);b.addEventListener('click',()=>{if(ch.type==='youtube'){window.open(ch.url,'_blank','noopener,noreferrer');$('player-status').textContent='OPENING OFFICIAL YOUTUBE CHANNEL';}else play(ch.url,ch.name);});root.append(b); });
}
function parseM3U(text) {
  const lines=text.replace(/^\uFEFF/,'').split(/\r?\n/); const parsed=[]; let name='Live channel';
  for (const raw of lines) { const line=raw.trim(); if (!line) continue;
    if (line.startsWith('#EXTINF')) { const comma=line.lastIndexOf(',');name=comma>=0?line.slice(comma+1).trim():'Live channel'; }
    else if (!line.startsWith('#') && validStream(line)) { parsed.push({name:name||'Live channel',url:line});name='Live channel'; }
  }
  return parsed.slice(0,300);
}
$('load-hindi-github').addEventListener('click',loadHindiGithub);\n$('play-url').addEventListener('click',()=>play($('stream-url').value,'Custom authorised stream'));
$('stream-url').addEventListener('keydown',e=>{if(e.key==='Enter')play($('stream-url').value,'Custom authorised stream')});
$('m3u-file').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;try{const text=await f.text();channels=parseM3U(text);render();$('player-status').textContent=channels.length+' AUTHORISED ENTRIES LOADED';}catch(_){$('player-status').textContent='PLAYLIST COULD NOT BE READ';}e.target.value='';});
$('load-demo').addEventListener('click',()=>alert('Use a playlist supplied by a broadcaster or provider that has authorised you to view it. Import an .m3u file or paste a direct HTTPS .m3u8 URL. REBEL does not provide pirate channel lists.'));
video.addEventListener('playing',()=>$('player-status').textContent='PLAYING');
video.addEventListener('waiting',()=>$('player-status').textContent='BUFFERING');
video.addEventListener('error',()=>$('player-status').textContent='SOURCE UNAVAILABLE');
$('year').textContent=new Date().getFullYear();
render();
})();