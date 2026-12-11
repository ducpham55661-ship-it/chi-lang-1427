// Chi Lang 1427 - luu dem de mo lai khong can mang. Tu sinh boi dung-web.py, dung sua tay.
const PB = 'chilang-20261211-2318-e80553c9';
const TEP = ["./", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.audio.position.worklet.js", "index.audio.worklet.js", "index.html", "index.icon.png", "index.jpg", "index.js", "index.pck", "index.wasm", "manifest.webmanifest"];
self.addEventListener('install', e => { e.waitUntil(caches.open(PB).then(c => c.addAll(TEP)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('chilang-') && k !== PB).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
	const u = new URL(e.request.url);
	if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.indexOf('/_') >= 0) return;
	e.respondWith(caches.open(PB).then(c => c.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))));
});
