/* FieldNotes one-page test report: a single A4 page with the well name, key numbers, the pressure/rate chart and the test analysis.
   Opens in an on-page preview with Print / Save as PDF. Reads existing results only; it does not change any data. */
(function () {
  "use strict";
  function $(s) { return document.querySelector(s); }
  function app() { return window.AppControllerInstance; }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function analysisLines(text) {
    var lines = String(text || "").split(/\r?\n/), out = [], on = false;
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i].trim();
      if (/^Test analysis/i.test(l)) { on = true; out.push(l); continue; }
      if (on) { if (!l) break; out.push(l); }
    }
    return out;
  }
  function build() {
    var a = app();
    if (!a) throw new Error("App not ready.");
    var well = a.projectManager.getActiveWell();
    if (!well || !well.timeSeries || !well.timeSeries.length) { alert("No data yet. Load the Demo or import readings first."); return null; }
    var prev = a.activeTab, img = "";
    try { a.switchTab("plotTab"); var c = a.ui.mainChart; if (c && c.width > 0) img = c.toDataURL("image/png"); } catch (e) {}
    try { a.switchTab(prev); } catch (e) {}
    var stats = String(a.ui.quickStats.textContent || "").split(/\r?\n| \| /).map(function (x) { return x.trim(); }).filter(Boolean);
    var rows = stats.map(function (l) { var k = l.indexOf(":"); return k > 0 ? "<tr><th>" + esc(l.slice(0, k)) + "</th><td>" + esc(l.slice(k + 1).trim()) + "</td></tr>" : ""; }).join("");
    var an = analysisLines(a.ui.productionSummary.textContent);
    var anHtml = an.length ? an.map(function (l, i) { return i === 0 ? "<h2>" + esc(l) + "</h2>" : "<p>" + esc(l) + "</p>"; }).join("") : "<h2>Test analysis</h2><p>Not available for this data.</p>";
    var hours = "";
    try { var r = a.currentProcessed && a.currentProcessed.rows; if (r && r.length) hours = ((r[r.length - 1].time_min - r[0].time_min) / 60).toFixed(1) + " h"; } catch (e) {}
    return '<!doctype html><html><head><meta charset="utf-8"><title>FieldNotes one-page report</title><style>' +
      '@page{size:A4;margin:12mm}*{box-sizing:border-box}body{font-family:Arial,Helvetica,sans-serif;color:#111;background:#fff;margin:0;padding:14px;font-size:12px}' +
      'h1{font-size:19px;margin:0}.sub{color:#555;font-size:11px;margin:2px 0 8px}h2{font-size:13px;border-bottom:1px solid #999;margin:10px 0 4px;padding-bottom:2px}' +
      'table{border-collapse:collapse;width:100%}th,td{border:1px solid #bbb;padding:2px 6px;text-align:left;font-size:11.5px}th{background:#eee;width:42%}' +
      'img{width:100%;border:1px solid #bbb}p{margin:2px 0;font-size:11.5px}.note{color:#555;font-size:10px;margin-top:8px}</style></head><body>' +
      '<h1>FieldNotes Pro: well test report</h1><div class="sub">Well: ' + esc(well.name) + ' | Readings: ' + well.timeSeries.length + (hours ? ' | Span: ' + hours : '') + ' | Generated: ' + esc(new Date().toLocaleString()) + '</div>' +
      '<h2>Key numbers</h2><table>' + rows + '</table>' +
      '<h2>Pressure and rate vs time</h2>' + (img ? '<img src="' + img + '">' : "<p>No chart available.</p>") + anHtml +
      '<div class="note">Indicative analysis from the recorded data and the assumptions set in FieldNotes. Check inputs before using values for design decisions.</div></body></html>';
  }
  var ov = null;
  function close() { if (ov) { ov.remove(); ov = null; } }
  function open() {
    var html; try { html = build(); } catch (e) { alert("Could not build the report: " + e.message); return; }
    if (!html) return;
    close();
    ov = document.createElement("div");
    ov.style.cssText = "position:fixed;inset:0;z-index:99990;background:#0b1220;display:flex;flex-direction:column";
    ov.innerHTML = '<div style="display:flex;gap:8px;padding:8px;align-items:center;background:#101b2e;border-bottom:1px solid #2a3a5a"><b style="flex:1;color:#e8eef7;font:700 14px Arial">One-page report</b>' +
      '<button type="button" id="fnRepPrint" style="font:700 14px Arial;padding:8px 14px;border-radius:9px;border:0;background:#f5a000;color:#1a1200">Print / Save PDF</button>' +
      '<button type="button" id="fnRepClose" style="font:700 14px Arial;padding:8px 14px;border-radius:9px;border:1px solid #3a4a6b;background:#1b2739;color:#e8eef7">Close</button></div>' +
      '<iframe id="fnRepFrame" style="flex:1;border:0;background:#fff" title="Report"></iframe>';
    document.body.appendChild(ov);
    var f = ov.querySelector("#fnRepFrame"); f.srcdoc = html;
    ov.querySelector("#fnRepClose").onclick = close;
    ov.querySelector("#fnRepPrint").onclick = function () { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { alert("Use your browser menu: Print, then Save as PDF."); } };
  }
  function init() {
    if ($("#btnOnePage")) return;
    var anchor = $("#btnReplay") || $("#btnTour") || $("#btnDemo");
    if (!anchor) return;
    var b = document.createElement("button"); b.id = "btnOnePage"; b.type = "button"; b.textContent = "1-Page Report"; b.title = "One A4 page: key numbers, chart and test analysis";
    b.addEventListener("click", open);
    anchor.insertAdjacentElement("afterend", b);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(init, 0); }); else setTimeout(init, 0);
  window.FieldNotesOnePage = { open: open };
})();
