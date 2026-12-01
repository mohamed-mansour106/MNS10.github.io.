// slide-deck for module mod-20 (own wording)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-20"] = [
  {
    num: 1,
    title: "Tanks, Heads, Ratios and Hazardous Areas",
    tag: "SLIDE 01 // COVER",
    render: () => `<div style="display:flex; flex-direction:column; gap:1.25rem;"><div class="inner-box amber-border" style="padding:1.5rem;"><div class="font-mono text-amber" style="font-size:0.75rem; margin-bottom:0.35rem;">WELL TESTING ACADEMY // MODULE 20</div><h2 style="font-size:1.6rem; font-weight:800; color:#fff; margin-bottom:0.5rem;">Tanks, Heads, Ratios and Hazardous Areas</h2><p class="text-muted" style="font-size:0.9rem;">Gauge and surge tanks, wellhead and flowhead, GOR and CGR, and ATEX zones.</p></div><div class="grid-3"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">TANKS</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Gauge and surge</div><p class="text-muted" style="font-size:0.78rem;">Atmospheric and pressurized tanks.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">HEADS</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Wellhead and tree</div><p class="text-muted" style="font-size:0.78rem;">Permanent and temporary parts.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">ZONES</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">ATEX</div><p class="text-muted" style="font-size:0.78rem;">Zone 0, 1 and 2.</p></div></div></div>`
  },
  {
    num: 2,
    title: "Contents & Objectives",
    tag: "SLIDE 02 // CONTENTS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Contents &amp; Learning Objectives</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHAT WE COVER</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Gauge tank and surge tank<br/>&bull; Wellhead, tree and flowhead<br/>&bull; GOR, CGR and OGR units<br/>&bull; ATEX zones</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BY THE END YOU CAN</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Choose the tank for the job<br/>&bull; Tell a wellhead from a flowhead<br/>&bull; Use the right ratio and unit<br/>&bull; Name the three ATEX zones</div></div></div></div>`
  },
  {
    num: 3,
    title: "Gauge Tank",
    tag: "SLIDE 03 // GAUGE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Gauge Tank</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">TYPE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Atmospheric</div><p class="text-muted" style="font-size:0.78rem;">Not built for pressure. It is vented to the air.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">USE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Measurement</div><p class="text-muted" style="font-size:0.78rem;">Used for meter factor, shrinkage and low rate checks when there is no H2S.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">HOW</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Level and table</div><p class="text-muted" style="font-size:0.78rem;">Collect liquid, measure the height and read the volume from the tank table.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">LIMIT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">No H2S</div><p class="text-muted" style="font-size:0.78rem;">Gas escapes to the air, so it cannot be used when H2S is present.</p></div></div></div>`
  },
  {
    num: 4,
    title: "Surge Tank",
    tag: "SLIDE 04 // SURGE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Surge Tank</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">TYPE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Pressure vessel</div><p class="text-muted" style="font-size:0.78rem;">A vertical tank that works under pressure, often with 50 bbl per compartment.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">SAFE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Closed gas path</div><p class="text-muted" style="font-size:0.78rem;">Gas goes through a separate line away from the crew, not to the air.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">CONTROL</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">PCV and PSV</div><p class="text-muted" style="font-size:0.78rem;">A PCV holds the pressure and a PSV protects against overpressure.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">ALSO</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Second separation</div><p class="text-muted" style="font-size:0.78rem;">Level is read on a sight glass. Check the pressure rating on the plate.</p></div></div></div>`
  },
  {
    num: 5,
    title: "Tank Choice",
    tag: "SLIDE 05 // CHOICE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Which Tank</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">GAUGE TANK</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Atmospheric and vented<br/>&bull; Dipping or table measurement<br/>&bull; No H2S only<br/>&bull; Takes more space</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">SURGE TANK</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Pressurized and closed<br/>&bull; Sight glass measurement<br/>&bull; Suitable when H2S is present<br/>&bull; Compact and vertical</div></div></div></div>`
  },
  {
    num: 6,
    title: "Wellhead and Flowhead",
    tag: "SLIDE 06 // HEADS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Permanent and Temporary</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WELLHEAD</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Lower, permanent part<br/>&bull; Casing and tubing heads and spools<br/>&bull; Hangs and seals the casing and tubing<br/>&bull; Holds the well pressure</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">TREE AND FLOWHEAD</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Christmas tree: permanent flow control on top for production<br/>&bull; Master, wing and swab valves<br/>&bull; Flowhead: temporary head used during a well test<br/>&bull; Check which one your job uses</div></div></div></div>`
  },
  {
    num: 7,
    title: "GOR and CGR",
    tag: "SLIDE 07 // RATIOS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Gas and Liquid Ratios</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">GOR</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Gas per barrel of oil<br/>&bull; Normal unit: scf per STB<br/>&bull; 1,000 scf/STB = 1 Mscf/STB<br/>&bull; Used for oil wells</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">CGR AND OGR</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Liquid per million cubic feet of gas<br/>&bull; Unit: STB per MMscf<br/>&bull; 50 STB/MMscf = 50 barrels per MMscf<br/>&bull; CGR for gas condensate, OGR for volatile oil</div></div></div></div>`
  },
  {
    num: 8,
    title: "ATEX Zones",
    tag: "SLIDE 08 // ZONES",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Hazardous Area Zones for Gas</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">ZONE 0</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Present continuously</div><p class="text-muted" style="font-size:0.78rem;">An explosive atmosphere is present for long periods or all the time, for example inside a storage tank.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">ZONE 1</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Likely in normal work</div><p class="text-muted" style="font-size:0.78rem;">Likely to occur during normal operation, for example around tank openings and seals.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">ZONE 2</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Unlikely</div><p class="text-muted" style="font-size:0.78rem;">Not likely in normal operation and, if it occurs, only for a short time, for example near vents.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">RULE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Rated equipment</div><p class="text-muted" style="font-size:0.78rem;">Equipment must be rated for the zone it is used in. Follow the site area classification.</p></div></div></div>`
  },
  {
    num: 9,
    title: "Zone Picture",
    tag: "SLIDE 09 // DIAGRAM",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Zones Around a Tank</h3><div class="inner-box" style="padding:0.5rem;"><svg viewBox="0 0 400 190" width="100%" style="max-width:520px; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg" font-family="monospace" font-size="11">
<rect x="10" y="10" width="380" height="170" fill="#0b1220" stroke="#334155"/><ellipse cx="200" cy="100" rx="170" ry="75" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="5 4"/><ellipse cx="200" cy="100" rx="115" ry="52" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 4"/><ellipse cx="200" cy="100" rx="60" ry="28" fill="none" stroke="#f87171" stroke-width="2"/><text x="180" y="104" fill="#f87171">ZONE 0</text><text x="150" y="60" fill="#fbbf24">ZONE 1</text><text x="140" y="28" fill="#34d399">ZONE 2</text>
</svg></div></div>`
  },
  {
    num: 10,
    title: "Key Points",
    tag: "SLIDE 10 // SUMMARY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Key Points to Remember</h3><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">KEY POINTS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Gauge tank is atmospheric, surge tank is pressurized<br/>&bull; Use a surge tank when H2S is present<br/>&bull; GOR is scf/STB, CGR and OGR are STB/MMscf<br/>&bull; Zone 0 is the most hazardous, zone 2 the least</div></div><div class="inner-box crimson-border"><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">SAFETY</div><p class="text-muted" style="font-size:0.8rem;">Follow your company and site procedures. This is general learning material. Check the equipment ratings, the design and your company procedure before acting.</p></div></div>`
  }
];
