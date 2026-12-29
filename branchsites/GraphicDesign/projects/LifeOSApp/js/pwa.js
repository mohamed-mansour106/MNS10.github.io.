/* LOS offline bootstrap: keeps the app's icons and badge on this device, then registers the service worker.
   The two assets this replaces used to load from the internet (cdnjs and github.io). */
(function () {
  var me = document.currentScript;
  var dir = me && me.src ? me.src.replace(/js\/pwa\.js.*$/, "") : "";

  /* Icons: swap the CDN stylesheet for the copy that ships with the app. */
  var cdn = document.querySelector('link[href*="font-awesome"], link[href*="fontawesome"]');
  if (cdn && !document.querySelector('link[href*="los-icons.css"]')) {
    var icons = document.createElement("link");
    icons.rel = "stylesheet";
    icons.href = dir + "los-icons.css";
    if (cdn.parentNode) { cdn.parentNode.replaceChild(icons, cdn); } else { document.head.appendChild(icons); }
  }

  /* OFU badge: local copy instead of the one on github.io. */
  var badge = document.querySelector('script[src*="ofu-badge.js"]');
  if (badge && /^https?:\/\/[^/]*github\.io\//.test(badge.src)) {
    var local = document.createElement("script");
    local.src = dir + "vendor/ofu-badge.js";
    local.defer = true;
    badge.parentNode.replaceChild(local, badge);
  }

  if ("serviceWorker" in navigator) {
    var pingWorker = function () {
      /* Ask the worker to rebuild the offline copy if the phone lost it. */
      if (!navigator.onLine) return;
      navigator.serviceWorker.ready.then(function (ready) {
        if (ready.active) ready.active.postMessage({ type: "ensure-offline" });
      }).catch(function () { });
    };
    window.addEventListener("load", function () {
      navigator.serviceWorker
        .register("sw.js")
        .then(function (registration) {
          console.log("Service worker registered:", registration.scope);
          pingWorker();
          window.addEventListener("online", function () { pingWorker(); });
        })
        .catch(function (error) {
          console.warn("Service worker registration failed:", error);
        });
    });
  }
})();
