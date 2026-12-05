// slide-deck for module mod-25 (own wording, built from reviewed draft)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-25"] = [
  {
    num: 1,
    title: "What happened",
    tag: "SLIDE 01 // WHAT HAPPENED",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What happened</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">On 20 April 2010 the Macondo well in the Gulf of Mexico blew out while the Deepwater Horizon crew was temporarily abandoning it. Oil and gas reached the rig, ignited and exploded. Eleven people died, seventeen were seriously hurt, and the rig sank. A very large oil spill followed.</p></div></div>`
  },
  {
    num: 2,
    title: "The people and the job",
    tag: "SLIDE 02 // THE PEOPLE AND THE JOB",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The people and the job</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">BP was the operator and lease holder responsible for the well design. Transocean owned and ran the rig as drilling contractor. The crew was finishing temporary abandonment: leaving the well safe until a production facility could come back later.</p></div></div>`
  },
  {
    num: 3,
    title: "The first barrier failed quietly",
    tag: "SLIDE 03 // THE FIRST BARRIER FAILED",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The first barrier failed quietly</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">A cement barrier at the bottom of the well had not been installed effectively. A test meant to prove the barrier was sound was misread, and the crew believed the oil and gas zone was sealed. It was not.</p></div></div>`
  },
  {
    num: 4,
    title: "Taking away the mud",
    tag: "SLIDE 04 // TAKING AWAY THE MUD",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Taking away the mud</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The crew then removed drilling mud from the well to prepare for the next cement plug. The mud was a main barrier keeping the hydrocarbons down. With the cement barrier already failed and the mud removed, the open BOP was the only physical barrier left. It needed people to spot the kick and close it in time.</p></div></div>`
  },
  {
    num: 5,
    title: "The kick went unseen for almost an hour",
    tag: "SLIDE 05 // THE KICK WENT UNSEEN FOR",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The kick went unseen for almost an hour</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Hydrocarbons flowed in for nearly an hour without detection, and the automatic controls did not close the BOP. When the flow reached the riser it erupted onto the rig floor within only a few minutes. The crew did close the BOP by hand, but oil and gas that had already passed it kept coming and ignited.</p></div></div>`
  },
  {
    num: 6,
    title: "Why the BOP did not save the well",
    tag: "SLIDE 06 // WHY THE BOP DID NOT SAVE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Why the BOP did not save the well</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Findings from the investigation:</p><div style="font-size:0.82rem; line-height:1.6;">&bull; The emergency system meant to shear the pipe and seal the well had two control pods for redundancy, but on the day only one worked. One pod had miswired parts and a drained battery. A key solenoid in the other was also miswired.<br/>&bull; Even before it was lowered to the seabed, the shearing system had performance problems.<br/>&bull; The pipe in the BOP buckled off centre. That stopped the blind shear ram from closing fully and sealing the well.<br/></div></div></div>`
  },
  {
    num: 7,
    title: "Pipe buckling",
    tag: "SLIDE 07 // PIPE BUCKLING",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Pipe buckling</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Large pressure differences between the inside and outside of the drill pipe can make it bend under what the report calls effective compression. A bent pipe may not be cut cleanly by the shear ram. The report says this risk can be managed by changing the order in which the BOP parts are closed.</p></div></div>`
  },
  {
    num: 8,
    title: "Testing gaps",
    tag: "SLIDE 08 // TESTING GAPS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Testing gaps</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Routine inspections and weekly function tests covered the parts used for daily drilling. They did not reveal faults in the emergency shearing system. At the time, industry practice and US rules did not require testing the automatic emergency system. The report warns that similar hidden faults may still exist in other BOPs unless testing is improved.</p></div></div>`
  },
  {
    num: 9,
    title: "Gas in the riser",
    tag: "SLIDE 09 // GAS IN THE RISER",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Gas in the riser</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Gas in the riser is hard to notice early, then can go from calm to a huge flow very quickly. At Macondo the riser contents hit the rig floor two to three minutes after hydrocarbons entered it. The diverter was set to send flow to the mud gas separator on the rig, which could not handle that pressure and flow. Sending it overboard by default would not have been a full fix either, the report says.</p></div></div>`
  },
  {
    num: 10,
    title: "People as barriers",
    tag: "SLIDE 10 // PEOPLE AS BARRIERS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">People as barriers</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The crew is a safety barrier like any equipment. People need clear expectations, good procedures, enough information and training in non-technical skills such as decision-making under pressure. The report found human factors were not built into the plan for temporary abandonment, and that the written plan and the real work on the rig had drifted apart.</p></div></div>`
  },
  {
    num: 11,
    title: "Safety management and measures",
    tag: "SLIDE 11 // SAFETY MANAGEMENT AND ME",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Safety management and measures</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Both companies tracked personal injury rates and had low numbers, but did not give process safety the same attention. A company can look safe on injury statistics and still be close to a major accident. The report recommends tracking indicators that show how healthy the barriers and safety systems really are.</p></div></div>`
  },
  {
    num: 12,
    title: "Roles between operator and contractor",
    tag: "SLIDE 12 // ROLES BETWEEN OPERATOR A",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Roles between operator and contractor</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Safety roles between the operator and the drilling contractor were not clearly set out, even though both had strong corporate policies. Bridging that gap needs clear responsibilities and active oversight from both sides.</p></div></div>`
  },
  {
    num: 13,
    title: "What this means for well testing crews",
    tag: "SLIDE 13 // WHAT THIS MEANS FOR WELL",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What this means for well testing crews</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Know which barriers are in place, and confirm each one is tested and not assumed. Question a test result that looks odd. Watch for early signs of flow and be ready to act the moment they appear. Make sure the emergency shutdown works and has been tested end to end. Speak up when the written plan and the real job do not match.</p></div></div>`
  },
  {
    num: 14,
    title: "Source and licence",
    tag: "SLIDE 14 // SOURCE AND LICENCE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Source and licence</h3><div class="inner-box amber-border" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Based on the US Chemical Safety Board (CSB) Macondo investigation report and executive summary (2016), a US government work in the public domain. Rewritten and summarised by OilField University. Not an official CSB publication. Follow your own site procedures.</p></div></div>`
  },
  {
    num: 15,
    title: "Module Check",
    tag: "SLIDE 15 // CHECK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Module Check</h3><p class="text-muted" style="font-size:0.78rem;">5 questions. No score is shown and nothing is saved or sent.</p><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q1. Before the blowout, the cement barrier test was</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) read correctly</li><li>B) misinterpreted, so the crew thought the zone was sealed</li><li>C) skipped</li><li>D) passed</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q2. After the mud was removed, the main remaining physical barrier was</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) the cement</li><li>B) the open BOP</li><li>C) the pump</li><li>D) nothing</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q3. The blind shear ram failed to seal mainly because</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) it was too small</li><li>B) the buckled drill pipe sat off centre in the BOP</li><li>C) it was not installed</li><li>D) the crew forgot</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q4. Why can low personal injury rates mislead?</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) they never matter</li><li>B) a company can look safe while process safety barriers are weak</li><li>C) they are always wrong</li><li>D) they measure cement</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q5. Gas in the riser is dangerous because</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) it is slow</li><li>B) it can be hard to detect and then change to a huge flow within minutes</li><li>C) it is cold</li><li>D) it is harmless</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div></div>`
  }
];
