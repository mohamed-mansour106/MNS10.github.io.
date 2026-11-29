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
      var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s);
    });
  }
  function today() { return new Date().toISOString().slice(0, 10); }
  function whenUser() {
    return new Promise(function (ok) {
      if (!root.firebase || !root.firebase.auth) return ok(null);
      var off = root.firebase.auth().onAuthStateChanged(function (u) { off(); ok(u && !u.isAnonymous ? u : null); });
    });
  }
  function award(ev) {
    return whenUser().then(function (u) { return u ? root.OFUProgress.award(u, ev, today()) : null; }).catch(function () { return null; });
  }

  /* Course quiz: pages are .../Learn/Courses/<slug>/Quiz/Quiz.html. Wrap finishQuiz and read the shown percent. */
  function hookQuiz() {
    var m = location.pathname.match(/\/Learn\/Courses\/([^\/]+)\/Quiz\//);
    if (!m || typeof root.finishQuiz !== "function") return;
    var slug = decodeURIComponent(m[1]), orig = root.finishQuiz;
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

  function start() {
    root.OFUXP.load(base + "ofu-progression.json").then(function (c) {
      /* Test mode: the hidden data.html page sets this for its own browser tab only. */
      try { if (c && sessionStorage.getItem("ofu_xp_test") === "1") c.enabled = true; } catch (e) {}
      if (!c || !c.enabled) return;
      return addScript(base + "ofu-progress.js").then(function () { hookQuiz(); claimDaily(); });
    });
  }
  (root.OFUXP ? Promise.resolve() : addScript(base + "ofu-xp.js")).then(start).catch(function () {});
})(window);
