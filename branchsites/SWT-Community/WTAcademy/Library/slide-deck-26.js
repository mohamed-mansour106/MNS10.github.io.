// slide-deck for module mod-26 (own wording, built from reviewed draft)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-26"] = [
  {
    num: 1,
    title: "What happened",
    tag: "SLIDE 01 // WHAT HAPPENED",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What happened</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">On the night of 6 July 1988, the Piper Alpha platform in the UK North Sea suffered an explosion and a series of fires. The platform was destroyed. 167 people died: 165 of those on board and two rescuers. Sixty-one people survived. It remains the worst offshore oil and gas disaster in terms of lives lost.</p></div></div>`
  },
  {
    num: 2,
    title: "The platform and the operator",
    tag: "SLIDE 02 // THE PLATFORM AND THE OPE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The platform and the operator</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Piper Alpha stood about 120 miles north-east of Aberdeen and was operated by Occidental Petroleum. It produced oil and gas and was also a hub: pipelines from neighbouring platforms passed through it, carrying large inventories of high-pressure hydrocarbons.</p></div></div>`
  },
  {
    num: 3,
    title: "The two condensate pumps",
    tag: "SLIDE 03 // THE TWO CONDENSATE PUMPS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The two condensate pumps</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The platform had two condensate injection pumps, A and B. On 6 July, pump A was down for maintenance. Its pressure safety valve had been removed for recertification, and the open pipe was closed with a blind flange that was not leak-tight.</p></div></div>`
  },
  {
    num: 4,
    title: "The permits nobody connected",
    tag: "SLIDE 04 // THE PERMITS NOBODY CONNE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The permits nobody connected</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The pump work and the safety valve work were covered by separate permits. When the day shift ended, the pump was not ready to use, but the permits were suspended and left in the control room without a site inspection. The night crew was not clearly told that pump A must not be started.</p></div></div>`
  },
  {
    num: 5,
    title: "The night pump B tripped",
    tag: "SLIDE 05 // THE NIGHT PUMP B TRIPPED",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The night pump B tripped</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">That night, the running pump B tripped and could not be restarted quickly. With export at risk, the crew decided to start pump A. They did not know its safety valve was missing.</p></div></div>`
  },
  {
    num: 6,
    title: "The first leak and explosion",
    tag: "SLIDE 06 // THE FIRST LEAK AND EXPLO",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The first leak and explosion</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Gas escaped through the blind flange on pump A and ignited. The first explosion badly damaged the control room and the firewalls, which were not built to resist explosions, only fire.</p></div></div>`
  },
  {
    num: 7,
    title: "Fires fed by pipelines",
    tag: "SLIDE 07 // FIRES FED BY PIPELINES",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Fires fed by pipelines</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The initial fire heated the large gas risers connected to the platform. When the risers failed, huge jet fires followed. Because Piper was a pipeline hub, fuel kept arriving even after the platform's own systems were down. Neighbouring platforms kept pumping for a time because no one there had clear authority to shut in.</p></div></div>`
  },
  {
    num: 8,
    title: "Evacuation broke down",
    tag: "SLIDE 08 // EVACUATION BROKE DOWN",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Evacuation broke down</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The explosion disabled the main communications, and there was no effective mayday call or organised muster. Many people gathered in the accommodation, which filled with smoke. The sixty-one survivors mostly escaped by finding their own way to the sea.</p></div></div>`
  },
  {
    num: 9,
    title: "What the public inquiry found",
    tag: "SLIDE 09 // WHAT THE PUBLIC INQUIRY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What the public inquiry found</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The Cullen Inquiry found the disaster grew out of failures in the permit-to-work system and in the management of safety: permits were not properly suspended and handed over, safety valve removal was not controlled, and management did not check that the permit system actually worked on site.</p></div></div>`
  },
  {
    num: 10,
    title: "The safety case",
    tag: "SLIDE 10 // THE SAFETY CASE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The safety case</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The report's central recommendation was that every offshore installation must have a formal safety case: the operator must demonstrate, in writing and to the regulator, that the hazards are identified and the risks are controlled. This replaced the old approach of only following prescriptive rules.</p></div></div>`
  },
  {
    num: 11,
    title: "Other key changes from Cullen",
    tag: "SLIDE 11 // OTHER KEY CHANGES FROM C",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Other key changes from Cullen</h3><div class="inner-box" style="padding:1rem;"><div style="font-size:0.82rem; line-height:1.6;">&bull; Operators must have a working safety management system, and the regulator checks its adequacy.<br/>&bull; Evacuation, escape and rescue must be analysed and planned, with a clear command structure for emergencies.<br/>&bull; A single regulator (the HSE) took over offshore safety, removing it from the department that also promoted production.<br/></div></div></div>`
  },
  {
    num: 12,
    title: "Permit-to-work lessons",
    tag: "SLIDE 12 // PERMIT TO WORK LESSONS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Permit-to-work lessons</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">A permit is not paperwork for its own sake. Suspended work must be physically checked and clearly handed over. Anyone starting equipment must know its real condition. Equipment with a safety device removed must be clearly marked and locked out.</p></div></div>`
  },
  {
    num: 13,
    title: "What this means for well testing crews",
    tag: "SLIDE 13 // WHAT THIS MEANS FOR WELL",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What this means for well testing crews</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Never restart equipment on assumption; confirm its condition first. Read every permit that touches your equipment, and ask what work is suspended. Know your escape routes and muster point before you need them. Speak up when handover information is vague. Treat isolated or removed safety devices as stop signs.</p></div></div>`
  },
  {
    num: 14,
    title: "Source and licence",
    tag: "SLIDE 14 // SOURCE AND LICENCE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Source and licence</h3><div class="inner-box amber-border" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Based on The Public Inquiry into the Piper Alpha Disaster (the Cullen Report, 1990), published by the UK Health and Safety Executive under the Open Government Licence. Rewritten and summarised by OilField University. Not an official HSE publication. Follow your own site procedures.</p></div></div>`
  },
  {
    num: 15,
    title: "Module Check",
    tag: "SLIDE 15 // CHECK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Module Check</h3><p class="text-muted" style="font-size:0.78rem;">5 questions. No score is shown and nothing is saved or sent.</p><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q1. On the night of the disaster, the crew started pump A without knowing that</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) it was too old</li><li>B) its pressure safety valve had been removed</li><li>C) it had no fuel</li><li>D) it belonged to another platform</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q2. A key permit-to-work failure was</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) there were no permits at all</li><li>B) suspended permits were not properly checked and handed over between shifts</li><li>C) permits were written in two languages</li><li>D) permits were kept off site</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q3. The fires grew so large mainly because</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) the accommodation burned</li><li>B) gas risers from connected pipelines failed and fed jet fires</li><li>C) the sea caught fire</li><li>D) the helideck exploded</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q4. The Cullen Report's central recommendation was</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) ban night work</li><li>B) require a formal safety case for every offshore installation</li><li>C) close all old platforms</li><li>D) increase production</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q5. Most survivors escaped by</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) helicopter</li><li>B) the organised muster system</li><li>C) finding their own way to the sea</li><li>D) waiting in the accommodation</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: C</div></details></div></div>`
  }
];
