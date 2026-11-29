// slide-deck for module mod-07 (own wording)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-07"] = [
  {
    num: 1,
    title: "PVT Sampling &amp; Fluid Analysis - Overview",
    tag: "SLIDE 01 // COVER",
    render: () => `<div style="display:flex; flex-direction:column; gap:1.25rem;"><div class="inner-box amber-border" style="padding:1.5rem;"><div class="font-mono text-amber" style="font-size:0.75rem; margin-bottom:0.35rem;">WELL TESTING ACADEMY // MODULE 07</div><h2 style="font-size:1.6rem; font-weight:800; color:#fff; margin-bottom:0.5rem;">PVT Sampling &amp; Field Fluid Analysis</h2><p class="text-muted" style="font-size:0.9rem;">How reservoir fluid samples are taken at the surface, what must be steady first, and the simple field checks done on them.</p></div><div class="grid-3"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">01 // WHY</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Fluid properties</div><p class="text-muted" style="font-size:0.78rem;">Samples tell the lab how the fluid behaves from reservoir to surface.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">02 // HOW</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">At the separator</div><p class="text-muted" style="font-size:0.78rem;">Gas and oil are collected separately and later recombined by the lab.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">03 // CHECKS</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Field tests</div><p class="text-muted" style="font-size:0.78rem;">Simple checks such as water content, gravity and H2S are done on site.</p></div></div></div>`
  },
  {
    num: 2,
    title: "Contents &amp; Objectives",
    tag: "SLIDE 02 // SYLLABUS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Contents &amp; Learning Objectives</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHAT WE COVER</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Why we sample<br/>&bull; Sampling methods<br/>&bull; Getting stable conditions<br/>&bull; Taking the samples<br/>&bull; Field checks<br/>&bull; Handling and safety</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BY THE END YOU CAN</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Explain why a good sample matters<br/>&bull; Describe surface separator sampling<br/>&bull; Name common field checks</div></div></div></div>`
  },
  {
    num: 3,
    title: "Why We Sample",
    tag: "SLIDE 03 // PURPOSE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Why We Sample</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">01 // PVT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Pressure, volume, temperature</div><p class="text-muted" style="font-size:0.78rem;">The lab studies how the fluid changes with pressure and temperature.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">02 // DESIGN</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Facility design</div><p class="text-muted" style="font-size:0.78rem;">Fluid properties are inputs to the surface equipment design.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">03 // RESERVES</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Reservoir studies</div><p class="text-muted" style="font-size:0.78rem;">They help estimate volumes and plan production.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">04 // QUALITY</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Bad sample, bad answer</div><p class="text-muted" style="font-size:0.78rem;">A poor sample gives wrong results for years.</p></div></div></div>`
  },
  {
    num: 4,
    title: "Sampling Methods",
    tag: "SLIDE 04 // METHODS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Sampling Methods</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">SURFACE SAMPLING</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Gas and oil are taken from the <b>separator</b><br/>&bull; Samples are later recombined in the lab using the measured gas-oil ratio<br/>&bull; Most common during a surface well test</div></div><div class="inner-box"><div class="font-mono text-sky" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BOTTOMHOLE SAMPLING</div><div style="font-size:0.8rem; line-height:1.6;">&bull; A tool takes a sample <b>in the well</b> at depth<br/>&bull; Gives fluid close to reservoir conditions<br/>&bull; Needs special tools and planning</div></div></div></div>`
  },
  {
    num: 5,
    title: "Separator Sampling (Simple Sketch)",
    tag: "SLIDE 05 // DIAGRAM",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Separator Sampling (Simple Sketch)</h3><div class="inner-box" style="padding:0.5rem;"><svg viewBox="0 0 400 190" width="100%" style="max-width:520px; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg" font-family="monospace" font-size="11">
<rect x="150" y="30" width="100" height="90" rx="30" fill="none" stroke="#94a3b8" stroke-width="2"/>
<text x="200" y="80" text-anchor="middle" fill="#94a3b8" font-size="11">separator</text>
<line x1="250" y1="55" x2="320" y2="55" stroke="#38bdf8" stroke-width="3"/><rect x="318" y="40" width="76" height="30" fill="none" stroke="#38bdf8"/><text x="356" y="59" text-anchor="middle" fill="#38bdf8" font-size="10">gas bottle</text>
<line x1="250" y1="100" x2="320" y2="100" stroke="#f59e0b" stroke-width="3"/><rect x="318" y="85" width="76" height="30" fill="none" stroke="#f59e0b"/><text x="356" y="104" text-anchor="middle" fill="#f59e0b" font-size="10">oil bottle</text>
<line x1="30" y1="75" x2="150" y2="75" stroke="#94a3b8" stroke-width="3"/><text x="30" y="65" fill="#94a3b8" font-size="10">well stream</text>
<text x="30" y="160" fill="#94a3b8" font-size="10">Sample after rates and GOR are stable.</text><text x="30" y="176" fill="#94a3b8" font-size="10">Record rates and conditions.</text>
</svg></div></div>`
  },
  {
    num: 6,
    title: "Stable Conditions First",
    tag: "SLIDE 06 // PREPARATION",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Stable Conditions First</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">CHECK BEFORE SAMPLING</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Flow rate is steady<br/>&bull; Separator pressure and temperature are steady<br/>&bull; The gas-oil ratio stops changing<br/>&bull; Water content is low and steady</div></div><div class="inner-box"><div class="font-mono text-crimson" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHY IT MATTERS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Sample from an unstable well gives a wrong ratio<br/>&bull; Wait and record readings first<br/>&bull; Write down the rates at sampling time</div></div></div></div>`
  },
  {
    num: 7,
    title: "Taking the Samples",
    tag: "SLIDE 07 // PROCEDURE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Taking the Samples</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">01 // PREPARE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Clean, certified bottles</div><p class="text-muted" style="font-size:0.78rem;">Check bottle condition and rating before use.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">02 // PURGE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Remove air</div><p class="text-muted" style="font-size:0.78rem;">Follow the procedure so air or old fluid does not stay in the bottle.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">03 // FILL</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Fill slowly and safely</div><p class="text-muted" style="font-size:0.78rem;">Use the approved method and fill to the allowed level.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">04 // LABEL</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Label right away</div><p class="text-muted" style="font-size:0.78rem;">Write well, date, time, pressure, temperature and rates.</p></div></div></div>`
  },
  {
    num: 8,
    title: "Common Field Checks",
    tag: "SLIDE 08 // FIELD TESTS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Common Field Checks</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">LIQUID</div><div style="font-size:0.8rem; line-height:1.6;">&bull; <b>Water content</b> of the oil by a spin test<br/>&bull; <b>Gravity</b> of the oil with a hydrometer, corrected for temperature<br/>&bull; <b>Salinity</b> of the water by a simple test</div></div><div class="inner-box"><div class="font-mono text-crimson" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">GAS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; <b>H2S</b> content with a detector tube or meter<br/>&bull; Report the reading with the conditions<br/>&bull; Use only calibrated tools</div></div></div></div>`
  },
  {
    num: 9,
    title: "Handling &amp; Safety",
    tag: "SLIDE 09 // SAFETY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Handling &amp; Safety</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-crimson" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">PRESSURE</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Sample bottles are <b>under pressure</b><br/>&bull; Never exceed the bottle rating<br/>&bull; Keep people clear while filling</div></div><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">GAS AND SHIPPING</div><div style="font-size:0.8rem; line-height:1.6;">&bull; H2S can be present in the gas<br/>&bull; Use gas detection and the right PPE<br/>&bull; Ship samples as dangerous goods when required</div></div></div></div>`
  },
  {
    num: 10,
    title: "Key Points &amp; Safety",
    tag: "SLIDE 10 // SUMMARY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Key Points to Remember</h3><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">KEY POINTS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Sample only when rates and gas-oil ratio are stable<br/>&bull; Surface samples are recombined later by the lab<br/>&bull; Label every sample with full conditions<br/>&bull; Field checks give quick but approximate values<br/>&bull; Treat every bottle as pressurized</div></div><div class="inner-box crimson-border"><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">SAFETY</div><p class="text-muted" style="font-size:0.8rem;">Follow your company and site procedures. This is general learning material.</p></div></div>`
  }
];
