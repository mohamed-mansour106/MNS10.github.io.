/* OFU guided tour: a short, skippable tour for new visitors. English only, no tracking, no network calls.
   Runs only when the page URL has ?tour=1 (test mode) or window.OFU_TOUR_AUTO is set and the visitor has not seen it.
   Replay anytime with OFUTour.start(). */
(function (root) {
  "use strict";
  if (root.OFUTour) return;
  var KEY = "ofu_tour_seen";
  var STEPS = [
    { sel: null, title: "Welcome to OilField University", text: "A quick 30-second tour. You can skip it any time." },
    { sel: 'a[href*="WTAcademy/Academy.html"]', title: "Courses", text: "Free oil and gas courses with diagrams and narration. Start here." },
    { sel: 'a[href*="SWT-Community/index.html"]', title: "Community", text: "Questions bank, daily question and the learning community." },
    { sel: "#ofuBadge", title: "Your level", text: "After you sign in, a badge shows your position. Tap it to see your profile and XP.", fallback: "Sign in on the community page to earn XP and get your level badge." },
    { sel: null, title: "You are ready", text: "Pass course quizzes to earn XP and move up the positions. Good luck!" }
  ];
  var i = 0, box, arrow, shade;
  function seen() { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } }
  function mark() { try { localStorage.setItem(KEY, "1"); } catch (e) {} }
  function visible(el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function end() { mark(); [box, arrow, shade].forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); }); box = arrow = shade = null; }
  function el(tag, css) { var n = document.createElement(tag); n.style.cssText = css; document.body.appendChild(n); return n; }
  function show() {
    var s = STEPS[i], t = s.sel ? document.querySelector(s.sel) : null, text = s.text;
    if (s.sel && !visible(t)) { t = null; if (s.fallback) text = s.fallback; else if (i > 0 && i < STEPS.length - 1) { i++; return show(); } }
    if (!shade) shade = el("div", "position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:99990;");
    if (!box) box = el("div", "position:fixed;left:50%;transform:translateX(-50%);width:min(340px,calc(100vw - 24px));background:#132238;color:#eef5ff;border:1px solid #20c6a5;border-radius:12px;padding:14px;font:15px/1.4 Arial,sans-serif;z-index:99993;box-sizing:border-box;");
    if (!arrow) arrow = el("div", "position:fixed;z-index:99992;font-size:34px;line-height:1;color:#ffd25a;pointer-events:none;");
    var last = i === STEPS.length - 1;
    box.setAttribute("dir", "ltr"); box.style.textAlign = "left";
    box.innerHTML = '<div style="font-weight:700;margin-bottom:4px;color:#20c6a5">' + s.title + '</div><div>' + text + '</div><div style="display:flex;gap:8px;justify-content:space-between;margin-top:12px;align-items:center"><span style="opacity:.7;font-size:13px">' + (i + 1) + " / " + STEPS.length + '</span><span><button id="ofuTourSkip" style="background:none;border:1px solid #556;color:#cbd;border-radius:8px;padding:8px 12px;margin-right:6px;min-height:40px">Skip</button><button id="ofuTourNext" style="background:#20c6a5;border:0;color:#062;font-weight:700;border-radius:8px;padding:8px 16px;min-height:40px">' + (last ? "Done" : "Next") + "</button></span></div>";
    box.querySelector("#ofuTourSkip").onclick = end;
    box.querySelector("#ofuTourNext").onclick = function () { if (last) end(); else { i++; show(); } };
    arrow.style.display = "none"; box.style.top = "auto"; box.style.bottom = "auto";
    if (t) {
      try { t.scrollIntoView({ block: "center", behavior: "instant" }); } catch (e) {}
      var r = t.getBoundingClientRect(), below = r.bottom + 190 < window.innerHeight;
      arrow.style.display = "block"; arrow.textContent = below ? "\u2B06" : "\u2B07";
      arrow.style.left = Math.max(4, Math.min(window.innerWidth - 40, r.left + r.width / 2 - 14)) + "px";
      arrow.style.top = (below ? r.bottom + 2 : r.top - 40) + "px";
      box.style.top = below ? (r.bottom + 40) + "px" : "auto"; if (!below) box.style.bottom = (window.innerHeight - r.top + 44) + "px";
    } else { box.style.top = "30%"; }
  }
  function start() { i = 0; end(); show(); }
  root.OFUTour = { start: start, reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} } };
  function ofuPage() { var p = decodeURIComponent(location.pathname), k = p.indexOf("/MNS10.github.io./"), rel = k >= 0 ? p.slice(k + 18) : p.replace(/^\//, ""); return rel === "" || rel === "index.html" || /^branchsites\/(SWT-Community|College)\//.test(rel); }
  function boot() { if (/[?&]tour=1\b/.test(location.search) || (root.OFU_TOUR_AUTO && ofuPage() && !seen())) start(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})(window);
