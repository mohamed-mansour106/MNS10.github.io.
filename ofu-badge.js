/* Load OFU's display selection behavior only on OFU routes. */
(() => {
  const depot = '/MNS10.github.io./';
  const base = location.pathname.startsWith(depot) ? depot : '/';
  const route = location.pathname.slice(base.length);
  if (route !== 'branchsites/College/OFU.html' && !/^(branchsites\/SWT-Community\/|branchsites\/College\/OFU\/)/.test(route)) return;
  if (document.getElementById('ofu-display-selection-script')) return;
  const script = document.createElement('script');
  script.id = 'ofu-display-selection-script';
  script.src = base + 'ofu-display-selection.js';
  script.async = false;
  (document.head || document.documentElement).appendChild(script);
})();

/* OFU position badge: a small shield in the bottom-left corner for a signed-in user. Tap opens the profile.
   No Firebase here. The position is saved in this browser by ofu-xp-hooks.js on the community pages (key ofu_badge),
   so any page of the site can show it with this one small file. Signed-out visitors see nothing. */
(function (root) {
  "use strict";
  if (root.OFUBadge) return;
  var KEY = "ofu_badge", DAYS = 3;
  var me = document.currentScript, base = me && me.src ? me.src.replace(/ofu-badge\.js.*$/, "") : "https://mohamed-mansour106.github.io/MNS10.github.io./";
  var TIERS = [["#d08a4a", "#8a5326"], ["#d08a4a", "#8a5326"], ["#e5e9ef", "#8d99aa"], ["#e5e9ef", "#8d99aa"], ["#ffd25a", "#c8901a"], ["#ffd25a", "#c8901a"], ["#7dd3fc", "#2563eb"], ["#7dd3fc", "#2563eb"], ["#d8b4fe", "#7e22ce"], ["#fff1a8", "#e0a000"]];
  function svg(n) {
    n = Math.max(1, Math.min(10, n | 0)); var t = TIERS[n - 1], id = "ofuBg" + n;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 72" width="100%" height="100%" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + t[0] + '"/><stop offset="1" stop-color="' + t[1] + '"/></linearGradient></defs>';
    s += '<path d="M32 3 L58 12 V36 C58 52 46 63 32 69 C18 63 6 52 6 36 V12 Z" fill="url(#' + id + ')"/><path d="M32 9 L52 16 V36 C52 48 43 57 32 62 C21 57 12 48 12 36 V16 Z" fill="#0f172a"/>';
    if (n === 10) {
      s += '<path d="M32 17 l3.5 7.2 7.9 1.1 -5.7 5.5 1.4 7.8 -7.1 -3.8 -7.1 3.8 1.4 -7.8 -5.7 -5.5 7.9 -1.1z" fill="url(#' + id + ')"/><text x="32" y="54" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="13" fill="' + t[0] + '">10</text>';
    } else {
      s += '<text x="32" y="43" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="26" fill="' + t[0] + '">' + n + '</text>';
      var k = n <= 2 ? n : n <= 4 ? n - 2 : n <= 6 ? n - 4 : n <= 8 ? n - 6 : 1;
      for (var i = 0; i < k; i++) s += '<circle cx="' + (32 + (i - (k - 1) / 2) * 8) + '" cy="52" r="2.2" fill="' + t[0] + '"/>';
    }
    return s + "</svg>";
  }
  function read() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!o || !o.pos || !o.ts || Date.now() - o.ts > DAYS * 864e5) return null;
      return o;
    } catch (e) { return null; }
  }
  function ofuPage() { var p = decodeURIComponent(location.pathname), k = p.indexOf("/MNS10.github.io./"), rel = k >= 0 ? p.slice(k + 18) : p.replace(/^\//, ""); return rel === "" || rel === "index.html" || /^branchsites\/(SWT-Community|College)\//.test(rel); }
  function render() {
    var old = document.getElementById("ofuBadge"); if (old) old.parentNode.removeChild(old);
    if (!ofuPage()) return;
    var o = read(); if (!o || !document.body) return;
    var small = /\/Quiz\/|\/Exam\.html/i.test(location.pathname), w = small ? 32 : 40;
    var a = document.createElement("a"); a.id = "ofuBadge"; a.href = base + "branchsites/SWT-Community/profile.html";
    a.setAttribute("aria-label", "My position: " + o.pos);
    a.style.cssText = "position:fixed;left:12px;bottom:12px;width:" + w + "px;height:" + Math.round(w * 72 / 64) + "px;z-index:900;opacity:" + (small ? ".7" : ".9") + ";display:block;line-height:0;-webkit-tap-highlight-color:transparent;";
    a.innerHTML = svg(o.pos);
    document.body.appendChild(a);
    if (!root.__ofuBadgeFocus) {
      root.__ofuBadgeFocus = 1;
      document.addEventListener("focusin", function (e) { var t = e.target && e.target.tagName, b = document.getElementById("ofuBadge"); if (b && /^(INPUT|TEXTAREA|SELECT)$/.test(t)) b.style.display = "none"; });
      document.addEventListener("focusout", function () { var b = document.getElementById("ofuBadge"); if (b) b.style.display = "block"; });
      var st = document.createElement("style"); st.textContent = "@media print{#ofuBadge{display:none!important}}"; document.head.appendChild(st);
    }
  }
  root.OFUBadge = {
    render: render,
    save: function (uid, pos) { try { localStorage.setItem(KEY, JSON.stringify({ uid: uid, pos: pos, ts: Date.now() })); } catch (e) {} render(); },
    clear: function () { try { localStorage.removeItem(KEY); } catch (e) {} render(); },
    svg: svg
  };
  /* Guided tour: shows once per visitor (remembered in localStorage); ?tour=1 replays it. */
  root.OFU_TOUR_AUTO = true; var ts = document.createElement("script"); ts.src = base + "ofu-tour.js"; document.head.appendChild(ts);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})(window);

/* Load only the legacy certificate presentation on the audited OFU pages. */
(() => {
  const source = document.currentScript;
  if (!source?.src) return;
  const root = new URL('./',source.src);
  if (location.origin !== root.origin || !location.pathname.startsWith(root.pathname)) return;
  const routes = new Set([
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/Equipments/ESD/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/Equipments/Transfer-pump/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/Equipments/burnerboom/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/Equipments/chokemanifold/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/Equipments/diverter-manifold/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/Equipments/flowhead/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/Equipments/separator/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/Equipments/tanks/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/basic-knowledge/Chapter1/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/basic-knowledge/Chapter10/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/basic-knowledge/Chapter2/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/basic-knowledge/Chapter3/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/basic-knowledge/Chapter4/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/basic-knowledge/Chapter5/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/basic-knowledge/Chapter6/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/basic-knowledge/Chapter7/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/basic-knowledge/Chapter8/Exam.html",
    "branchsites/College/OFU/petro/SWT/Q&A/courses/course/courses/basic-knowledge/Chapter9/Exam.html",
    "branchsites/College/OFU/petro/safety/safetycourse/IPP/IPPintro/Exam.html",
    "branchsites/College/OFU/petro/safety/safetycourse/IPP/IPPmodule1/Exam.html",
    "branchsites/College/OFU/petro/safety/safetycourse/IPP/IPPmodule2/Exam.html",
    "branchsites/College/OFU/petro/safety/safetycourse/IPP/IPPmodule3/Exam.html",
    "branchsites/College/OFU/petro/safety/safetycourse/IPP/IPPmodule4/Exam.html",
    "branchsites/College/OFU/petro/safety/safetycourse/IPP/IPPmodule5/Exam.html",
    "branchsites/SWT-Community/Learn/Courses/Compressor/Exam.html",
    "branchsites/SWT-Community/Learn/Courses/ESD/Exam.html",
    "branchsites/SWT-Community/Learn/Courses/Field_Specialist_L1/Exam.html",
    "branchsites/SWT-Community/Learn/Courses/Transfer-pump/Exam.html",
    "branchsites/SWT-Community/Learn/Courses/burnerboom/Exam.html",
    "branchsites/SWT-Community/Learn/Courses/chokemanifold/Exam.html",
    "branchsites/SWT-Community/Learn/Courses/diverter-manifold/Exam.html",
    "branchsites/SWT-Community/Learn/Courses/flowhead/Exam.html",
    "branchsites/SWT-Community/Learn/Courses/separator/Exam.html",
    "branchsites/SWT-Community/Learn/Courses/tanks/Exam.html"
  ]);
  let page;
  try { page = decodeURI(location.pathname.slice(root.pathname.length)).replace(/%26/gi,'&'); } catch (_) { return; }
  if (!routes.has(page)) return;
  const script = document.createElement('script');
  script.src = new URL('ofu-legacy-certificate-appearance.js',source.src);
  document.head.append(script);
})();
