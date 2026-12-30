// Garde l'appli ouvrable sans réseau. Le réseau passe toujours en premier, pour avoir la dernière version.
const CACHE = 'coach-v5'
const FICHIERS = ['/', '/config.js', '/supabase.js', '/manifest.webmanifest', '/icone-180.png', '/icone-192.png']
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname === '/version.json') return
  e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => {
    if (r.ok) { const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)) }
    return r
  }).catch(() => caches.match(e.request).then(r => r || caches.match('/'))))
})
