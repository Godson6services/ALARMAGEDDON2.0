const CACHE_NAME = 'alarmageddon-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/offline.html',
  // JS/TS files
  '/index.tsx',
  '/App.tsx',
  '/types.ts',
  '/constants.ts',
  '/services/db.ts',
  '/services/audio.ts',
  '/hooks/useTimer.ts',
  '/contexts/AppContext.tsx',
  '/components/icons.tsx',
  '/components/Onboarding.tsx',
  '/components/MainLayout.tsx',
  '/components/AlarmView.tsx',
  '/components/PlannerView.tsx',
  '/components/StatsView.tsx',
  '/components/RingingModal.tsx',
  '/components/TaskModal.tsx',
  '/components/AlarmSettingsModal.tsx',
  '/components/TaskCompletionModal.tsx',
  '/components/shared/Button.tsx',
  '/components/shared/CircularProgress.tsx',
  // Manifest and assets
  '/manifest.json',
  '/vite.svg',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  // Sounds
  '/sounds/wake-pulse.mp3',
  '/sounds/steel-rise.mp3',
  '/sounds/echo-blade.mp3',
  '/sounds/neural-dawn.mp3',
  // External assets that are critical for first paint
  'https://cdn.tailwindcss.com',
  'https://rsms.me/inter/inter.css'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache and caching assets');
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      // Return from cache if found
      if (cachedResponse) {
        return cachedResponse;
      }
      // If not in cache, fetch from network
      return fetch(event.request).then(networkResponse => {
        // If fetch is successful, clone it, cache it, and return it
        // This handles dynamic caching for things like the importmap JS files
        if (networkResponse && networkResponse.status === 200) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      }).catch(() => {
        // If network fails and it's a navigation request, show offline page
        if (event.request.mode === 'navigate') {
          return caches.match('/offline.html');
        }
      });
    })
  );
});
