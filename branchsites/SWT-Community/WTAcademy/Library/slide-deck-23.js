// slide-deck for module mod-23 (own wording, built from reviewed draft)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-23"] = [
  {
    num: 1,
    title: "What well control means",
    tag: "SLIDE 01 // WHAT WELL CONTROL MEANS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What well control means</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Well control is keeping the pressure of the fluids in the rock from pushing uncontrolled into the well and up to surface. It has two parts: an active part (watching and managing the drilling fluid pressure) and a passive part (the blowout preventers, BOPs, ready to close the well).</p></div></div>`
  },
  {
    num: 2,
    title: "First line of defence: mud pressure",
    tag: "SLIDE 02 // FIRST LINE OF DEFENCE MU",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">First line of defence: mud pressure</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Fluids in the formation (gas, water or oil) push against the well. The drilling mud pushes back. If formation pressure is higher than mud pressure, the well can take a kick, and an uncontrolled kick can become a blowout. Keeping enough mud pressure is the first barrier.</p></div></div>`
  },
  {
    num: 3,
    title: "Watch the mud system",
    tag: "SLIDE 03 // WATCH THE MUD SYSTEM",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Watch the mud system</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The mud circulating system must be in good repair and working. A rising mud level in the pits can be a sign that something is flowing into the well. Some rigs have a pit level alarm that sounds when the level passes a set value. Check mud properties and pit levels regularly.</p></div></div>`
  },
  {
    num: 4,
    title: "Blowout preventer (BOP)",
    tag: "SLIDE 04 // BLOWOUT PREVENTER BOP",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Blowout preventer (BOP)</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">A BOP is a set of valves at the wellhead that can seal the well to stop pressure escaping, with or without pipe in the hole. A typical stack has an annular preventer on top and ram preventers below. The annular one seals around different pipe sizes or the open hole. Rams close on pipe, or can be fitted to match the pipe, casing or tubing size.</p></div></div>`
  },
  {
    num: 5,
    title: "Accumulator and choke manifold",
    tag: "SLIDE 05 // ACCUMULATOR AND CHOKE MA",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Accumulator and choke manifold</h3><div class="inner-box" style="padding:1rem;"><div style="font-size:0.82rem; line-height:1.6;">&bull; Accumulator: stores hydraulic fluid under nitrogen pressure so the BOPs can be closed fast.<br/>&bull; Choke line and kill line: during a kick the choke line sends returns from the well to the choke manifold, and the kill line lets heavier fluid be pumped in.<br/>&bull; Choke manifold: piping and adjustable valves (chokes) that let the crew circulate out a kick under control while the BOPs are closed.<br/></div><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">These are installed after the surface casing is set and cemented, then hooked up and tested.</p></div></div>`
  },
  {
    num: 6,
    title: "The five well control activities",
    tag: "SLIDE 06 // THE FIVE WELL CONTROL AC",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The five well control activities</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">1. A blowout prevention program.</p><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">2. Monitoring and keeping up the mud system.</p><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">3. Installing the BOPs, accumulator and choke manifold.</p><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">4. Testing them.</p><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">5. Keeping the surface control system in working order.</p></div></div>`
  },
  {
    num: 7,
    title: "Training",
    tag: "SLIDE 07 // TRAINING",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Training</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Everyone involved needs training that fits their job. Typical topics: causes and detection of kicks, pressure concepts and calculations, well control procedures, gas behaviour, drilling fluids, constant bottom hole pressure methods, well control equipment and the rules that apply. Crews should also know how to specify, install and maintain the equipment. The industry standard referred to is API RP 53 for BOP equipment systems.</p></div></div>`
  },
  {
    num: 8,
    title: "Hazards when installing the stack",
    tag: "SLIDE 08 // HAZARDS WHEN INSTALLING",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Hazards when installing the stack</h3><div class="inner-box" style="padding:1rem;"><div style="font-size:0.82rem; line-height:1.6;">&bull; Falling or swinging equipment if a sling fails.<br/>&bull; Being struck, pinched or caught between pieces of equipment.<br/></div><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">What helps: stay clear of loads being lifted, use tag lines, coordinate lifts with the rig crew, inspect slings for wear before lifting, wear the right PPE.</p></div></div>`
  },
  {
    num: 9,
    title: "Hazards when testing",
    tag: "SLIDE 09 // HAZARDS WHEN TESTING",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Hazards when testing</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">During pressure tests a hose or hydraulic line can fail and hit or spray someone. Keep people clear of pressurised lines while testing.</p></div></div>`
  },
  {
    num: 10,
    title: "Hazards around the surface control system",
    tag: "SLIDE 10 // HAZARDS AROUND THE SURFA",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Hazards around the surface control system</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Protruding pipes, dropped objects, slips, trips and falls, and gases such as H2S, methane or low oxygen. Use hard hats, gloves, safety shoes and eye protection, fall protection when working at height, awareness training for dropped objects, and gas monitoring.</p></div></div>`
  },
  {
    num: 11,
    title: "Link to well testing",
    tag: "SLIDE 11 // LINK TO WELL TESTING",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Link to well testing</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">On a surface well test the same ideas apply: know the pressure you are dealing with, keep the barriers (valves, choke manifold, emergency shutdown) tested and ready, keep people out of the line of fire during pressure tests, and watch for H2S. Follow your company and client procedures.</p></div></div>`
  },
  {
    num: 12,
    title: "Source and licence",
    tag: "SLIDE 12 // SOURCE AND LICENCE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Source and licence</h3><div class="inner-box amber-border" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Based on the OSHA eTool 'Oil and Gas Well Drilling and Servicing: Drilling, Well Control' (US Department of Labor, OSHA), a US government work in the public domain. Rewritten and summarised by OilField University. Not an official OSHA publication. Always follow your site procedures.</p></div></div>`
  },
  {
    num: 13,
    title: "Module Check",
    tag: "SLIDE 13 // CHECK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Module Check</h3><p class="text-muted" style="font-size:0.78rem;">5 questions. No score is shown and nothing is saved or sent.</p><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q1. The first line of defence in well control is</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) the BOP</li><li>B) enough drilling fluid pressure</li><li>C) the choke manifold</li><li>D) the accumulator</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q2. A rising pit level can mean</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) nothing</li><li>B) something may be flowing into the well</li><li>C) the pump is off</li><li>D) the mud is too heavy</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q3. The accumulator is used to</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) mix mud</li><li>B) store pressurised hydraulic fluid for closing the BOPs</li><li>C) measure gas</li><li>D) cement casing</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q4. The choke manifold lets the crew</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) lift the BOP</li><li>B) circulate out a kick under control with the BOPs closed</li><li>C) test mud</li><li>D) set casing</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q5. During pressure tests of BOP equipment, workers should</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) stand next to the lines</li><li>B) stay clear of pressurised lines</li><li>C) hold the hoses</li><li>D) not wear PPE</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div></div>`
  }
];
