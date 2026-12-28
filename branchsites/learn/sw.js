/* Offline support for the LOS course pages. Keeps the five pages on the device
   so they open with no connection; the lesson videos themselves still need internet. */
const CACHE_VERSION = "learn-offline-v1";
const CACHE = `learn-${CACHE_VERSION}`;
const PAGES = ["english.html", "excel.html", "teaching.html", "it-course.html", "business.html"];
const ICON = "../GraphicDesign/projects/LifeOSApp/lng-icon-32.png";

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const results = await Promise.allSettled(
      PAGES.concat("sw.js", ICON).map(page =>
        cache.add(new Request(new URL(page, self.registration.scope), { cache: "reload" })))
    );
    const skipped = PAGES.concat("sw.js", ICON).filter((page, i) => results[i].status === "rejected");
    if (skipped.length) console.warn("Course pages not saved for offline:", skipped);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("learn-") && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  /* The page icon lives outside this folder; keep it available offline too. */
  if (url.pathname === new URL(ICON, self.registration.scope).pathname) {
    event.respondWith((async () => {
      const saved = await caches.match(url.href, { ignoreSearch: true });
      if (saved) return saved;
      try { return await fetch(request); } catch { return Response.error(); }
    })());
    return;
  }

  if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  if (!/\.html?$/.test(url.pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(request, { ignoreSearch: true });
    if (saved) return saved;
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch {
      const fallback = await cache.match(new URL("english.html", self.registration.scope), { ignoreSearch: true });
      return fallback || Response.error();
    }
  })());
});
