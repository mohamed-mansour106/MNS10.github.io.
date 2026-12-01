// slide-deck for module mod-12 (own wording)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-12"] = [
  {
    num: 1,
    title: "Reservoir Engineering Basics",
    tag: "SLIDE 01 // COVER",
    render: () => `<div style="display:flex; flex-direction:column; gap:1.25rem;"><div class="inner-box amber-border" style="padding:1.5rem;"><div class="font-mono text-amber" style="font-size:0.75rem; margin-bottom:0.35rem;">WELL TESTING ACADEMY // MODULE 12</div><h2 style="font-size:1.6rem; font-weight:800; color:#fff; margin-bottom:0.5rem;">Reservoir Engineering Basics</h2><p class="text-muted" style="font-size:0.9rem;">The reservoir ideas every well test crew uses: porosity, permeability, pressure and fluids.</p></div><div class="grid-3"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">ROCK</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Pore space</div><p class="text-muted" style="font-size:0.78rem;">Porosity is the share of the rock that can hold fluid.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">FLOW</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Permeability</div><p class="text-muted" style="font-size:0.78rem;">How easily fluid moves through the connected pores.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">DRIVE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Pressure</div><p class="text-muted" style="font-size:0.78rem;">Pressure difference is what pushes fluid to the well.</p></div></div></div>`
  },
  {
    num: 2,
    title: "Contents & Objectives",
    tag: "SLIDE 02 // CONTENTS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Contents &amp; Learning Objectives</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHAT WE COVER</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Porosity and saturation<br/>&bull; Permeability and flow<br/>&bull; Reservoir pressure and drive<br/>&bull; Fluid types<br/>&bull; How tests link to these ideas</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BY THE END YOU CAN</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Define porosity and permeability<br/>&bull; Explain drawdown<br/>&bull; Name the main fluid types<br/>&bull; Link a test result to a rock property</div></div></div></div>`
  },
  {
    num: 3,
    title: "Porosity & Saturation",
    tag: "SLIDE 03 // ROCK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Porosity and Saturation</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">POROSITY</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Storage</div><p class="text-muted" style="font-size:0.78rem;">Pore volume divided by bulk volume. It tells how much fluid the rock can hold.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">SATURATION</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Fractions</div><p class="text-muted" style="font-size:0.78rem;">Oil, gas and water share the pores. Their fractions add up to one.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">CONNECTED</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Effective</div><p class="text-muted" style="font-size:0.78rem;">Only connected pores let fluid flow to the well.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">NOTE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Not the same</div><p class="text-muted" style="font-size:0.78rem;">A rock can have high porosity and still flow poorly if pores are not connected.</p></div></div></div>`
  },
  {
    num: 4,
    title: "Permeability",
    tag: "SLIDE 04 // FLOW",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Permeability</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">MEANING</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Ease of flow</div><p class="text-muted" style="font-size:0.78rem;">Permeability measures how easily fluid passes through the rock.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">UNIT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Darcy</div><p class="text-muted" style="font-size:0.78rem;">The usual unit is the darcy or millidarcy.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">KH</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Thickness</div><p class="text-muted" style="font-size:0.78rem;">Flow capacity also depends on the thickness of the producing layer.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">TEST</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">From a test</div><p class="text-muted" style="font-size:0.78rem;">A well test is a main way to get average permeability around the well.</p></div></div></div>`
  },
  {
    num: 5,
    title: "Pressure & Drawdown",
    tag: "SLIDE 05 // PRESSURE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Pressure and Drawdown</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">RESERVOIR</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Static pressure</div><p class="text-muted" style="font-size:0.78rem;">The pressure of the undisturbed reservoir.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">FLOWING</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Flowing pressure</div><p class="text-muted" style="font-size:0.78rem;">Pressure at the well while it produces.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">DRAWDOWN</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">The difference</div><p class="text-muted" style="font-size:0.78rem;">Drawdown is static pressure minus flowing pressure.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">BUILDUP</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Shut in</div><p class="text-muted" style="font-size:0.78rem;">When the well is closed, pressure rises back toward reservoir pressure.</p></div></div></div>`
  },
  {
    num: 6,
    title: "Fluid Types",
    tag: "SLIDE 06 // FLUIDS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Fluid Types</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">OIL</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Liquid</div><p class="text-muted" style="font-size:0.78rem;">Black oil with dissolved gas that may come out as pressure drops.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">GAS</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Compressible</div><p class="text-muted" style="font-size:0.78rem;">Gas volume changes strongly with pressure and temperature.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">CONDENSATE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Gas with liquid</div><p class="text-muted" style="font-size:0.78rem;">Liquid drops out of gas when pressure falls.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">WATER</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Often present</div><p class="text-muted" style="font-size:0.78rem;">Water may come with oil or gas, and its salinity is measured.</p></div></div></div>`
  },
  {
    num: 7,
    title: "Flow Regimes",
    tag: "SLIDE 07 // DIAGRAM",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Radial Flow Toward a Well</h3><div class="inner-box" style="padding:0.5rem;"><svg viewBox="0 0 400 190" width="100%" style="max-width:520px; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg" font-family="monospace" font-size="11">
<rect x="10" y="10" width="380" height="170" fill="#0b1220" stroke="#334155"/><circle cx="200" cy="95" r="10" fill="#fbbf24"/><circle cx="200" cy="95" r="35" fill="none" stroke="#38bdf8" stroke-dasharray="4"/><circle cx="200" cy="95" r="65" fill="none" stroke="#38bdf8" stroke-dasharray="4"/><circle cx="200" cy="95" r="90" fill="none" stroke="#38bdf8" stroke-dasharray="4"/><path d="M290 95 L225 95 M110 95 L175 95" stroke="#34d399" stroke-width="3"/><text x="215" y="30" fill="#cbd5e1">fluid moves in from all sides</text>
</svg></div></div>`
  },
  {
    num: 8,
    title: "How Tests Use This",
    tag: "SLIDE 08 // LINK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">How Tests Use These Ideas</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">TEST GIVES</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Permeability<br/>&bull; Skin near the well<br/>&bull; Reservoir pressure estimate</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">YOU NEED</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Good pressure data<br/>&bull; Clear rate history<br/>&bull; Known fluid type</div></div></div></div>`
  },
  {
    num: 9,
    title: "Key Points",
    tag: "SLIDE 09 // SUMMARY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Key Points to Remember</h3><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">KEY POINTS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Porosity stores fluid, permeability moves it<br/>&bull; Drawdown drives flow<br/>&bull; Gas, oil and water behave differently<br/>&bull; Tests turn pressure data into rock properties</div></div><div class="inner-box crimson-border"><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">SAFETY</div><p class="text-muted" style="font-size:0.8rem;">Follow your company and site procedures. This is general learning material.</p></div></div>`
  }
];
