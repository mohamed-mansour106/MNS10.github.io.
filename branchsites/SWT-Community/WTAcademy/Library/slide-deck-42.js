// slide-deck for module mod-42 (own wording, built from reviewed draft)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-42"] = [
  {
    num: 1,
    title: "Why this book",
    tag: "SLIDE 01 // WHY THIS BOOK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Why this book</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">This open access book collects current research across well technology: reservoir characterization, drilling and well performance, formation damage and transport. This module walks through its themes to show what active research in wells looks like, and why it matters to field people.</p></div></div>`
  },
  {
    num: 2,
    title: "Reservoir characterization never stands still",
    tag: "SLIDE 02 // RESERVOIR CHARACTERIZATI",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Reservoir characterization never stands still</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Two chapters work on reservoir engineering and characterization. The shared message: the better you characterize the reservoir, the better every later decision, from completion design to production forecasting, becomes.</p></div></div>`
  },
  {
    num: 3,
    title: "Predicting porosity from seismic and logs",
    tag: "SLIDE 03 // PREDICTING POROSITY FROM",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Predicting porosity from seismic and logs</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">One chapter predicts porosity in a carbonate reservoir in Brazil's Campos Basin by combining seismic attributes with well log data. Neither source alone is enough: logs are precise but only at the well, seismic covers the field but at lower resolution. Integration is the modern answer.</p></div></div>`
  },
  {
    num: 4,
    title: "Carbonates are special",
    tag: "SLIDE 04 // CARBONATES ARE SPECIAL",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Carbonates are special</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Carbonate reservoirs behave differently from sandstones: their porosity is often irregular, shaped by dissolution and fracturing rather than simple grain packing. That is why predicting their properties needs combined methods and careful calibration.</p></div></div>`
  },
  {
    num: 5,
    title: "Drilling waste as an environmental question",
    tag: "SLIDE 05 // DRILLING WASTE AS AN ENV",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Drilling waste as an environmental question</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">One chapter evaluates the biodegradability of drilling waste, using drill cuttings from Nigerian oilfield wells as a case study. What comes out of the well is not just rock: it is waste that must be characterised, handled and disposed of under environmental rules.</p></div></div>`
  },
  {
    num: 6,
    title: "Predicting horizontal and multilateral well performance",
    tag: "SLIDE 06 // PREDICTING HORIZONTAL AN",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Predicting horizontal and multilateral well performance</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Another chapter improves a semi-analytical method for predicting how horizontal and multilateral wells will perform. As wells grow more complex, simple vertical-well equations stop working, and prediction methods must catch up.</p></div></div>`
  },
  {
    num: 7,
    title: "Why well performance models matter",
    tag: "SLIDE 07 // WHY WELL PERFORMANCE MOD",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Why well performance models matter</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">A performance model connects reservoir properties to what the well will deliver. Operators use these models to size completions, plan offtake and spot underperformance. A bad model means bad economics and sometimes bad safety margins.</p></div></div>`
  },
  {
    num: 8,
    title: "Gas reservoirs and phase behaviour",
    tag: "SLIDE 08 // GAS RESERVOIRS AND PHASE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Gas reservoirs and phase behaviour</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">A chapter on gas reservoir fluid phase behaviour tackles how gas and condensate change state with pressure and temperature. Phase behaviour decides what flows, what condenses, and how recovery should be managed, especially in gas-condensate systems.</p></div></div>`
  },
  {
    num: 9,
    title: "Formation damage: the water block",
    tag: "SLIDE 09 // FORMATION DAMAGE THE WAT",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Formation damage: the water block</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">One chapter models water blocking in oil and water wells: when water invades the near-well zone and chokes the flow path, productivity falls even though the reservoir is fine. Formation damage is a near-well problem with whole-well consequences.</p></div></div>`
  },
  {
    num: 10,
    title: "Damage can be prevented and treated",
    tag: "SLIDE 10 // DAMAGE CAN BE PREVENTED",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Damage can be prevented and treated</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The practical side of formation-damage research is prevention and cure: choosing compatible fluids, controlling pressures during operations, and treating damaged wells. Testing and production data are how damage is diagnosed.</p></div></div>`
  },
  {
    num: 11,
    title: "Oil spills across borders",
    tag: "SLIDE 11 // OIL SPILLS ACROSS BORDER",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Oil spills across borders</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The book's final chapter models the risk of oil spills crossing maritime borders in the semi-enclosed Eastern Mediterranean. Spills do not respect boundaries, so response and liability are international problems, not just national ones.</p></div></div>`
  },
  {
    num: 12,
    title: "The common thread",
    tag: "SLIDE 12 // THE COMMON THREAD",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The common thread</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Across very different chapters, one theme repeats: measurement plus modelling. Each study combines field data with a model to answer a practical question, about porosity, performance, waste, damage or spill risk.</p></div></div>`
  },
  {
    num: 13,
    title: "What this means for well testing crews",
    tag: "SLIDE 13 // WHAT THIS MEANS FOR WELL",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What this means for well testing crews</h3><div class="inner-box" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">The data you gather, pressures, rates, fluid samples, are the raw material of this research. Careful, well-documented measurement is how reservoirs get characterised and damage gets diagnosed. Watch for near-well damage signs in tests. Handle cuttings and waste as regulated material. Know that your well's behaviour feeds models used far beyond your site.</p></div></div>`
  },
  {
    num: 14,
    title: "Source and licence",
    tag: "SLIDE 14 // SOURCE AND LICENCE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Source and licence</h3><div class="inner-box amber-border" style="padding:1rem;"><p style="font-size:0.82rem; line-height:1.6; margin-bottom:0.6rem;">Based on Oil and Gas Wells, edited by Sid-Ali Ouadfeul and Leila Aliouane (IntechOpen, 2020), chapters licensed under CC BY 3.0. Rewritten and summarised by OilField University. Follow your own site procedures.</p></div></div>`
  },
  {
    num: 15,
    title: "Module Check",
    tag: "SLIDE 15 // CHECK",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Module Check</h3><p class="text-muted" style="font-size:0.78rem;">5 questions. No score is shown and nothing is saved or sent.</p><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q1. Why combine seismic attributes with well logs to predict porosity?</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) logs are cheap</li><li>B) logs are precise only at the well while seismic covers the field at lower resolution; integration uses both strengths</li><li>C) seismic is always wrong</li><li>D) for decoration</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q2. A water block is</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) a dam</li><li>B) formation damage where invading water chokes the near-well flow path and cuts productivity</li><li>C) a drilling fluid</li><li>D) a safety device</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q3. Phase behaviour in gas reservoirs matters because it decides</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) the weather</li><li>B) what flows, what condenses, and how recovery should be managed</li><li>C) casing colour</li><li>D) nothing practical</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q4. The Nigerian cuttings chapter treats drill cuttings as</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) harmless dirt</li><li>B) waste that must be characterised, handled and disposed of under environmental rules</li><li>C) fuel</li><li>D) cement</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div><div class="inner-box" style="margin-bottom:0.6rem;"><div style="font-weight:700; font-size:0.85rem; margin-bottom:0.3rem;">Q5. The theme common to all chapters is</div><ul style="list-style:none; padding:0; font-size:0.8rem; line-height:1.5;"><li>A) luck</li><li>B) combining field measurement with models to answer practical questions</li><li>C) buying equipment</li><li>D) avoiding data</li></ul><details style="margin-top:0.3rem;"><summary class="text-amber" style="cursor:pointer; font-size:0.78rem;">Show answer</summary><div style="font-size:0.8rem;">Answer: B</div></details></div></div>`
  }
];
