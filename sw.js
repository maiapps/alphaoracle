const CACHE = 'aittradelens-v1';
const APP_SHELL = [
  '/alphaoracle/HACKATHON_aittradelens_v34.html',
  '/alphaoracle/manifest.json',
];

// Cache the app shell on install
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

// Clean up old caches on activate
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Strategy: network first for API calls, cache first for app shell
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Always network for API calls (Gemini, Yahoo Finance, OpenRouter etc.)
  const isApi = url.hostname.includes('googleapis') ||
                url.hostname.includes('yahoo') ||
                url.hostname.includes('openrouter') ||
                url.hostname.includes('groq') ||
                url.hostname.includes('anthropic') ||
                url.hostname.includes('cerebras') ||
                url.hostname.includes('sambanova') ||
                url.hostname.includes('workers.dev');

  if (isApi) {
    e.respondWith(fetch(e.request).catch(() => new Response('{"error":"offline"}', {headers:{'Content-Type':'application/json'}})));
    return;
  }

  // Cache first for app shell
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }))
  );
});
