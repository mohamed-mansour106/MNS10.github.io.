/* OFU learning route map: a winding path with one node per course at the user's level.
   Same data as the old list: cfg.courses (position per course), st.position, st.xp, st.done["pass:<course>"].
   States: passed (check), current (first course not passed, pulsing), open (not passed yet), next level (locked).
   Animations: path draws, nodes slide in one by one, current node pulses. Honors prefers-reduced-motion. */
(function (root) {
  "use strict";
  var PAGE = { Storage_Tank: "Atmospheric_Storage_Tank.html", Estimate_of_Shrinkage_Factor: "Course_Estimate_of_Shrinkage_Factor.html", "API_K-Factor_Correction": "Course_API_K-Factor_Correction.html" };
  var CSS = "#ofuRM{--g:#20c6a5;--o:#ffd25a;--m:rgba(128,128,128,.45);border:1px solid var(--m);border-radius:14px;padding:14px;margin:16px 0;overflow:hidden;font-family:inherit}" +
    "#ofuRM .t{font-weight:700;font-size:1.05rem}#ofuRM .s{margin:4px 0 12px;opacity:.85;font-size:.92rem}" +
    "#ofuRM .lv{display:flex;gap:4px;margin:0 0 14px;align-items:center;justify-content:space-between}" +
    "#ofuRM .lv i{flex:0 0 auto;width:25px;height:25px;box-sizing:border-box;border-radius:50%;border:2px solid var(--m);display:flex;align-items:center;justify-content:center;font:700 12px Arial,sans-serif;font-style:normal;transition:all .4s}" +
    "#ofuRM .lv i.p{background:var(--g);border-color:var(--g);color:#052}#ofuRM .lv i.c{border-color:var(--o);color:var(--o);box-shadow:0 0 0 3px rgba(255,210,90,.2)}" +
    "#ofuRM .map{position:relative}#ofuRM svg{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}" +
    "#ofuRM .bg{fill:none;stroke:var(--m);stroke-width:5;stroke-linecap:round;stroke-dasharray:2 10}" +
    "#ofuRM .fg{fill:none;stroke:var(--g);stroke-width:5;stroke-linecap:round}" +
    "#ofuRM .row{position:relative;height:78px;display:flex;align-items:center}" +
    "#ofuRM .row.r{justify-content:flex-end}" +
    "#ofuRM a.n{display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit;max-width:100%;opacity:0;transform:translateY(14px);transition:opacity .5s ease,transform .5s ease,background .25s;-webkit-tap-highlight-color:transparent}" +
    "#ofuRM .row.r a.n{flex-direction:row-reverse;text-align:right}" +
    "#ofuRM.on a.n{opacity:1;transform:none}" +
    "#ofuRM .d{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:3px solid var(--m);background:rgba(128,128,128,.15);display:flex;align-items:center;justify-content:center;font:700 15px Arial,sans-serif;transition:transform .25s,box-shadow .25s}" +
    "#ofuRM a.n:active .d{transform:scale(.92)}" +
    "#ofuRM .passed .d{background:var(--g);border-color:var(--g);color:#052}" +
    "#ofuRM .cur .d{border-color:var(--o);color:var(--o);animation:ofuRMp 1.8s ease-in-out infinite}" +
    "#ofuRM .lock{opacity:.6;pointer-events:none}" +
    "#ofuRM .nm{font-size:.9rem;line-height:1.25;max-width:calc(50vw - 40px);min-width:90px;max-width:150px}" +
    "#ofuRM .cur .nm{font-weight:700}#ofuRM .tag{display:block;font-size:.72rem;color:var(--o);font-weight:700;margin-top:2px}" +
    "#ofuRM .practice-branch{margin:0 0 16px;padding:12px;border:1px solid var(--m);border-radius:10px;background:rgba(32,198,165,.07)}" +
    "#ofuRM .practice-title{margin:0;font-size:.95rem;font-weight:700;line-height:1.35}#ofuRM .practice-note{margin:4px 0 10px;font-size:.84rem;line-height:1.4}" +
    "#ofuRM .practice-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));gap:6px;list-style:none;margin:0;padding:0}" +
    "#ofuRM .practice-link{display:flex;flex-direction:column;justify-content:center;box-sizing:border-box;min-height:44px;padding:7px 9px;border:1px solid var(--m);border-radius:8px;color:inherit;text-decoration:none;font-size:.88rem;line-height:1.35;overflow-wrap:anywhere}" +
    "#ofuRM .practice-link:hover{background:rgba(32,198,165,.11)}#ofuRM .practice-link:focus-visible{outline:2px solid var(--primary-color,#20c6a5);outline-offset:2px}" +
    "#ofuRM .practice-name{font-weight:700;text-decoration:underline;text-underline-offset:3px}#ofuRM .practice-detail{font-size:.79rem;margin-top:3px}" +
    "@keyframes ofuRMp{0%,100%{box-shadow:0 0 0 0 rgba(255,210,90,.55)}50%{box-shadow:0 0 0 10px rgba(255,210,90,0)}}" +
    "@media (prefers-reduced-motion:reduce){#ofuRM *{animation:none!important;transition:none!important}#ofuRM a.n{opacity:1;transform:none}}";
  function mk(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  // Suggested practice only. Keep these links outside course, XP and promotion bookkeeping.
  function addPractice(card, base, position) {
    var section = mk("section", "practice-branch"); section.setAttribute("aria-labelledby", "ofuRMPracticeTitle");
    var title = mk("h3", "practice-title", "Practice alongside your courses"); title.id = "ofuRMPracticeTitle";
    section.appendChild(title);
    section.appendChild(mk("p", "practice-note", "Optional study links. They don't change course progress, XP or promotion requirements."));
    var list = mk("ul", "practice-list"), prefix = base + "branchsites/SWT-Community/";
    var bank = position <= 3 ? "After the Mixed Exam, look for Separator fundamentals in Where to review if it appears." : "After the Mixed Exam, use Where to review to revisit missed topics.";
    var land = position <= 2 ? "Open the scenario picker and try Wellhead \u00b7 Open the well path." : "Open the scenario picker and try Test Separator \u00b7 Recover from an inlet surge.";
    var sea = position <= 2 ? "Open the scenario picker and try Test Separator \u00b7 Recover from an inlet surge." : position === 3 ? "Repeat the same Test Separator scenario offshore and compare the debriefs." : "Open the scenario picker and try Malfunction \u00b7 Separator pressure mismatch.";
    [["Questions Bank", "Bank/Bank.html", bank], ["Land simulator", "simulator/", land], ["Offshore simulator", "offshore-simulator/", sea]].forEach(function (item) {
      var li = mk("li"), link = mk("a", "practice-link"); link.href = prefix + item[1];
      link.appendChild(mk("span", "practice-name", item[0]));
      link.appendChild(mk("span", "practice-detail", item[2]));
      li.appendChild(link); list.appendChild(li);
    });
    section.appendChild(list); card.appendChild(section);
  }
  function nice(s) { return s.replace(/_/g, " ").replace(/-/g, " "); }
  function render(host, cfg, st, opts) {
    opts = opts || {};
    var base = opts.base || "", old = document.getElementById("ofuRM"); if (old) old.parentNode.removeChild(old);
    if (!document.getElementById("ofuRMcss")) { var sty = mk("style"); sty.id = "ofuRMcss"; sty.textContent = CSS; document.head.appendChild(sty); }
    var P = cfg.positions, pos = P.filter(function (p) { return p.id === st.position; })[0] || P[0];
    var nx = P.filter(function (p) { return p.id > pos.id; }).sort(function (a, b) { return a.id - b.id; })[0];
    var map = cfg.courses || {}, done = st.done || {};
    var mine = Object.keys(map).filter(function (s) { return map[s].position === pos.id; });
    var left = mine.filter(function (s) { return !done["pass:" + s]; });
    var card = mk("div"); card.id = "ofuRM";
    card.appendChild(mk("div", "t", "Your learning route"));
    card.appendChild(mk("div", "s", "Level " + pos.id + ": " + pos.name + (mine.length ? ", " + (mine.length - left.length) + " of " + mine.length + " courses passed" : "")));
    var lv = mk("div", "lv"); P.forEach(function (p) { lv.appendChild(mk("i", p.id < pos.id ? "p" : p.id === pos.id ? "c" : "", p.id < pos.id ? "\u2713" : String(p.id))); });
    card.appendChild(lv);
    addPractice(card, base, pos.id);
    if (!mine.length) { card.appendChild(mk("div", "s", "There are no courses set for this level yet.")); host.parentNode.insertBefore(card, host.nextSibling); return card; }
    var wrap = mk("div", "map"), svgNS = "http://www.w3.org/2000/svg", svg = document.createElementNS(svgNS, "svg");
    wrap.appendChild(svg);
    var firstOpen = mine.filter(function (s) { return !done["pass:" + s]; })[0], items = mine.slice();
    var rows = [];
    items.forEach(function (s, i) {
      var p = !!done["pass:" + s], cur = s === firstOpen, right = i % 2 === 1;
      var row = mk("div", "row" + (right ? " r" : "")), a = mk("a", "n " + (p ? "passed" : cur ? "cur" : "open"));
      a.href = base + "branchsites/SWT-Community/Learn/Courses/" + s + "/" + (PAGE[s] || s + ".html");
      a.style.transitionDelay = (i * 70) + "ms";
      a.appendChild(mk("span", "d", p ? "\u2713" : String(i + 1)));
      var nm = mk("span", "nm", nice(s)); if (cur) nm.appendChild(mk("span", "tag", "START HERE")); a.appendChild(nm);
      row.appendChild(a); wrap.appendChild(row); rows.push({ row: row, right: right, p: p });
    });
    if (nx) {
      var row = mk("div", "row"), a = mk("a", "n lock"), need = Math.max(0, nx.xp - st.xp);
      a.appendChild(mk("span", "d", "\uD83D\uDD12")); a.style.transitionDelay = (items.length * 70) + "ms";
      var nm = mk("span", "nm", "Level " + nx.id + ": " + nx.name); nm.appendChild(mk("span", "tag", need ? need + " XP to go" : "XP ready, ask for promotion")); a.appendChild(nm);
      row.appendChild(a); wrap.appendChild(row); rows.push({ row: row, right: false, p: false, lock: true });
    }
    card.appendChild(wrap);
    host.parentNode.insertBefore(card, host.nextSibling);
    function draw() {
      var W = wrap.clientWidth, H = wrap.clientHeight; if (!W) return;
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      var pts = rows.map(function (r) { var y = r.row.offsetTop + r.row.offsetHeight / 2; return [r.right ? W - 22 : 22, y]; });
      var d = "M" + pts[0][0] + " " + pts[0][1], dp = d, lastPassed = -1;
      rows.forEach(function (r, i) { if (r.p) lastPassed = i; });
      for (var i = 1; i < pts.length; i++) { var a = pts[i - 1], b = pts[i], my = (a[1] + b[1]) / 2, seg = " C" + a[0] + " " + my + " " + b[0] + " " + my + " " + b[0] + " " + b[1]; d += seg; if (i <= lastPassed) dp += seg; }
      svg.innerHTML = '<path class="bg" d="' + d + '"/>' + (lastPassed > 0 ? '<path class="fg" d="' + dp + '"/>' : "");
      var fg = svg.querySelector(".fg");
      if (fg && fg.getTotalLength) { var L = fg.getTotalLength(); fg.style.strokeDasharray = L; fg.style.strokeDashoffset = L; fg.getBoundingClientRect(); fg.style.transition = "stroke-dashoffset 1.2s ease .2s"; fg.style.strokeDashoffset = 0; }
    }
    draw(); root.addEventListener("resize", draw);
    requestAnimationFrame(function () { requestAnimationFrame(function () { card.className = "on"; }); });
    return card;
  }
  root.OFURouteMap = { render: render };
})(window);
