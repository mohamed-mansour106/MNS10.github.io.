// js/focus.js — Focus Mode: chosen session lengths with automatic breaks,
// a target picked before the session (lesson, task or project), and stats.
'use strict';
(function () {
  const SESSIONS = 'os_focus_sessions';
  const SETTINGS = 'os_focus_settings';
  const ACTIVE = 'os_focus_active';
  const DEFAULTS = { minutes: 25, shortBreak: 5, longBreak: 15, longEvery: 4, goal: 50, doneInCycle: 0 };

  const display = document.getElementById('timer-display');
  const startBtn = document.getElementById('start-btn');
  if (!display || !startBtn) return;

  const phaseEl = document.getElementById('focus-phase');
  const chips = document.getElementById('focus-chips');
  const customBox = document.getElementById('focus-custom');
  const customInput = document.getElementById('focus-custom-minutes');
  const customSave = document.getElementById('focus-custom-save');
  const targetEl = document.getElementById('focus-target');
  const cycleEl = document.getElementById('focus-cycle');
  const resetBtn = document.getElementById('focus-reset-btn');
  const todayEl = document.getElementById('focus-today');
  const weekEl = document.getElementById('focus-week');
  const streakEl = document.getElementById('focus-streak');
  const goalText = document.getElementById('focus-goal-text');
  const goalFill = document.getElementById('focus-goal-fill');
  const goalNote = document.getElementById('focus-goal-note');
  const goalEdit = document.getElementById('focus-goal-edit');
  const goalBox = document.getElementById('focus-goal-edit-box');
  const goalInput = document.getElementById('focus-goal-input');
  const goalSave = document.getElementById('focus-goal-save');
  const targetsBox = document.getElementById('focus-week-targets');
  const targetsList = document.getElementById('focus-target-list');

  const readJSON = (key, fallback) => {
    try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch { return fallback; }
  };
  const writeJSON = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  };
  const list = key => { const v = readJSON(key, []); return Array.isArray(v) ? v.filter(x => x && typeof x === 'object') : []; };
  const num = (v, f) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : f);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const settings = () => {
    const s = readJSON(SETTINGS, {}) || {};
    return {
      minutes: clamp(num(s.minutes, DEFAULTS.minutes), 1, 180),
      shortBreak: clamp(num(s.shortBreak, DEFAULTS.shortBreak), 1, 60),
      longBreak: clamp(num(s.longBreak, DEFAULTS.longBreak), 1, 120),
      longEvery: DEFAULTS.longEvery,
      goal: clamp(num(s.goal, DEFAULTS.goal), 5, 720),
      doneInCycle: clamp(Math.round(num(s.doneInCycle, 0)) || 0, 0, 3)
    };
  };
  const saveSettings = patch => writeJSON(SETTINGS, { ...settings(), ...patch });

  const dayKey = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  const sessions = () => list(SESSIONS).filter(s => Number.isFinite(Number(s.minutes)) && Number(s.minutes) > 0 && typeof s.date === 'string');
  const fmt = m => {
    const n = Math.max(0, Math.round(m));
    if (n < 60) return n + 'm';
    const h = Math.floor(n / 60), r = n % 60;
    return r ? `${h}h ${r}m` : `${h}h`;
  };

  // ---------- statistics ----------
  const weekStart = (now = new Date()) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const shift = (d.getDay() + 6) % 7; // Monday first
    d.setDate(d.getDate() - shift);
    return d;
  };
  const computeStats = () => {
    const now = new Date(), today = dayKey(now), start = weekStart(now);
    const all = sessions();
    let todayMin = 0, weekMin = 0;
    const perTarget = new Map();
    for (const s of all) {
      const minutes = Number(s.minutes);
      const when = new Date(s.date + 'T12:00:00');
      if (s.date === today) todayMin += minutes;
      if (when >= start) {
        weekMin += minutes;
        const key = s.targetKey || 'none';
        const row = perTarget.get(key) || { label: s.label || 'No target', minutes: 0 };
        row.minutes += minutes;
        perTarget.set(key, row);
      }
    }
    // streak: consecutive days with at least one finished session, ending today or yesterday
    const days = new Set(all.map(s => s.date));
    let streak = 0;
    const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    while (days.has(dayKey(cursor))) { streak++; cursor.setDate(cursor.getDate() - 1); }
    return { todayMin, weekMin, streak, perTarget };
  };
  const renderStats = () => {
    const { todayMin, weekMin, streak, perTarget } = computeStats();
    const goal = settings().goal;
    if (todayEl) todayEl.textContent = fmt(todayMin);
    if (weekEl) weekEl.textContent = fmt(weekMin);
    if (streakEl) streakEl.textContent = streak === 1 ? '1 day' : streak + ' days';
    if (goalText) goalText.textContent = `Daily goal · ${fmt(goal)}`;
    if (goalFill) goalFill.style.width = Math.min(100, Math.round(100 * todayMin / goal)) + '%';
    if (goalNote) goalNote.textContent = todayMin >= goal
      ? `Goal reached today (${fmt(todayMin)}).`
      : `${fmt(Math.max(0, goal - todayMin))} left today.`;
    if (targetsBox && targetsList) {
      const rows = [...perTarget.values()].sort((a, b) => b.minutes - a.minutes).slice(0, 6);
      targetsList.replaceChildren();
      targetsBox.hidden = rows.length === 0;
      for (const row of rows) {
        const li = document.createElement('li');
        const name = document.createElement('span'); name.textContent = row.label;
        const value = document.createElement('strong'); value.textContent = fmt(row.minutes);
        li.append(name, value);
        targetsList.append(li);
      }
    }
  };

  // ---------- targets ----------
  const short = (text, max = 60) => {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    return clean.length > max ? clean.slice(0, max - 1) + '…' : clean;
  };
  const totalsByTarget = () => {
    const map = new Map();
    const start = weekStart();
    for (const s of sessions()) {
      if (!s.targetKey || new Date(s.date + 'T12:00:00') < start) continue;
      map.set(s.targetKey, (map.get(s.targetKey) || 0) + Number(s.minutes));
    }
    return map;
  };
  const buildTargets = () => {
    if (!targetEl) return;
    const keep = targetEl.value;
    const totals = totalsByTarget();
    const suffix = key => totals.has(key) ? ` — ${fmt(totals.get(key))} this week` : '';
    targetEl.replaceChildren();
    const none = document.createElement('option');
    none.value = '';
    none.textContent = 'Nothing selected';
    targetEl.append(none);

    const groups = [];
    const studies = list('userStudies');
    const lessons = [];
    for (const study of studies) {
      if (!study || !Array.isArray(study.lessons)) continue;
      for (const lesson of study.lessons) {
        if (!lesson || !lesson.id) continue;
        const label = short(lesson.text || '', 48);
        const key = `lesson:${study.id}:${lesson.id}`;
        lessons.push({ value: key, text: `${short(study.title || 'Course', 26)} · ${label}${suffix(key)}` });
      }
    }
    if (lessons.length) groups.push(['Lessons', lessons.slice(0, 300)]);

    const tasks = list('userTasks').filter(t => t && (t.status === 'todo' || t.status === 'doing') && !t.archived);
    if (tasks.length) groups.push(['Tasks', tasks.slice(0, 200).map(t => {
      const key = `task:${t.id}`;
      return { value: key, text: `${short(t.title || 'Task', 60)}${suffix(key)}` };
    })]);

    const projects = list('userProjects').filter(p => p && p.id != null);
    if (projects.length) groups.push(['Projects', projects.slice(0, 100).map(p => {
      const key = `project:${p.id}`;
      return { value: key, text: `${short(p.title || 'Project', 60)}${suffix(key)}` };
    })]);

    for (const [label, rows] of groups) {
      const group = document.createElement('optgroup');
      group.label = label;
      for (const row of rows) {
        const option = document.createElement('option');
        option.value = row.value;
        option.textContent = row.text;
        group.append(option);
      }
      targetEl.append(group);
    }
    if (keep && [...targetEl.options].some(o => o.value === keep)) targetEl.value = keep;
    else if (active && active.targetKey) targetEl.value = active.targetKey;
  };
  const targetLabel = value => {
    if (!value) return '';
    const option = targetEl ? [...targetEl.options].find(o => o.value === value) : null;
    const text = option ? option.textContent : value;
    return short(text.replace(/ — .*$/, ''), 70);
  };

  // ---------- timer ----------
  const MIN = 60 * 1000;
  let phase = 'focus';       // focus | short | long
  let running = false;
  let endAt = 0;
  let remaining = DEFAULTS.minutes * MIN;
  let minutes = DEFAULTS.minutes;  // current focus length
  let active = null;               // the session in progress (for the record)
  let ticker = null;

  const phaseName = () => phase === 'focus' ? 'Focus' : phase === 'long' ? 'Long break' : 'Break';
  const paint = () => {
    const total = Math.max(0, Math.round(remaining / 1000));
    const mm = Math.floor(total / 60), ss = total % 60;
    display.textContent = `${mm}:${ss < 10 ? '0' : ''}${ss}`;
    if (phaseEl) phaseEl.textContent = phaseName();
    document.body.dataset.focusPhase = phase;
  };
  const setCycleNote = () => {
    if (!cycleEl) return;
    const s = settings();
    const done = s.doneInCycle;
    cycleEl.textContent = phase === 'focus'
      ? `Session ${done + 1} of ${s.longEvery} · long break after ${s.longEvery}`
      : `${phase === 'long' ? 'Long break' : 'Short break'} · back to focus when it ends`;
  };
  const setButton = () => {
    if (phase === 'focus') startBtn.textContent = running ? 'Pause' : (remaining < minutes * MIN ? 'Resume' : 'Start Session');
    else startBtn.textContent = running ? 'Pause break' : 'Resume break';
    startBtn.classList.toggle('pause', running);
  };
  const stopTicker = () => { if (ticker) { clearInterval(ticker); ticker = null; } };
  const persistActive = () => {
    if (phase === 'focus' && (running || remaining < minutes * MIN) && active) {
      writeJSON(ACTIVE, { ...active, minutes, endAt: running ? endAt : 0, remaining, phase });
    } else if (phase !== 'focus' && running) {
      writeJSON(ACTIVE, { phase, endAt, remaining, minutes });
    } else {
      try { localStorage.removeItem(ACTIVE); } catch { }
    }
  };

  const startTicker = () => {
    stopTicker();
    ticker = setInterval(() => {
      if (!running) return;
      remaining = Math.max(0, endAt - Date.now());
      paint();
      if (remaining <= 0) finish();
    }, 250);
  };
  const start = () => {
    if (running) { // pause
      remaining = Math.max(0, endAt - Date.now());
      running = false;
      stopTicker();
      paint(); setButton(); persistActive();
      return;
    }
    if (remaining <= 0) remaining = (phase === 'focus' ? minutes : phase === 'long' ? settings().longBreak : settings().shortBreak) * MIN;
    if (phase === 'focus' && !active) {
      active = { id: Date.now(), date: dayKey(new Date()), startedAt: new Date().toISOString(), targetKey: targetEl ? targetEl.value : '', label: targetLabel(targetEl ? targetEl.value : '') };
    }
    endAt = Date.now() + remaining;
    running = true;
    startTicker();
    paint(); setButton(); persistActive();
  };
  const finish = () => {
    stopTicker();
    running = false;
    remaining = 0;
    paint();
    if (phase === 'focus') {
      recordSession();
      const s = settings();
      const done = (s.doneInCycle + 1) % s.longEvery;
      saveSettings({ doneInCycle: done });
      const long = done === 0;
      phase = long ? 'long' : 'short';
      minutes = settings().minutes;
      remaining = (long ? s.longBreak : s.shortBreak) * MIN;
      active = null;
      paint(); setCycleNote(); setButton();
      start(); // the break begins on its own
      renderStats();
      return;
    }
    // a break ended: back to a focus session, waiting for the tap
    phase = 'focus';
    minutes = settings().minutes;
    remaining = minutes * MIN;
    active = null;
    paint(); setCycleNote(); setButton(); persistActive();
    if (cycleEl) cycleEl.textContent = 'Break finished · tap Start Session when you are ready';
  };
  const recordSession = () => {
    if (!active) return;
    const minutesDone = Math.max(1, Math.round(minutes));
    const rows = sessions();
    rows.push({
      id: active.id,
      date: active.date,
      startedAt: active.startedAt,
      endedAt: new Date().toISOString(),
      minutes: minutesDone,
      targetKey: active.targetKey || '',
      label: active.label || '',
      kind: active.targetKey ? active.targetKey.split(':')[0] : ''
    });
    writeJSON(SESSIONS, rows.slice(-4000));
  };
  const reset = () => {
    stopTicker();
    running = false;
    phase = 'focus';
    minutes = settings().minutes;
    remaining = minutes * MIN;
    active = null;
    try { localStorage.removeItem(ACTIVE); } catch { }
    paint(); setCycleNote(); setButton();
  };

  // ---------- chips ----------
  const paintChips = () => {
    if (!chips) return;
    for (const chip of chips.querySelectorAll('.focus-chip')) {
      const value = Number(chip.dataset.minutes);
      chip.classList.toggle('is-active', Number.isFinite(value) && value === settings().minutes);
    }
  };
  const chooseMinutes = value => {
    const m = clamp(Math.round(num(value, 25)), 1, 180);
    saveSettings({ minutes: m });
    if (!running && phase === 'focus') { minutes = m; remaining = m * MIN; paint(); setButton(); setCycleNote(); }
    paintChips();
    if (customBox) customBox.hidden = true;
  };
  if (chips) chips.addEventListener('click', event => {
    const chip = event.target.closest('.focus-chip');
    if (!chip) return;
    if (chip.id === 'focus-chip-custom') {
      if (customBox) { customBox.hidden = !customBox.hidden; if (!customBox.hidden && customInput) { customInput.value = settings().minutes; customInput.focus(); } }
      return;
    }
    chooseMinutes(chip.dataset.minutes);
  });
  if (customSave) customSave.addEventListener('click', () => chooseMinutes(customInput ? customInput.value : 25));
  if (customInput) customInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); chooseMinutes(customInput.value); } });

  // ---------- goal ----------
  if (goalEdit && goalBox) goalEdit.addEventListener('click', () => {
    goalBox.hidden = !goalBox.hidden;
    if (!goalBox.hidden && goalInput) { goalInput.value = settings().goal; goalInput.focus(); }
  });
  const saveGoal = () => {
    const value = clamp(Math.round(num(goalInput ? goalInput.value : 50, 50)), 5, 720);
    saveSettings({ goal: value });
    if (goalBox) goalBox.hidden = true;
    renderStats();
  };
  if (goalSave) goalSave.addEventListener('click', saveGoal);
  if (goalInput) goalInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); saveGoal(); } });

  startBtn.addEventListener('click', start);
  if (resetBtn) resetBtn.addEventListener('click', reset);
  if (targetEl) targetEl.addEventListener('change', () => { if (active) { active.targetKey = targetEl.value; active.label = targetLabel(targetEl.value); persistActive(); } });

  // ---------- boot ----------
  const restore = () => {
    const saved = readJSON(ACTIVE, null);
    if (!saved || typeof saved !== 'object') return false;
    const s = settings();
    minutes = clamp(num(saved.minutes, s.minutes), 1, 180);
    if (saved.phase && saved.phase !== 'focus') {
      phase = saved.phase === 'long' ? 'long' : 'short';
      remaining = Math.max(0, Number(saved.remaining) || 0);
      if (Number(saved.endAt) > Date.now()) { endAt = Number(saved.endAt); remaining = endAt - Date.now(); running = true; startTicker(); }
      else remaining = 0;
      paint(); setCycleNote(); setButton();
      return true;
    }
    phase = 'focus';
    active = { id: saved.id || Date.now(), date: saved.date || dayKey(new Date()), startedAt: saved.startedAt || new Date().toISOString(), targetKey: saved.targetKey || '', label: saved.label || '' };
    if (Number(saved.endAt) > Date.now()) {
      endAt = Number(saved.endAt); remaining = endAt - Date.now(); running = true; startTicker();
    } else {
      remaining = Math.max(0, Number(saved.remaining) || 0);
      if (!remaining) { active = null; return false; }
    }
    paint(); setCycleNote(); setButton();
    return true;
  };

  const boot = () => {
    minutes = settings().minutes;
    remaining = minutes * MIN;
    paint(); paintChips(); setCycleNote(); setButton();
    buildTargets();
    renderStats();
    restore();
    if (active && targetEl && active.targetKey) targetEl.value = active.targetKey;
  };
  boot();

  document.addEventListener('tab:changed', event => {
    if (event.detail && event.detail.tabId === 'focus') { buildTargets(); renderStats(); }
  });
  window.addEventListener('online', () => { /* nothing to sync: sessions are local */ });
})();
