const CACHE_VERSION = "v1.0.39-offline-first";
const STATIC_CACHE = `lifeos-static-${CACHE_VERSION}`;
const RUNTIME_CACHE = `lifeos-runtime-${CACHE_VERSION}`;

const CORE_ASSETS = [
  "./",
  "index.html",
  "los-money-studio.js",
  "los-money-studio.css",
  "css/style.css",
  "lifeos-mobile.css",
  "weekly-review.css",
  "weekly-review.js",
  "manifest.json?v=lng-1",
  "lng-favicon.ico",
  "lng-icon.svg",
  "lng-icon-192.png",
  "lng-icon-512.png",
  "lng-maskable-192.png",
  "lng-maskable-512.png",
  "lng-icon-32.png",
  "lng-icon-16.png",
  "lng-icon-180.png",
  "js/pwa.js",
  "js/storage.js",
  "finance-monthly-budget.js",
  "lifeos-data.js",
  "job-tracker-safe.js",
  "los-career-center.js",
  "los-career-center.css",
  "report-data.js",
  "analysis-fix.js",
  "backup-expanded.js",
  "document-vault.js",
  "planner-fix.js",
  "los-project-completion.js",
  "js/goal.js",
  "js/personality.js",
  "js/habits.js",
  "los-water-settings.js",
  "los-water-settings.css",
  "los-habit-schedule.js",
  "los-food-search.js",
  "los-food-data.json",
  "los-food-credits.html",
  "js/Experience.js",
  "js/courses.js",
  "js/focus.js",
  "js/idea.js",
  "ideas-stacked.js",
  "js/mindmap.js",
  "dashboard-data.js",
  "los-consistency.js",
  "los-consistency.css",
  "los-project-edit.js",
  "los-study-notebook.js",
  "los-second-brain.js",
  "los-second-brain.css",
  "js/journals.js",
  "js/filemanager.js",
  "js/ai-tools.js",
  "ai-directory-confirmation.js",
  "time-tracker.js",
  "navigation-fix.js",
  "js/chart.umd.js",
  "fullcalendar-6.1.22.min.js",
  "calendar-fix.js",
  "los-icons.css",
  "vendor/fontawesome/webfonts/fa-solid-900.woff2",
  "vendor/ofu-badge.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(STATIC_CACHE);
    const results = await Promise.allSettled(CORE_ASSETS.map(asset =>
      cache.add(new Request(new URL(asset, self.registration.scope), { cache: "reload" }))));
    const skipped = CORE_ASSETS.filter((asset, index) => results[index].status === "rejected");
    if (skipped.length) console.warn("LifeOS offline cache skipped:", skipped);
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
  if (url.pathname.startsWith(new URL("online-account/", self.registration.scope).pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const indexUrl = new URL("index.html", self.registration.scope);
      const isAppEntry = url.pathname === new URL(self.registration.scope).pathname || url.pathname === indexUrl.pathname;
      try {
        const response = await fetch(request);
        if (response.ok && isAppEntry && response.headers.get("content-type")?.includes("text/html")) {
          try {
            const assets = await caches.open(STATIC_CACHE);
            await assets.put(indexUrl, response.clone());
          } catch (error) {
            console.warn("LifeOS could not refresh the offline page", error);
          }
        }
        return response;
      } catch {
        const fallback = url.pathname === new URL("los-food-credits.html", self.registration.scope).pathname ? new URL("los-food-credits.html", self.registration.scope) : indexUrl;
        return (await caches.open(STATIC_CACHE)).match(fallback);
      }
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
