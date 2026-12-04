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

  /* Sub-levels: each position is split in two at the middle of its XP range (display only). */
  function subLevel(cfg, posId, xp) {
    var pos = cfg.positions.filter(function (p) { return p.id === posId; })[0];
    var nx = cfg.positions.filter(function (p) { return p.id === posId + 1; })[0];
    if (!pos || !nx) return { tag: "", lo: 0, hi: 0 };
    var mid = Math.round((pos.xp + nx.xp) / 2);
    return xp >= mid ? { tag: "II", lo: mid, hi: nx.xp } : { tag: "I", lo: pos.xp, hi: mid };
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
    var sl = subLevel(cfg, pos.id, st.xp);
    card.appendChild(mk("div", "font-weight:700;font-size:1.05rem;", "Position " + pos.id + ": " + pos.name + (sl.tag ? " " + sl.tag : "")));
    card.appendChild(mk("div", "margin:4px 0 8px;opacity:.85;", st.xp + " XP"));
    var bar = mk("div", "height:10px;border-radius:6px;background:rgba(128,128,128,.3);overflow:hidden;");
    var pct = sl.hi ? Math.max(0, Math.min(100, (st.xp - sl.lo) / (sl.hi - sl.lo) * 100)) : 100;
    bar.appendChild(mk("i", "display:block;height:100%;background:#34d399;width:" + pct + "%;"));
    card.appendChild(bar);
    var msg = nx ? (st.xp >= nx.xp ? "Enough XP for " + nx.name + ". A promotion needs an admin review and an interview." : (sl.tag === "I" ? (sl.hi - st.xp) + " XP to " + pos.name + " II, " : "") + (nx.xp - st.xp) + " XP to " + nx.name) : "Top position reached.";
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

  /* Learning route: what to take now at the user's position (from the position map), what is done, what is next. */
  var PAGE = { Storage_Tank: "Atmospheric_Storage_Tank.html", Estimate_of_Shrinkage_Factor: "Course_Estimate_of_Shrinkage_Factor.html", "API_K-Factor_Correction": "Course_API_K-Factor_Correction.html" };
  function renderRoute(cfg, st, after) {
    if (!after || document.getElementById("ofuRoute")) return null;
    function mk(tag, css, text) { var n = document.createElement(tag); if (css) n.style.cssText = css; if (text != null) n.textContent = text; return n; }
    var pos = cfg.positions.filter(function (p) { return p.id === st.position; })[0] || cfg.positions[0];
    var nx = root.OFUXP.nextPosition(cfg, st.position), map = cfg.courses || {}, done = st.done || {};
    var mine = Object.keys(map).filter(function (s) { return map[s].position === st.position; });
    var left = mine.filter(function (s) { return !done["pass:" + s]; });
    var card = mk("div", "border:1px solid rgba(128,128,128,.45);border-radius:12px;padding:14px;margin:16px 0;");
    card.id = "ofuRoute";
    card.appendChild(mk("div", "font-weight:700;font-size:1.05rem;", "Your learning route"));
    card.appendChild(mk("div", "margin:4px 0 10px;opacity:.85;font-size:.92rem;", "Level " + pos.id + ": " + pos.name + (mine.length ? ", " + (mine.length - left.length) + " of " + mine.length + " courses passed" : "")));
    if (!mine.length) {
      card.appendChild(mk("div", "", "There are no courses set for this level yet."));
    } else if (!left.length) {
      card.appendChild(mk("div", "", "You passed every course at this level." + (nx ? " Ask for your promotion to " + nx.name + " when your XP is enough." : "")));
    } else {
      card.appendChild(mk("div", "font-weight:600;margin-bottom:6px;", "Start here"));
      var ul = mk("div", "display:grid;gap:6px;"), btn = null;
      function item(s, i) {
        var a = mk("a", "display:block;padding:10px 12px;border-radius:8px;background:rgba(128,128,128,.14);text-decoration:none;color:inherit;", (i + 1) + ".  " + s.replace(/_/g, " ").replace(/-/g, " "));
        a.href = base + "branchsites/SWT-Community/Learn/Courses/" + s + "/" + (PAGE[s] || s + ".html");
        if (i >= 5) a.style.display = "none";
        a.className = "ofuRouteExtra" + (i >= 5 ? " x" : "");
        return a;
      }
      left.forEach(function (s, i) { ul.appendChild(item(s, i)); });
      card.appendChild(ul);
      if (left.length > 5) {
        btn = mk("button", "margin-top:10px;padding:8px 12px;border:0;border-radius:8px;background:rgba(128,128,128,.25);color:inherit;cursor:pointer;", "Show all " + left.length);
        btn.onclick = function () { ul.querySelectorAll(".x").forEach(function (a) { a.style.display = "block"; }); btn.style.display = "none"; };
        card.appendChild(btn);
      }
    }
    if (nx) {
      var need = Math.max(0, nx.xp - st.xp);
      card.appendChild(mk("div", "margin-top:12px;font-size:.92rem;opacity:.9;", "Next level: " + nx.name + ". " + (need ? need + " XP to go." : "You have the XP. A promotion needs an admin review.")));
    } else card.appendChild(mk("div", "margin-top:12px;font-size:.92rem;opacity:.9;", "This is the top level."));
    after.parentNode.insertBefore(card, after.nextSibling);
    return card;
  }
  root.OFUXPHooks.renderRoute = renderRoute;

  function hookProfile() {
    if (!/\/SWT-Community\/profile\.html/.test(location.pathname)) return;
    whenUser().then(function (u) {
      if (!u) return;
      return root.OFUProgress.load(u).then(function (st) {
        if (!st) return;
        var c0 = root.OFUXP.config(), cd = renderCard(c0, st, function () { return root.OFUProgress.requestPromotion(u, st); });
        var rh = cd || document.getElementById("ofuXpCard");
        /* Route map (owner approved 30 Nov). Old list stays as fallback if the map script fails. */
        addScript(base + "ofu-route-map.js?v=1").then(function () { root.OFURouteMap.render(rh, c0, st, { base: base }); }).catch(function () { renderRoute(c0, st, rh); });
      });
    }).catch(function () {});
  }

  /* Admin page: a "Promotions" tab (added by this script, no page edit). Pending requests, Approve / Decline. Rules: only an admin can write. */
  function hookAdmin() {
    if (!/\/SWT-Community\/admin\.html/.test(location.pathname)) return;
    var cfg = root.OFUXP.config();
    function mk(tag, css, text) { var n = document.createElement(tag); if (css) n.style.cssText = css; if (text != null) n.textContent = text; return n; }
    function posName(id) { var p = cfg.positions.filter(function (x) { return x.id === id; })[0]; return p ? p.name : "Position " + id; }
    function build() {
      var tabs = document.querySelector(".profile-tabs"), last = document.getElementById("coursesTab");
      if (!tabs || !last || document.getElementById("promoTab")) return;
      var btn = mk("button", "", "Promotions"); btn.className = "tab-btn"; btn.setAttribute("data-tab", "promo");
      tabs.appendChild(btn);
      var pane = mk("div", ""); pane.className = "tab-content"; pane.id = "promoTab";
      var list = mk("div", "display:grid;gap:12px;"); pane.appendChild(list);
      last.parentNode.insertBefore(pane, last.nextSibling);
      btn.addEventListener("click", function () {
        document.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.remove("active"); });
        document.querySelectorAll(".tab-content").forEach(function (c) { c.classList.remove("active"); });
        btn.classList.add("active"); pane.classList.add("active"); refresh();
      });
      var db = root.firebase.firestore();
      function refresh() {
        list.textContent = "Loading...";
        db.collection("promotionRequests").where("status", "==", "pending").get().then(function (q) {
          list.textContent = "";
          if (q.empty) { list.appendChild(mk("p", "", "No promotion requests waiting.")); return; }
          q.forEach(function (d) {
            var r = d.data(), card = mk("div", "border:1px solid rgba(128,128,128,.45);border-radius:12px;padding:14px;");
            var title = mk("div", "font-weight:700;", "Loading user...");
            card.appendChild(title);
            card.appendChild(mk("div", "margin:4px 0 8px;", posName(r.fromPosition) + "  to  " + posName(r.toPosition)));
            Promise.all([db.collection("users").doc(r.uid).get(), db.collection("progress").doc(r.uid).get()]).then(function (a) {
              var u = a[0].exists ? a[0].data() : {}, p = a[1].exists ? a[1].data() : {};
              title.textContent = (u.name || "User") + (u.email ? " (" + u.email + ")" : "") + (p.xp != null ? ", " + p.xp + " XP" : "");
            }).catch(function () { title.textContent = "User " + r.uid; });
            var note = mk("div", "margin-top:8px;font-size:.9rem;");
            function decide(ok) {
              var b = db.batch(), ts = root.firebase.firestore.FieldValue.serverTimestamp();
              if (ok) b.update(db.collection("progress").doc(r.uid), { position: r.toPosition, updatedAt: ts });
              b.update(d.ref, { status: ok ? "approved" : "declined", decidedAt: ts });
              ap.disabled = true; dc.disabled = true;
              b.commit().then(function () { note.textContent = ok ? "Approved. The position changed." : "Declined."; }).catch(function (e) { note.textContent = "Not saved: " + (e.code || e.message); ap.disabled = false; dc.disabled = false; });
            }
            var bs = "margin:8px 8px 0 0;padding:10px 14px;border:0;border-radius:8px;color:#fff;font-size:.95rem;cursor:pointer;";
            var ap = mk("button", bs + "background:#16a34a;", "Approve"), dc = mk("button", bs + "background:#6b7280;", "Decline");
            ap.onclick = function () { decide(true); }; dc.onclick = function () { decide(false); };
            card.appendChild(ap); card.appendChild(dc); card.appendChild(note); list.appendChild(card);
          });
        }).catch(function (e) { list.textContent = "Could not load: " + (e.code || e.message); });
      }
    }
    var tries = 0, iv = setInterval(function () {
      var p = document.getElementById("adminPanel");
      if (p && p.style.display !== "none") { clearInterval(iv); build(); hookAdminUsers(); } else if (++tries > 40) clearInterval(iv);
    }, 500);
  }

  /* Admin Users tab: show each user's position, XP and courses passed under the card (read only). */
  function hookAdminUsers() {
    if (!/\/SWT-Community\/admin\.html/.test(location.pathname)) return;
    var cfg = root.OFUXP.config(), db = root.firebase.firestore(), byEmail = null, busy = false;
    function posName(id) { var p = cfg.positions.filter(function (x) { return x.id === id; })[0]; return p ? p.name : "Position " + id; }
    function paint() {
      var box = document.getElementById("allUsersContainer");
      if (!box || !byEmail) return;
      box.querySelectorAll(".question-card").forEach(function (c) {
        if (c.getAttribute("data-xp")) return;
        var m = /Email:\s*(\S+)/.exec(c.textContent), e = m ? m[1].toLowerCase() : "", p = byEmail[e] || { xp: 0, position: 1, done: {} };
        var passed = Object.keys(p.done || {}).filter(function (k) { return k.indexOf("pass:") === 0; }).length;
        var cur = cfg.positions.filter(function (x) { return x.id === p.position; })[0] || cfg.positions[0];
        var nxt = cfg.positions.filter(function (x) { return x.id === p.position + 1; })[0];
        var pct = nxt ? Math.max(0, Math.min(100, Math.round(100 * (p.xp - cur.xp) / (nxt.xp - cur.xp)))) : 100;
        var line = document.createElement("div"); line.style.cssText = "margin-top:6px;font-size:.9rem;opacity:.9;";
        line.textContent = "Position " + p.position + ": " + posName(p.position) + (subLevel(cfg, p.position, p.xp).tag ? " " + subLevel(cfg, p.position, p.xp).tag : "") + "  |  " + p.xp + " XP  |  " + passed + (passed === 1 ? " course passed" : " courses passed") + (nxt ? "  |  " + pct + "% to " + posName(nxt.id) : "  |  Max position");
        var track = document.createElement("div"); track.style.cssText = "margin-top:4px;height:8px;border-radius:6px;background:rgba(255,255,255,.12);overflow:hidden;";
        var fill = document.createElement("div"); fill.style.cssText = "height:100%;width:0;border-radius:6px;background:linear-gradient(90deg,#22c98a,#4ade80);transition:width 1.2s ease;";
        track.appendChild(fill); line.appendChild(track);
        c.setAttribute("data-xp", "1"); c.appendChild(line);
        setTimeout(function () { fill.style.width = pct + "%"; }, 60);
      });
    }
    function note(msg) {
      var box = document.getElementById("allUsersContainer"); if (!box || !box.parentNode) return;
      var n = document.getElementById("ofuXpUsersNote");
      if (!n) { n = document.createElement("div"); n.id = "ofuXpUsersNote"; n.style.cssText = "margin:6px 0;font-size:.85rem;opacity:.8;"; box.parentNode.insertBefore(n, box); }
      n.textContent = msg;
    }
    function ask(name) { return db.collection(name).get().then(function (q) { return { q: q }; }).catch(function (e) { return { err: e && (e.code || e.message) || "error" }; }); }
    Promise.all([ask("users"), ask("progress")]).then(function (a) {
      if (a[0].err) { note("XP lines: could not read users (" + a[0].err + ")"); return; }
      if (a[1].err) { note("XP lines: could not read progress (" + a[1].err + ")"); return; }
      var email = {}; byEmail = {};
      a[0].q.forEach(function (d) { var u = d.data(); if (u.email) email[d.id] = String(u.email).toLowerCase(); });
      a[1].q.forEach(function (d) { var p = d.data(); if (email[d.id]) byEmail[email[d.id]] = { xp: p.xp || 0, position: p.position || 1, done: p.done || {} }; });
      note("XP lines loaded: " + a[0].q.size + " users, " + a[1].q.size + " with progress");
      paint();
      var box = document.getElementById("allUsersContainer");
      if (box && root.MutationObserver) new MutationObserver(function () { if (busy) return; busy = true; setTimeout(function () { busy = false; paint(); }, 100); }).observe(box, { childList: true });
      document.querySelectorAll(".tab-btn").forEach(function (b) { b.addEventListener("click", function () { setTimeout(paint, 150); }); });
    });
  }

  /* Badge: remember the position for the corner badge (ofu-badge.js shows it on any page). */
  function hookBadge() {
    addScript(base + "ofu-badge.js").then(function () {
      return whenUser().then(function (u) {
        if (!u) { root.OFUBadge.clear(); return; }
        return root.OFUProgress.load(u).then(function (st) { if (st) root.OFUBadge.save(u.uid, st.position); });
      });
    }).catch(function () {});
  }

  /* Calculators (WTAcademy/Equations): a real use = the inputs changed and the page result changed, 3 times. */
  function hookCalc(path) {
    var m = (path || location.pathname).match(/\/WTAcademy\/Equations\/([^\/]+)\.html$/);
    if (!m || /^equations$/i.test(m[1])) return;
    var slug = decodeURIComponent(m[1]), snap = "", n = 0, sent = false, timer = null;
    function text() { return (document.body && document.body.innerText) || ""; }
    setTimeout(function () { snap = text(); }, 1500);
    document.addEventListener("input", function (e) {
      var t = e.target && e.target.tagName;
      if (sent || !/^(INPUT|SELECT|TEXTAREA)$/.test(t)) return;
      clearTimeout(timer);
      timer = setTimeout(function () {
        var now = text();
        if (now !== snap) { snap = now; n++; }
        if (n >= 3 && !sent) { sent = true; award({ type: "calculator", slug: slug }); }
      }, 800);
    }, true);
  }

  /* Library modules: opened, and at least 80% of the slides stayed on for 15 seconds or more each. */
  function hookLibrary(path) {
    if (!/\/WTAcademy\/Library\/library\.html$/.test(path || location.pathname)) return;
    var seen = {}, sent = {};
    function g(code) { try { return (0, eval)(code); } catch (e) { return null; } }
    setInterval(function () {
      if (document.visibilityState !== "visible") return;
      var id = g("state.activeModalModuleId"), idx = g("state.activeSlideIndex");
      if (!id || idx == null || sent[id]) return;
      var total = g("getActiveSlidesArray().length");
      if (!total) { var mod = (g("ACADEMY_MODULES") || []).filter(function (x) { return x.id === id; })[0]; total = mod && mod.slideCount; }
      if (!total) return;
      var s = seen[id] = seen[id] || {}; s[idx] = (s[idx] || 0) + 1;
      var ok = Object.keys(s).filter(function (k) { return s[k] >= 15; }).length;
      if (ok >= Math.ceil(total * 0.8)) { sent[id] = true; award({ type: "libraryModule", id: String(id) }); }
    }, 1000);
  }

  function start() {
    root.OFUXP.load(base + "ofu-progression.json").then(function (c) {
      /* Test mode: ?xptest=1 in the page address, or the hidden data.html page, sets this for that browser tab only. */
      try { if (/[?&]xptest=1/.test(location.search)) sessionStorage.setItem("ofu_xp_test", "1"); } catch (e) {}
      try { if (c && sessionStorage.getItem("ofu_xp_test") === "1") c.enabled = true; } catch (e) {}
      if (!c || !c.enabled) return;
      return addScript(base + "ofu-progress.js").then(function () { return addScript(base + "ofu-leaderboard-sync.js").catch(function () {}); }).then(function () { [hookQuiz, claimDaily, hookProfile, hookAdmin, hookBadge, hookCalc, hookLibrary].forEach(function (f) { try { f(); } catch (e) {} }); });
    });
  }
  (root.OFUXP ? Promise.resolve() : addScript(base + "ofu-xp.js")).then(start).catch(function () {});
})(window);
