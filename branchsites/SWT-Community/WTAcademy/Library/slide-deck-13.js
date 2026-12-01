// slide-deck for module mod-13 (own wording)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-13"] = [
  {
    num: 1,
    title: "Drilling Rig Components",
    tag: "SLIDE 01 // COVER",
    render: () => `<div style="display:flex; flex-direction:column; gap:1.25rem;"><div class="inner-box amber-border" style="padding:1.5rem;"><div class="font-mono text-amber" style="font-size:0.75rem; margin-bottom:0.35rem;">WELL TESTING ACADEMY // MODULE 13</div><h2 style="font-size:1.6rem; font-weight:800; color:#fff; margin-bottom:0.5rem;">Drilling Rig Components</h2><p class="text-muted" style="font-size:0.9rem;">The main parts of a drilling rig and what each one does, so a well test crew knows the site it works on.</p></div><div class="grid-3"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">POWER</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Engines</div><p class="text-muted" style="font-size:0.78rem;">Provide power for hoisting, rotating and pumping.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">HOIST</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Derrick</div><p class="text-muted" style="font-size:0.78rem;">Lifts and lowers pipe.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">CIRC</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Mud system</div><p class="text-muted" style="font-size:0.78rem;">Circulates fluid that cleans the hole and holds pressure.</p></div></div></div>`
  },
  {
    num: 2,
    title: "Contents & Objectives",
    tag: "SLIDE 02 // CONTENTS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Contents &amp; Learning Objectives</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHAT WE COVER</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Hoisting system<br/>&bull; Rotating system<br/>&bull; Circulating system<br/>&bull; Well control equipment<br/>&bull; Rig layout</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BY THE END YOU CAN</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Name the main rig systems<br/>&bull; Explain what mud does<br/>&bull; Describe the blowout preventer<br/>&bull; Find your test area on a rig layout</div></div></div></div>`
  },
  {
    num: 3,
    title: "Hoisting",
    tag: "SLIDE 03 // HOIST",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Hoisting System</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">DERRICK</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Mast</div><p class="text-muted" style="font-size:0.78rem;">The tall structure that supports the load of the pipe.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">BLOCK</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Pulleys</div><p class="text-muted" style="font-size:0.78rem;">Crown and travelling block with the drilling line share the load.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">DRAWWORKS</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Winch</div><p class="text-muted" style="font-size:0.78rem;">Spools the line to raise and lower the string.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">WEIGHT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Indicator</div><p class="text-muted" style="font-size:0.78rem;">The weight indicator shows the load on the hook.</p></div></div></div>`
  },
  {
    num: 4,
    title: "Rotating",
    tag: "SLIDE 04 // ROTATE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Rotating System</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">TOP DRIVE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Turns pipe</div><p class="text-muted" style="font-size:0.78rem;">A motor at the top of the string turns the pipe.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">STRING</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Drill pipe</div><p class="text-muted" style="font-size:0.78rem;">Pipe joined in sections carries rotation and fluid down.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">BIT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Cuts rock</div><p class="text-muted" style="font-size:0.78rem;">The bit at the bottom breaks the rock.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">BHA</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Heavy part</div><p class="text-muted" style="font-size:0.78rem;">Collars near the bit add weight and keep the hole straight.</p></div></div></div>`
  },
  {
    num: 5,
    title: "Circulating",
    tag: "SLIDE 05 // MUD",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Circulating System</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">PUMPS</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Mud pumps</div><p class="text-muted" style="font-size:0.78rem;">Push mud down the pipe and up the annulus.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">MUD</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Functions</div><p class="text-muted" style="font-size:0.78rem;">Carries cuttings, cools the bit and holds back formation pressure.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">SOLIDS</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Shaker</div><p class="text-muted" style="font-size:0.78rem;">Shakers and other units remove cuttings from the mud.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">PITS</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Tanks</div><p class="text-muted" style="font-size:0.78rem;">Mud tanks hold the volume and are watched for gains and losses.</p></div></div></div>`
  },
  {
    num: 6,
    title: "Well Control",
    tag: "SLIDE 06 // BOP",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Well Control Equipment</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">BOP</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Preventer</div><p class="text-muted" style="font-size:0.78rem;">A stack of valves and rams that can close the well.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">ACCUM</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Closing unit</div><p class="text-muted" style="font-size:0.78rem;">Stored hydraulic energy closes the BOP quickly.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">KICK</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Early sign</div><p class="text-muted" style="font-size:0.78rem;">A rise in pit level can show fluid entering the well.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">DRILLS</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Practice</div><p class="text-muted" style="font-size:0.78rem;">Crews practise well control drills.</p></div></div></div>`
  },
  {
    num: 7,
    title: "Rig Layout",
    tag: "SLIDE 07 // DIAGRAM",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Side View of a Rig</h3><div class="inner-box" style="padding:0.5rem;"><svg viewBox="0 0 400 190" width="100%" style="max-width:520px; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg" font-family="monospace" font-size="11">
<rect x="10" y="10" width="380" height="170" fill="#0b1220" stroke="#334155"/><path d="M150 150 L185 25 L215 25 L250 150 Z" fill="none" stroke="#fbbf24" stroke-width="3"/><rect x="180" y="20" width="40" height="12" fill="#38bdf8"/><rect x="190" y="110" width="20" height="40" fill="#475569"/><rect x="280" y="120" width="90" height="30" fill="none" stroke="#34d399"/><rect x="30" y="120" width="80" height="30" fill="none" stroke="#fb7185"/><text x="285" y="115" fill="#34d399">mud pits</text><text x="40" y="115" fill="#fb7185">engines</text><text x="140" y="165" fill="#94a3b8">wellhead and BOP below the floor</text>
</svg></div></div>`
  },
  {
    num: 8,
    title: "Test Crew View",
    tag: "SLIDE 08 // TESTING",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Where Testing Meets the Rig</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">SHARED</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Wellhead and BOP area<br/>&bull; Rig floor access<br/>&bull; Fluid and waste handling</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">ASK FIRST</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Who controls the well<br/>&bull; Where the test area is<br/>&bull; Emergency signals</div></div></div></div>`
  },
  {
    num: 9,
    title: "Key Points",
    tag: "SLIDE 09 // SUMMARY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Key Points to Remember</h3><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">KEY POINTS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Hoisting, rotating, circulating and control are the main systems<br/>&bull; Mud carries cuttings and holds pressure<br/>&bull; The BOP can close the well<br/>&bull; Know the rig layout and signals</div></div><div class="inner-box crimson-border"><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">SAFETY</div><p class="text-muted" style="font-size:0.8rem;">Follow your company and site procedures. This is general learning material. Always follow the rig crew instructions around the rig floor and moving equipment.</p></div></div>`
  }
];
