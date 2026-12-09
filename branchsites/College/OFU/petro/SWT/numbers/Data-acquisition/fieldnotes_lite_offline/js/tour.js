/* FieldNotes guided tour: 6 short steps over the existing screen. Adds a "Tour" button to the toolbar.
   Only reads and highlights the page. It loads the Demo (by pressing the existing Demo button) when the grid is empty. */
(function () {
  "use strict";
  var STEPS = [
    { sel: "#btnDemo", tab: "fieldTab", title: "1. Load a demo test", text: "Demo loads a 2-hour synthetic well test: four flow rates and a shut-in buildup, one reading per minute. It is illustrative data, not a real well." },
    { sel: "#gridContainer", tab: "fieldTab", title: "2. Your readings", text: "Every reading is one row: time, choke, pressure, rates and more. Swipe sideways for more columns." },
    { sel: '.tab[data-tab="plotTab"]', tab: "plotTab", title: "3. Plots", text: "Pressure and rates against time. The four flow steps and the buildup show up clearly here." },
    { sel: "#btnSolve", tab: "plotTab", title: "4. Solve", text: "Solve analyses the test data and gives the reservoir results it can calculate from it, such as permeability and skin." },
    { sel: '.tab[data-tab="summaryTab"]', tab: "summaryTab", title: "5. Production Summary", text: "A report-style view of the test with oil and gas calculation tabs. Excel export is available from here and the menus." },
    { sel: "#btnExportCsv", tab: "fieldTab", title: "6. Take your data with you", text: "Export the readings as CSV, or export a chart as an image. Everything runs in your browser and nothing is uploaded." }
  ];
  var i = 0, box, card, hl, running = false;

  function $(s) { return document.querySelector(s); }
  function hasData() { var q = $("#quickStats"); return !!q && !/^\s*No data/i.test(q.textContent || ""); }
  function css() {
    if ($("#fnTourCss")) return;
    var st = document.createElement("style"); st.id = "fnTourCss";
    st.textContent =
      "#fnTourHl{position:fixed;z-index:99998;border:2px solid #f5a000;border-radius:8px;box-shadow:0 0 0 9999px rgba(3,8,18,.72);pointer-events:none}" +
      "#fnTourCard{position:fixed;z-index:99999;left:10px;right:10px;bottom:10px;max-width:520px;margin:0 auto;background:#101b2e;color:#e8eef7;border:1px solid #f5a000;border-radius:14px;padding:14px 16px;font:14px/1.4 'Segoe UI',Arial,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.6)}" +
      "#fnTourCard b{display:block;font-size:17px;margin-bottom:4px;color:#f5a000}" +
      "#fnTourCard .r{display:flex;gap:8px;align-items:center;margin-top:12px}#fnTourCard .r span{flex:1;color:#9aa9bf;font-size:13px}" +
      "#fnTourCard button{font:inherit;font-weight:700;padding:8px 14px;border-radius:9px;border:1px solid #3a4a6b;background:#1b2739;color:#e8eef7;cursor:pointer}" +
      "#fnTourCard button.p{background:#f5a000;border-color:#f5a000;color:#1a1200}";
    document.head.appendChild(st);
  }
  function openTab(id) { var t = $('.tab[data-tab="' + id + '"]'); if (t && !t.classList.contains("active")) t.click(); }
  function place() {
    var s = STEPS[i]; openTab(s.tab);
    var el = $(s.sel);
    if (!el) { hl.style.display = "none"; return; }
    try { el.scrollIntoView({ block: "center", inline: "center" }); } catch (e) { el.scrollIntoView(); }
    setTimeout(function () {
      var r = el.getBoundingClientRect(), pad = 4;
      hl.style.display = "block";
      hl.style.left = Math.max(0, r.left - pad) + "px"; hl.style.top = Math.max(0, r.top - pad) + "px";
      hl.style.width = Math.min(window.innerWidth, r.width + pad * 2) + "px"; hl.style.height = Math.min(window.innerHeight * 0.5, r.height + pad * 2) + "px";
    }, 200);
  }
  function render() {
    var s = STEPS[i];
    card.innerHTML = "<b></b><div class='t'></div><div class='r'><button class='s' type='button'>Skip</button><span></span>" + (i ? "<button class='b' type='button'>Back</button>" : "") + "<button class='p n' type='button'></button></div>";
    card.querySelector("b").textContent = s.title;
    card.querySelector(".t").textContent = s.text;
    card.querySelector(".r span").textContent = (i + 1) + " / " + STEPS.length;
    card.querySelector(".n").textContent = i === STEPS.length - 1 ? "Done" : "Next";
    card.querySelector(".s").onclick = end;
    var b = card.querySelector(".b"); if (b) b.onclick = function () { i--; render(); place(); };
    card.querySelector(".n").onclick = function () { if (i === STEPS.length - 1) end(); else { i++; render(); place(); } };
  }
  function end() {
    running = false;
    if (box) { box.remove(); box = null; }
    var h = $("#fnTourHl"); if (h) h.remove();
    openTab("fieldTab");
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  function start() {
    if (running) return;
    running = true; i = 0; css();
    if (!hasData()) { var d = $("#btnDemo"); if (d) d.click(); }
    box = document.createElement("div"); box.id = "fnTourBox";
    hl = document.createElement("div"); hl.id = "fnTourHl";
    card = document.createElement("div"); card.id = "fnTourCard"; card.setAttribute("role", "dialog");
    box.appendChild(card); document.body.appendChild(hl); document.body.appendChild(box);
    setTimeout(function () { render(); place(); }, 400);
  }
  function init() {
    if ($("#btnTour")) return;
    var bar = $(".toolbar"), demo = $("#btnDemo");
    if (!bar) return;
    var b = document.createElement("button"); b.id = "btnTour"; b.type = "button"; b.textContent = "Tour"; b.title = "Guided tour in 6 steps";
    b.addEventListener("click", start);
    if (demo && demo.parentNode === bar) demo.insertAdjacentElement("afterend", b); else bar.appendChild(b);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.FieldNotesTour = { start: start };
})();
