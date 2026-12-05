// slide-deck for module mod-30 (own wording, built from reviewed draft)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-30"] = [
  {
    num: 1,
    title: "Why this guide exists",
    tag: "SLIDE 01 // WHY THIS GUIDE EXISTS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Why this guide exists</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Many organisations find out their safety systems have failed only when something goes badly wrong. HSG254 is the HSE's step-by-step guide for major hazard industries on measuring whether the systems that prevent major accidents are actually working, before the accident.</p></div></div>`
  },
  {
    num: 2,
    title: "Failure data is too late",
    tag: "SLIDE 02 // FAILURE DATA IS TOO LATE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Failure data is too late</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Traditional safety measurement counts what went wrong: injuries, spills, fires. That is failure data. By the time it moves, the barrier has already failed. For rare but catastrophic events, a site can run for years with zero failures while its defences quietly rot.</p></div></div>`
  },
  {
    num: 3,
    title: "Personal injury is not process safety",
    tag: "SLIDE 03 // PERSONAL INJURY IS NOT P",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Personal injury is not process safety</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">A low personal injury rate says little about major accident risk. The Bhopal and Texas City disasters happened at sites with improving injury statistics. Process safety needs its own indicators, aimed at the barriers that keep hazards contained.</p></div></div>`
  },
  {
    num: 4,
    title: "Risk control systems",
    tag: "SLIDE 04 // RISK CONTROL SYSTEMS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Risk control systems</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The guide centres on risk control systems: the engineered and human barriers that prevent or limit a major accident, such as well control equipment, relief systems, inspection routines and permit-to-work. The question is not "did we have an accident?" but "is each barrier still healthy?"</p></div></div>`
  },
  {
    num: 5,
    title: "Leading indicators",
    tag: "SLIDE 05 // LEADING INDICATORS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Leading indicators</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Leading indicators are active monitoring of a few critical risk control systems to check they keep working. Examples: the percentage of safety-critical equipment inspections completed on time, alarm systems tested as scheduled, drills run and critiqued. They warn of deterioration while there is still time to act.</p></div></div>`
  },
  {
    num: 6,
    title: "Lagging indicators",
    tag: "SLIDE 06 // LAGGING INDICATORS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Lagging indicators</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Lagging indicators are reactive: they record when a desired safety outcome has failed or a barrier has been found defective. Examples: a leak of containment, a safety device discovered failed on test, a demand on a protective system. Each one is a hole discovered in a barrier.</p></div></div>`
  },
  {
    num: 7,
    title: "Dual assurance",
    tag: "SLIDE 07 // DUAL ASSURANCE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Dual assurance</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The guide's central idea is dual assurance: set one leading and one lagging indicator for each critical risk control system. The leading indicator watches whether the barrier is being maintained; the lagging indicator catches the times it was not. Together they give management early warning of dangerous deterioration.</p></div></div>`
  },
  {
    num: 8,
    title: "Six steps",
    tag: "SLIDE 08 // SIX STEPS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Six steps</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The guide works through six steps: establish who owns the indicator work; decide the scope, corporate, site or single installation; identify the risk control systems and their intended outcomes; identify the critical elements of each system; set up data collection and reporting; then review and act on what the indicators show.</p></div></div>`
  },
  {
    num: 9,
    title: "Scope matters",
    tag: "SLIDE 09 // SCOPE MATTERS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Scope matters</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Indicators set at the wrong level miss the point. Installation-level indicators should be tightly focused on the specific risk control systems critical to that plant: what can go wrong here, and what stops it. Corporate indicators can then aggregate, but only from meaningful local measurement.</p></div></div>`
  },
  {
    num: 10,
    title: "Indicators that mislead",
    tag: "SLIDE 10 // INDICATORS THAT MISLEAD",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Indicators that mislead</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Measuring what is easy instead of what is critical produces comforting numbers that say nothing. The guide warns against indicators that reward hiding bad news, and against collecting data nobody reviews. An indicator without a response plan is decoration.</p></div></div>`
  },
  {
    num: 11,
    title: "Acting on the signal",
    tag: "SLIDE 11 // ACTING ON THE SIGNAL",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Acting on the signal</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The point of measurement is intervention. When a leading indicator deteriorates, inspections slipping, tests overdue, someone must investigate and correct before the lagging indicator fires. Senior managers are the intended audience because they control the resources.</p></div></div>`
  },
  {
    num: 12,
    title: "Link to efficiency",
    tag: "SLIDE 12 // LINK TO EFFICIENCY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Link to efficiency</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The guide notes a side benefit: many leading indicators, such as completed maintenance and tested systems, also track plant availability and reliability. Keeping barriers healthy is good business, not just good safety.</p></div></div>`
  },
  {
    num: 13,
    title: "What this means for well testing crews",
    tag: "SLIDE 13 // WHAT THIS MEANS FOR WELL",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What this means for well testing crews</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Know which barriers your job depends on and what shows they are healthy. Report defects honestly; hidden bad news is exactly what these indicators are meant to catch. Take overdue inspections and untested alarms seriously even when nothing has gone wrong yet. When you see a lagging event, such as a small leak, treat it as a found hole in a barrier, not bad luck.</p></div></div>`
  },
  {
    num: 14,
    title: "Source and licence",
    tag: "SLIDE 14 // SOURCE AND LICENCE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Source and licence</h3><div class="inner-box amber-border" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Based on Developing process safety indicators (HSG254), published by the UK Health and Safety Executive and licensed under the Open Government Licence. Rewritten and summarised by OilField University. Not an official HSE publication. Follow your own site procedures.</p></div></div>`
  },
  {
    num: 15,
    title: "Module Check",
    tag: "SLIDE 15 // CHECK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Module Check</h3><p class="text-muted" style="font-size:0.78rem;">5 questions. No score is shown and nothing is saved or sent.</p><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q1. The main problem with relying on failure data is</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) it is expensive</li><li>B) the barrier has already failed by the time the data moves</li><li>C) it is hard to count</li><li>D) it is illegal</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q2. A leading indicator is</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) a count of past injuries</li><li>B) active monitoring that a critical risk control system is still working, such as on-time safety-critical inspections</li><li>C) a weather forecast</li><li>D) a fine</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q3. A lagging indicator records</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) future risk</li><li>B) when a desired safety outcome has failed or a barrier was found defective</li><li>C) training hours</li><li>D) profits</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q4. Dual assurance means</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) two managers sign everything</li><li>B) setting one leading and one lagging indicator for each critical risk control system</li><li>C) buying two of every device</li><li>D) annual audits</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q5. A low personal injury rate</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) proves process safety is strong</li><li>B) can hide deteriorating major-accident barriers, as at Texas City</li><li>C) is useless in all ways</li><li>D) replaces inspections</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div></div>`
  }
];
