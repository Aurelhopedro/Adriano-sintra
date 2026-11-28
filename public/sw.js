// Service Worker — Adriano Sintra
// Estratégia: Cache First para assets locais, Network First para externos

const CACHE_NAME = 'adriano-sintra-v1';

// Ficheiros essenciais para funcionar offline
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

  // Galeria principal
  './assets/gallery-1.jpg',
  './assets/gallery-2.jpg',
  './assets/gallery-3.jpg',
  './assets/gallery-4.jpg',
  './assets/gallery-5.jpg',
  './assets/gallery-6.jpg',
  './assets/gallery-7.jpg',
  './assets/gallery-8.jpg',

  // Ícone da app
  './assets/foto do aplicativo.png',

  // Músicas
  './assets/music/GABRIELA ROCHA- ATOS 2.m4a',
  './assets/music/GABRIELA ROCHA- Eu Navegarei.m4a',
  './assets/music/Gabriela Joana (1).mp3',
  './assets/music/Gabriela Joana.mp3',
  './assets/music/NÃO_TOCA_NA_BECA_-_Adjacente_Work_é_Work(256k).mp3',
  './assets/music/música de fundo.mp3',

  // Vídeo
  './assets/Videos/I.c',

  // Nota
  './assets/Nota/Txte.txt',
  './assets/Nota/foto da mãe.jpg',
  './assets/Nota/foto do pai.png',

  // Galeria completa
  './assets/galeria/IMG_1132.jpg',
  './assets/galeria/IMG_1334.jpg',
  './assets/galeria/IMG_1336.jpg',
  './assets/galeria/IMG_1337.jpg',
  './assets/galeria/IMG_1338.jpg',
  './assets/galeria/IMG_1339.jpg',
  './assets/galeria/IMG_1340.jpg',
  './assets/galeria/IMG_1341.jpg',
  './assets/galeria/IMG_1344.jpg',
  './assets/galeria/IMG_1345.jpg',
  './assets/galeria/IMG_1346.jpg',
  './assets/galeria/IMG_1347.jpg',
  './assets/galeria/IMG_1348.jpg',
  './assets/galeria/IMG_1349.jpg',
  './assets/galeria/IMG_1350.jpg',
  './assets/galeria/IMG_1351.jpg',
  './assets/galeria/IMG_1352.jpg',
  './assets/galeria/IMG_1353.jpg',
  './assets/galeria/IMG_1354.jpg',
  './assets/galeria/IMG_1355.jpg',
  './assets/galeria/IMG_1356.jpg',
  './assets/galeria/IMG_1357.jpg',
  './assets/galeria/IMG_1358.jpg',
  './assets/galeria/IMG_1359.jpg',
  './assets/galeria/IMG_1360.jpg',
  './assets/galeria/IMG_1361.jpg',
  './assets/galeria/IMG_1362.jpg',
  './assets/galeria/IMG_1363.jpg',
  './assets/galeria/IMG_1364.jpg',
  './assets/galeria/IMG_1365.jpg',
  './assets/galeria/IMG_1366.jpg',
  './assets/galeria/IMG_1367.jpg',
  './assets/galeria/IMG_1369-1.jpg',
  './assets/galeria/IMG_1370.jpg',
  './assets/galeria/IMG_1371.jpg',
  './assets/galeria/IMG_1372.jpg',
  './assets/galeria/IMG_1374.jpg',
  './assets/galeria/IMG_1375.jpg',
  './assets/galeria/IMG_1376.jpg',
  './assets/galeria/IMG_1377.jpg',
  './assets/galeria/IMG_1378.jpg',
  './assets/galeria/IMG_1379.jpg',
  './assets/galeria/IMG_1380.jpg',
  './assets/galeria/IMG_1381.jpg',
  './assets/galeria/IMG_1382.jpg',
  './assets/galeria/IMG_1383.jpg',
  './assets/galeria/IMG_1385.jpg',
  './assets/galeria/IMG_1386.jpg',
  './assets/galeria/IMG_1387.jpg',
  './assets/galeria/IMG_1388.jpg',
  './assets/galeria/IMG_1389.jpg',
  './assets/galeria/IMG_1390.jpg',
  './assets/galeria/IMG_1391.jpg',
  './assets/galeria/IMG_1392.jpg',
  './assets/galeria/IMG_1393.jpg',
  './assets/galeria/IMG_1394.jpg',
  './assets/galeria/IMG_1395.jpg',
  './assets/galeria/IMG_1397.jpg',
  './assets/galeria/IMG_1398.jpg',
  './assets/galeria/IMG_1399.jpg',
  './assets/galeria/IMG_1400.jpg',
  './assets/galeria/IMG_1401.jpg',
  './assets/galeria/IMG_1402.jpg',
  './assets/galeria/IMG_1403.jpg',
  './assets/galeria/IMG_1404.jpg',
  './assets/galeria/IMG_1405.jpg',
  './assets/galeria/IMG_1406.jpg',
  './assets/galeria/IMG_1408.jpg',
  './assets/galeria/IMG_1409.jpg',
  './assets/galeria/IMG_1412.jpg',
  './assets/galeria/IMG_1413.jpg',
  './assets/galeria/IMG_1415.jpg',
  './assets/galeria/IMG_1416.jpg',
  './assets/galeria/IMG_1418.jpg',
  './assets/galeria/IMG_1420.jpg',
  './assets/galeria/IMG_1425.jpg',
  './assets/galeria/IMG_1435.jpg',
  './assets/galeria/IMG_1438.jpg',
  './assets/galeria/IMG_1441.jpg',
  './assets/galeria/IMG_1442.jpg',
  './assets/galeria/IMG_1446.jpg',
  './assets/galeria/IMG_1447.jpg',
  './assets/galeria/IMG_1448.jpg',
  './assets/galeria/IMG_1449.jpg',
  './assets/galeria/IMG_1450.jpg',
  './assets/galeria/IMG_1451.jpg',
  './assets/galeria/IMG_1452.jpg',
  './assets/galeria/IMG_1453.jpg',
  './assets/galeria/IMG_1454.jpg',
  './assets/galeria/IMG_1455.jpg',
  './assets/galeria/IMG_1456.jpg',
  './assets/galeria/IMG_1457.jpg',
  './assets/galeria/IMG_1458.jpg',
  './assets/galeria/IMG_1459.jpg',
  './assets/galeria/IMG_1460.jpg',
  './assets/galeria/IMG_1462.jpg',
  './assets/galeria/IMG_1463.jpg',
  './assets/galeria/IMG_1465.jpg',
  './assets/galeria/IMG_1466.jpg',
  './assets/galeria/IMG_1467.jpg',
  './assets/galeria/IMG_1468.jpg',
  './assets/galeria/IMG_1469.jpg',
  './assets/galeria/IMG_1470.jpg',
  './assets/galeria/IMG_1471.jpg',
  './assets/galeria/IMG_1472.jpg',
  './assets/galeria/IMG_1473.jpg',
  './assets/galeria/IMG_1476.jpg',
  './assets/galeria/IMG_1477.jpg',
  './assets/galeria/IMG_1478.jpg',
  './assets/galeria/IMG_1479.jpg',
  './assets/galeria/IMG_1480.jpg',
  './assets/galeria/IMG_1481.jpg',
  './assets/galeria/IMG_1482.jpg',
  './assets/galeria/IMG_1483.jpg',
  './assets/galeria/IMG_1484.jpg',
  './assets/galeria/IMG_1486.jpg',
  './assets/galeria/IMG_1487.jpg',
  './assets/galeria/IMG_1489.jpg',
  './assets/galeria/IMG_1490.jpg',
  './assets/galeria/IMG_1492.jpg',
  './assets/galeria/IMG_1495.jpg',
  './assets/galeria/IMG_1496.jpg',
  './assets/galeria/IMG_1500.jpg',
  './assets/galeria/IMG_1502.jpg',
  './assets/galeria/IMG_1503.jpg',
  './assets/galeria/IMG_1504.jpg',
  './assets/galeria/IMG_1505.jpg',
  './assets/galeria/IMG_1506.jpg',
  './assets/galeria/IMG_1507.jpg',
  './assets/galeria/IMG_1508.jpg',
  './assets/galeria/IMG_1509.jpg',
  './assets/galeria/IMG_1511.jpg',
  './assets/galeria/IMG_1512.jpg',
  './assets/galeria/IMG_1513.jpg',
  './assets/galeria/IMG_1515.jpg',
  './assets/galeria/IMG_1518.jpg',
  './assets/galeria/IMG_1519.jpg',
  './assets/galeria/IMG_1520.jpg',
  './assets/galeria/IMG_1521.jpg',
  './assets/galeria/IMG_1526.jpg',
  './assets/galeria/IMG_1527.jpg',
  './assets/galeria/IMG_1529.jpg',
  './assets/galeria/IMG_1530.jpg',
  './assets/galeria/IMG_1532.jpg',
  './assets/galeria/IMG_1533.jpg',
  './assets/galeria/IMG_1534.jpg',
  './assets/galeria/IMG_1536.jpg',
  './assets/galeria/IMG_1537.jpg',
  './assets/galeria/IMG_1538.jpg',
  './assets/galeria/IMG_1539.jpg',
  './assets/galeria/IMG_1540.jpg',
  './assets/galeria/IMG_1541.jpg',
  './assets/galeria/IMG_1542.jpg',
  './assets/galeria/IMG_1543.jpg',
  './assets/galeria/IMG_1545.jpg',
  './assets/galeria/IMG_1546.jpg',
  './assets/galeria/IMG_1547.jpg',
  './assets/galeria/IMG_1548.jpg',
  './assets/galeria/IMG_1549.jpg',
  './assets/galeria/IMG_1550.jpg',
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

// Ativar SW — apaga caches antigas
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch — Network First para HTML (garante versão mais recente), Cache First para assets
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

  // HTML — Network First para sempre buscar a versão mais recente
  if (isHTML) {
    event.respondWith(
      fetch(event.request).then((response) => {
        if (!response || response.status !== 200) return response;
        const toCache = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, toCache));
        return response;
      }).catch(() => caches.match(event.request).then((cached) => cached || new Response('Offline', { status: 503 })))
    );
    return;
  }

  // Assets locais — Cache First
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
