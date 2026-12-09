/* FieldNotes live replay: plays the loaded readings back one burst at a time into the chart and table,
   like a test running live. Uses the existing recompute/render. Nothing is saved or changed: the full data is restored at the end. */
(function () {
  "use strict";
  var timer = null, btn = null, full = null, well = null;
  function app() { return window.AppControllerInstance; }
  function $(s) { return document.querySelector(s); }
  function getWell() { var a = app(); return a && a.projectManager && a.projectManager.getActiveWell(); }
  function setLabel(t) { if (btn) btn.textContent = t; }
  function finish(msg) {
    if (timer) { clearInterval(timer); timer = null; }
    var a = app();
    if (well && full) { well.timeSeries = full; try { a.recomputeAll("Ready"); a.renderAll(); } catch (e) {} }
    full = null; well = null; setLabel("Replay");
    if (msg && a && a.log) a.log(msg);
  }
  function play() {
    var a = app();
    if (timer) { finish("Replay stopped. Full data restored."); return; }
    if (!a) return;
    if (a.timer) { alert("Stop the acquisition first, then use Replay."); return; }
    well = getWell();
    if (!well || !well.timeSeries || well.timeSeries.length < 10) {
      var d = $("#btnDemo"); if (d) d.click();
      well = getWell();
      if (!well || !well.timeSeries || well.timeSeries.length < 10) { well = null; return; }
    }
    full = well.timeSeries.slice();
    var n = full.length, shown = 2, step = Math.max(1, Math.ceil(n / 40));
    var t = $('.tab[data-tab="plotTab"]'); if (t) t.click();
    setLabel("Stop replay");
    well.timeSeries = full.slice(0, shown);
    a.recomputeAll("Replay"); a.renderAll();
    timer = setInterval(function () {
      try {
        shown = Math.min(n, shown + step);
        well.timeSeries = full.slice(0, shown);
        a.recomputeAll("Replay"); a.renderAll();
        if (shown >= n) finish("Replay finished (" + n + " readings). Data unchanged.");
      } catch (e) { finish("Replay stopped."); }
    }, 220);
  }
  function init() {
    if ($("#btnReplay")) return;
    var bar = $(".toolbar"), anchor = $("#btnTour") || $("#btnDemo");
    if (!bar || !anchor) return;
    var b = document.createElement("button"); b.id = "btnReplay"; b.type = "button"; b.textContent = "Replay"; b.title = "Play the test back reading by reading";
    b.addEventListener("click", play); btn = b;
    anchor.insertAdjacentElement("afterend", b);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(init, 0); }); else setTimeout(init, 0);
  window.FieldNotesReplay = { play: play };
})();
