const PREFIX = 'company-app:';
const CACHE = PREFIX + '1974b1074518';
const PACKAGE = ["./app.css","./app.js","./hero-motion-poster-T2PKJXBD.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./index.html","./manifest.webmanifest","./p1-IQ25XKMR.png","./p2-QRRIFNGB.png","./p3-PUQSCC4Q.png","./p4-QSO3XVBB.png","./p5-IZCIUKMF.png","./p6-VQY3FTHZ.png","./p7-L5HCCMEY.png"];
self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PACKAGE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
    event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
    const fallback = async () => {
        const cache = await caches.open(CACHE);
        const found = await cache.match(req) || (req.mode === 'navigate' && await cache.match('./index.html'));
        return found || Response.error();
    };
    event.respondWith(fetch(req).catch(fallback));
});
