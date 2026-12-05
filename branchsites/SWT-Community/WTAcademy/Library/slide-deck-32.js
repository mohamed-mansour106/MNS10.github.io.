// slide-deck for module mod-32 (own wording, built from reviewed draft)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-32"] = [
  {
    num: 1,
    title: "Why this guide exists",
    tag: "SLIDE 01 // WHY THIS GUIDE EXISTS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Why this guide exists</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">As technical systems have become more reliable, the human side of accidents has come into focus. HSG48 is the HSE's guide to human factors: how error and behaviour affect safety, and what organisations can practically do about it. Most accidents involve a human contribution, so managing that contribution is core safety work.</p></div></div>`
  },
  {
    num: 2,
    title: "Three levels to think about",
    tag: "SLIDE 02 // THREE LEVELS TO THINK AB",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Three levels to think about</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The guide asks three questions. What are people being asked to do, the task? Who is doing it, the individual? Where are they working, the organisation? Organisational factors have the greatest influence on behaviour, yet are most often overlooked in accident investigations.</p></div></div>`
  },
  {
    num: 3,
    title: "Error versus violation",
    tag: "SLIDE 03 // ERROR VERSUS VIOLATION",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Error versus violation</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The guide draws a key line. An error is an action or decision that was not intended and led to an unwanted outcome. A violation is a deliberate deviation from a rule or procedure. They have different causes and need different fixes.</p></div></div>`
  },
  {
    num: 4,
    title: "Slips and lapses",
    tag: "SLIDE 04 // SLIPS AND LAPSES",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Slips and lapses</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Slips are actions-not-as-planned: operating the wrong switch, omitting a step, transposing digits, doing the right thing to the wrong object. Lapses are memory failures: forgetting an action or losing your place. Both happen in familiar, skilled tasks when attention drifts, and they happen to experienced, well-trained, motivated people.</p></div></div>`
  },
  {
    num: 5,
    title: "Why slips matter in maintenance",
    tag: "SLIDE 05 // WHY SLIPS MATTER IN MAIN",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Why slips matter in maintenance</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Slips and lapses often appear as omitted steps in repair, maintenance, calibration or testing tasks, exactly the work that keeps safety barriers healthy. The fix is not telling people to be careful; it is designing tasks and checks so slips are harder to make and easier to catch.</p></div></div>`
  },
  {
    num: 6,
    title: "Mistakes",
    tag: "SLIDE 06 // MISTAKES",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Mistakes</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Mistakes are errors of judgement or planning: doing what you intended, but the intention was wrong. Rule-based mistakes misapply a familiar rule; knowledge-based mistakes happen in new situations where the person reasons from an incomplete picture. Training, procedures and supervision target these.</p></div></div>`
  },
  {
    num: 7,
    title: "Violations are rarely simple badness",
    tag: "SLIDE 07 // VIOLATIONS ARE RARELY SI",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Violations are rarely simple badness</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">People break rules for reasons: procedures that do not match the job, time pressure, equipment that fights the user, or a workplace culture where shortcuts are normal. The guide stresses that understanding why violations happen, routine, situational or exceptional, matters more than punishing them.</p></div></div>`
  },
  {
    num: 8,
    title: "Culture shapes behaviour",
    tag: "SLIDE 08 // CULTURE SHAPES BEHAVIOUR",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Culture shapes behaviour</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">An organisation needs its own positive health and safety culture: involvement and commitment at all levels, and a clear message that deviating from safety standards is not acceptable. If the culture quietly rewards getting the job done over doing it safely, behaviour will follow the reward.</p></div></div>`
  },
  {
    num: 9,
    title: "Fatigue and shift work",
    tag: "SLIDE 09 // FATIGUE AND SHIFT WORK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Fatigue and shift work</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The guide treats fatigue as a serious risk factor, covering shift patterns, night work and long hours. Tired people make more slips and mistakes and judge risk worse. Several disasters in this library involved fatigued crews at critical moments.</p></div></div>`
  },
  {
    num: 10,
    title: "Stress and workload",
    tag: "SLIDE 10 // STRESS AND WORKLOAD",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Stress and workload</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Too much work, too little control over it, poor communication and unclear roles all degrade performance. The guide links these organisational stressors directly to error rates and ill health.</p></div></div>`
  },
  {
    num: 11,
    title: "Risk perception",
    tag: "SLIDE 11 // RISK PERCEPTION",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Risk perception</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">People underestimate familiar risks and overestimate rare ones. The guide discusses how perception, training and experience shape what people actually do, and why communication about risk must be honest and repeated.</p></div></div>`
  },
  {
    num: 12,
    title: "Practical control",
    tag: "SLIDE 12 // PRACTICAL CONTROL",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Practical control</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The guide's direction: design the work to fit the person, write procedures that match the real job, make safety-critical steps checkable, train for competence, manage fatigue, and investigate incidents for organisational causes, not just individual ones.</p></div></div>`
  },
  {
    num: 13,
    title: "What this means for well testing crews",
    tag: "SLIDE 13 // WHAT THIS MEANS FOR WELL",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What this means for well testing crews</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Expect slips and lapses in routine work and build in cross-checks rather than blaming yourself or others. If a procedure does not match the job, say so before someone works around it. Take fatigue seriously, yours and your crew's. Never treat a violation as just a bad attitude: ask what made it the easy option. Speak up when workload or staffing makes safe work hard.</p></div></div>`
  },
  {
    num: 14,
    title: "Source and licence",
    tag: "SLIDE 14 // SOURCE AND LICENCE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Source and licence</h3><div class="inner-box amber-border" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Based on Reducing error and influencing behaviour (HSG48, second edition 1999), published by the UK Health and Safety Executive and licensed under the Open Government Licence. Rewritten and summarised by OilField University. Not an official HSE publication. Follow your own site procedures.</p></div></div>`
  },
  {
    num: 15,
    title: "Module Check",
    tag: "SLIDE 15 // CHECK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Module Check</h3><p class="text-muted" style="font-size:0.78rem;">5 questions. No score is shown and nothing is saved or sent.</p><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q1. The difference between an error and a violation is</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) errors are deliberate, violations are not</li><li>B) an error is unintended, a violation is a deliberate deviation from a rule</li><li>C) they are the same</li><li>D) violations only happen at night</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q2. Slips and lapses mostly occur in</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) new tasks</li><li>B) familiar, skill-based tasks when attention drifts, even for experienced people</li><li>C) meetings</li><li>D) training</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q3. The best response to slips in maintenance tasks is to</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) tell people to be careful</li><li>B) design tasks and checks so slips are harder to make and easier to catch</li><li>C) remove maintenance</li><li>D) punish errors</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q4. According to the guide, organisational factors</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) have little effect</li><li>B) have the greatest influence on behaviour and are often overlooked in investigations</li><li>C) only affect managers</li><li>D) are someone else's job</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q5. Violations usually happen because</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) people are bad</li><li>B) procedures, time pressure, equipment or culture make rule-breaking the easy option</li><li>C) rules are secret</li><li>D) nobody works</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div></div>`
  }
];
