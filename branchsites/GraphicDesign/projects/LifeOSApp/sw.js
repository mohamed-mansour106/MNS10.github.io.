const CACHE_VERSION = "v1.0.42-focus-mode";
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


const OFFLINE_HTML = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>LOS</title>
<style>html,body{margin:0;height:100%;background:#0d1220;color:#e8edf7;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:28px;text-align:center}
h1{font-size:19px;margin:0}p{margin:0;font-size:14px;line-height:1.6;color:#9fb0cc;max-width:32ch}
button{margin-top:8px;border:0;border-radius:12px;padding:12px 26px;font-size:15px;font-weight:600;color:#08111f;background:#5ce1a2}</style></head>
<body><main><h1>التطبيق مش متحمّل على الجهاز لسه</h1>
<p>افتح LOS مرة واحدة والنت شغال، واستنى ثواني لحد ما يخلّص تجهيز النسخة الأوفلاين. بعد كده هيفتح من غير نت.</p>
<button onclick="location.reload()">إعادة المحاولة</button></main></body></html>`;

const offlineResponse = () => new Response(OFFLINE_HTML, {
  status: 200,
  headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
});

const isHtml = (response) => {
  const type = response.headers.get("content-type") || "";
  return response.ok && type.includes("text/html");
};

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(STATIC_CACHE);
    const scope = self.registration.scope;
    // Cache the app shell first (two small requests) so an offline launch works
    // almost immediately, even if the user closes the app right after opening it.
    for (const asset of ["./", "index.html"]) {
      try {
        await cache.add(new Request(new URL(asset, scope), { cache: "reload" }));
      } catch (error) {
        console.warn("LifeOS offline shell not cached:", asset, error);
      }
    }
    await self.skipWaiting();
  })());
});

// The remaining assets are filled in after the new worker takes control,
// so activation never waits on 60+ downloads.
const fillCache = async () => {
  const cache = await caches.open(STATIC_CACHE);
  const scope = self.registration.scope;
  const rest = CORE_ASSETS.filter(asset => asset !== "./" && asset !== "index.html");
  const results = await Promise.allSettled(rest.map(asset =>
    cache.add(new Request(new URL(asset, scope), { cache: "reload" }))));
  const skipped = rest.filter((asset, index) => results[index].status === "rejected");
  if (skipped.length) console.warn("LifeOS offline cache skipped:", skipped);
};

// The phone can lose this cache (Chrome clears site data when storage runs low).
// The app asks the worker to check on every online open, so the offline copy
// rebuilds itself instead of leaving the app with a network error page.
const ensureOffline = async () => {
  const cache = await caches.open(STATIC_CACHE);
  const shell = await cache.match(new URL("index.html", self.registration.scope), { ignoreSearch: true });
  if (shell) return false;
  for (const asset of ["./", "index.html"]) {
    try { await cache.add(new Request(new URL(asset, self.registration.scope), { cache: "reload" })); }
    catch (error) { console.warn("LifeOS offline repair skipped:", asset, error); }
  }
  await fillCache();
  return true;
};

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "ensure-offline") return;
  event.waitUntil(ensureOffline());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => /^(lifeos-static-|lifeos-runtime-)/.test(key)
      && ![STATIC_CACHE, RUNTIME_CACHE].includes(key)).map(key => caches.delete(key)));
    await self.clients.claim();
    await fillCache();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || !url.href.startsWith(self.registration.scope)) return;
  if (url.pathname.startsWith(new URL("online-account/", self.registration.scope).pathname)) return;

  if (request.mode === "navigate") {
    const indexUrl = new URL("index.html", self.registration.scope);
    const network = fetch(request).then(async (response) => {
      if (isHtml(response)) {
        try {
          const assets = await caches.open(STATIC_CACHE);
          await assets.put(indexUrl, response.clone());
        } catch (error) {
          console.warn("LifeOS could not refresh the offline page", error);
        }
      }
      return response;
    });
    event.waitUntil(network.catch(() => {}));
    event.respondWith((async () => {
      const assets = await caches.open(STATIC_CACHE);
      const saved = await assets.match(indexUrl, { ignoreSearch: true })
        || await assets.match(request, { ignoreSearch: true })
        || await assets.match(new URL("./", self.registration.scope), { ignoreSearch: true });
      if (saved) return saved;
      try {
        const fresh = await network;
        return fresh || offlineResponse();
      } catch {
        return offlineResponse();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const assets = await caches.open(STATIC_CACHE);
    const cached = await assets.match(request, { ignoreSearch: true });
    const runtime = await caches.open(RUNTIME_CACHE);
    const existing = cached || await runtime.match(request, { ignoreSearch: true });
    const refresh = fetch(request).then(async (response) => {
      if (response.ok) {
        try {
          if (!cached) await runtime.put(request, response.clone());
          else await assets.put(request, response.clone());
        } catch (error) { }
      }
      return response;
    });
    if (existing) { event.waitUntil(refresh.catch(() => {})); return existing; }
    try {
      return await refresh;
    } catch {
      return new Response("", { status: 504, statusText: "Offline" });
    }
  })());
});
