/* ============================================================
   dashboard.js — Life OS Pro
   Renders: XP, Stats, Tasks, Habits, Overview, Alerts,
            Weekly Performance, AI Coaching, Budget, Chart
   ============================================================ */

let _dashChart = null; // singleton chart instance

function openDashboardTaskForm() {
    openTab('planning');
    Planner.addTask();
}

// The planner's manual tasks have no due date. Dated calendar tasks and actual
// completions contribute to a date window; open undated tasks stay in backlog.
function dashboardTaskWindow(tasks, events, dates) {
    const dateKeys = new Map(dates.map(d => [LifeSummary.day(d), d]));
    const legacyDates = new Map(dates.map(d => [d.toLocaleDateString(), LifeSummary.day(d)]));
    const scheduled = new Map(events.filter(e => e?.id != null && typeof e.start === 'string')
        .map(e => [String(e.id), e.start.slice(0,10)]));
    const schedule = t => t.calendarId == null ? undefined : scheduled.get(String(t.calendarId));
    const completed = t => t.status === 'done' && (dateKeys.has(t.completedAt) || legacyDates.has(t.completedAt) || (!t.archived && dateKeys.has(schedule(t))));
    const done = tasks.filter(completed);
    const pending = tasks.filter(t => !t.archived && t.status !== 'done' && dateKeys.has(schedule(t)));
    const backlog = tasks.filter(t => !t.archived && t.status !== 'done' && !schedule(t));
    const total = done.length + pending.length;
    return {done, pending, backlog, total, progress: total ? Math.round(100 * done.length / total) : 0};
}


// ─────────────────────────────────────────────────────────────
// MAIN ENTRY POINT
// ─────────────────────────────────────────────────────────────
async function renderDashboard() {
    await Storage.ready;

    /* ── 1. Load all data from indexedDB ── */
    const focusData    = Storage.get('lifeData', []);
    const projects     = Storage.get('userProjects', []);
    const docs         = Storage.get('userDocs', []);
    const habits       = Storage.get('userHabits', []);
    const goals        = Storage.get('os_goals_v1', []);
    const journal      = Storage.get('os_journal', []);
    const plannerTasks = Storage.get('userTasks', []);
    const studies      = Storage.get('userStudies', []);
    const xpData       = Storage.get('os_xp', { xp: 0, level: 1 });
    const rpgData      = Storage.get('planner_rpg', { xp: 0, level: 1, streak: 0 });
    const finDB        = Storage.get('os_finance_v3', { years: {} });
    const healthData   = Storage.get('userHealth', { weight: 0, water: 0, sleep: 0 });

    /* ── 2. Finance calculations ── */
    const now = new Date();
    const currentYear = now.getFullYear();
    const yearData     = finDB.years?.[currentYear] || { months: {} };
    let yearlySpent    = 0;
    let totalIncome    = 0;
    let hasIncome = false, hasExpenses = false;
    const monthData = LifeSummary.finance();
    const monthlyBudget = Object.fromEntries(monthData.categories.map(c=>[c.name,{budget:c.budget,spent:c.spent}]));
    Object.values(yearData.months || {}).forEach(m => {
        (Array.isArray(m?.transactions)?m.transactions:[]).forEach(t => { if(Number.isFinite(t?.amount)) { yearlySpent += t.amount; hasExpenses = true; } });
        if(Number.isFinite(m?.salary) && m.salary !== 0) { totalIncome += m.salary; hasIncome = true; }
    });

    const financePresent = hasIncome || hasExpenses;
    const balance = financePresent ? totalIncome - yearlySpent : null;
    const savingsRate = totalIncome > 0
        ? Math.max(0, Math.round(((totalIncome - yearlySpent) / totalIncome) * 100))
        : null;

    /* ── 3. Tasks ── */
    const calendarTasks = LifeSummary.list('os_calendar_events');
    const validTasks = Array.isArray(plannerTasks) ? plannerTasks.filter(t => t && typeof t === 'object') : [];
    const weekDates = LifeSummary.days(now);
    const dayTasks = dashboardTaskWindow(validTasks, calendarTasks, [now]);
    const weekTasks = dashboardTaskWindow(validTasks, calendarTasks, weekDates);
    const taskProgress = dayTasks.progress;
    const doneTasks = dayTasks.done;

    /* ── 4. Habits ── */
    const doneHabits  = habits.filter(h => h.completed).length;
    const totalHabits = habits.length;
    const habitRate   = totalHabits > 0 ? Math.round((doneHabits / totalHabits) * 100) : 0;

    /* ── 5. Goals ── */
    const activeGoals = goals.filter(g => (g.progress || 0) < 100);
    const avgGoalProg = goals.length > 0
        ? Math.round(goals.reduce((s, g) => s + (g.progress || 0), 0) / goals.length)
        : 0;

    /* ── 6. Focus / Time ── */
    const weeklyTime = LifeSummary.time(now);
    const weeklyHours = weeklyTime.hours;
    const streak          = rpgData.streak || focusData.length;

    /* ── 7. XP ── */
    // Aggregate XP from all sections
    const habitsXP  = parseInt(localStorage.getItem('userXP')) || 0;
    const financeXP = (_parse('finance_xp') || {}).xp || 0;
    const plannerXP = parseInt(localStorage.getItem('planner_xp')) || 0;
    const plannerRpgXP = rpgData.xp || 0;
    const journalXP = (_parse('journal_xp') || _parse('os_journal_xp') || {}).xp || 0;
    const projectXP = (_parse('project_xp') || {}).xp || 0;
    
    const xpNumber = v => {
        const parsed = typeof v === 'number' || typeof v === 'string' ? Number(v) : 0;
        return Number.isFinite(parsed) ? parsed : 0;
    };
    const xpLevel = Math.max(1, Math.floor(xpNumber(xpData?.level)));
    const totalXP = Math.max(0, [xpData?.xp, habitsXP, financeXP, plannerXP, plannerRpgXP, journalXP, projectXP]
        .reduce((sum,value)=>sum+xpNumber(value),0));
    const xpNeeded  = 500 + (xpLevel * 250);
    const xpPercent = Math.min((totalXP / xpNeeded) * 100, 100);

    /* ── 8. Docs ── */
    const expired  = docs.filter(d => d.expiryDate && new Date(d.expiryDate) < now);
    const soonDocs = docs.filter(d => {
        if (!d.expiryDate) return false;
        const diff = (new Date(d.expiryDate) - now) / 86400000;
        return diff >= 0 && diff <= 30;
    });

    /* ── 9. Weekly performance scores (0-100) ── */
    const scores = {
        tasks:   weekTasks.progress,
        habits:  habitRate,
        goals:   avgGoalProg,
        finance: savingsRate === null ? null : Math.min(100, savingsRate * 2),
        focus:   Math.min(100, Math.round((weeklyHours / 20) * 100))
    };
    const overallScore = Math.round((
        (scores.tasks   * 0.25) +
        (scores.habits  * 0.20) +
        (scores.goals   * 0.20) +
        ((scores.finance ?? 0) * 0.15) +
        (scores.focus   * 0.20)
    ) / (scores.finance === null ? 0.85 : 1));

    /* ════ RENDER ════ */
    _renderHeader(streak);
    _renderXPBar(xpLevel, totalXP, xpNeeded, xpPercent);
    _renderAlerts(expired, soonDocs);
    _renderTopStats(streak, balance, financePresent ? yearlySpent : null, projects.filter(p => !p.completed).length);
    _renderMiniCards(taskProgress, doneTasks.length, dayTasks.total, weeklyHours, activeGoals.length);
    _renderOverviewCircle(taskProgress);
    _renderOverviewList({ goals: activeGoals.length, habits: `${doneHabits}/${totalHabits}`, courses: studies.length, journal: journal.length, avgGoalProg });
    _renderTaskList(dayTasks);
    _renderHabits(habits, habitRate);
    _renderBudgetSummary(monthlyBudget, monthData.present);
    _renderWeeklyPerformance(scores, overallScore, weeklyHours, weekDates, weekTasks.total);
    _renderFocusChart(weeklyTime.rows);
    _renderAICoaching({ taskProgress, habitRate, avgGoalProg, savingsRate, weeklyHours, streak, overallScore, balance, hasIncome, doneTasks: doneTasks.length, activeTasks: dayTasks.total, expired, soonDocs, activeGoals, goals, healthData, plannerTasks, studies, totalHabits });
}


// ─────────────────────────────────────────────────────────────
// HEADER
// ─────────────────────────────────────────────────────────────
function _renderHeader(streak) {
    const dateEl   = document.getElementById('dash-today-date');
    const streakEl = document.getElementById('streak-header');
    const clockEl  = document.getElementById('dash-clock');

    const now = new Date();
    if (dateEl)   dateEl.textContent = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    if (streakEl) streakEl.textContent = `${streak}-day`;

    if (clockEl) {
        const tick = () => {
            clockEl.textContent = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        };
        tick();
        if (!window._dashClockInterval) window._dashClockInterval = setInterval(tick, 1000);
    }
}


// ─────────────────────────────────────────────────────────────
// XP BAR
// ─────────────────────────────────────────────────────────────
function _renderXPBar(level, xp, needed, percent) {
    const fill   = document.querySelector('.xp-fill');
    const header = document.querySelector('.xp-header');
    if (fill)   fill.style.width = percent + '%';
    if (header) header.innerHTML = `
        <span><i class="fa-solid fa-star" style="color:var(--accent-orange);"></i> Level ${level}</span>
        <span style="color:var(--text-dim);">${xp} / ${needed} XP to next level</span>
        <strong>${xp} XP Total</strong>
    `;
}


// ─────────────────────────────────────────────────────────────
// ALERTS
// ─────────────────────────────────────────────────────────────
function _renderAlerts(expired, soon) {
    const box = document.getElementById('dashboard-alerts');
    if (!box) return;
    box.innerHTML = '';
    if (expired.length) box.innerHTML += `
        <div class="dash-alert dash-alert--danger">
            <i class="fa-solid fa-circle-xmark"></i>
            <div><strong>⛔ ${expired.length} Document(s) Expired!</strong>
            <div class="dash-alert__sub">${expired.map(d => d.name).join(' · ')}</div></div>
        </div>`;
    if (soon.length) box.innerHTML += `
        <div class="dash-alert dash-alert--warning">
            <i class="fa-solid fa-triangle-exclamation"></i>
            <div><strong>⚠️ ${soon.length} Document(s) Expiring Within 30 Days</strong>
            <div class="dash-alert__sub">${soon.map(d => d.name).join(' · ')}</div></div>
        </div>`;
}


// ─────────────────────────────────────────────────────────────
// TOP STATS
// ─────────────────────────────────────────────────────────────
function _renderTopStats(streak, balance, spent, activeProjects) {
    _setText('streak',        `${streak} Days`);
    _setText('dash-balance',  balance === null ? 'No data' : `${balance.toLocaleString()} AED`);
    _setText('dash-spent',    spent === null ? 'No data' : `${spent.toLocaleString()} AED`);
    _setText('dash-projects', activeProjects);
}


// ─────────────────────────────────────────────────────────────
// MINI CARDS
// ─────────────────────────────────────────────────────────────
function _renderMiniCards(progress, done, total, hours, goals) {
    _setText('dg-progress', `${progress}%`);
    _setText('dg-tasks',    `${done}/${total}`);
    _setText('dg-hours',    `${hours.toFixed(1)}h`);
    _setText('dg-goals',    goals);
}


// ─────────────────────────────────────────────────────────────
// PROGRESS CIRCLE
// ─────────────────────────────────────────────────────────────
function _renderOverviewCircle(percent) {
    const circle = document.querySelector('.progress-circle');
    const pct    = document.getElementById('circle-pct');
    if (circle) circle.style.background = `conic-gradient(#38bdf8 ${percent * 3.6}deg, #1e293b 0deg)`;
    if (pct)    pct.textContent = `${percent}%`;
}


// ─────────────────────────────────────────────────────────────
// OVERVIEW LIST
// ─────────────────────────────────────────────────────────────
function _renderOverviewList({ goals, habits, courses, journal, avgGoalProg }) {
    const list = document.querySelector('.overview-list');
    if (!list) return;
    list.innerHTML = [
        { icon: 'fa-bullseye',       color: '#f59e0b', label: 'Active Goals',     val: goals },
        { icon: 'fa-repeat',         color: '#10b981', label: 'Habits Today',     val: habits },
        { icon: 'fa-graduation-cap', color: '#8b5cf6', label: 'Courses',          val: courses },
        { icon: 'fa-book',           color: '#38bdf8', label: 'Journal Entries',  val: journal },
        { icon: 'fa-chart-line',     color: 'var(--accent)', label: 'Avg Goal Progress', val: `${avgGoalProg}%` }
    ].map(r => `
        <div class="overview-item">
            <i class="fa-solid ${r.icon}" style="color:${r.color}; width:16px; text-align:center;"></i>
            <span>${r.label}</span>
            <strong style="margin-left:auto; color:${r.color};">${r.val}</strong>
        </div>`).join('');
}


// ─────────────────────────────────────────────────────────────
// TASK LIST
// ─────────────────────────────────────────────────────────────
function _renderTaskList(day) {
    _setText('dash-today-task-summary', `${day.done.length} of ${day.total} complete · ${day.progress}%`);
    const details = document.getElementById('dash-task-backlog');
    details.hidden = !day.backlog.length;
    details.querySelector('summary').textContent = `Open backlog (${day.backlog.length}, no date)`;
    _renderDashboardTaskRows(document.getElementById('dash-task-list'), [...day.pending, ...day.done], 'No scheduled tasks or completions today.');
    _renderDashboardTaskRows(document.getElementById('dash-backlog-list'), day.backlog, '');
}

function _renderDashboardTaskRows(el, tasks, empty) {
    if (!el) return;
    if (!tasks.length) {
        el.innerHTML = `<p style="color:#94a3b8; text-align:center; padding:20px 0;">${empty}</p>`;
        return;
    }
    const pColor = { High: '#ef4444', Medium: '#f59e0b', Low: '#64748b' };
    el.innerHTML = tasks.slice(0, 6).map(t => `
        <div class="dash-task-row">
            <i class="fa-solid ${t.status === 'done' ? 'fa-square-check' : 'fa-square'}"
               style="color:${t.status === 'done' ? '#10b981' : '#4b5563'}; font-size:14px; flex-shrink:0;"></i>
            <span style="${t.status === 'done' ? 'text-decoration:line-through; color:#64748b;' : 'color:white;'} font-size:13px; flex:1;">${String(t.title ?? '').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</span>
            ${t.priority ? `<span class="dash-task-tag" style="background:${pColor[t.priority] || '#334155'}22; color:${pColor[t.priority] || '#94a3b8'};">${Object.hasOwn(pColor,t.priority) ? t.priority : 'Other'}</span>` : ''}
        </div>`).join('');
    if (tasks.length > 6)
        el.innerHTML += `<p style="text-align:center; color:#94a3b8; font-size:11px; margin-top:8px;">+${tasks.length - 6} more in Daily Planning</p>`;
}


// ─────────────────────────────────────────────────────────────
// HABITS
// ─────────────────────────────────────────────────────────────
function _renderHabits(habits, rate) {
    const list  = document.querySelector('.routine-list');
    const pctEl = document.getElementById('habits-percent');
    if (pctEl) pctEl.textContent = `${rate}%`;
    if (!list) return;
    if (!habits.length) {
        list.innerHTML = `<p style="color:#94a3b8; font-size:12px; text-align:center;">No habits tracked yet.</p>`;
        return;
    }
    list.innerHTML = habits.map(h => `
        <div class="routine-item">
            <i class="fa-solid ${h.completed ? 'fa-circle-check' : 'fa-circle'}"
               style="color:${h.completed ? '#10b981' : '#334155'};"></i>
            <span class="name" style="${h.completed ? 'text-decoration:line-through; color:#64748b;' : ''}">${h.name}</span>
            <span class="streak">🔥 ${h.history?.length || 0}</span>
        </div>`).join('');
}


// ─────────────────────────────────────────────────────────────
// BUDGET SUMMARY
// ─────────────────────────────────────────────────────────────
function _renderBudgetSummary(monthlyBudget, hasData) {
    const el = document.getElementById('dash-budget-summary');
    if (!el) return;
    const entries = Object.entries(monthlyBudget);
    if (!entries.length || !hasData) {
        el.innerHTML = `<p style="color:#94a3b8; font-size:12px;">No finance data yet. Add your salary in Financial section.</p>`;
        return;
    }
    el.innerHTML = entries.map(([cat, { budget, spent }]) => {
        const pct   = budget > 0 ? Math.max(0,Math.min(100,Math.round((spent / budget) * 100))) : (spent>0?100:0);
        const color = pct >= 100 ? '#ef4444' : pct >= 80 ? '#f59e0b' : '#10b981';
        return `
        <div style="margin-bottom:10px;">
            <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
                <span style="color:#94a3b8;">${cat}</span>
                <span style="color:${color};">${spent.toLocaleString()} / ${budget.toLocaleString()} AED</span>
            </div>
            <div style="background:#1e293b; height:5px; border-radius:10px; overflow:hidden;">
                <div style="width:${pct}%; background:${color}; height:100%; transition:width 0.8s;"></div>
            </div>
        </div>`;
    }).join('');
}


// ─────────────────────────────────────────────────────────────
// WEEKLY PERFORMANCE
// ─────────────────────────────────────────────────────────────
function _renderWeeklyPerformance(scores, overallScore, weeklyHours, dates, weeklyTaskTotal) {
    const weekEl = document.getElementById('week-label');
    const fmt = date => date.toLocaleDateString('en-GB', {day:'numeric', month:'short'});
    if (weekEl) weekEl.textContent = `${fmt(dates[0])} to ${fmt(dates[dates.length-1])}`;

    const bars = [
        { id: 'pw-tasks',   barId: 'pw-tasks-bar',   val: weeklyTaskTotal ? `${scores.tasks}%` : 'No tasks',          pct: scores.tasks },
        { id: 'pw-habits',  barId: 'pw-habits-bar',  val: `${scores.habits}%`,         pct: scores.habits },
        { id: 'pw-goals',   barId: 'pw-goals-bar',   val: `${scores.goals}%`,          pct: scores.goals },
        { id: 'pw-finance', barId: 'pw-finance-bar', val: scores.finance === null ? 'No data' : `${scores.finance}%`, pct: scores.finance ?? 0 },
        { id: 'pw-focus',   barId: 'pw-focus-bar',   val: `${weeklyHours.toFixed(1)}h`, pct: scores.focus }
    ];

    bars.forEach(b => {
        _setText(b.id, b.val);
        const bar = document.getElementById(b.barId);
        if (bar) setTimeout(() => bar.style.width = `${b.pct}%`, 80);
    });

    _setText('pw-overall-val', `${overallScore}%`);
    const oBar   = document.getElementById('pw-overall-bar');
    const oLabel = document.getElementById('pw-overall-label');
    if (oBar)   setTimeout(() => oBar.style.width = `${overallScore}%`, 80);
    if (oLabel) { const { text, color } = _scoreGrade(overallScore); oLabel.textContent = text; oLabel.style.color = color; }
}


// ─────────────────────────────────────────────────────────────
// FOCUS CHART
// ─────────────────────────────────────────────────────────────
function _renderFocusChart(data) {
    const ctx = document.getElementById('mainChart');
    if (!ctx || typeof Chart === 'undefined') return;
    if (_dashChart) { _dashChart.destroy(); _dashChart = null; }

    const safe = data;

    _dashChart = new Chart(ctx.getContext('2d'), {
        type: 'line',
        data: {
            labels:safe.map(d=>d.date.slice(5)), 
            datasets: [{
                label:"Hours logged", data:safe.map(d=>Number(d.hours.toFixed(2))),
                borderColor: '#38bdf8',
                backgroundColor: 'rgba(56,189,248,0.08)',
                fill: true, tension: 0.4,
                pointBackgroundColor: '#38bdf8',
                pointRadius: 4, pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y:{beginAtZero:true,grid:{color:'#1e293b'},ticks:{color:'#94a3b8'}},
                x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
            }
        }
    });
}


// ─────────────────────────────────────────────────────────────
// AI COACHING
// ─────────────────────────────────────────────────────────────
function _renderAICoaching(d) {
    const feed        = document.getElementById('ai-coaching-feed');
    const scoreEl     = document.getElementById('ai-score-num');
    const priorityEl  = document.getElementById('ai-priority-action');
    const priorityTxt = document.getElementById('ai-priority-text');
    if (!feed) return;

    // Score badge colour
    if (scoreEl) {
        scoreEl.textContent = d.overallScore;
        scoreEl.style.color = _scoreGrade(d.overallScore).color;
    }

    // ── Build coaching messages ──
    const msgs = [];

    // Tasks
    if (d.activeTasks === 0)
        msgs.push({ t: 'info',    i: '📋', m: "No dated tasks or completions today. Check the open backlog or add a task." });
    else if (d.taskProgress === 100)
        msgs.push({ t: 'success', i: '🏆', m: `All ${d.doneTasks} tasks done! Exceptional execution. Plan tomorrow now.` });
    else if (d.taskProgress >= 70)
        msgs.push({ t: 'success', i: '✅', m: `${d.taskProgress}% tasks done — strong work. Push through the remaining ${d.activeTasks - d.doneTasks}.` });
    else if (d.taskProgress < 30 && d.activeTasks > 0)
        msgs.push({ t: 'warning', i: '⚠️', m: `Only ${d.taskProgress}% of tasks done. Pick your #1 priority task and start it now.` });

    // Habits
    if (d.totalHabits === 0)
        msgs.push({ t: 'info',    i: '🔁', m: "No habits set. Add 3 keystone habits to build your daily system." });
    else if (d.habitRate === 100)
        msgs.push({ t: 'success', i: '💪', m: "All habits completed! Consistency like this compounds massively over time." });
    else if (d.habitRate < 50)
        msgs.push({ t: 'warning', i: '🔁', m: `Habits at ${d.habitRate}%. Which ones can you still do in the next hour?` });

    // Streak
    if (d.streak >= 14)
        msgs.push({ t: 'success', i: '🔥', m: `${d.streak}-day streak! You're building world-class consistency. Protect it today.` });
    else if (d.streak >= 5)
        msgs.push({ t: 'info',    i: '🔥', m: `${d.streak}-day streak. Don't break the chain.` });
    else if (d.streak === 0)
        msgs.push({ t: 'warning', i: '📅', m: "No active streak. Log one focus session today to start your chain." });

    // Goals
    if (d.goals.length === 0)
        msgs.push({ t: 'info',    i: '🎯', m: "No goals defined. Set at least one 90-day goal to give your work direction." });
    else if (d.avgGoalProg >= 75)
        msgs.push({ t: 'success', i: '🚀', m: `Goal progress at ${d.avgGoalProg}% avg — finish line is near! Schedule the last 25%.` });
    else if (d.avgGoalProg < 20)
        msgs.push({ t: 'warning', i: '🎯', m: `Goals only at ${d.avgGoalProg}% avg. Do one action on your most important goal today.` });

    // Finance
    if (d.hasIncome && d.balance < 0)
        msgs.push({ t: 'danger',  i: '💸', m: `Spending exceeds income by ${Math.abs(d.balance).toLocaleString()} AED. Review budget categories immediately.` });
    else if (d.savingsRate >= 30)
        msgs.push({ t: 'success', i: '💰', m: `${d.savingsRate}% savings rate — excellent. Consider allocating surplus to investments.` });
    else if (d.savingsRate !== null && d.savingsRate < 10 && d.savingsRate >= 0)
        msgs.push({ t: 'warning', i: '💰', m: `Savings rate at ${d.savingsRate}%. Target 20%+ by cutting non-essential spending.` });

    // Focus
    if (d.weeklyHours === 0)
        msgs.push({ t: 'info',    i: '⏱', m: "No time logged in the last 7 days. Use Time Tracker to record a session." });
    else if (d.weeklyHours < 10)
        msgs.push({ t: 'warning', i: '⏱', m: `${d.weeklyHours.toFixed(1)}h focus this week. Target 20h for peak performance.` });
    else if (d.weeklyHours >= 20)
        msgs.push({ t: 'success', i: '⏱', m: `${d.weeklyHours.toFixed(1)}h focus this week — outstanding. Schedule recovery time too.` });

    // Docs
    if (d.expired.length > 0)
        msgs.push({ t: 'danger',  i: '📄', m: `${d.expired.length} document(s) expired: ${d.expired.map(x => x.name).join(', ')}. Renew immediately.` });
    if (d.soonDocs.length > 0)
        msgs.push({ t: 'warning', i: '📄', m: `${d.soonDocs.length} document(s) expiring soon. Prepare renewals in Document Vault.` });

    // Studies
    if (d.studies.length > 0) {
        const totalL = d.studies.reduce((s, st) => s + (st.lessons?.length || 0), 0);
        const doneL  = d.studies.reduce((s, st) => s + (st.lessons?.filter(l => l.done).length || 0), 0);
        const sr     = totalL > 0 ? Math.round((doneL / totalL) * 100) : 0;
        if (sr < 30)
            msgs.push({ t: 'info',    i: '📚', m: `Study progress at ${sr}%. Open one course today and complete at least one lesson.` });
        else if (sr >= 80)
            msgs.push({ t: 'success', i: '📚', m: `${sr}% of lessons completed. Close to finishing — keep the momentum!` });
    }

    // Fallback
    if (msgs.length === 0)
        msgs.push({ t: 'info', i: '🧠', m: "Start logging your activity to unlock personalised coaching insights." });

    // ── Render ──
    const C = { success: '#10b981', warning: '#f59e0b', danger: '#ef4444', info: '#38bdf8' };
    const B = { success: 'rgba(16,185,129,0.07)', warning: 'rgba(245,158,11,0.07)', danger: 'rgba(239,68,68,0.07)', info: 'rgba(56,189,248,0.07)' };

    feed.innerHTML = msgs.slice(0, 6).map(m => `
        <div class="ai-msg" style="border-left-color:${C[m.t]}; background:${B[m.t]};">
            <span class="ai-msg__icon">${m.i}</span>
            <span class="ai-msg__text">${m.m}</span>
        </div>`).join('');

    // Priority action (highest severity)
    const top = msgs.find(m => m.t === 'danger') || msgs.find(m => m.t === 'warning');
    if (top && priorityEl && priorityTxt) {
        priorityTxt.textContent  = top.m;
        priorityEl.style.display = 'flex';
        priorityEl.style.borderColor = C[top.t];
        priorityEl.style.color       = C[top.t];
    } else if (priorityEl) {
        priorityEl.style.display = 'none';
    }

    AiCoach.updateDashboardSummary(Object.assign({}, d, {
        prompt: localStorage.getItem('aiCoachPrompt') || ''
    }));
}


// ─────────────────────────────────────────────────────────────
// AI COACH LM STUDIO INTEGRATION
// ─────────────────────────────────────────────────────────────
const AiCoach = {
    endpoint: localStorage.getItem('aiCoachEndpoint') || 'http://192.168.112.1:1234',
    model:    localStorage.getItem('aiCoachModel') || 'qwen-3.5-9b',
    summary:  {},

    apiUrl() {
        let url = this.endpoint.replace(/\/$/, '');
        return `${url}/v1/chat/completions`;
    },

    updateDashboardSummary(data) {
        this.summary = data;
        const promptEl = document.getElementById('ai-coach-prompt');
        if (promptEl && !promptEl.value) {
            promptEl.value = data.prompt || '';
        }
    },

    setStatus(message, isError = false) {
        const status = document.getElementById('ai-coach-status');
        if (!status) return;
        status.textContent = message;
        status.style.color = isError ? '#f87171' : 'var(--text-dim)';
    },

    showResponse(text) {
        const response = document.getElementById('ai-coach-response');
        if (!response) return;
        response.textContent = text;
        response.style.display = text ? 'block' : 'none';
    },

    clearPrompt() {
        const promptEl = document.getElementById('ai-coach-prompt');
        if (promptEl) promptEl.value = '';
        localStorage.removeItem('aiCoachPrompt');
        this.showResponse('');
        this.setStatus('Prompt cleared. Enter a new question or daily summary.');
    },

    async submitPrompt() {
        const promptEl = document.getElementById('ai-coach-prompt');
        if (!promptEl) return;
        const prompt = promptEl.value.trim();
        if (!prompt) {
            this.setStatus('Please enter your daily note or question for the AI Coach.', true);
            return;
        }

        localStorage.setItem('aiCoachPrompt', prompt);
        this.setStatus('Sending your prompt to LM Studio...');
        this.showResponse('');

        const payload = {
            model: this.model,
            messages: [
                {
                    role: 'system',
                    content: 'You are an AI coach that helps the user reflect on their daily activity, suggest improvements, answer questions, and provide emotional support based on their notes.'
                },
                {
                    role: 'user',
                    content: this.buildUserMessage(prompt)
                }
            ],
            temperature: 0.8,
            max_tokens: 400
        };

        try {
            const response = await fetch(this.apiUrl(), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`LM Studio error ${response.status}: ${errorText}`);
            }
            const data = await response.json();
            const message = this.extractMessage(data);
            this.showResponse(message);
            this.setStatus('AI Coach answer received.');
        } catch (err) {
            console.error('AI Coach fetch failed', err);
            this.setStatus('Unable to reach LM Studio. Check the endpoint and CORS settings.', true);
            this.showResponse(err.message || 'Unknown error');
        }
    },

    buildUserMessage(prompt) {
        const summary = this.summary || {};
        const parts = [];
        parts.push('Daily note / question:');
        parts.push(prompt);
        parts.push('\n---\nCurrent dashboard summary:\n');
        if (summary.taskProgress != null) parts.push(`Task progress: ${summary.taskProgress}%`);
        if (summary.habitRate != null) parts.push(`Habit completion: ${summary.habitRate}%`);
        if (summary.avgGoalProg != null) parts.push(`Goal progress: ${summary.avgGoalProg}%`);
        if (summary.weeklyHours != null) parts.push(`Hours logged in the last 7 days: ${summary.weeklyHours}`);
        if (summary.balance != null) parts.push(`Finance balance: ${summary.balance}`);
        if (summary.overallScore != null) parts.push(`Overall OS score: ${summary.overallScore}`);
        parts.push('\nPlease provide tailored suggestions, answers, or advice in a supportive coaching tone.');
        return parts.join('\n');
    },

    extractMessage(data) {
        if (!data) return 'No response from model.';
        if (data.choices?.[0]?.message?.content) return data.choices[0].message.content.trim();
        if (data.choices?.[0]?.text) return data.choices[0].text.trim();
        return JSON.stringify(data, null, 2);
    }
};


// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────
function _parse(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

function _setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
}

function _scoreGrade(score) {
    if (score >= 85) return { text: '🏆 Elite — World-class execution!',       color: '#10b981' };
    if (score >= 70) return { text: '🚀 High Performer — Stay consistent.',    color: '#3b82f6' };
    if (score >= 50) return { text: '📈 Building Momentum — Push harder.',     color: '#f59e0b' };
    if (score >= 30) return { text: '⚠️ Needs Focus — Pick one area today.',   color: '#f97316' };
    return              { text: '🔴 Low Activity — Start with one task now.',   color: '#ef4444' };
}


// ─────────────────────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => renderDashboard());
