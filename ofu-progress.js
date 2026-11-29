/* OFU positions and XP: saved progress (Firestore, project swt-community).
   Hidden: every function does nothing and returns null while ofu-progression.json has "enabled": false.
   Needs ofu-xp.js loaded first, and Firebase (compat) with a signed-in user.
   Collections: progress/{uid} and promotionRequests/{id}. Rules are in branchsites/SWT-Community/firestore.rules.
   A user can only raise their own XP in small steps. Only an admin can change position or answer a request. */
(function (root) {
  "use strict";
  var KEEP_DAYS = 14;

  function store() { return (root.firebase && root.firebase.firestore) ? root.firebase.firestore() : null; }
  function ts() { return root.firebase.firestore.FieldValue.serverTimestamp(); }
  function on() { return !!(root.OFUXP && root.OFUXP.enabled()); }
  function emptyState() { return { xp: 0, position: 1, done: {}, daily: {} }; }
  function prune(daily, today) {
    var out = {}, cut = new Date(today + "T00:00:00Z").getTime() - KEEP_DAYS * 86400000;
    Object.keys(daily || {}).forEach(function (k) { if (new Date(k + "T00:00:00Z").getTime() >= cut) out[k] = daily[k]; });
    return out;
  }

  /* Read the user's progress. Creates the starting document (xp 0, position 1) the first time. */
  function load(user) {
    if (!on() || !user) return Promise.resolve(null);
    var db = store(), ref = db.collection("progress").doc(user.uid);
    return ref.get().then(function (snap) {
      if (snap.exists) { var d = snap.data(); return { xp: d.xp || 0, position: d.position || 1, done: d.done || {}, daily: d.daily || {} }; }
      var s = emptyState();
      return ref.set({ uid: user.uid, xp: 0, position: 1, done: {}, daily: {}, updatedAt: ts() }).then(function () { return s; });
    });
  }

  /* Apply one XP event (see ofu-xp.js evaluate). Returns {award, state} or null when off. */
  function award(user, ev, today) {
    if (!on() || !user) return Promise.resolve(null);
    var db = store(), ref = db.collection("progress").doc(user.uid), cfg = root.OFUXP.config();
    return db.runTransaction(function (tx) {
      return tx.get(ref).then(function (snap) {
        var d = snap.exists ? snap.data() : emptyState();
        var state = { xp: d.xp || 0, done: d.done || {}, daily: d.daily || {} };
        var r = root.OFUXP.apply(cfg, state, ev, today);
        if (!r.award) return { award: 0, state: state, position: d.position || 1 };
        var write = { uid: user.uid, xp: r.state.xp, position: d.position || 1, done: r.state.done, daily: prune(r.state.daily, today), updatedAt: ts() };
        if (snap.exists) tx.update(ref, write); else tx.set(ref, write);
        return { award: r.award, state: r.state, position: write.position };
      });
    });
  }

  /* Ask for a promotion. Allowed only with enough XP for the next position and no request already waiting. */
  function requestPromotion(user, progress, note) {
    if (!on() || !user || !progress) return Promise.resolve(null);
    var cfg = root.OFUXP.config(), next = root.OFUXP.nextPosition(cfg, progress.position);
    if (!next) return Promise.resolve({ ok: false, reason: "top-position" });
    if (progress.xp < next.xp) return Promise.resolve({ ok: false, reason: "not-enough-xp", need: next.xp - progress.xp });
    var db = store();
    return db.collection("promotionRequests").where("uid", "==", user.uid).where("status", "==", "pending").limit(1).get().then(function (q) {
      if (!q.empty) return { ok: false, reason: "already-pending" };
      var doc = { uid: user.uid, fromPosition: progress.position, toPosition: next.id, status: "pending", createdAt: ts() };
      if (note) doc.note = String(note).slice(0, 300);
      return db.collection("promotionRequests").add(doc).then(function () { return { ok: true }; });
    });
  }

  var api = { load: load, award: award, requestPromotion: requestPromotion, _prune: prune };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.OFUProgress = api;
})(typeof window !== "undefined" ? window : this);
