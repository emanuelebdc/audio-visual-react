const CACHE_NAME = 'audio-visual-react-v600';
const ASSETS = ['./','./index.html','./style.css?v=600','./app.js?v=600','./visuals.js?v=600','./qrcode.min.js?v=600','./qr-overlay.js?v=600','./manifest.webmanifest','./assets/ema-portrait.jpg','./assets/icon-192.png','./assets/icon-512.png','./assets/apple-touch-icon.png','./LICENSE','./THIRD-PARTY-NOTICES.md'];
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
