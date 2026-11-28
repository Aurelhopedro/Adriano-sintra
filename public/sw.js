// Service Worker — Adriano Sintra
// Estratégia: Cache First para assets locais, Network First para HTML

// ⚠️ Incrementar este número sempre que alterar ficheiros — força limpeza do cache antigo
const CACHE_NAME = 'adriano-sintra-v6';

// Apenas ficheiros que EXISTEM no repositório
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './manifest.json',

  // Imagens de fundo e UI
  './assets/background-texture.jpg',
  './assets/confetti-bg.jpg',
  './assets/final-bg.jpg',
  './assets/garden-bg.jpg',
  './assets/hero-photo.jpg',
  './assets/letter-paper.jpg',
  './assets/playlist-cover.jpg',
  './assets/star-bg.jpg',
  './assets/tree-bg.jpg',
  './assets/video-thumbnail.jpg',

  // Galeria principal (gallery-1 a gallery-8 existem)
  './assets/gallery-1.jpg',
  './assets/gallery-2.jpg',
  './assets/gallery-3.jpg',
  './assets/gallery-4.jpg',
  './assets/gallery-5.jpg',
  './assets/gallery-6.jpg',
  './assets/gallery-7.jpg',
  './assets/gallery-8.jpg',

  // Músicas — nomes EXATOS dos ficheiros no repositório
  './assets/music/música de fundo (1).mp3',
  './assets/music/NÃO_TOCA_NA_BECA_-_Adjacente_Work_é_Work(256k).mp3',

  // Galeria Gsstúdioangola — ficheiros que EXISTEM
  './assets/galeria/Gsstúdioangola-4.jpg',
  './assets/galeria/Gsstúdioangola-5.jpg',
  './assets/galeria/Gsstúdioangola-13.jpg',
  './assets/galeria/Gsstúdioangola-16.jpg',
  './assets/galeria/Gsstúdioangola-18.jpg',
  './assets/galeria/Gsstúdioangola-22.jpg',
  './assets/galeria/Gsstúdioangola-26.jpg',
  './assets/galeria/Gsstúdioangola-30.jpg',
  './assets/galeria/Gsstúdioangola-31.jpg',
  './assets/galeria/Gsstúdioangola-34.jpg',
  './assets/galeria/Gsstúdioangola-38.jpg',
  './assets/galeria/Gsstúdioangola-47.jpg',
  './assets/galeria/Gsstúdioangola-52.jpg',
  './assets/galeria/Gsstúdioangola-62.jpg',
  './assets/galeria/Gsstúdioangola-68.jpg',
  './assets/galeria/Gsstúdioangola-69.jpg',
  './assets/galeria/Gsstúdioangola-73.jpg',
  './assets/galeria/Gsstúdioangola-73-1.jpg',
  './assets/galeria/Gsstúdioangola-74.jpg',
  './assets/galeria/Gsstúdioangola-75.jpg',
  './assets/galeria/Gsstúdioangola-76.jpg',
  './assets/galeria/Gsstúdioangola-78.jpg',
  './assets/galeria/Gsstúdioangola-80.jpg',
];

// Instalar SW — faz cache dos assets essenciais
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        PRECACHE_ASSETS.map((url) =>
          cache.add(url).catch((err) => {
            console.warn('[SW] Falhou ao cachear:', url, err);
          })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// Ativar SW — apaga TODOS os caches antigos
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => {
            console.log('[SW] A apagar cache antigo:', name);
            return caches.delete(name);
          })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch — Network First para HTML, Cache First para assets
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  const isLocal = url.origin === self.location.origin;
  const isHTML = event.request.destination === 'document' || url.pathname.endsWith('.html') || url.pathname === '/';

  if (!isLocal) {
    event.respondWith(
      fetch(event.request).catch(() => new Response('', { status: 503 }))
    );
    return;
  }

  // HTML — Network First (sempre busca versão mais recente)
  if (isHTML) {
    event.respondWith(
      fetch(event.request).then((response) => {
        if (!response || response.status !== 200) return response;
        const toCache = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, toCache));
        return response;
      }).catch(() =>
        caches.match(event.request).then((cached) => cached || new Response('Offline', { status: 503 }))
      )
    );
    return;
  }

  // Assets — Network First para música (evita cache de ficheiros errados)
  const isAudio = url.pathname.includes('/music/');
  if (isAudio) {
    event.respondWith(
      fetch(event.request).then((response) => {
        if (!response || response.status !== 200) return response;
        const toCache = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, toCache));
        return response;
      }).catch(() =>
        caches.match(event.request).then((cached) => cached || new Response('', { status: 503 }))
      )
    );
    return;
  }

  // Outros assets locais — Cache First
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200) return response;
        const toCache = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, toCache));
        return response;
      }).catch(() => new Response('Offline', { status: 503 }));
    })
  );
});
