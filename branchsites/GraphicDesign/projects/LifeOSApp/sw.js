const CACHE_VERSION = "v1.0.17";
const STATIC_CACHE = `lifeos-static-${CACHE_VERSION}`;
const RUNTIME_CACHE = `lifeos-runtime-${CACHE_VERSION}`;

const CORE_ASSETS = [
  "./",
  "index.html",
  "css/style.css",
  "lifeos-mobile.css",
  "manifest.json",
  "assets/logo/favicon.ico",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-32.png",
  "assets/icons/icon-16.png",
  "assets/icons/apple-touch-icon.png",
  "js/pwa.js",
  "js/storage.js",
  "finance-monthly-budget.js",
  "lifeos-data.js",
  "job-tracker-safe.js",
  "report-data.js",
  "analysis-fix.js",
  "backup-expanded.js",
  "document-vault.js",
  "planner-fix.js",
  "js/goal.js",
  "js/personality.js",
  "js/habits.js",
  "js/Experience.js",
  "js/courses.js",
  "js/focus.js",
  "js/idea.js",
  "js/mindmap.js",
  "dashboard-data.js",
  "js/project.js",
  "js/study.js",
  "js/journals.js",
  "js/filemanager.js",
  "js/ai-tools.js",
  "time-tracker.js",
  "navigation-fix.js",
  "js/chart.umd.js",
  "fullcalendar-6.1.22.min.js",
  "calendar-fix.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(STATIC_CACHE);
    await cache.addAll(CORE_ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => /^(lifeos-static-|lifeos-runtime-)/.test(key)
      && ![STATIC_CACHE, RUNTIME_CACHE].includes(key)).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || !url.href.startsWith(self.registration.scope)) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try { return await fetch(request); }
      catch { return (await caches.open(STATIC_CACHE)).match("index.html"); }
    })());
    return;
  }

  event.respondWith((async () => {
    const assets = await caches.open(STATIC_CACHE);
    const cached = await assets.match(request);
    if (cached) return cached;
    const runtime = await caches.open(RUNTIME_CACHE);
    const existing = await runtime.match(request);
    if (existing) return existing;
    const response = await fetch(request);
    if (response.ok) await runtime.put(request, response.clone());
    return response;
  })());
});
