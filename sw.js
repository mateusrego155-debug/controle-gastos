// Guarda a página para abrir sem internet. Suba a versão (v1 -> v2) quando mudar algum arquivo.
const V = 'controle-gastos-v38', ARQ = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png','jakarta.woff2','logo-nubank.png','logo-inter.png','logo-bradesco.png','logo-picpay.png','card-bradesco.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ARQ)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; // planilha e outros sites vão direto
  // primeiro a internet (sempre a versão nova); sem internet, usa a guardada
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { const c = r.clone(); caches.open(V).then(ch => ch.put(e.request, c)); return r; }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
