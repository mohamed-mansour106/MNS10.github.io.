/* FieldNotes calculators panel: unit converter, required choke size (inverse Gilbert) and bean scaling, tank flow returns,
   wellhead-to-bottom-hole pressure, bubble point (Vasquez-Beggs) and composite Vogel IPR. Additions only.
   Equations come from the OilField University Equation Hub pages named in each section.
   The BHP and bubble-point options can feed the existing analysis; both are OFF until the user turns them on. */
(function () {
  "use strict";
  function $(s, r) { return (r || document).querySelector(s); }
  function app() { return window.AppControllerInstance; }
  function cfg() { var a = app(); return a && a.projectManager && a.projectManager.project ? a.projectManager.project.config : null; }
  function n(v) { var x = parseFloat(v); return isFinite(x) ? x : NaN; }
  function fmt(x, d) { return isFinite(x) ? (Math.abs(x) >= 1e6 || (Math.abs(x) < 1e-3 && x !== 0) ? x.toExponential(4) : (+x.toFixed(d == null ? 4 : d)).toString()) : "n/a"; }

  /* ---------- equations (pure functions) ---------- */
  // Gilbert, solved for choke size (Required_Choke_Size_Gilbert): S = (Q * 435 * (GOR/1000)^0.546 / P)^(1/1.89)
  function gilbertChoke(P, Q, GOR) { return Math.pow((Q * 435 * Math.pow(GOR / 1000, 0.546)) / P, 1 / 1.89); }
  // Bean scaling (Choke_Bean_Liquid_Flow_Scaling): Q2 = (S2/S1)^2 * Q1
  function beanScale(s1, s2, q1) { return Math.pow(s2 / s1, 2) * q1; }
  // Static BHP, gas column (Gas_Gradient_Static_BHP): Pws = Pwh * exp(0.01875 * SG * D / (Z * T_R))
  function bhpGas(pwh, sg, D, z, tR) { return pwh * Math.exp((0.01875 * sg * D) / (z * tR)); }
  // Liquid column (Downhole_Pressure_Calculators, fluid hydrostatic): P = Pwh + 0.052 * ppg * D
  function bhpLiquid(pwh, ppg, D) { return pwh + 0.052 * ppg * D; }
  // Vasquez-Beggs bubble point (Bubble_Point_for_Oil)
  function bubblePoint(api, rs, gg, sepT, sepP, resT) {
    var gs = gg * (1 + 0.00005912 * api * sepT * Math.log10(sepP / 114.7));
    var c = api > 30 ? [0.0178, 1.187, 23.931] : [0.0362, 1.0937, 25.724];
    var pb = Math.pow(rs / (c[0] * gs * Math.exp((c[2] * api) / (resT + 460))), 1 / c[1]);
    return { gasGS: gs, pb: pb };
  }
  // Composite IPR (linear above Pb, Vogel below): q(pwf)
  function compositeIpr(pr, pb, pwfT, qT) {
    var J, x;
    if (pwfT >= pb) J = qT / (pr - pwfT);
    else { x = pwfT / pb; J = qT / ((pr - pb) + (pb / 1.8) * (1 - 0.2 * x - 0.8 * x * x)); }
    function q(pw) { if (pw >= pb) return J * (pr - pw); x = pw / pb; return J * (pr - pb) + J * (pb / 1.8) * (1 - 0.2 * x - 0.8 * x * x); }
    return { J: J, qmax: q(0), q: q };
  }
  window.FieldNotesCalc = { gilbertChoke: gilbertChoke, beanScale: beanScale, bhpGas: bhpGas, bhpLiquid: bhpLiquid, bubblePoint: bubblePoint, compositeIpr: compositeIpr };

  /* ---------- unit tables (to a base unit) ---------- */
  var U = {
    Pressure: { base: "kPa", u: { psi: 6.894757293, kPa: 1, bar: 100, MPa: 1000, atm: 101.325 } },
    "Liquid rate": { base: "m3/d", u: { "bbl/d": 0.158987295, "m3/d": 1, "L/min": 1.44, "gal/min": 5.450992968, "bbl/h": 3.8156950 } },
    "Gas rate": { base: "m3/d", u: { "scf/d": 0.0283168466, "Mscf/d": 28.3168466, "MMscf/d": 28316.8466, "m3/d": 1, "Sm3/d": 1 } },
    Volume: { base: "m3", u: { bbl: 0.158987295, m3: 1, L: 0.001, "gal (US)": 0.003785411784, ft3: 0.0283168466 } },
    Density: { base: "kg/m3", u: { "kg/m3": 1, "g/cc": 1000, "lb/ft3 (pcf)": 16.01846337, "lb/gal (ppg)": 119.8264273 } },
    Length: { base: "m", u: { ft: 0.3048, m: 1, in: 0.0254, cm: 0.01 } }
  };
  function unitHtml() {
    var h = '<div class="fc-row"><label>Quantity<select id="fcuq">' + Object.keys(U).concat(["Temperature", "API gravity / SG"]).map(function (k) { return "<option>" + k + "</option>"; }).join("") + '</select></label></div>' +
      '<div class="fc-row"><label>Value<input id="fcuv" type="number" value="1000" step="any"></label><label>From<select id="fcuf"></select></label></div><div id="fcuo" class="fc-out"></div>' +
      '<p class="fc-note">Factors: 1 psi = 6.894757 kPa, 1 bbl = 0.158987 m3, 1 scf = 0.0283168 m3, 1 ppg = 119.826 kg/m3. Gas rates are volumes at standard conditions.</p>';
    return h;
  }
  function unitInit(root) {
    var q = $("#fcuq", root), f = $("#fcuf", root), v = $("#fcuv", root), o = $("#fcuo", root);
    function units() { var k = q.value; return k === "Temperature" ? ["F", "C", "K", "R"] : (k === "API gravity / SG" ? ["API", "SG"] : Object.keys(U[k].u)); }
    function fill() { f.innerHTML = units().map(function (u) { return "<option>" + u + "</option>"; }).join(""); calc(); }
    function calc() {
      var x = n(v.value), k = q.value, from = f.value, rows = [];
      if (!isFinite(x)) { o.innerHTML = "Enter a number."; return; }
      if (k === "Temperature") {
        var C = from === "F" ? (x - 32) * 5 / 9 : from === "C" ? x : from === "K" ? x - 273.15 : (x - 491.67) * 5 / 9;
        rows = [["F", C * 9 / 5 + 32], ["C", C], ["K", C + 273.15], ["R", (C + 273.15) * 9 / 5]];
      } else if (k === "API gravity / SG") {
        var sg = from === "API" ? 141.5 / (x + 131.5) : x;
        rows = [["API", 141.5 / sg - 131.5], ["SG (60/60F)", sg], ["Density kg/m3", sg * 999.016]];
      } else {
        var base = x * U[k].u[from];
        rows = Object.keys(U[k].u).map(function (u) { return [u, base / U[k].u[u]]; });
      }
      o.innerHTML = rows.map(function (r) { return "<div><span>" + r[0] + "</span><b>" + fmt(r[1], 5) + "</b></div>"; }).join("");
    }
    q.onchange = fill; f.onchange = calc; v.oninput = calc; fill();
  }

  /* ---------- panels ---------- */
  function row() { return '<div class="fc-row">' + Array.prototype.join.call(arguments, "") + "</div>"; }
  function inp(id, label, val, step) { return '<label>' + label + '<input id="' + id + '" type="number" value="' + val + '" step="' + (step || "any") + '"></label>'; }
  var TABS = [
    ["units", "Units", unitHtml, unitInit],
    ["choke", "Choke", function () {
      return '<h3>Required choke size (Gilbert)</h3>' + row(inp("fcP", "Wellhead pressure (psia)", 1500), inp("fcQ", "Oil rate (stb/d)", 1500), inp("fcG", "GOR (scf/stb)", 600)) +
        '<div id="fcCo" class="fc-out"></div><p class="fc-note">S = (Q x 435 x (GOR/1000)^0.546 / P)^(1/1.89), S in 64ths of an inch. Same Gilbert relation the rate calculation already uses, solved for the size. Equation Hub: Required Choke Size Calculator (Gilbert).</p>' +
        '<h3>Choke bean scaling</h3>' + row(inp("fcB1", "Current bean (/64)", 32), inp("fcB2", "New bean (/64)", 40), inp("fcQ1", "Current liquid rate", 1000)) +
        '<div id="fcBo" class="fc-out"></div><p class="fc-note">Q2 = (S2/S1)^2 x Q1: rate scales with bean area, at the same upstream and downstream pressures. Equation Hub: Choke Bean Liquid Flow Scaling.</p>';
    }, function (root) {
      function c() {
        var P = n($("#fcP", root).value), Q = n($("#fcQ", root).value), G = n($("#fcG", root).value);
        $("#fcCo", root).innerHTML = (P > 0 && Q > 0 && G > 0) ? "<div><span>Choke size</span><b>" + fmt(gilbertChoke(P, Q, G), 2) + " /64\"</b></div>" : "Enter positive values.";
        var a = n($("#fcB1", root).value), b = n($("#fcB2", root).value), q = n($("#fcQ1", root).value);
        $("#fcBo", root).innerHTML = (a > 0 && b >= 0 && q >= 0) ? "<div><span>New rate</span><b>" + fmt(beanScale(a, b, q), 2) + "</b></div><div><span>Area ratio</span><b>" + fmt(Math.pow(b / a, 2), 4) + "x</b></div><div><span>Change</span><b>" + fmt((beanScale(a, b, q) - q), 2) + " (" + (q > 0 ? fmt(100 * (beanScale(a, b, q) - q) / q, 1) : "0") + "%)</b></div>" : "Enter positive values.";
      }
      root.querySelectorAll("input").forEach(function (e) { e.oninput = c; }); c();
    }],
    ["tank", "Tank", function () {
      return '<h3>Rate from tank readings</h3>' + row('<label>Reading type<select id="fcTt"><option value="cm">Height (cm)</option><option value="bbl">Volume (bbl)</option></select></label>', inp("fcTk", "Tank constant (bbl per cm)", 0.4348, 0.0001)) +
        row(inp("fcT0", "Start reading", 0), inp("fcT1", "End reading", 3.4)) + row('<label>Start time<input id="fcTs" type="time" value="10:00"></label>', '<label>End time<input id="fcTe" type="time" value="11:00"></label>') +
        '<div id="fcTo" class="fc-out"></div><p class="fc-note">Volume = reading x tank constant (cm readings), rate = (V_end - V_start) / minutes x 1440. Midnight crossover is handled. Note: the Equation Hub tank page mixes a bbl start reading with a cm end reading; here both readings use the same type.</p>' +
        '<h3>Rectangular tank volume</h3>' + row(inp("fcRl", "Length (in)", 240), inp("fcRw", "Width (in)", 96), inp("fcRh", "Fluid height (in)", 40)) + '<div id="fcRo" class="fc-out"></div><p class="fc-note">bbl = L x W x H / 9702 (cubic inches per barrel, as in the Equation Hub Tank Volume & Loading Estimator).</p>';
    }, function (root) {
      function c() {
        var type = $("#fcTt", root).value, k = n($("#fcTk", root).value), a = n($("#fcT0", root).value), b = n($("#fcT1", root).value);
        var s = $("#fcTs", root).value, e = $("#fcTe", root).value, o = $("#fcTo", root);
        if (!s || !e || !isFinite(a) || !isFinite(b) || (type === "cm" && !(k > 0))) { o.innerHTML = "Enter readings and times."; }
        else {
          var m = function (t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; }, d = m(e) - m(s); if (d <= 0) d += 1440;
          var dv = type === "cm" ? (b - a) * k : (b - a), bpd = dv / d * 1440;
          o.innerHTML = "<div><span>Volume change</span><b>" + fmt(dv, 2) + " bbl</b></div><div><span>Minutes</span><b>" + d + "</b></div><div><span>Rate</span><b>" + fmt(bpd, 2) + " bbl/d</b></div><div><span>Rate</span><b>" + fmt(bpd / 24, 2) + " bbl/h</b></div>";
        }
        var L = n($("#fcRl", root).value), W = n($("#fcRw", root).value), H = n($("#fcRh", root).value);
        $("#fcRo", root).innerHTML = (L > 0 && W > 0 && H >= 0) ? "<div><span>Fluid volume</span><b>" + fmt(L * W * H / 9702, 2) + " bbl</b></div>" : "Enter positive values.";
      }
      root.querySelectorAll("input,select").forEach(function (e) { e.oninput = c; e.onchange = c; }); c();
    }],
    ["bhp", "BHP", function () {
      var c = cfg() || {}, b = c.bhp || {};
      return '<h3>Wellhead to bottom-hole pressure</h3>' + row('<label>Method<select id="fcBm"><option value="gas">Gas column (exponential)</option><option value="liq">Liquid column (hydrostatic)</option></select></label>') +
        row(inp("fcBp", "Wellhead pressure (psia)", 2500), inp("fcBd", "Depth TVD (ft)", b.depth || 10000)) +
        '<div id="fcBg">' + row(inp("fcBs", "Gas gravity (SG)", b.sg || 0.7, 0.01), inp("fcBt", "Avg temperature (F)", b.tF || 150), inp("fcBz", "Avg Z factor", b.z || 0.85, 0.001)) + '</div>' +
        '<div id="fcBl" style="display:none">' + row(inp("fcBr", "Fluid density (lb/gal)", b.ppg || 7.0, 0.1)) + '</div>' +
        '<div id="fcBo" class="fc-out"></div><p class="fc-note">Gas: Pws = Pwh x exp(0.01875 x SG x D / (Z x T_R)), T_R = F + 460. Liquid: P = Pwh + 0.052 x ppg x D. Equation Hub: Gas Gradient & Static BHP and Downhole Pressure Calculators. Static column estimate, no friction: use the method that fits the fluid in the tubing.</p>' +
        '<h3>Use in the analysis</h3><label class="fc-chk"><input id="fcBu" type="checkbox"' + (c.bhpMode ? " checked" : "") + '> Use estimated bottom-hole pressure for Pr, kh, skin, PI and Vogel</label>' +
        '<p class="fc-note">Off by default (analysis uses the recorded wellhead pressure). When on, the depth, gas/liquid inputs above are applied to every pressure reading and the summary says so. Switch it off to return to the original behaviour.</p>';
    }, function (root) {
      var cb = $("#fcBu", root), meth = $("#fcBm", root);
      if (cfg() && cfg().bhpMode === "liq") meth.value = "liq";
      function params() { return { sg: n($("#fcBs", root).value), depth: n($("#fcBd", root).value), tF: n($("#fcBt", root).value), z: n($("#fcBz", root).value), ppg: n($("#fcBr", root).value) }; }
      function calc() {
        var m = meth.value, p = params(), w = n($("#fcBp", root).value), o = $("#fcBo", root);
        $("#fcBg", root).style.display = m === "gas" ? "" : "none"; $("#fcBl", root).style.display = m === "liq" ? "" : "none";
        var r = m === "gas" ? bhpGas(w, p.sg, p.depth, p.z, p.tF + 460) : bhpLiquid(w, p.ppg, p.depth);
        o.innerHTML = isFinite(r) ? "<div><span>Estimated BHP</span><b>" + fmt(r, 1) + " psia</b></div><div><span>Increase over wellhead</span><b>" + fmt(r - w, 1) + " psi</b></div>" + (m === "gas" ? "<div><span>Average gradient</span><b>" + fmt((r - w) / p.depth, 4) + " psi/ft</b></div>" : "") : "Enter valid values.";
      }
      function apply() {
        var c = cfg(), a = app(); if (!c || !a) return;
        var p = params(), on = cb.checked;
        if (on && !(p.depth > 0)) { alert("Enter a depth first."); cb.checked = false; return; }
        c.bhp = p; c.bhpMode = on ? meth.value : "";
        try { a.recomputeAll("Ready"); a.renderAll(); if (a.log) a.log(on ? "Analysis now uses estimated BHP (" + meth.value + " column, depth " + p.depth + " ft)." : "Analysis back to recorded wellhead pressure."); } catch (e) {}
      }
      root.querySelectorAll("input,select").forEach(function (e) { if (e.type !== "checkbox") { e.oninput = calc; e.onchange = function () { calc(); if (cb.checked) apply(); }; } });
      cb.onchange = apply; calc();
    }],
    ["pvt", "Pb / IPR", function () {
      var c = cfg() || {}, p = c.pvt || {};
      return '<h3>Bubble point (Vasquez-Beggs)</h3>' + row(inp("fcVa", "Oil API", p.api || 35), inp("fcVr", "Solution GOR Rs (scf/stb)", p.rs || 600), inp("fcVg", "Gas gravity (SG)", p.gg || 0.75, 0.01)) +
        row(inp("fcVt", "Separator temp (F)", p.sepT || 100), inp("fcVp", "Separator pressure (psia)", p.sepP || 114.7), inp("fcVR", "Reservoir temp (F)", p.resT || 200)) +
        '<div id="fcVo" class="fc-out"></div><p class="fc-note">Gas gravity at 100 psig: SGs = SG x (1 + 5.912e-5 x API x Tsep x log10(Psep/114.7)). Pb = (Rs / (C1 x SGs x exp(C3 x API / (T+460))))^(1/C2), with C1, C2, C3 = 0.0178, 1.187, 23.931 for API above 30 and 0.0362, 1.0937, 25.724 otherwise. Equation Hub: Bubble Point for Oil. A correlation estimate: use a measured Pb when you have one.</p>' +
        '<h3>Use in the Vogel IPR</h3>' + row(inp("fcVb", "Bubble point Pb to use (psia)", p.pb || "", 1)) +
        '<label class="fc-chk"><input id="fcVu" type="checkbox"' + (c.pbMode ? " checked" : "") + '> Use Pb: linear IPR above Pb, Vogel below it</label>' +
        '<p class="fc-note">Composite IPR: q = J x (Pr - Pwf) for Pwf at or above Pb; q = J x (Pr - Pb) + (J x Pb / 1.8) x (1 - 0.2 x Pwf/Pb - 0.8 x (Pwf/Pb)^2) below. J comes from the last flow step. Off by default (the plain Vogel is used). If Pr is not above Pb the plain Vogel is kept.</p>';
    }, function (root) {
      var cb = $("#fcVu", root), pbIn = $("#fcVb", root);
      function pvt() { return { api: n($("#fcVa", root).value), rs: n($("#fcVr", root).value), gg: n($("#fcVg", root).value), sepT: n($("#fcVt", root).value), sepP: n($("#fcVp", root).value), resT: n($("#fcVR", root).value) }; }
      function calc() {
        var p = pvt(), o = $("#fcVo", root);
        if (!(p.api > 0 && p.rs > 0 && p.gg > 0 && p.sepP > 0 && p.resT > 0)) { o.innerHTML = "Enter valid values."; return null; }
        var r = bubblePoint(p.api, p.rs, p.gg, p.sepT, p.sepP, p.resT);
        o.innerHTML = "<div><span>Corrected gas gravity</span><b>" + fmt(r.gasGS, 4) + "</b></div><div><span>Bubble point</span><b>" + fmt(r.pb, 1) + " psia</b></div><div><span>Bubble point</span><b>" + fmt(r.pb * 6.894757, 0) + " kPa</b></div>";
        return r;
      }
      function apply() {
        var c = cfg(), a = app(); if (!c || !a) return;
        var pb = n(pbIn.value), on = cb.checked;
        if (on && !(pb > 0)) { var r = calc(); if (r) { pb = r.pb; pbIn.value = Math.round(pb); } }
        if (on && !(pb > 0)) { alert("Enter a bubble point first."); cb.checked = false; return; }
        c.pvt = pvt(); c.pvt.pb = pb; c.pbMode = on ? pb : 0;
        try { a.recomputeAll("Ready"); a.renderAll(); if (a.log) a.log(on ? "Vogel IPR now composite with Pb = " + Math.round(pb) + " psia." : "Vogel IPR back to the plain form."); } catch (e) {}
      }
      root.querySelectorAll("input").forEach(function (e) { if (e.type !== "checkbox") e.oninput = function () { calc(); }; });
      pbIn.oninput = function () { if (cb.checked) apply(); };
      cb.onchange = apply; calc();
    }]
  ];

  var ov = null;
  function css() {
    if ($("#fcCss")) return;
    var s = document.createElement("style"); s.id = "fcCss";
    s.textContent = "#fcOv{position:fixed;inset:0;z-index:99991;background:#0b1220;display:flex;flex-direction:column;color:#e8eef7;font:14px/1.4 'Segoe UI',Arial,sans-serif}" +
      "#fcOv .fh{display:flex;gap:8px;align-items:center;padding:8px 10px;background:#101b2e;border-bottom:1px solid #2a3a5a}#fcOv .fh b{flex:1;font-size:15px}" +
      "#fcOv button{font:inherit;font-weight:700;padding:7px 12px;border-radius:9px;border:1px solid #3a4a6b;background:#1b2739;color:#e8eef7;cursor:pointer}" +
      "#fcOv .ft{display:flex;gap:6px;padding:8px 10px;overflow-x:auto}#fcOv .ft button.on{background:#f5a000;border-color:#f5a000;color:#1a1200}" +
      "#fcOv .fb{flex:1;overflow:auto;padding:4px 12px 24px}#fcOv h3{font-size:14px;color:#f5a000;margin:14px 0 6px}" +
      "#fcOv .fc-row{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}#fcOv label{display:flex;flex-direction:column;font-size:12px;color:#9aa9bf;flex:1 1 130px;min-width:0}" +
      "#fcOv input,#fcOv select{margin-top:3px;padding:8px;border-radius:8px;border:1px solid #3a4a6b;background:#101b2e;color:#e8eef7;font:inherit;width:100%;box-sizing:border-box}" +
      "#fcOv .fc-out{margin:8px 0;border:1px solid #2a3a5a;border-radius:10px;background:#0d1624}#fcOv .fc-out div{display:flex;justify-content:space-between;gap:10px;padding:7px 12px;border-bottom:1px solid #1d2a44}#fcOv .fc-out div:last-child{border-bottom:0}#fcOv .fc-out b{color:#2ecc71}" +
      "#fcOv .fc-note{font-size:11.5px;color:#8fa2c6;margin:4px 0 8px}#fcOv .fc-chk{flex-direction:row;align-items:center;gap:8px;color:#e8eef7;font-size:13px;margin:6px 0}#fcOv .fc-chk input{width:auto;margin:0}";
    document.head.appendChild(s);
  }
  function close() { if (ov) { ov.remove(); ov = null; } }
  function open(start) {
    close(); css();
    ov = document.createElement("div"); ov.id = "fcOv";
    ov.innerHTML = '<div class="fh"><b>Calculators</b><button type="button" id="fcX">Close</button></div><div class="ft"></div><div class="fb"></div>';
    document.body.appendChild(ov);
    var tabs = $(".ft", ov), body = $(".fb", ov);
    TABS.forEach(function (t) { var b = document.createElement("button"); b.type = "button"; b.textContent = t[1]; b.dataset.k = t[0]; b.onclick = function () { show(t[0]); }; tabs.appendChild(b); });
    function show(k) {
      var t = TABS.filter(function (x) { return x[0] === k; })[0];
      tabs.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.k === k); });
      body.innerHTML = t[2](); t[3](body); body.scrollTop = 0;
    }
    $("#fcX", ov).onclick = close; show(start || "units");
  }
  function init() {
    if ($("#btnCalc")) return;
    var anchor = $("#btnOnePage") || $("#btnReplay") || $("#btnTour") || $("#btnDemo");
    if (!anchor) return;
    var b = document.createElement("button"); b.id = "btnCalc"; b.type = "button"; b.textContent = "Calculators"; b.title = "Units, choke size, tank rates, BHP, bubble point";
    b.addEventListener("click", function () { open(); }); anchor.insertAdjacentElement("afterend", b);
  }

  /* ---------- optional analysis hooks (inactive unless switched on in the panel) ---------- */
  function hook() {
    var DE = window.DataEngine && window.DataEngine.prototype; if (!DE || DE.__fcHooked) return; DE.__fcHooked = true;
    var op = DE.processWell, oa = DE.analyzeTest;
    DE.processWell = function (well, config) {
      if (config && config.bhpMode && config.bhp && config.bhp.depth > 0 && well && well.timeSeries) {
        var b = config.bhp, m = config.bhpMode;
        var ts = well.timeSeries.map(function (r) {
          var w = Number(r.wellhead_pressure_psia); if (!(w > 0)) return r;
          var c = Object.assign({}, r);
          c.wellhead_pressure_psia = m === "liq" ? bhpLiquid(w, b.ppg, b.depth) : bhpGas(w, b.sg, b.depth, b.z, b.tF + 460);
          return c;
        });
        return op.call(this, Object.assign({}, well, { timeSeries: ts }), config);
      }
      return op.call(this, well, config);
    };
    DE.analyzeTest = function (raw, config, prInfo) {
      var A = oa.call(this, raw, config, prInfo);
      try {
        if (A && config && config.bhpMode) A.pressureBasis = config.bhpMode === "liq" ? "liquid column" : "gas column";
        var pb = config && config.pbMode, F = A && A.flow, pr = prInfo && prInfo.pr;
        if (pb > 0 && F && F.steps && F.steps.length && pr > pb) {
          var last = F.steps[F.steps.length - 1];
          if (last.pwf > 0 && last.pwf < pr && last.q > 0) {
            var ci = compositeIpr(pr, pb, last.pwf, last.q);
            F.vogelQmax = ci.qmax; F.ipr = [];
            for (var k = 0; k <= 20; k++) { var pw = pr * (1 - k / 20); F.ipr.push([ci.q(pw), pw]); }
            F.notes = (F.notes || []).concat(["IPR is composite: linear above Pb (" + Math.round(pb) + " psia), Vogel below it; J = " + ci.J.toFixed(3) + " bopd/psi."]);
          }
        } else if (pb > 0 && F && pr != null && pr <= pb) F.notes = (F.notes || []).concat(["Pb (" + Math.round(pb) + " psia) is not below Pr, so the plain Vogel is kept."]);
      } catch (e) { /* keep original result */ }
      return A;
    };
  }
  hook();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(init, 0); }); else setTimeout(init, 0);
  window.FieldNotesCalcPanel = { open: open };
})();
