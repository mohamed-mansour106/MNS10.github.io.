// slide-deck for module mod-03 (own wording)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-03"] = [
  {
    num: 1,
    title: "Choke Manifold &amp; Sand - Overview",
    tag: "SLIDE 01 // COVER",
    render: () => `<div style="display:flex; flex-direction:column; gap:1.25rem;"><div class="inner-box amber-border" style="padding:1.5rem;"><div class="font-mono text-amber" style="font-size:0.75rem; margin-bottom:0.35rem;">WELL TESTING ACADEMY // MODULE 03</div><h2 style="font-size:1.6rem; font-weight:800; color:#fff; margin-bottom:0.5rem;">Choke Manifold &amp; Sand Management</h2><p class="text-muted" style="font-size:0.9rem;">How the flow rate is controlled at surface, how chokes wear, and how sand is handled so equipment stays safe.</p></div><div class="grid-3"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">01 // CONTROL</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Set the rate</div><p class="text-muted" style="font-size:0.78rem;">The choke limits flow and reduces the pressure in steps.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">02 // LAYOUT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Parallel lines</div><p class="text-muted" style="font-size:0.78rem;">Several lines let the crew change a choke without stopping the test.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">03 // SAND</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Solids watch</div><p class="text-muted" style="font-size:0.78rem;">Erosion monitoring and sand traps protect the equipment.</p></div></div></div>`
  },
  {
    num: 2,
    title: "Contents &amp; Objectives",
    tag: "SLIDE 02 // SYLLABUS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Contents &amp; Learning Objectives</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHAT WE COVER</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Why we use a choke manifold<br/>&bull; Fixed and adjustable chokes<br/>&bull; Critical and sub-critical flow<br/>&bull; Erosion and sand<br/>&bull; Safe choke changes</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BY THE END YOU CAN</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Explain the purpose of the manifold<br/>&bull; Compare fixed and adjustable chokes<br/>&bull; Describe how sand is watched and handled</div></div></div></div>`
  },
  {
    num: 3,
    title: "Why a Choke Manifold",
    tag: "SLIDE 03 // PURPOSE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Why a Choke Manifold</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">01 // RATE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Control the flow</div><p class="text-muted" style="font-size:0.78rem;">The choke size sets how much the well can flow.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">02 // PRESSURE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Drop the pressure</div><p class="text-muted" style="font-size:0.78rem;">The high well pressure falls across the choke before the downstream equipment.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">03 // STABLE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Steady the well</div><p class="text-muted" style="font-size:0.78rem;">A fixed rate gives steadier test data.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">04 // ISOLATE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Valves around chokes</div><p class="text-muted" style="font-size:0.78rem;">Valves let the crew isolate one line while another keeps flowing.</p></div></div></div>`
  },
  {
    num: 4,
    title: "Fixed vs Adjustable Chokes",
    tag: "SLIDE 04 // CHOKE TYPES",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Fixed vs Adjustable Chokes</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">FIXED CHOKE</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Has a <b>fixed bore</b> hole, called a bean<br/>&bull; Simple and stable<br/>&bull; Change the bean to change the rate<br/>&bull; Needs a line isolated to change it</div></div><div class="inner-box"><div class="font-mono text-sky" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">ADJUSTABLE CHOKE</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Has a <b>needle and seat</b><br/>&bull; Rate can be changed while flowing<br/>&bull; Good for cleanup and fine tuning<br/>&bull; Needs a position indicator</div></div></div></div>`
  },
  {
    num: 5,
    title: "Manifold Layout (Simple Sketch)",
    tag: "SLIDE 05 // DIAGRAM",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Manifold Layout (Simple Sketch)</h3><div class="inner-box" style="padding:0.5rem;"><svg viewBox="0 0 400 200" width="100%" style="max-width:520px; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg" font-family="monospace" font-size="11">
<line x1="20" y1="110" x2="110" y2="110" stroke="#94a3b8" stroke-width="3"/><text x="20" y="100" fill="#94a3b8">from well</text>
<line x1="110" y1="60" x2="110" y2="160" stroke="#94a3b8" stroke-width="3"/>
<line x1="110" y1="60" x2="290" y2="60" stroke="#94a3b8" stroke-width="3"/>
<line x1="110" y1="110" x2="290" y2="110" stroke="#94a3b8" stroke-width="3"/>
<line x1="110" y1="160" x2="290" y2="160" stroke="#94a3b8" stroke-width="3"/>
<line x1="290" y1="60" x2="290" y2="160" stroke="#94a3b8" stroke-width="3"/>
<line x1="290" y1="110" x2="380" y2="110" stroke="#94a3b8" stroke-width="3"/><text x="320" y="100" fill="#94a3b8">to separator</text>
<rect x="156" y="48" width="88" height="24" fill="#0f172a" stroke="#f59e0b"/><text x="200" y="64" text-anchor="middle" fill="#f59e0b">FIXED</text>
<rect x="156" y="98" width="88" height="24" fill="#0f172a" stroke="#38bdf8"/><text x="200" y="114" text-anchor="middle" fill="#38bdf8">ADJUSTABLE</text>
<rect x="156" y="148" width="88" height="24" fill="#0f172a" stroke="#34d399"/><text x="200" y="164" text-anchor="middle" fill="#34d399">BYPASS</text>
</svg></div><p class="text-muted" style="font-size:0.78rem;">Simple teaching sketch. A real manifold has more valves and gauges.</p></div>`
  },
  {
    num: 6,
    title: "Critical &amp; Sub-Critical Flow",
    tag: "SLIDE 06 // FLOW REGIMES",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Critical &amp; Sub-Critical Flow</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">CRITICAL FLOW</div><div style="font-size:0.8rem; line-height:1.6;">&bull; The downstream pressure is <b>low enough</b> compared with the upstream pressure<br/>&bull; The flow speed in the choke reaches its limit<br/>&bull; Changes downstream <b>do not change the rate</b><br/>&bull; Gives stable, repeatable flow</div></div><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">SUB-CRITICAL FLOW</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Downstream pressure is higher<br/>&bull; Rate changes when downstream pressure changes<br/>&bull; Harder to hold a steady rate</div></div></div><p class="text-muted" style="font-size:0.78rem;">Tests are usually planned so the choke flows in the critical regime.</p></div>`
  },
  {
    num: 7,
    title: "Wear &amp; Erosion",
    tag: "SLIDE 07 // EROSION",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Wear &amp; Erosion</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">01 // CAUSE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Fast fluid with solids</div><p class="text-muted" style="font-size:0.78rem;">High velocity and sand wear the choke and nearby pipe.</p></div><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">02 // EFFECT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Bore grows</div><p class="text-muted" style="font-size:0.78rem;">A worn bean passes more flow than its marked size.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">03 // CHECK</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Measure and compare</div><p class="text-muted" style="font-size:0.78rem;">Check the bean size and the rate behavior.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">04 // MONITOR</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Probes and inspection</div><p class="text-muted" style="font-size:0.78rem;">Erosion probes and inspections watch the wall thickness.</p></div></div></div>`
  },
  {
    num: 8,
    title: "Sand Management",
    tag: "SLIDE 08 // SAND",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Sand Management</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHERE IT COMES FROM</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Sand comes with fluid from the reservoir<br/>&bull; It can cut valves, chokes and pipe<br/>&bull; Watch the sand content at surface</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">HOW IT IS HANDLED</div><div style="font-size:0.8rem; line-height:1.6;">&bull; A <b>sand trap</b> or desander removes solids<br/>&bull; Use two vessels so one stays in service<br/>&bull; Blow down solids only by procedure</div></div></div></div>`
  },
  {
    num: 9,
    title: "Changing a Choke Safely",
    tag: "SLIDE 09 // OPERATION",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Changing a Choke Safely</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-crimson" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">STEPS IN GENERAL</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Route flow to the other line<br/>&bull; Isolate the line to be changed<br/>&bull; Release the trapped pressure<br/>&bull; Confirm zero pressure before opening</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">GOOD PRACTICE</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Use the approved procedure<br/>&bull; Use the right tools and PPE<br/>&bull; Keep people clear of the line<br/>&bull; Check the new bean size</div></div></div></div>`
  },
  {
    num: 10,
    title: "Key Points &amp; Safety",
    tag: "SLIDE 10 // SUMMARY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Key Points to Remember</h3><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">KEY POINTS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; The choke sets the rate and drops the pressure<br/>&bull; Fixed chokes are simple, adjustable chokes are flexible<br/>&bull; Critical flow gives a stable rate<br/>&bull; Erosion and sand need regular watching<br/>&bull; Change a choke only with the line isolated and depressurized</div></div><div class="inner-box crimson-border"><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">SAFETY</div><p class="text-muted" style="font-size:0.8rem;">Follow your company and site procedures. This is general learning material.</p></div></div>`
  }
];
