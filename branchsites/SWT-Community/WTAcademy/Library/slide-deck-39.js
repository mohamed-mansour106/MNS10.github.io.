// slide-deck for module mod-39 (own wording, built from reviewed draft)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-39"] = [
  {
    num: 1,
    title: "Why this book",
    tag: "SLIDE 01 // WHY THIS BOOK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Why this book</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">You cannot see the rocks around a well, but you can measure them. This USGS manual, written for ground-water investigations, explains the main borehole geophysical logs, what each one measures, and how to interpret them. The physics is the same physics behind the logs used in oil and gas.</p></div></div>`
  },
  {
    num: 2,
    title: "What a log is",
    tag: "SLIDE 02 // WHAT A LOG IS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What a log is</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">A geophysical log is a continuous record of a physical property of the rocks and fluids around a borehole, measured by a probe lowered on a cable and plotted against depth. Different probes measure different properties, so the choice of log depends on the question being asked.</p></div></div>`
  },
  {
    num: 3,
    title: "Spontaneous potential",
    tag: "SLIDE 03 // SPONTANEOUS POTENTIAL",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Spontaneous potential</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The spontaneous potential, or SP, log records natural voltages that develop between the borehole fluid and the formation. It responds strongly to permeable beds and to the contrast between drilling fluid and formation water salinity, and it is a classic way to pick out permeable zones.</p></div></div>`
  },
  {
    num: 4,
    title: "Resistivity logs",
    tag: "SLIDE 04 // RESISTIVITY LOGS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Resistivity logs</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Resistivity logs measure how strongly the formation resists electric current. The manual describes a family of tools: normal, focused, lateral and microresistivity devices, each with a different depth and volume of investigation. Fresh water, oil and gas are resistive; salty water conducts.</p></div></div>`
  },
  {
    num: 5,
    title: "Resistivity and water quality",
    tag: "SLIDE 05 // RESISTIVITY AND WATER QU",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Resistivity and water quality</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Because formation water salinity controls resistivity, resistivity logs can estimate the quality of ground water. The manual shows how the formation-resistivity factor links the rock's resistivity to its pore water, and how mud salinity differences can distort SP and resistivity logs.</p></div></div>`
  },
  {
    num: 6,
    title: "Gamma logging",
    tag: "SLIDE 06 // GAMMA LOGGING",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Gamma logging</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The gamma log measures natural radioactivity. Clays and shales are usually more radioactive than clean sands and carbonates, so the gamma log is a workhorse for identifying lithology and correlating beds between wells, and it works through casing.</p></div></div>`
  },
  {
    num: 7,
    title: "Gamma-gamma: density",
    tag: "SLIDE 07 // GAMMA GAMMA DENSITY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Gamma-gamma: density</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The gamma-gamma, or density, log sends gamma rays into the formation and measures what scatters back. The response relates to electron density, and from that to bulk density and porosity. The manual compares log-derived porosity against core measurements.</p></div></div>`
  },
  {
    num: 8,
    title: "Neutron logging",
    tag: "SLIDE 08 // NEUTRON LOGGING",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Neutron logging</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The neutron log bombards the formation with neutrons and detects how they are slowed, which depends mainly on hydrogen content. Since hydrogen in rock mostly means water or hydrocarbons in the pores, the neutron log is a porosity tool. Neutron-lifetime and neutron-activation variants go further into fluid identification.</p></div></div>`
  },
  {
    num: 9,
    title: "Acoustic logging",
    tag: "SLIDE 09 // ACOUSTIC LOGGING",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Acoustic logging</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Acoustic, or sonic, tools measure how fast sound travels through the formation. Transit time relates to porosity and rock type. Acoustic televiewers go further, building an image of the borehole wall that can show fractures and breakouts.</p></div></div>`
  },
  {
    num: 10,
    title: "Caliper and temperature",
    tag: "SLIDE 10 // CALIPER AND TEMPERATURE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Caliper and temperature</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The caliper log measures borehole diameter: washouts, tight spots and casing condition all show up, and many other logs need caliper correction. Temperature logs, one of the oldest log types, locate fluid movement, cement tops and producing or injecting zones.</p></div></div>`
  },
  {
    num: 11,
    title: "Logs are stronger together",
    tag: "SLIDE 11 // LOGS ARE STRONGER TOGETH",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Logs are stronger together</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The manual's examples combine several logs: gamma, neutron, density, acoustic and caliper together separate lithology from porosity far better than any single log. Cross-plots, such as acoustic transit time against neutron porosity, are a standard interpretation tool.</p></div></div>`
  },
  {
    num: 12,
    title: "From logs to answers",
    tag: "SLIDE 12 // FROM LOGS TO ANSWERS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">From logs to answers</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The end products are practical: the lithologic column, correlation between wells, porosity estimates, water quality estimates, and the condition of the hole itself. A log is never the answer by itself; it is evidence that must be calibrated against cores, tests and local geology.</p></div></div>`
  },
  {
    num: 13,
    title: "What this means for well testing crews",
    tag: "SLIDE 13 // WHAT THIS MEANS FOR WELL",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What this means for well testing crews</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Logs define the zones you test: their depths, porosity and fluids. Read the log headers and scales before using any log. Remember that every log measures a proxy, not the property itself, and that tool and borehole conditions distort readings. When logs disagree with what the well does, believe the well and investigate.</p></div></div>`
  },
  {
    num: 14,
    title: "Source and licence",
    tag: "SLIDE 14 // SOURCE AND LICENCE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Source and licence</h3><div class="inner-box amber-border" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Based on Borehole Geophysics Applied to Ground-Water Investigations by W. Scott Keys (USGS TWRI Book 2, Chapter E2, 1990), a US government work in the public domain. Rewritten and summarised by OilField University. Not an official USGS publication. Follow your own site procedures.</p></div></div>`
  },
  {
    num: 15,
    title: "Module Check",
    tag: "SLIDE 15 // CHECK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Module Check</h3><p class="text-muted" style="font-size:0.78rem;">5 questions. No score is shown and nothing is saved or sent.</p><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q1. A geophysical log is</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) a drilling report</li><li>B) a continuous record of a physical property of rocks and fluids around a borehole, plotted against depth</li><li>C) a core sample</li><li>D) a map</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q2. The gamma log is most useful for</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) measuring pressure</li><li>B) identifying lithology and correlation, since clays and shales are usually more radioactive than clean sands and carbonates</li><li>C) measuring temperature</li><li>D) finding pipelines</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q3. The neutron log responds mainly to</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) steel</li><li>B) hydrogen content, which mostly means water or hydrocarbons in the pores</li><li>C) colour</li><li>D) depth only</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q4. Resistivity logs can help estimate ground-water quality because</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) salty water conducts electricity while fresh water, oil and gas are resistive</li><li>B) water has no effect</li><li>C) resistivity measures smell</li><li>D) they measure pH directly</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: A</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q5. The caliper log measures</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) radioactivity</li><li>B) borehole diameter, showing washouts, tight spots and casing condition</li><li>C) porosity</li><li>D) salinity</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div></div>`
  }
];
