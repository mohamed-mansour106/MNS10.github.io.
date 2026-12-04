/* OFU leaderboard sync. Does nothing unless leaderboard-config.json has "enabled": true
   (or this browser tab was opened with ?lbtest=1 on the leaderboard page for testing).
   Copies the signed-in user's own XP and position into leaderboard/{uid}: nick, xp, position, updatedAt.
   No email and no real name. Wrapped so any failure is silent and never touches the XP system. */
(function (root) {
  "use strict";
  try {
    var me = document.currentScript, base = me && me.src ? me.src.replace(/ofu-leaderboard-sync\.js.*$/, "") : "";
    if (!base || !root.OFUProgress || root.OFUProgress.__lbWrapped) return;
    root.OFUProgress.__lbWrapped = true;
    var enabled = null, busy = false;
    function testOn() { try { return sessionStorage.getItem("ofu_lb_test") === "1"; } catch (e) { return false; } }
    function isOn() {
      if (testOn()) return Promise.resolve(true);
      if (enabled !== null) return Promise.resolve(enabled);
      return fetch(base + "leaderboard-config.json", { cache: "no-cache" }).then(function (r) { return r.json(); })
        .then(function (c) { enabled = !!(c && c.enabled); return enabled; }).catch(function () { enabled = false; return false; });
    }
    function lsGet(k) { try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch (e) { return {}; } }
    function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    function randomNick() { return "Trainee-" + String(Math.floor(1000 + Math.random() * 9000)); }
    function push(u, st) {
      if (!u || !st || typeof st.xp !== "number" || busy) return;
      isOn().then(function (on) {
        if (!on || !root.firebase || !root.firebase.firestore) return;
        var key = "ofu_lb_v1_" + u.uid, loc = lsGet(key);
        if (loc.exists && loc.xp === st.xp && loc.position === st.position) return;
        busy = true;
        var db = root.firebase.firestore(), ref = db.collection("leaderboard").doc(u.uid);
        var ts = root.firebase.firestore.FieldValue.serverTimestamp();
        var p = loc.exists ? Promise.resolve(true) : ref.get().then(function (s) { return s.exists; });
        return p.then(function (exists) {
          var w = exists
            ? ref.update({ xp: st.xp, position: st.position || 1, updatedAt: ts })
            : ref.set({ nick: randomNick(), xp: st.xp, position: st.position || 1, updatedAt: ts });
          return w.then(function () { lsSet(key, { exists: true, xp: st.xp, position: st.position || 1 }); });
        });
      }).catch(function () {}).then(function () { busy = false; });
    }
    var P = root.OFUProgress, oLoad = P.load, oAward = P.award;
    if (typeof oLoad === "function") P.load = function (u) {
      var r = oLoad.apply(this, arguments);
      try { Promise.resolve(r).then(function (st) { push(u, st); }, function () {}); } catch (e) {}
      return r;
    };
    if (typeof oAward === "function") P.award = function (u) {
      var r = oAward.apply(this, arguments);
      try { Promise.resolve(r).then(function (res) { if (res && res.state) push(u, { xp: res.state.xp, position: res.position }); }, function () {}); } catch (e) {}
      return r;
    };
  } catch (e) {}
})(window);
