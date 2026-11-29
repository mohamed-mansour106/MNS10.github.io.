// slide-deck for module mod-09 (own wording)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-09"] = [
  {
    num: 1,
    title: "Data Acquisition &amp; Calculations - Overview",
    tag: "SLIDE 01 // COVER",
    render: () => `<div style="display:flex; flex-direction:column; gap:1.25rem;"><div class="inner-box amber-border" style="padding:1.5rem;"><div class="font-mono text-amber" style="font-size:0.75rem; margin-bottom:0.35rem;">WELL TESTING ACADEMY // MODULE 09</div><h2 style="font-size:1.6rem; font-weight:800; color:#fff; margin-bottom:0.5rem;">Data Acquisition &amp; Well Test Calculations</h2><p class="text-muted" style="font-size:0.9rem;">How test data is measured and recorded, how rates and ratios are calculated, and how a simple flow and shut-in sequence is read.</p></div><div class="grid-3"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">01 // MEASURE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Sensors</div><p class="text-muted" style="font-size:0.78rem;">Pressure, temperature and differential pressure feed the recorder.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">02 // CALCULATE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Rates and ratios</div><p class="text-muted" style="font-size:0.78rem;">Gas rate, oil rate, gas-oil ratio and productivity index.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">03 // READ</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Flow and shut-in</div><p class="text-muted" style="font-size:0.78rem;">Drawdown and buildup data show how the well and reservoir behave.</p></div></div></div>`
  },
  {
    num: 2,
    title: "Contents &amp; Objectives",
    tag: "SLIDE 02 // SYLLABUS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Contents &amp; Learning Objectives</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHAT WE COVER</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Sensors and recording<br/>&bull; Checking the instruments<br/>&bull; Rate calculations<br/>&bull; Gas-oil ratio<br/>&bull; Flow and shut-in periods<br/>&bull; Productivity index</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BY THE END YOU CAN</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Explain what is recorded and why<br/>&bull; Do the basic ratio calculations<br/>&bull; Describe a test sequence</div></div></div></div>`
  },
  {
    num: 3,
    title: "What Is Recorded",
    tag: "SLIDE 03 // MEASUREMENT",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What Is Recorded</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">PRESSURE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Wellhead and separator</div><p class="text-muted" style="font-size:0.78rem;">Tubing pressure, separator pressure and downhole pressure when a gauge is run.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">TEMPERATURE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Fluid and ambient</div><p class="text-muted" style="font-size:0.78rem;">Needed to correct volumes and gas properties.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">DIFFERENTIAL PRESSURE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Across a gas meter</div><p class="text-muted" style="font-size:0.78rem;">Used with the orifice meter to find the gas rate.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">LEVELS AND VOLUMES</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Tanks and meters</div><p class="text-muted" style="font-size:0.78rem;">Used to find the liquid rates.</p></div></div></div>`
  },
  {
    num: 4,
    title: "Checking the Instruments",
    tag: "SLIDE 04 // QUALITY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Checking the Instruments</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BEFORE THE TEST</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Check <b>zero</b> and <b>span</b> before the job<br/>&bull; Use a calibrated reference<br/>&bull; Record the check results</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">DURING THE TEST</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Compare two gauges when possible<br/>&bull; Watch for drift or flat lines<br/>&bull; Keep the clocks of all recorders in step</div></div></div></div>`
  },
  {
    num: 5,
    title: "Rates from the Readings",
    tag: "SLIDE 05 // RATES",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Rates from the Readings</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-sky" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">GAS RATE</div><div style="font-size:0.8rem; line-height:1.6;">&bull; The orifice meter rate depends on the <b>square root</b> of the differential pressure times the static pressure<br/>&bull; Corrections use temperature and gas gravity<br/>&bull; Software or a calculation sheet does the steps</div></div><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">LIQUID RATE</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Liquid rate = volume change divided by time, or a meter reading<br/>&bull; Apply the <b>meter factor</b> and the <b>shrinkage factor</b><br/>&bull; Water is separated from the oil</div></div></div></div>`
  },
  {
    num: 6,
    title: "Gas-Oil Ratio",
    tag: "SLIDE 06 // RATIOS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Gas-Oil Ratio</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">DEFINITION</div><div style="font-size:0.8rem; line-height:1.6;">&bull; <b>GOR = gas rate / oil rate</b><br/>&bull; Use the same units and conditions for both<br/>&bull; A steady GOR means a stable test</div></div><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHAT TO WATCH</div><div style="font-size:0.8rem; line-height:1.6;">&bull; A rising GOR can mean gas breakthrough<br/>&bull; A falling oil rate with a steady gas rate changes the ratio<br/>&bull; Always give the conditions with the number</div></div></div></div>`
  },
  {
    num: 7,
    title: "A Simple Test Sequence",
    tag: "SLIDE 07 // DIAGRAM",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">A Simple Test Sequence</h3><div class="inner-box" style="padding:0.5rem;"><svg viewBox="0 0 400 180" width="100%" style="max-width:520px; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg" font-family="monospace" font-size="11">
<line x1="20" y1="150" x2="380" y2="150" stroke="#94a3b8"/><line x1="20" y1="20" x2="20" y2="150" stroke="#94a3b8"/>
<text x="24" y="16" fill="#94a3b8" font-size="10">pressure</text><text x="330" y="166" fill="#94a3b8" font-size="10">time</text>
<polyline points="20,40 60,40 60,120 160,125 160,60 260,45 260,40" fill="none" stroke="#38bdf8" stroke-width="2"/>
<polyline points="20,150 60,150 60,100 160,100 160,150" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>
<text x="75" y="95" fill="#f59e0b" font-size="10">rate (dashed)</text>
<text x="90" y="142" fill="#38bdf8" font-size="10">flow period</text><text x="185" y="40" fill="#38bdf8" font-size="10">shut-in period</text>
</svg></div><p class="text-muted" style="font-size:0.78rem;">Teaching sketch: a flow period at a set rate, followed by a shut-in with pressure rising.</p></div>`
  },
  {
    num: 8,
    title: "Drawdown and Buildup",
    tag: "SLIDE 08 // ANALYSIS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Drawdown and Buildup</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">DRAWDOWN</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Pressure <b>falls</b> while the well flows<br/>&bull; Needs a steady rate<br/>&bull; Shows near-well condition and permeability</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BUILDUP</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Pressure <b>rises</b> after shut-in<br/>&bull; The Horner plot is a common way to read it<br/>&bull; Gives permeability, skin and the initial reservoir pressure</div></div></div></div>`
  },
  {
    num: 9,
    title: "Productivity Index",
    tag: "SLIDE 09 // PERFORMANCE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Productivity Index</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-sky" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">THE IDEA</div><div style="font-size:0.8rem; line-height:1.6;">&bull; <b>PI = q / (Pr - Pwf)</b><br/>&bull; q is the rate, Pr is the reservoir pressure, Pwf is the flowing bottomhole pressure<br/>&bull; Use the same units everywhere</div></div><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">USING IT</div><div style="font-size:0.8rem; line-height:1.6;">&bull; PI shows how well the well produces for each unit of drawdown<br/>&bull; Compare it over time<br/>&bull; A falling PI can show damage or depletion</div></div></div></div>`
  },
  {
    num: 10,
    title: "Key Points &amp; Safety",
    tag: "SLIDE 10 // SUMMARY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Key Points to Remember</h3><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">KEY POINTS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Check instruments before the test and keep a record<br/>&bull; Rates come from readings plus corrections<br/>&bull; GOR and PI need consistent units and conditions<br/>&bull; Flow and shut-in periods give different information<br/>&bull; Report numbers with their conditions</div></div><div class="inner-box crimson-border"><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">SAFETY</div><p class="text-muted" style="font-size:0.8rem;">Follow your company and site procedures. This is general learning material.</p></div></div>`
  }
];
