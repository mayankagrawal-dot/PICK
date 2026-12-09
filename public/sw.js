/* PICK service worker — keeps the tracker usable offline.
 * - Hashed build assets (/_next/static, /icons): cache-first (they never change).
 * - Pages: network-first, falling back to the last cached copy when offline.
 * Pickup data is NOT here — it lives in localStorage regardless of this cache.
 */
const CACHE = "pick-v1";
// Only the tracker is precached; other pages are cached as you visit them.
const PRECACHE = ["/app"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function putInCache(request, response) {
  if (response && response.ok && response.type === "basic") {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(request, copy));
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const immutable = url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/");
  if (immutable) {
    event.respondWith(
      caches.match(request).then((hit) => hit || fetch(request).then((res) => putInCache(request, res)))
    );
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => putInCache(request, res))
        .catch(() =>
          // Offline and never visited? The tracker is the one page that must always work.
          caches.match(request).then((hit) => hit || caches.match("/app"))
        )
    );
  }
});
