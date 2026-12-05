// slide-deck for module mod-27 (own wording, built from reviewed draft)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-27"] = [
  {
    num: 1,
    title: "Why this guide exists",
    tag: "SLIDE 01 // WHY THIS GUIDE EXISTS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Why this guide exists</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">In the UK, government inspectors visit offshore installations to check that well control arrangements actually work, not just that they exist on paper. Their inspection guide tells them what to look at and what good and poor performance look like. For crews, it is a window into how a regulator judges well control.</p></div></div>`
  },
  {
    num: 2,
    title: "The legal duty behind it",
    tag: "SLIDE 02 // THE LEGAL DUTY BEHIND IT",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The legal duty behind it</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">UK rules require the well operator to design, build, equip, operate and maintain a well so that, as far as reasonably practicable, no fluids escape from it unplanned. Suitable well control equipment must be provided and deployed, and everyone working on the well must be informed, instructed, trained and supervised so risks are as low as reasonably practicable.</p></div></div>`
  },
  {
    num: 3,
    title: "The five areas inspectors test",
    tag: "SLIDE 03 // THE FIVE AREAS INSPECTOR",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The five areas inspectors test</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The guide breaks well control into five parts: well control procedures, well control equipment, well control training, well control drills, and communications. For each part there are sample questions and model answers, so an inspector can judge how far a crew complies.</p></div></div>`
  },
  {
    num: 4,
    title: "Shutting in: the driller's standing instructions",
    tag: "SLIDE 04 // SHUTTING IN THE DRILLER",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Shutting in: the driller's standing instructions</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">A driller must have standing instructions for how the well will be shut in, by the planned method, with equipment schematics to support the sequence for the actual work being done. Crucially, the guide is clear: a driller does not need anyone's permission to shut in the well, and may use the shear rams as a last resort if the situation requires it.</p></div></div>`
  },
  {
    num: 5,
    title: "The well control sheet",
    tag: "SLIDE 05 // THE WELL CONTROL SHEET",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The well control sheet</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">A kill sheet should sit on the rig floor filled in as far as possible before anything goes wrong. Fixed data such as water depth, last casing shoe depth and slow circulating rates belong on it in advance, so the kill calculation is fast when it matters. Slow circulating rates change with well depth, hole and string configuration and mud properties, so they are rechecked regularly while drilling.</p></div></div>`
  },
  {
    num: 6,
    title: "Who prepares the sheet matters",
    tag: "SLIDE 06 // WHO PREPARES THE SHEET M",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Who prepares the sheet matters</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Drillers should prepare the kill sheets themselves, or supervise the assistant driller doing it, and the toolpusher should verify samples. If the toolpusher prepares the sheet and hands it down, an independent check is lost.</p></div></div>`
  },
  {
    num: 7,
    title: "Equipment: the early warnings",
    tag: "SLIDE 07 // EQUIPMENT THE EARLY WARN",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Equipment: the early warnings</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Inspectors check the well flow indicator and the pit gain and loss system. The flow indicator should be working and read zero when the well is static; the pit system should watch the pits actually in use and alarm at a sensible change in volume. On the rig floor, the right inside blowout preventer valves and crossovers must match the threads in the drill string.</p></div></div>`
  },
  {
    num: 8,
    title: "Shear rams have limits",
    tag: "SLIDE 08 // SHEAR RAMS HAVE LIMITS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Shear rams have limits</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Shear rams cannot cut everything: some drill collars, some drill pipe and some specialised tubulars may not shear. Crews are expected to know what their rams can and cannot cut before they need them.</p></div></div>`
  },
  {
    num: 9,
    title: "Drills: variety and everyone tested",
    tag: "SLIDE 09 // DRILLS VARIETY AND EVERY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Drills: variety and everyone tested</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Well control drills should cover a variety of realistic scenarios, and every safety-critical position gets tested regularly: drillers, derrickmen and mud loggers included. Trip drills and kick drills are expected weekly as a minimum for both drilling crews, recorded with the type of drill, the shut-in time and comments.</p></div></div>`
  },
  {
    num: 10,
    title: "Communications: driller and mud logger",
    tag: "SLIDE 10 // COMMUNICATIONS DRILLER A",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Communications: driller and mud logger</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The driller and the mud loggers need a close working line of contact, with the driller confident in the loggers and their equipment. Teams must agree in advance which monitoring system is the reference and which units are recorded and reported, so numbers are never argued about during a kick.</p></div></div>`
  },
  {
    num: 11,
    title: "Alignment between supervisors",
    tag: "SLIDE 11 // ALIGNMENT BETWEEN SUPERV",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Alignment between supervisors</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The senior toolpusher and the well operator's representative are asked the same questions, and their answers must match. Everyone must be clear whose procedures take primacy: the drilling contractor's or the operator's.</p></div></div>`
  },
  {
    num: 12,
    title: "High pressure high temperature and managed pressure drilling",
    tag: "SLIDE 12 // HIGH PRESSURE HIGH TEMPE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">High pressure high temperature and managed pressure drilling</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">HPHT and managed pressure drilling wells get extra scrutiny because of their higher risk. Inspectors check both the preparation phase onshore, including HAZID and HAZOP studies, special procedures and fingerprinting of equipment, and the implementation phase offshore.</p></div></div>`
  },
  {
    num: 13,
    title: "What this means for well testing crews",
    tag: "SLIDE 13 // WHAT THIS MEANS FOR WELL",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What this means for well testing crews</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Treat every early-warning instrument as safety-critical and report faults. Know your shut-in method and your authority to use it without asking. Keep the kill sheet ready before you need it. Take drills seriously and learn your shut-in time. Agree on units and systems before operations start. If two supervisors would answer the same question differently, raise it.</p></div></div>`
  },
  {
    num: 14,
    title: "Source and licence",
    tag: "SLIDE 14 // SOURCE AND LICENCE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Source and licence</h3><div class="inner-box amber-border" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Based on The Offshore Well Control Inspection Guide, published by the UK Health and Safety Executive and OPRED, licensed under the Open Government Licence. Rewritten and summarised by OilField University. Not an official HSE publication. Follow your own site procedures.</p></div></div>`
  },
  {
    num: 15,
    title: "Module Check",
    tag: "SLIDE 15 // CHECK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Module Check</h3><p class="text-muted" style="font-size:0.78rem;">5 questions. No score is shown and nothing is saved or sent.</p><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q1. Under the inspection guide, does a driller need permission to shut in the well?</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) yes, from the toolpusher</li><li>B) yes, from the company man</li><li>C) no, the driller has the responsibility and authority to shut in</li><li>D) only at night</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: C</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q2. The pit gain and loss system should</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) be checked once a year</li><li>B) monitor the pits actually in use and alarm at an appropriate volume change</li><li>C) only work onshore</li><li>D) record the weather</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q3. Why should the driller, not the toolpusher, prepare the kill sheet?</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) it is faster</li><li>B) so the toolpusher's verification stays an independent check</li><li>C) the toolpusher cannot write</li><li>D) no reason</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q4. Well control drills should be</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) the same drill every time</li><li>B) a variety of scenarios, testing all safety-critical positions, with trip and kick drills at least weekly for both crews</li><li>C) only for new staff</li><li>D) optional</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q5. Shear rams</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) can cut any tubular</li><li>B) cannot cut some drill collars, some drill pipe and some specialised tubulars, and crews should know these limits</li><li>C) are never used</li><li>D) cut only casing</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div></div>`
  }
];
