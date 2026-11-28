// slide-deck for module mod-05 (own wording)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-05"] = [
  {
    num: 1,
    title: "Test Separator &amp; Metering - Overview",
    tag: "SLIDE 01 // COVER",
    render: () => `<div style="display:flex; flex-direction:column; gap:1.25rem;"><div class="inner-box amber-border" style="padding:1.5rem;"><div class="font-mono text-amber" style="font-size:0.75rem; margin-bottom:0.35rem;">WELL TESTING ACADEMY // MODULE 05</div><h2 style="font-size:1.6rem; font-weight:800; color:#fff; margin-bottom:0.5rem;">Test Separator &amp; Metering</h2><p class="text-muted" style="font-size:0.9rem;">How the well stream is split into gas, oil and water, and how each part is measured.</p></div><div class="grid-3"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">01 // SPLIT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Three streams</div><p class="text-muted" style="font-size:0.78rem;">Gravity separates gas, oil and water.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">02 // CONTROL</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Pressure and level</div><p class="text-muted" style="font-size:0.78rem;">Valves keep the vessel pressure and liquid levels steady.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">03 // MEASURE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Each stream</div><p class="text-muted" style="font-size:0.78rem;">Gas and liquids go through their own measuring systems.</p></div></div></div>`
  },
  {
    num: 2,
    title: "Contents &amp; Objectives",
    tag: "SLIDE 02 // SYLLABUS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Contents &amp; Learning Objectives</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHAT WE COVER</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Why we separate the flow<br/>&bull; Gravity separation<br/>&bull; Vessel internals<br/>&bull; Controls<br/>&bull; Gas and liquid measurement<br/>&bull; Common problems</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BY THE END YOU CAN</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Describe how the separator works<br/>&bull; Name the main internals and controls<br/>&bull; Explain the basics of measurement</div></div></div></div>`
  },
  {
    num: 3,
    title: "Why Separate the Flow",
    tag: "SLIDE 03 // PURPOSE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Why Separate the Flow</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">01 // MEASURE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Rates need clean streams</div><p class="text-muted" style="font-size:0.78rem;">Each fluid must be measured on its own.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">02 // SAFETY</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Safe handling</div><p class="text-muted" style="font-size:0.78rem;">Gas and liquids are routed to the right disposal.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">03 // QUALITY</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Good data</div><p class="text-muted" style="font-size:0.78rem;">Separate streams give reliable test results.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">04 // SAMPLES</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Representative samples</div><p class="text-muted" style="font-size:0.78rem;">Samples are taken from each stream.</p></div></div></div>`
  },
  {
    num: 4,
    title: "Gravity Separation",
    tag: "SLIDE 04 // PRINCIPLE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Gravity Separation</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">HOW IT WORKS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Gas is lightest, so it rises<br/>&bull; Water is heaviest, so it sinks<br/>&bull; Oil sits between them<br/>&bull; Time in the vessel lets this happen</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHAT HELPS OR HURTS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; A longer <b>retention time</b> gives a cleaner split<br/>&bull; Too much flow gives less time<br/>&bull; Foam and emulsions slow the split</div></div></div></div>`
  },
  {
    num: 5,
    title: "Separator Sketch (Simple)",
    tag: "SLIDE 05 // DIAGRAM",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Separator Sketch (Simple)</h3><div class="inner-box" style="padding:0.5rem;"><svg viewBox="0 0 400 210" width="100%" style="max-width:520px; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg" font-family="monospace" font-size="11">
<rect x="90" y="50" width="220" height="100" rx="40" fill="none" stroke="#94a3b8" stroke-width="2"/>
<line x1="20" y1="100" x2="90" y2="100" stroke="#94a3b8" stroke-width="3"/><text x="18" y="90" fill="#94a3b8">inlet</text>
<line x1="250" y1="50" x2="250" y2="20" stroke="#38bdf8" stroke-width="3"/><text x="260" y="30" fill="#38bdf8">gas out</text>
<line x1="150" y1="150" x2="150" y2="185" stroke="#34d399" stroke-width="3"/><text x="130" y="198" fill="#34d399">water out</text>
<line x1="270" y1="150" x2="270" y2="185" stroke="#f59e0b" stroke-width="3"/><text x="255" y="198" fill="#f59e0b">oil out</text>
<line x1="200" y1="110" x2="200" y2="150" stroke="#94a3b8" stroke-width="2"/><text x="170" y="165" fill="#94a3b8" font-size="9">weir</text>
<line x1="100" y1="125" x2="300" y2="125" stroke="#f59e0b" stroke-dasharray="4 3"/><text x="105" y="120" fill="#f59e0b" font-size="9">oil</text>
<text x="105" y="142" fill="#34d399" font-size="9">water</text>
<text x="150" y="80" fill="#38bdf8" font-size="9">gas space</text>
<rect x="225" y="56" width="50" height="10" fill="none" stroke="#38bdf8"/><text x="228" y="52" fill="#38bdf8" font-size="8">mist ext.</text>
</svg></div><p class="text-muted" style="font-size:0.78rem;">Simple teaching sketch of a horizontal three-phase vessel. Real designs differ.</p></div>`
  },
  {
    num: 6,
    title: "Vessel Internals",
    tag: "SLIDE 06 // INTERNALS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Vessel Internals</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">INLET DEVICE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Slows the stream</div><p class="text-muted" style="font-size:0.78rem;">Breaks the first momentum so gas and liquid start to split.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">WEIR / BAFFLE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Holds the levels</div><p class="text-muted" style="font-size:0.78rem;">Keeps oil and water in their sections.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">COALESCING PARTS</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Join small drops</div><p class="text-muted" style="font-size:0.78rem;">Help small droplets merge and settle.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">MIST EXTRACTOR</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Dry the gas</div><p class="text-muted" style="font-size:0.78rem;">Catches liquid droplets before the gas leaves.</p></div></div></div>`
  },
  {
    num: 7,
    title: "Controls",
    tag: "SLIDE 07 // CONTROLS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Controls</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">PRESSURE</div><div style="font-size:0.8rem; line-height:1.6;">&bull; A <b>pressure control valve</b> on the gas line holds vessel pressure<br/>&bull; A <b>relief valve</b> protects the vessel from overpressure</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">LEVEL</div><div style="font-size:0.8rem; line-height:1.6;">&bull; <b>Level controllers</b> work the oil and water outlet valves<br/>&bull; A <b>sight glass</b> shows the real levels<br/>&bull; Check the glass and controller agree</div></div></div></div>`
  },
  {
    num: 8,
    title: "Measurement Basics",
    tag: "SLIDE 08 // METERING",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Measurement Basics</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-sky" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">GAS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; An <b>orifice meter</b> uses the pressure difference across a plate<br/>&bull; Static pressure and temperature are also read<br/>&bull; The rate is calculated from these readings</div></div><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">OIL AND WATER</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Liquids go through a meter or a calibrated tank<br/>&bull; A <b>meter factor</b> corrects the meter reading<br/>&bull; Oil shrinks when it cools and loses gas, so a <b>shrinkage factor</b> is applied</div></div></div></div>`
  },
  {
    num: 9,
    title: "Common Problems",
    tag: "SLIDE 09 // TROUBLESHOOTING",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Common Problems</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">LIQUID CARRYOVER</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Liquid in the gas</div><p class="text-muted" style="font-size:0.78rem;">Causes include high level or too much flow. Check levels and rate.</p></div><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">GAS CARRYUNDER</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Gas in the liquid</div><p class="text-muted" style="font-size:0.78rem;">Causes include foam or short time. Reduce the rate or add time.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">EMULSION</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Oil and water mixed</div><p class="text-muted" style="font-size:0.78rem;">May need heat or a chemical, as the plan allows.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">LEVEL SWINGS</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Unsteady levels</div><p class="text-muted" style="font-size:0.78rem;">Check controllers, valves and slugging.</p></div></div></div>`
  },
  {
    num: 10,
    title: "Key Points &amp; Safety",
    tag: "SLIDE 10 // SUMMARY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Key Points to Remember</h3><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">KEY POINTS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Separation uses gravity and enough time in the vessel<br/>&bull; Inlet device, weir, coalescer and mist extractor each have a job<br/>&bull; Pressure and level controls keep the vessel steady<br/>&bull; Gas and liquids are measured and corrected<br/>&bull; Never exceed the vessel pressure rating</div></div><div class="inner-box crimson-border"><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">SAFETY</div><p class="text-muted" style="font-size:0.8rem;">Follow your company and site procedures. This is general learning material.</p></div></div>`
  }
];
