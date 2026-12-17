/* Separate, untimed study view. No exam scoring, email, certificate or XP calls. */
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const nav = $('.ofu-bank-nav');
  const practiceRoot = $('#ofu-practice');
  const examRoot = $('#ofu-exam');
  if (!nav || !practiceRoot || !examRoot) return;
  // The previous Practice address is kept as an alias of the same timed Mixed Exam.
  const mode = 'exam';
  document.documentElement.dataset.ofuBankMode = mode;
  const make = (tag, klass = '', text = '') => {
    const n = document.createElement(tag);
    if (klass) n.className = klass;
    if (text) n.textContent = text;
    return n;
  };
  const button = (text, klass, fn) => {
    const n = make('button', klass, text); n.type = 'button'; n.addEventListener('click', fn); return n;
  };
  const focus = (n) => { n.tabIndex = -1; n.focus({preventScroll: true}); n.scrollIntoView({block: 'nearest'}); };
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
  const idFor = (q) => hash(JSON.stringify([q.category || '', q.question, q.options]));

  function installExamNavigation() {
    const mount = make('div', 'ofu-navigation');
    const toolbar = make('div', 'ofu-exam-tools');
    const flag = button('Flag for review', 'ofu-exam-button', () => {
      const i = state.currentIndex;
      if (flags.has(i)) flags.delete(i); else flags.add(i);
      try { sessionStorage.setItem('ofuBankFlagsV1', JSON.stringify([attempt, [...flags]])); } catch (_) {}
      sync();
    });
    const listToggle = button('All questions', 'ofu-exam-button', () => { panel.hidden = !panel.hidden; sync(); });
    const count = make('p', 'ofu-exam-count'); count.setAttribute('aria-live', 'polite');
    const panel = make('div', 'ofu-question-map'); panel.id = 'ofu-question-map'; panel.hidden = true;
    listToggle.setAttribute('aria-controls', panel.id);
    const list = make('div', 'ofu-exam-grid');
    const legend = make('p', 'ofu-map-legend', '✓ Answered · ○ Unanswered · ⚑ Flagged');
    panel.append(list, legend); toolbar.append(flag, listToggle, count); mount.append(toolbar, panel);
    $('#quizSection').insertBefore(mount, $('.question-box'));
    let attempt = null, flags = new Set();
    const targets = [];
    function sync() {
      const qs = state.shuffled;
      mount.hidden = !qs.length || isQuizFinished;
      if (mount.hidden) return;
      const key = hash(qs.map(idFor).join('|'));
      if (key !== attempt) {
        attempt = key; flags = new Set();
        try {
          const saved = JSON.parse(sessionStorage.getItem('ofuBankFlagsV1') || 'null');
          if (saved?.[0] === key && Array.isArray(saved[1])) flags = new Set(saved[1]);
        } catch (_) {}
      }
      const missed = state.answers.filter(a => a == null).length;
      const status = `${missed} unanswered`;
      if (count.textContent !== status) count.textContent = status;
      const flagged = flags.has(state.currentIndex);
      flag.textContent = flagged ? 'Remove flag' : 'Flag for review'; flag.setAttribute('aria-pressed', String(flagged));
      listToggle.setAttribute('aria-expanded', String(!panel.hidden));
      while (targets.length < qs.length) {
        const i = targets.length;
        const b = button('', 'ofu-exam-button', () => { state.currentIndex = i; renderQuestion(); });
        targets.push(b); list.append(b);
      }
      targets.forEach((b, i) => {
        b.hidden = i >= qs.length;
        const answered = state.answers[i] != null, marked = flags.has(i), current = i === state.currentIndex;
        b.textContent = `${i + 1} ${answered ? '✓' : '○'}${marked ? ' ⚑' : ''}`;
        b.setAttribute('aria-label', `Question ${i + 1}, ${answered ? 'answered' : 'unanswered'}${marked ? ', flagged for review' : ''}`);
        if (current) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
    }
    const qa = $('#quizSection');
    const originalNext = $('#nextBtn');
    const confirm = make('dialog', 'ofu-exam-confirm');
    confirm.setAttribute('aria-labelledby', 'ofu-exam-confirm-label');
    const confirmTitle = make('h2', '', 'Finish this exam?'); confirmTitle.id = 'ofu-exam-confirm-label';
    const confirmDetail = make('p');
    const confirmActions = make('div', 'ofu-confirm-actions');
    let approvedOnce = false;
    const review = button('Review questions', 'ofu-exam-button', () => { confirm.close(); panel.hidden = false; sync(); listToggle.focus(); });
    const finish = button('Finish exam', 'btn primary', () => {
      confirm.close();
      if (!isQuizFinished) { approvedOnce = true; originalNext.click(); }
    });
    confirmActions.append(review, finish); confirm.append(confirmTitle, confirmDetail, confirmActions); document.body.append(confirm);
    originalNext.addEventListener('click', (e) => {
      if (approvedOnce) { approvedOnce = false; return; }
      if (isQuizFinished || state.currentIndex !== state.shuffled.length - 1) return;
      const remaining = state.answers.filter(a => a == null).length;
      if (!remaining || typeof confirm.showModal !== 'function') return;
      e.stopImmediatePropagation(); e.preventDefault();
      confirmDetail.textContent = `${remaining} ${remaining === 1 ? 'question is' : 'questions are'} still unanswered.`;
      confirm.showModal(); review.focus();
    }, true);
    for (const id of ['#startOverBtn', '#restartBtn']) $(id).addEventListener('click', () => {
      attempt = null; flags.clear(); panel.hidden = true;
      try { sessionStorage.removeItem('ofuBankFlagsV1'); } catch (_) {}
    }, true);
    const observer = new MutationObserver(() => { if (isQuizFinished && confirm.open) confirm.close(); sync(); });
    observer.observe($('#optionsList'), {childList: true});
    observer.observe(qa, {attributes: true, attributeFilter: ['class']});
    sync();
  }
  if (mode === 'exam') installExamNavigation();

  const cases = [
    { key: 'buildup', name: 'Pressure recovery', narration: 'instructor-buildup.mp3',
      question: 'A producing well is shut in at 0 min. Which test period do these readings show?',
      options: ['Pressure drawdown', 'Pressure buildup', 'Pressure falloff', 'Steady flowing period'], correct: 1,
      proofs: ['Pressure fell after shut-in', 'Pressure rose after shut-in', 'Pressure stayed flat after shut-in'], evidence: 1,
      why: 'This is pressure buildup. After the producing well was shut in, bottomhole pressure rose from 2,100 to 2,400 psi.',
      axis: 'Bottomhole pressure (psi)', xLabel: 'Time since shut-in (min)', min: 2100, max: 2400, ticks: [2100,2200,2300,2400], series: [{name: 'BHP', data: [2100,2250,2330,2400]}] },
    { key: 'drawdown', name: 'Pressure after reopening', narration: 'instructor-drawdown.mp3',
      question: 'A producing well is opened at 0 min after a shut-in period. Which test period do these readings show?',
      options: ['Pressure buildup', 'Steady flowing period', 'Pressure drawdown', 'Pressure falloff'], correct: 2,
      proofs: ['Pressure rose after flow began', 'Pressure stayed flat after flow began', 'Pressure fell after flow began'], evidence: 2,
      why: 'This is pressure drawdown. Once production began, bottomhole pressure fell from 2,400 to 2,100 psi.',
      axis: 'Bottomhole pressure (psi)', xLabel: 'Time since opening (min)', min: 2100, max: 2400, ticks: [2100,2200,2300,2400], series: [{name: 'BHP', data: [2400,2230,2150,2100]}] },
    { key: 'gauges', name: 'Compare two gauges', narration: 'instructor-gauges.mp3',
      question: 'Two gauges at the same measurement point recorded pressure during a simulated check. At which minute are their readings farthest apart?',
      options: ['0 min', '5 min', '10 min', '20 min'], correct: 2,
      proofs: ['The biggest gap is 200 psi', 'The biggest gap is 50 psi', 'The biggest gap is 30 psi'], evidence: 0,
      why: 'At 10 min, Gauge A reads 2,200 psi and Gauge B reads 2,000 psi. The 200 psi gap is the largest shown. It does not tell us which gauge is right.',
      axis: 'Pressure (psi)', xLabel: 'Time (min)', min: 2000, max: 2300, ticks: [2000,2100,2200,2300], series: [{name: 'Gauge A', data: [2110,2140,2200,2170]},{name: 'Gauge B', data: [2080,2090,2000,2140]}] },
    { key: 'flow', name: 'Read the flow-rate trend', narration: 'instructor-flow.mp3',
      question: 'A flow rate falls to zero in this simulated trend. Which time marks the first zero-rate sample?',
      options: ['0 min', '5 min', '10 min', '20 min'], correct: 2,
      proofs: ['The first two samples are already zero', 'At 5 min the rate is nonzero; at 10 min it first reads zero', 'Only the 20 min sample reads zero'], evidence: 1,
      why: 'At 5 min the recorded rate is 40 m³/h; the first zero is recorded at 10 min, and 20 min is also zero. These samples do not show the exact moment flow stopped.',
      axis: 'Flow rate (m³/h)', xLabel: 'Time (min)', min: 0, max: 60, ticks: [0,20,40,60], series: [{name: 'Flow rate', data: [60,40,0,0]}] }
  ];
  cases.push(...[
  {
    "key": "separator-carryover",
    "name": "Liquid in the gas outlet",
    "brief": "The downstream gas-line scrubber in a simulated separator run starts collecting liquid. The separator's indicated liquid level rises from 48% to 73%, while inlet rate is unchanged.",
    "question": "What would you check first?",
    "options": [
      "Check the outlet gas meter's reporting units.",
      "Review the liquid-level trend and look for an upset in the liquid-level control loop.",
      "Use the inlet-rate trend alone to rule out a separator upset.",
      "Treat it as gas carryunder and focus on gas in the liquid outlet."
    ],
    "correct": 1,
    "proofs": [
      "The inlet rate stayed unchanged.",
      "The indicated level rose as liquid appeared on the gas side.",
      "The accumulating liquid was reported downstream of the separator."
    ],
    "evidence": 1,
    "why": "Liquid on the gas side is consistent with carryover. The rising indicated level makes the level loop a useful first check, but does not prove a valve failure."
  },
  {
    "key": "poor-oil-water-split",
    "name": "Oil and water stop separating cleanly",
    "brief": "In a separator training run, the oil-water interface becomes cloudy and the oil sample's water content rises from 1% to 6%. The trend shows no comparable change in vessel pressure.",
    "question": "How would you investigate the poor separation?",
    "options": [
      "Review gas-meter calibration as the first explanation.",
      "Classify the case as gas carryunder based on product quality alone.",
      "Check the oil sample and review recent throughput and residence time before concluding what caused the upset.",
      "Rule out a separation issue because vessel pressure held steady."
    ],
    "correct": 2,
    "proofs": [
      "A cloudy interface appeared as the oil sample's water content increased.",
      "Vessel pressure was steady throughout the observed window.",
      "The first sample had a lower water content than the second."
    ],
    "evidence": 0,
    "why": "A cloudy interface together with wetter oil is consistent with an emulsion or poor settling. Check sample quality and residence time before attributing the issue to a single cause."
  },
  {
    "key": "separator-level-drift",
    "name": "Separator level drifts while pressure holds",
    "brief": "During a simulated check, the indicated liquid level rises from 45% to 64%. The approved local level indication also rises. Vessel pressure stays near its target.",
    "question": "Which control loop would you investigate first?",
    "options": [
      "The pressure-control loop, since any separator change is first a pressure issue.",
      "The level-control loop, starting with its trend and valve-status displays.",
      "Neither loop, because steady pressure means the separator is steady.",
      "The level display alone, assuming the vessel level has not changed."
    ],
    "correct": 1,
    "proofs": [
      "Vessel pressure was measured at the same time.",
      "The controller was displaying a percentage rather than a volume.",
      "Both level indications rose while vessel pressure stayed near target."
    ],
    "evidence": 2,
    "why": "Two agreeing level indications make a display-only error less likely. Stable pressure points toward checking the level loop first, without assuming a particular component has failed."
  },
  {
    "key": "pressure-conflict",
    "name": "Pressure trend and local gauge disagree",
    "brief": "At an equivalent, confirmed measurement point, a digital trend shows 420 psig and a local gauge shows 460 psig. Both readings were taken at the same time. The next report requires one validated value.",
    "question": "What would you record for the report until the discrepancy is resolved?",
    "options": [
      "Record the discrepancy, flag both values as unverified, and ask for an approved reference check.",
      "Record 440 psig as the mean of the two readings.",
      "Record 460 psig because the local gauge is closer to the operator.",
      "Record 420 psig because digital systems automatically correct drift."
    ],
    "correct": 0,
    "proofs": [
      "Both gauges report to the same unit.",
      "The gauges differ by 40 psig even after point and time were matched.",
      "One reading came from the digital trend."
    ],
    "evidence": 1,
    "why": "A same-point, same-time disagreement calls for verification against a trusted reference. Taking a mean does not resolve the measurement problem."
  },
  {
    "key": "pressure-datum-mismatch",
    "name": "A pressure report mixes two reference points",
    "brief": "A training report lists 114.7 psia. The field log lists 100 psig at the same point and time. Use 14.7 psi as the simulated atmospheric reference.",
    "question": "What would you do before flagging an instrument mismatch?",
    "options": [
      "Compare the two numbers directly because both are in psi.",
      "Compare them only after both are expressed on the same gauge or absolute basis.",
      "Convert both to kPa without checking the reference basis.",
      "Average them and label the result as gauge pressure."
    ],
    "correct": 1,
    "proofs": [
      "The report and log refer to the same time.",
      "The word 'pressure' appears in both records.",
      "The 14.7 psi difference equals the stated offset between gauge and absolute pressure."
    ],
    "evidence": 2,
    "why": "With the stated reference, 114.7 psia equals 100 psig. Changing the engineering unit alone does not fix a gauge-versus-absolute mismatch."
  },
  {
    "key": "liquid-meter-overrange",
    "name": "Liquid meter reads above its documented range",
    "brief": "After a flow change, a liquid meter reports 135 bbl/h. The meter's documented range for this simulation is 25 to 100 bbl/h. The calibration record is current.",
    "question": "How would you handle the reported rate?",
    "options": [
      "Accept it because the meter has a current calibration.",
      "Replace it with 100 bbl/h, the highest rate on the data sheet.",
      "Flag it as out of range and seek an authorized measurement within its validated range.",
      "Apply the normal meter factor and report it without qualification."
    ],
    "correct": 2,
    "proofs": [
      "The indicated 135 bbl/h is above the documented 100 bbl/h upper limit.",
      "The meter's calibration record is current.",
      "The flow changed before the unusual reading appeared."
    ],
    "evidence": 0,
    "why": "A current calibration does not validate readings outside the documented range. The reading needs verification before use in a report."
  },
  {
    "key": "choke-change-rate",
    "name": "Gas rate falls after a larger choke is logged",
    "brief": "A simulated log records a choke change from 24/64 in to 28/64 in. The reported gas rate falls, and upstream and downstream pressures both change during the same interval.",
    "question": "What would you do before attributing the rate change to the choke?",
    "options": [
      "Treat the drop as proof that the larger choke lowered the rate.",
      "Confirm that the two choke sizes are expressed on the same scale. If so, attribute the drop to choke size alone.",
      "Treat both rate samples as directly comparable because they came from the same meter.",
      "Match the timestamps and compare pressures and validated rates at comparable conditions before assigning a cause."
    ],
    "correct": 3,
    "proofs": [
      "The choke entry increased by 4/64 in.",
      "Pressure conditions changed at the same time as the indicated rate.",
      "Both rates were written in the same unit."
    ],
    "evidence": 1,
    "why": "The comparison changes more than one variable. Aligned rate and pressure records under comparable conditions are needed before assigning the drop to choke size."
  },
  {
    "key": "steady-too-early",
    "name": "A well's rate looks flat while pressure still drifts",
    "brief": "A simulated well's recorded rate stays near 800 bbl/d for 20 minutes. Over that same window the bottomhole pressure keeps falling, from 2,350 to 2,270 psi, with no clear plateau.",
    "question": "What would you write in the test notes?",
    "options": [
      "Note that the rate was nearly flat, but the pressure has not stabilized in this window. Review a longer trend before assigning a regime.",
      "Mark the test as steady state because the rate was nearly flat.",
      "Label it transient solely because the observation window was 20 minutes long.",
      "Mark it pseudo-steady state because any pressure decline proves a closed boundary."
    ],
    "correct": 0,
    "proofs": [
      "There are 20 minutes of recorded data.",
      "The pressure and rate were both recorded.",
      "Bottomhole pressure continued to fall while the rate was nearly flat."
    ],
    "evidence": 2,
    "why": "A near-constant rate does not establish steady state when pressure is still changing. This short record also does not establish a particular reservoir boundary or flow regime."
  }
]);
  const minutes = [0, 5, 10, 20];
  const narrator = make('audio'); narrator.preload = 'none';
  const number = (value) => value.toLocaleString('en-US');
  let session = null, currentCase = null, caseStage = 1, interpretation = null, evidence = null, caseChecked = false;
  let audioButton = null, photoPanel = null, audioNote = null, audioPlayed = false;
  function syncListen() {
    if (!audioButton || !photoPanel) return;
    const active = !narrator.paused;
    audioButton.textContent = active ? '■ Stop' : (audioPlayed ? '▷ Listen again' : '▷ Listen');
    audioButton.setAttribute('aria-label', active ? 'Stop' : (audioPlayed ? 'Listen again' : 'Listen'));
    photoPanel.dataset.speaking = String(active);
  }
  function stopListening() { narrator.pause(); if (narrator.readyState) narrator.currentTime = 0; syncListen(); }
  narrator.addEventListener('ended', syncListen);
  narrator.addEventListener('pause', syncListen);
  narrator.addEventListener('playing', syncListen);
  narrator.addEventListener('error', () => {
    if (audioNote && audioButton) { audioNote.hidden = false; audioNote.textContent = 'Audio is unavailable. You can still read and answer.'; }
  });
  window.addEventListener('pagehide', stopListening);
  function listen() {
    if (!narrator.paused) { stopListening(); return; }
    if (audioNote) audioNote.hidden = true;
    narrator.play().then(() => { audioPlayed = true; syncListen(); }).catch((error) => {
      if (error?.name !== 'AbortError' && audioNote) { audioNote.textContent = 'Audio is unavailable. You can still read and answer.'; audioNote.hidden = false; }
      syncListen();
    });
  }

  let bank = [], topics = new Map(), byID = new Map(), mistakes = {}, reviewKey = '', studyStorage = true;
  function updateMistakes(entry, isCorrect) {
    if (isCorrect && !mistakes[entry.id]) return;
    if (isCorrect) delete mistakes[entry.id];
    else mistakes[entry.id] = Date.now();
    if (studyStorage) { try { localStorage.setItem(reviewKey, JSON.stringify(mistakes)); } catch (_) { studyStorage = false; } }
  }
  function renderShell(title, note) {
    audioButton = null; photoPanel = null; audioNote = null;
    practiceRoot.replaceChildren(narrator);
    const top = make('header', 'ofu-p-top');
    const titleLine = make('div', 'ofu-p-label', 'WELL TESTING / PRACTICE');
    const heading = make('h1', 'ofu-p-title', title);
    top.append(titleLine, heading, make('p', 'ofu-p-note', note));
    practiceRoot.append(top);
    return heading;
  }
  function makeTopicPicker(entries) {
    let selected = entries[0];
    const picker = make('div', 'ofu-topic-picker');
    const pick = button('', 'ofu-topic-trigger', () => setOpen(panel.hidden));
    pick.setAttribute('aria-controls', 'ofu-topic-panel');
    pick.setAttribute('id', 'ofu-study-topic');
    pick.setAttribute('aria-labelledby', 'ofu-study-topic-label ofu-topic-current');
    const icon = make('span', 'ofu-topic-icon'); icon.setAttribute('aria-hidden', 'true');
    const summary = make('span', 'ofu-topic-summary');
    const current = make('span', 'ofu-topic-name'); current.id = 'ofu-topic-current';
    const total = make('span', 'ofu-topic-count');
    const chevron = make('span', 'ofu-topic-chevron'); chevron.setAttribute('aria-hidden', 'true');
    summary.append(current, total); pick.append(icon, summary, chevron);
    const panel = make('div', 'ofu-topic-panel'); panel.id = 'ofu-topic-panel';
    const searchWrap = make('div', 'ofu-topic-search');
    const search = make('input'); search.type = 'search'; search.placeholder = 'Search topics';
    search.setAttribute('aria-label', 'Search topics'); search.autocomplete = 'off';
    const searchIcon = make('span','ofu-topic-glass'); searchIcon.setAttribute('aria-hidden', 'true');
    searchWrap.append(searchIcon, search);
    const status = make('p', 'ofu-topic-status'); status.setAttribute('role', 'status');
    const list = make('ul', 'ofu-topic-list'); list.setAttribute('aria-label', 'Available topics');
    const rows = entries.map(entry => {
      const li = make('li');
      const choose = button('', 'ofu-topic-option', () => {
        selected = entry;
        updateSelection();
        setOpen(false, true);
      });
      const count = make('span', 'ofu-topic-badge', number(entry.count));
      count.setAttribute('aria-hidden', 'true');
      choose.setAttribute('aria-label', `${entry.name}, ${number(entry.count)} ${entry.count === 1 ? 'question' : 'questions'}`);
      const tick = make('span', 'ofu-topic-tick'); tick.setAttribute('aria-hidden', 'true');
      choose.append(tick, make('span', 'ofu-topic-option-name', entry.name), count);
      li.append(choose); list.append(li);
      return {entry, li, choose};
    });
    function updateSelection() {
      current.textContent = selected.name;
      total.textContent = `${number(selected.count)} ${selected.count === 1 ? 'question' : 'questions'}`;
      rows.forEach(({entry, choose}) => choose.setAttribute('aria-pressed', String(entry === selected)));
    }
    function filter() {
      const words = search.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
      let shown = 0;
      rows.forEach(({entry, li}) => {
        li.hidden = !words.every(word => entry.name.toLocaleLowerCase().includes(word));
        if (!li.hidden) shown++;
      });
      list.scrollTop = 0;
      status.textContent = words.length
        ? (shown ? `${shown} ${shown === 1 ? 'match' : 'matches'}` : 'No matching topics. Try another search.')
        : `${number(entries.length - 1)} topics · Scroll to browse`;
    }
    function setOpen(open, restoreFocus = false) {
      panel.hidden = !open;
      pick.setAttribute('aria-expanded', String(open));
      if (open) { search.value = ''; filter(); }
      else if (restoreFocus) pick.focus({preventScroll: true});
    }
    search.addEventListener('input', filter);
    picker.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden && !event.isComposing) {
        event.preventDefault(); setOpen(false, true);
      }
    });
    panel.append(searchWrap, status, list); picker.append(pick, panel);
    updateSelection(); setOpen(false);
    return {element: picker, get value() { return selected.value; }};
  }
  function renderStart(moveFocus = false) {
    stopListening(); currentCase = null; session = null;
    const heading = renderShell('Questions Bank Practice', 'No timer. No exam grade, certificate or XP.');
    const pack = make('section', 'ofu-p-card');
    pack.append(make('h2', '', 'Practice by topic'), make('p', 'ofu-p-note', `Study from the existing bank of ${number(bank.length)} questions.`));
    const label = make('span', 'ofu-p-label', 'Topic'); label.id = 'ofu-study-topic-label';
    const entries = [{name: 'All topics', value: '', count: bank.length},
      ...[...topics.entries()].sort(([a],[b]) => a.localeCompare(b)).map(([topic, items]) => ({name: topic, value: topic, count: items.length}))];
    const picker = makeTopicPicker(entries);
    const start = button('Start practice', 'ofu-p-primary', () => {
      const pool = picker.value ? topics.get(picker.value) : bank;
      startSession(shuffleArray(pool).slice(0,5), picker.value || 'Mixed topics');
    });
    pack.append(label,picker.element,start);
    const owed = Object.keys(mistakes).filter(id => byID.has(id));
    const review = make('div', 'ofu-p-review');
    const reviewButton = button(`Review missed (${owed.length})`, 'ofu-p-secondary', () => {
      const entries = [...owed].sort((a,b)=>mistakes[a]-mistakes[b]).slice(0,5).map(id=>byID.get(id));
      startSession(entries, 'Missed questions');
    });
    reviewButton.disabled = !owed.length;
    review.append(reviewButton,make('p','ofu-p-note',studyStorage ? 'Missed practice questions stay on this device for later review.' : 'This browser only keeps missed questions for this visit.'));
    pack.append(review);
    const field = make('section', 'ofu-p-card'); field.append(make('h2', '', 'Field Cases'),make('p','ofu-p-note','Read simulated data, choose an answer and pick the evidence. Training examples only.'));
    const caseList = make('div', 'ofu-case-menu');
    cases.forEach((x,i)=>{
      const n = button('', 'ofu-case-link', () => startCase(x));
      n.append(make('span','ofu-case-index',String(i+1).padStart(2,'0')),make('strong','',x.name),make('span','ofu-case-arrow','›')); caseList.append(n);
    });
    field.append(caseList); practiceRoot.append(pack,field); if (moveFocus) focus(heading);
  }
  function startSession(items, title) {
    if (!items?.length) return; session = {items, title, index: 0, choice: null, checked: false, correct: 0}; renderStudy(true);
  }
  function makeChoices(options, selected, groupName, onPick, answer, checked) {
    const list = make('fieldset', 'ofu-p-options'); list.setAttribute('aria-label', groupName); list.disabled = checked;
    options.forEach((text, i) => {
      const row = make('label', 'ofu-choice');
      const input = make('input'); input.type = 'radio'; input.name = 'ofu-practice-choice'; input.checked = selected === i;
      input.addEventListener('change', () => onPick(i));
      const letter = make('span', 'ofu-letter', String.fromCharCode(65+i)); letter.setAttribute('aria-hidden','true');
      row.append(input,letter,make('span', '', text));
      if (checked && i === answer) { row.classList.add('ofu-correct'); row.append(make('span','ofu-choice-label','Correct')); }
      if (checked && selected === i && i !== answer) { row.classList.add('ofu-wrong'); row.append(make('span','ofu-choice-label','Your choice')); }
      list.append(row);
    });
    return list;
  }
  function addFeedback(pack, title, reason) {
    const n = make('div','ofu-feedback'); n.setAttribute('role','status'); n.append(make('strong','',title),make('p','',reason)); pack.append(n); return n;
  }
  function renderStudy(moveFocus = false) {
    const cfg = session, entry = cfg.items[cfg.index], q = entry.record;
    const top = renderShell(cfg.title, `Practice question ${cfg.index + 1} of ${cfg.items.length} · No timer`);
    const pack = make('section','ofu-p-card');
    const question = make('h2','ofu-p-question',q.question); pack.append(question);
    const check = button('Check answer','ofu-p-primary',()=> {
      if (cfg.checked || cfg.choice == null) return;
      cfg.checked = true; const isCorrect = cfg.choice === q.correctIndex;
      if (isCorrect) cfg.correct++;
      updateMistakes(entry,isCorrect); renderStudy(true);
    });
    check.disabled = cfg.choice == null;
    pack.append(makeChoices(q.options, cfg.choice, 'Answer choices', i => {cfg.choice = i; check.disabled = false;}, q.correctIndex, cfg.checked));
    if (cfg.checked) {
      const opts = cfg.choice === q.correctIndex ? 'Correct' : 'Not quite';
      const feedback = addFeedback(pack, opts, q.explanation || `Correct answer: ${q.options[q.correctIndex]}.`);
      const last = cfg.index + 1 === cfg.items.length;
      pack.append(button(last ? 'See practice summary' : 'Next question','ofu-p-primary',()=>{
        if (last) {
          const summary = renderShell('Practice complete','This is feedback for practice only. Nothing goes to the exam.');
          const stats = make('section','ofu-p-card');
          stats.append(make('p','',`${cfg.correct} of ${cfg.items.length} correct.`),button('Back to Practice','ofu-p-primary',() => renderStart(true)));
          practiceRoot.append(stats); focus(summary);
        } else {cfg.index++; cfg.choice = null; cfg.checked = false; renderStudy(true);}
      }));
      if (moveFocus) requestAnimationFrame(()=>focus(feedback));
    } else { pack.append(check); }
    pack.append(button('Back to Practice', 'ofu-p-secondary', () => renderStart(true)));
    practiceRoot.append(pack); if (moveFocus && !cfg.checked) focus(top);
  }
  const svgNS = 'http://www.w3.org/2000/svg';
  function plot(cfg) {
    const chart = make('div','ofu-chart');
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox','0 0 330 158'); svg.setAttribute('role','img');
    svg.setAttribute('aria-label', `${cfg.axis} versus ${cfg.xLabel}. A readings table follows the chart.`);
    const x = v => 49 + v*13.4;
    const y = v => 120 - (v-cfg.min)/(cfg.max-cfg.min)*91;
    function mark(tag, props, text) {
      const n = document.createElementNS(svgNS,tag);
      Object.entries(props).forEach(([key,val])=>n.setAttribute(key,String(val)));
      if (text !== undefined) n.textContent = text;
      svg.append(n);
    }
    mark('text',{x:10,y:15},cfg.axis);
    cfg.ticks.forEach(v=>{
      mark('line',{x1:49,x2:319,y1:y(v),y2:y(v),stroke:'#3b5876'});
      mark('text',{x:41,y:y(v)+4,'text-anchor':'end'},number(v));
    });
    minutes.forEach(v=>mark('text',{x:x(v),y:134,'text-anchor':'middle'},v));
    mark('text',{x:181,y:151,'text-anchor':'middle'},cfg.xLabel);
    cfg.series.forEach((serie,i)=>{
      const ink = i===0 ? '#a6ead6' : '#ffd79c';
      mark('polyline',{points:serie.data.map((v,j)=>`${x(minutes[j])},${y(v)}`).join(' '),stroke:ink,'stroke-width':2.6,'stroke-dasharray':i===1?'5 3':'none',fill:'none'});
      serie.data.forEach((v,j)=>mark('circle',{cx:x(minutes[j]),cy:y(v),r:3.4,fill:ink}));
    });
    chart.append(svg);
    if (cfg.series.length > 1) chart.append(make('p','ofu-chart-legend','Solid teal: Gauge A · Dashed amber: Gauge B'));
    const details = make('details','ofu-readings'); const disclosure=make('summary','','Show readings');
    details.addEventListener('toggle',()=>{disclosure.textContent = details.open ? 'Hide readings' : 'Show readings';});
    const wrap = make('div','ofu-table-wrap');
    const table=make('table'); table.setAttribute('aria-label',`${cfg.axis} readings by minute`);
    const tbody=make('tbody');
    const rows=[['Time (min)', ...minutes], ...cfg.series.map(s=>[s.name, ...s.data])];
    for (const [label, ...values] of rows) {
      const tr=make('tr'); const head = make('th','',label); head.scope = 'row'; tr.append(head);
      values.forEach(v=>tr.append(make('td','',number(v)))); tbody.append(tr);
    }
    table.append(tbody); wrap.append(table); details.append(disclosure,wrap);
    return [chart, details];
  }
  function startCase(x) {
    stopListening(); currentCase = x; caseStage = 1; interpretation = null; evidence = null; caseChecked = false; audioPlayed = false;
    if (x.narration) narrator.setAttribute('src',x.narration); else narrator.removeAttribute('src');
    renderCase(true);
  }
  function renderCase(moveFocus = false) {
    const cfg = currentCase;
    const heading = renderShell(cfg.name, `Simulated Field Case · ${caseChecked ? 'Feedback' : `Step ${caseStage} of 2`} · No timer`);
    const pack = make('section','ofu-p-card ofu-case-panel');
    let question = null;
    if (caseStage === 1) {
      question = make('h2','ofu-p-question',cfg.question);
      photoPanel = make('div','ofu-instructor-panel'); photoPanel.dataset.speaking = 'false';
      const portrait = make('div','ofu-instructor-backdrop'); portrait.setAttribute('aria-hidden','true');
      const img = make('img'); img.src = 'instructor.webp'; img.alt = ''; portrait.append(img);
      const copy = make('div','ofu-instructor-copy');
      copy.append(make('span','ofu-p-label','OFU INSTRUCTOR'),question);
      if (cfg.narration) {
        audioButton = button('', 'ofu-listen', listen); audioNote = make('p','ofu-p-note'); audioNote.setAttribute('role','status'); audioNote.hidden = true;
        copy.append(audioButton,audioNote); syncListen();
      }
      photoPanel.append(portrait,copy); pack.append(photoPanel);
    } else {
      question = make('h2','ofu-p-question','What evidence supports your answer?'); pack.append(question);
    }
    if (cfg.brief) pack.append(make('p','ofu-p-note',cfg.brief));
    else pack.append(...plot(cfg));
    let next;
    if (caseStage === 1) {
      next=button('Choose evidence','ofu-p-primary',()=>{
        if (interpretation == null) return; stopListening(); caseStage = 2; renderCase(true);
      });
      next.disabled=interpretation==null;
      pack.append(makeChoices(cfg.options,interpretation,'Test interpretation',i=>{interpretation=i;next.disabled=false;},cfg.correct,false),next);
    } else {
      const pick = make('p','ofu-case-pick'); pick.append(make('span','','Your answer: '),make('strong','',cfg.options[interpretation])); pack.append(pick);
      next=button('Check case','ofu-p-primary',()=>{if(evidence != null){caseChecked=true;renderCase(true);}});
      next.disabled=evidence==null;
      pack.append(makeChoices(cfg.proofs,evidence,'Evidence choices',i=>{evidence=i;next.disabled=false;},cfg.evidence,caseChecked));
      if (caseChecked) {
        const result = interpretation===cfg.correct && evidence===cfg.evidence ? 'Correct answer and evidence' :
          interpretation===cfg.correct ? 'Right answer. Check the evidence.' : 'Review the answer and evidence';
        const feedback=addFeedback(pack,result,cfg.why);
        pack.append(button('Try this case again','ofu-p-primary',()=>startCase(cfg)));
        if (moveFocus) requestAnimationFrame(()=>focus(feedback));
      } else {
        const controls = make('div','ofu-case-actions');
        controls.append(button('Back to answer','ofu-p-secondary',()=>{caseStage=1;evidence=null;renderCase(true);}),next); pack.append(controls);
      }
    }
    pack.append(button('Back to Practice','ofu-p-secondary',()=>renderStart(true))); practiceRoot.append(pack);
    if (moveFocus && !caseChecked) focus(caseStage===1?heading:question);
  }

  // Each pair contains independently answerable prompts from the same case.
  const evidencePrompts = {
    buildup: 'A producing well is shut in at 0 min. Which observation best supports the interpretation of this pressure trend?',
    drawdown: 'A producing well is opened at 0 min after shut-in. Which observation best supports the interpretation of this pressure trend?',
    gauges: 'Which statement describes the largest pressure gap shown between Gauge A and Gauge B?',
    flow: 'Which pair of readings supports identifying the first zero-rate sample?'
  };
  window.ofuMixedCaseRecords = () => cases.map(cfg => [
    { category:'Field Case', question:cfg.brief ? `${cfg.brief} ${cfg.question}` : cfg.question, options:cfg.options, correctIndex:cfg.correct,
      explanation:cfg.why, ofuCase:{key:cfg.key,step:'answer'} },
    { category:'Field Case', question:cfg.brief ? `${cfg.brief} ${cfg.question} Which evidence best supports your answer?` : evidencePrompts[cfg.key], options:cfg.proofs, correctIndex:cfg.evidence,
      explanation:cfg.why, ofuCase:{key:cfg.key,step:'evidence'} }
  ]);
  const caseMount = $('#ofu-exam-case');
  const examPrompt = $('.ofu-exam-prompt');
  const examCopy = $('.ofu-exam-prompt .ofu-instructor-copy');
  let currentExamQuestion = null;
  let examAudioControls = null;
  function clearMixedCase() {
    if (!caseMount) return;
    if (examAudioControls) { stopListening(); examAudioControls.remove(); examAudioControls=null; }
    audioButton=null; audioNote=null; photoPanel=null;
    if (examPrompt) delete examPrompt.dataset.speaking;
    caseMount.replaceChildren(); caseMount.hidden=true; currentExamQuestion=null;
  }
  window.ofuRenderMixedCase = (question) => {
    if (!caseMount || question===currentExamQuestion) return;
    clearMixedCase();
    const cfg=cases.find(item=>item.key===question?.ofuCase?.key);
    if (!cfg) return;
    currentExamQuestion=question;
    if (!cfg.brief) { caseMount.append(...plot(cfg)); caseMount.hidden=false; }
    if (question.ofuCase.step==='answer' && cfg.narration && examCopy && examPrompt) {
      audioPlayed=false; narrator.setAttribute('src',cfg.narration);
      photoPanel=examPrompt; photoPanel.dataset.speaking='false';
      audioButton=button('','ofu-listen',listen);
      audioNote=make('p','ofu-p-note'); audioNote.setAttribute('role','status'); audioNote.hidden=true;
      examAudioControls=make('div','ofu-exam-case-audio'); examAudioControls.append(audioButton,audioNote);
      examCopy.append(examAudioControls); syncListen();
    }
  };
  const examQuiz = $('#quizSection');
  if (examQuiz) new MutationObserver(() => {
    if (examQuiz.classList.contains('hidden')) clearMixedCase();
  }).observe(examQuiz,{attributes:true,attributeFilter:['class']});

  window.ofuBankPractice = (records) => {
    const student = typeof signedInUser === 'object' ? signedInUser : null;
    reviewKey = `ofuBankPracticeMissedV1:${student?.uid || 'local'}`;
    try {
      const saved = JSON.parse(localStorage.getItem(reviewKey) || '{}');
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) mistakes=saved;
    } catch (_) { studyStorage = false; }
    bank = records.map(record => ({record,id:idFor(record),topic:(record.category || 'General well testing').replace(/^New (?:Courses|Material):\s*/, '')}));
    bank.forEach(entry=>{
      if (!byID.has(entry.id)) byID.set(entry.id,entry);
      if (!topics.has(entry.topic)) topics.set(entry.topic, []);
      topics.get(entry.topic).push(entry);
    });
    examRoot.hidden = true; practiceRoot.hidden = false; renderStart();
  };
})();
