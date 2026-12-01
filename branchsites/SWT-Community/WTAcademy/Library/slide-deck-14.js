// slide-deck for module mod-14 (own wording)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-14"] = [
  {
    num: 1,
    title: "Refractometer: Water Salinity",
    tag: "SLIDE 01 // COVER",
    render: () => `<div style="display:flex; flex-direction:column; gap:1.25rem;"><div class="inner-box amber-border" style="padding:1.5rem;"><div class="font-mono text-amber" style="font-size:0.75rem; margin-bottom:0.35rem;">WELL TESTING ACADEMY // MODULE 14</div><h2 style="font-size:1.6rem; font-weight:800; color:#fff; margin-bottom:0.5rem;">Refractometer: Water Salinity</h2><p class="text-muted" style="font-size:0.9rem;">How a hand refractometer estimates the salt in water, and how to read it correctly.</p></div><div class="grid-3"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">LIGHT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Refraction</div><p class="text-muted" style="font-size:0.78rem;">Light bends more as more salt is dissolved.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">SCALE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Instrument scale</div><p class="text-muted" style="font-size:0.78rem;">Each instrument has its own scale, so read its manual.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">CARE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Zero first</div><p class="text-muted" style="font-size:0.78rem;">Zero with distilled water before measuring.</p></div></div></div>`
  },
  {
    num: 2,
    title: "Contents & Objectives",
    tag: "SLIDE 02 // CONTENTS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Contents &amp; Learning Objectives</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHAT WE COVER</div><div style="font-size:0.8rem; line-height:1.6;">&bull; How a refractometer works<br/>&bull; Zeroing and temperature<br/>&bull; Reading and converting<br/>&bull; What can go wrong<br/>&bull; Quick calculation</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BY THE END YOU CAN</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Explain what the reading means<br/>&bull; Zero the instrument<br/>&bull; Convert a percent reading to ppm<br/>&bull; List common errors</div></div></div></div>`
  },
  {
    num: 3,
    title: "How It Works",
    tag: "SLIDE 03 // PRINCIPLE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">How It Works</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">LIGHT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Bends</div><p class="text-muted" style="font-size:0.78rem;">Light passing from the prism into the sample bends by an amount that depends on the liquid.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">SALT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">More salt</div><p class="text-muted" style="font-size:0.78rem;">More dissolved salt gives more bending.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">SCALE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Reads a line</div><p class="text-muted" style="font-size:0.78rem;">A boundary line falls on a scale inside the eyepiece.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">NOTE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Total dissolved</div><p class="text-muted" style="font-size:0.78rem;">It responds to dissolved material in general, not only salt.</p></div></div></div>`
  },
  {
    num: 4,
    title: "Zero and Temperature",
    tag: "SLIDE 04 // SETUP",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Zero and Temperature</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">ZERO</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Distilled water</div><p class="text-muted" style="font-size:0.78rem;">Put a few drops of distilled water on the prism and set the reading to zero.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">DRY</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Clean</div><p class="text-muted" style="font-size:0.78rem;">Wipe the prism clean and dry between samples.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">TEMP</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Stay in range</div><p class="text-muted" style="font-size:0.78rem;">Readings change with temperature. Use the temperature your instrument is made for, often around 20 C.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">ATC</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Auto correction</div><p class="text-muted" style="font-size:0.78rem;">Some instruments correct temperature themselves. Check yours.</p></div></div></div>`
  },
  {
    num: 5,
    title: "Reading and Converting",
    tag: "SLIDE 05 // READ",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Reading and Converting</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">READ</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Take the line</div><p class="text-muted" style="font-size:0.78rem;">Hold toward light and read where the boundary crosses the scale.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">PCT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Percent scale</div><p class="text-muted" style="font-size:0.78rem;">If the scale is percent NaCl, 1 percent means 10,000 ppm.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">RULE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">ppm = reading x 10,000</div><p class="text-muted" style="font-size:0.78rem;">Use this only for a percent NaCl scale.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">OTHER</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Other scales</div><p class="text-muted" style="font-size:0.78rem;">For other scales follow the instrument manual.</p></div></div></div>`
  },
  {
    num: 6,
    title: "What Goes Wrong",
    tag: "SLIDE 06 // ERRORS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What Can Go Wrong</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">WET</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Not zeroed</div><p class="text-muted" style="font-size:0.78rem;">A wrong zero shifts every reading.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">DIRTY</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Dirty prism</div><p class="text-muted" style="font-size:0.78rem;">Old sample or fingerprints change the line.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">MIX</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Other solids</div><p class="text-muted" style="font-size:0.78rem;">Other dissolved material or mud filtrate is read as salt.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">PH</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Strong acid or base</div><p class="text-muted" style="font-size:0.78rem;">Very acidic or basic samples can disturb the reading, so check the instrument guidance.</p></div></div></div>`
  },
  {
    num: 7,
    title: "Reading Picture",
    tag: "SLIDE 07 // DIAGRAM",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What You See in the Eyepiece</h3><div class="inner-box" style="padding:0.5rem;"><svg viewBox="0 0 400 190" width="100%" style="max-width:520px; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg" font-family="monospace" font-size="11">
<rect x="10" y="10" width="380" height="170" fill="#0b1220" stroke="#334155"/><circle cx="200" cy="95" r="75" fill="#0e7490" opacity="0.35"/><path d="M125 95 L275 95" stroke="#fbbf24" stroke-width="3"/><rect x="125" y="20" width="150" height="75" fill="#38bdf8" opacity="0.35"/><text x="130" y="165" fill="#cbd5e1">boundary line shows the reading</text>
</svg></div></div>`
  },
  {
    num: 8,
    title: "Quick Calculation",
    tag: "SLIDE 08 // CALC",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Quick Calculation</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">FORMULAS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; ppm = reading (percent) x 10,000<br/>&bull; mg/L = ppm x density in g/cm3<br/>&bull; Chloride is about 0.607 x NaCl</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">LIMITS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Percent NaCl scale only<br/>&bull; Zeroed instrument at its set temperature<br/>&bull; Not for very strong brine or mixed solids</div></div></div></div>`
  },
  {
    num: 9,
    title: "Key Points",
    tag: "SLIDE 09 // SUMMARY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Key Points to Remember</h3><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">KEY POINTS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Zero with distilled water first<br/>&bull; Mind the temperature<br/>&bull; Percent NaCl reading x 10,000 gives ppm<br/>&bull; The reading is a good estimate, not a lab analysis</div></div><div class="inner-box crimson-border"><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">SAFETY</div><p class="text-muted" style="font-size:0.8rem;">Follow your company and site procedures. This is general learning material. Handle samples with gloves and keep water and chemicals away from electrical equipment.</p></div></div>`
  }
];
