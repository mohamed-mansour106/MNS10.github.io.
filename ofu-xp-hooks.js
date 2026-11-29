/* OFU XP hooks. Does nothing unless ofu-progression.json has "enabled": true.
 Loaded by branchsites/SWT-Community/js/auth.js. Awards XP only for a signed-in user, through ofu-progress.js
 (Firestore rules limit it: own document only, small steps, position never changes from here).
 Events: course quiz finished (pass / top score) and daily question answered correctly (claimed after sign in). */
(function (root) {
  "use strict";
  var me = document.currentScript, base = me && me.src ? me.src.replace(/ofu-xp-hooks\.js.*$/, "") : "";
  if (!base) return;

  function addScript(src) {
    return new Promise(function (ok, no) {
      var s = document.createElement("script"); s.src = src + (testOn() ? "?v=" + Date.now() : ""); s.onload = ok; s.onerror = no; document.head.appendChild(s);
    });
  }
  function today() { return new Date().toISOString().slice(0, 10); }
  function whenUser() {
    return new Promise(function (ok) {
      if (!root.firebase || !root.firebase.auth) return ok(null);
      var off = root.firebase.auth().onAuthStateChanged(function (u) { off(); ok(u && !u.isAnonymous ? u : null); });
    });
  }
  function testOn() { try { return sessionStorage.getItem("ofu_xp_test") === "1"; } catch (e) { return false; } }
  function toast(msg) {
    if (!testOn()) return;
    var n = document.createElement("div");
    n.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483647;background:#14532d;color:#fff;padding:12px 14px;border-radius:10px;font:15px system-ui,sans-serif;";
    n.textContent = "XP test: " + msg; document.body.appendChild(n);
    n.onclick = function () { if (n.parentNode) n.parentNode.removeChild(n); };
  }
  function award(ev) {
    return whenUser().then(function (u) {
      if (!u) { toast("not signed in, nothing saved"); return null; }
      return root.OFUProgress.award(u, ev, today()).then(function (r) {
        toast(r ? (r.award ? "+" + r.award + " XP saved (" + ev.type + ")" : "no XP (already earned or below the pass mark)") : "XP is off");
        return r;
      });
    }).catch(function (e) { toast("error " + (e && (e.code || e.message))); return null; });
  }

  /* Course quiz: pages are .../Learn/Courses/<slug>/Quiz/Quiz.html. Wrap finishQuiz and read the shown percent. */
  function hookQuiz() {
    var m = location.pathname.match(/\/Learn\/Courses\/([^\/]+)\/Quiz\//);
    if (!m || typeof root.finishQuiz !== "function") return;
    var slug = decodeURIComponent(m[1]), orig = root.finishQuiz;
    toast("ready on this quiz page");
    root.finishQuiz = function () {
      var r = orig.apply(this, arguments);
      try {
        var el = document.getElementById("scoreValue"), p = el ? parseInt(el.textContent, 10) : NaN;
        if (!isNaN(p)) award({ type: "courseQuiz", slug: slug, percent: p });
      } catch (e) {}
      return r;
    };
  }

  /* Daily question: the pop-up stores correct answers in this browser; claim them once signed in. */
  function claimDaily() {
    var list = [];
    try { list = JSON.parse(localStorage.getItem("ofu_dq_correct") || "[]"); } catch (e) {}
    if (!list.length) return;
    list.slice(-10).reduce(function (p, id) {
      return p.then(function () { return award({ type: "dailyQuestion", id: String(id) }); });
    }, Promise.resolve());
  }

  /* Profile page: show position, XP and the promotion request button (added by this script, no page edit). */
  function renderCard(cfg, st, onPromote) {
    var host = document.querySelector(".profile-stats");
    if (!host || !host.parentNode || document.getElementById("ofuXpCard")) return null;
    var pos = cfg.positions.filter(function (p) { return p.id === st.position; })[0] || cfg.positions[0];
    var nx = root.OFUXP.nextPosition(cfg, st.position);
    function mk(tag, css, text) { var n = document.createElement(tag); if (css) n.style.cssText = css; if (text != null) n.textContent = text; return n; }
    var card = mk("div", "border:1px solid rgba(128,128,128,.45);border-radius:12px;padding:14px;margin:16px 0;");
    card.id = "ofuXpCard";
    card.appendChild(mk("div", "font-weight:700;font-size:1.05rem;", "Position " + pos.id + ": " + pos.name));
    card.appendChild(mk("div", "margin:4px 0 8px;opacity:.85;", st.xp + " XP"));
    var bar = mk("div", "height:10px;border-radius:6px;background:rgba(128,128,128,.3);overflow:hidden;");
    var pct = nx ? Math.max(0, Math.min(100, (st.xp - pos.xp) / (nx.xp - pos.xp) * 100)) : 100;
    bar.appendChild(mk("i", "display:block;height:100%;background:#34d399;width:" + pct + "%;"));
    card.appendChild(bar);
    var msg = nx ? (st.xp >= nx.xp ? "Enough XP for " + nx.name + ". A promotion needs an admin review and an interview." : (nx.xp - st.xp) + " XP to " + nx.name) : "Top position reached.";
    card.appendChild(mk("div", "margin-top:8px;font-size:.9rem;opacity:.85;", msg));
    if (nx && st.xp >= nx.xp && onPromote) {
      var b = mk("button", "margin-top:10px;padding:10px 14px;border:0;border-radius:8px;background:#2563eb;color:#fff;font-size:.95rem;cursor:pointer;", "Request promotion");
      var note = mk("div", "margin-top:8px;font-size:.9rem;");
      b.onclick = function () {
        b.disabled = true;
        onPromote().then(function (r) {
          note.textContent = r && r.ok ? "Request sent. The admin will contact you." : (r && r.reason === "already-pending" ? "You already have a request waiting." : "Not possible right now.");
        }).catch(function () { note.textContent = "Not possible right now."; b.disabled = false; });
      };
      card.appendChild(b); card.appendChild(note);
    }
    host.parentNode.insertBefore(card, host);
    return card;
  }
  root.OFUXPHooks = { renderCard: renderCard };
  function hookProfile() {
    if (!/\/SWT-Community\/profile\.html/.test(location.pathname)) return;
    whenUser().then(function (u) {
      if (!u) return;
      return root.OFUProgress.load(u).then(function (st) {
        if (!st) return;
        renderCard(root.OFUXP.config(), st, function () { return root.OFUProgress.requestPromotion(u, st); });
      });
    }).catch(function () {});
  }

  function start() {
    root.OFUXP.load(base + "ofu-progression.json").then(function (c) {
      /* Test mode: ?xptest=1 in the page address, or the hidden data.html page, sets this for that browser tab only. */
      try { if (/[?&]xptest=1/.test(location.search)) sessionStorage.setItem("ofu_xp_test", "1"); } catch (e) {}
      try { if (c && sessionStorage.getItem("ofu_xp_test") === "1") c.enabled = true; } catch (e) {}
      if (!c || !c.enabled) return;
      return addScript(base + "ofu-progress.js").then(function () { hookQuiz(); claimDaily(); hookProfile(); });
    });
  }
  (root.OFUXP ? Promise.resolve() : addScript(base + "ofu-xp.js")).then(start).catch(function () {});
})(window);
