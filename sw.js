// Deixa o app instalável e abre a tela mesmo com internet fraca. Os dados sempre vêm da planilha.
const VERSAO = 'tarefas-v1';
const ARQUIVOS = [
  './', './index.html', './painel.html', './config.js', './estilo.css',
  './app.webmanifest', './painel.webmanifest',
  './app-192.png', './app-512.png', './app-apple.png',
  './painel-192.png', './painel-512.png', './painel-apple.png',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.indexOf('tarefas-') === 0 && k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request)
    .then(r => { const copia = r.clone(); caches.open(VERSAO).then(c => c.put(e.request, copia)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
