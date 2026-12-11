/* Aero Planner service worker: the app opens offline. Firestore keeps its own offline copy of the data. */
const V = 'aero-v12';
const SHELL = ['./', 'index.html', 'config.js', 'seed.json', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png', 'icons/logo-128.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const libs = u => u.origin === 'https://fonts.gstatic.com' || u.origin === 'https://fonts.googleapis.com' || (u.origin === 'https://www.gstatic.com' && u.pathname.startsWith('/firebasejs/'));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    /* network first, so a new version shows up on the next open; the cache when offline */
    e.respondWith(fetch(u.href, { cache: 'no-cache' }).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
  } else if (libs(u)) {
    /* fonts and Firebase scripts are versioned: cache first */
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; })));
  }
});

/* Tapping a reminder opens (or focuses) the app. */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return clients.openWindow('./');
  }));
});
