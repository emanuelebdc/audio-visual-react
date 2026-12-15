const CACHE_NAME = 'audio-visual-react-v700';
const ASSETS = ['./','./index.html','./style.css?v=700','./app.js?v=700','./catalog.js?v=700','./vendor/radiant/LICENSE','./vendor/radiant/UPSTREAM.md','./vendor/radiant/aurora-curtain.html','./vendor/radiant/previews/aurora-curtain.webp','./vendor/radiant/velvet-spotlight.html','./vendor/radiant/previews/velvet-spotlight.webp','./vendor/radiant/moonlit-ripple.html','./vendor/radiant/previews/moonlit-ripple.webp','./vendor/radiant/silk-cascade.html','./vendor/radiant/previews/silk-cascade.webp','./vendor/radiant/torn-paper.html','./vendor/radiant/previews/torn-paper.webp','./vendor/radiant/stardust-veil.html','./vendor/radiant/previews/stardust-veil.webp','./vendor/radiant/analog-drift.html','./vendor/radiant/previews/analog-drift.webp','./vendor/radiant/flow-field.html','./vendor/radiant/previews/flow-field.webp','./vendor/radiant/digital-rain.html','./vendor/radiant/previews/digital-rain.webp','./visuals.js?v=700','./qrcode.min.js?v=700','./qr-overlay.js?v=700','./manifest.webmanifest','./assets/ema-portrait.jpg','./assets/icon-192.png','./assets/icon-512.png','./assets/apple-touch-icon.png','./LICENSE','./THIRD-PARTY-NOTICES.md'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('audio-visual-react-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', event => {
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin) return;
  if(request.mode==='navigate') {
    event.respondWith(fetch(request).then(response=>{
      if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE_NAME).then(c=>c.put(request,copy)));}
      return response;
    }).catch(async()=>await caches.match(request)||await caches.match('./index.html')||Response.error()));
    return;
  }
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request)));
});
