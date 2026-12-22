'use strict';
(() => {
  const host = document.getElementById('weekly-review');
  if (!host) return;
  const categories = new Map([['study', 'Study'], ['business', 'Business'], ['oil', 'Oil & Gas'], ['personal', 'Personal'], ['other', 'Other']]);
  const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
  const dateFormatFull = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const dayKey = d => [String(d.getFullYear()).padStart(4, '0'), String(d.getMonth()+1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  const parseDay = value => {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const parsed = new Date(`${value}T12:00:00`);
    return !Number.isNaN(+parsed) && dayKey(parsed) === value ? parsed : null;
  };
  const range = (today, from, to) => {
    const shifted = offset => new Date(today.getFullYear(), today.getMonth(), today.getDate()+offset, 12);
    const first = shifted(from), last = shifted(to);
    const format = first.getFullYear() === last.getFullYear() ? dateFormat : dateFormatFull;
    return { first: dayKey(first), last: dayKey(last), label:`${format.format(first)} to ${format.format(last)}`, fullLabel:`${dateFormatFull.format(first)} to ${dateFormatFull.format(last)}` };
  };
  const text = (s, fallback) => typeof s === 'string' && s.trim() ? s.trim() : fallback;
  function readList(key) {
    try { const result = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(result) ? result : []; }
    catch { return []; }
  }
  function readRecords() {
    const times = readList('timeLogs').flatMap(row => {
      if (!row || !parseDay(row.date) || !Number.isInteger(row.duration) || row.duration < 1 || row.duration > 1440) return [];
      return [{ day:row.date, value:row.duration, name:categories.has(row.category) ? row.category : 'other', description:text(row.type, 'Time log') }];
    });
    const habits = readList('userHabits').flatMap(row => {
      if (!row || !Array.isArray(row.history)) return [];
      const dates = [...new Set(row.history.filter(d => parseDay(d)))];
      return [{ name:text(row.name, 'Habit'), records:dates.map(day => ({ day, value:1, description:'Checked in' })) }];
    });
    return { times, habits };
  }
  const formatCount = (n, kind) => kind === 'habit' ? `${n} ${n === 1 ? 'day' : 'days'}` : n >= 60 ? `${Math.floor(n/60)}h${n%60 ? ' '+n%60+'m' : ''}` : `${n}m`;
  const sum = records => records.reduce((n, row) => n+row.value, 0);
  const within = (records, period) => records.filter(row => row.day >= period.first && row.day <= period.last).sort((a,b) => a.day.localeCompare(b.day));
  const el = (tag, klass, content) => { const node=document.createElement(tag); if(klass) node.className=klass; if(content!==undefined) node.textContent=content; return node; };
  const plural = (n, singular, many) => n === 1 ? singular : many;
  function render() {
    if (host.querySelector('dialog[open]')) return;
    const now = new Date();
    const periods = [range(now, -7, -1), range(now, -14, -8)];
    const { times, habits } = readRecords();
    const timePeriods = periods.map(period => within(times, period));
    const timeGroups = [...categories].map(([id,name]) => ({ name, records:times.filter(item => item.name===id) }));
    const hasTime = timePeriods.some(records => records.length);
    const hasHabits = habits.some(row => periods.some(period => within(row.records,period).length));
    const title = el('h2','weekly-title','Weekly Review'); title.id='weekly-review-title';
    const dateRow = el('div','weekly-dates');
    periods.forEach((period,i) => {
      const block=el('div'); const full=el('div','weekly-date',period.label);full.setAttribute('aria-label',period.fullLabel);
      block.append(el('div','weekly-period',i ? 'Previous 7 days' : 'Last 7 days'), full);dateRow.append(block);
    });
    host.replaceChildren(el('div','weekly-badge','ON-DEVICE'), title, el('p','weekly-subtitle','Compare the last 7 complete days with the 7 before.'), dateRow);
    if (!hasTime && !hasHabits) {
      const empty=el('div','weekly-empty');
      empty.append(el('h3','','Not enough data yet'),el('p','','Log time or check in a habit to see a comparison. Days without a record do not count as missed habits.'));host.append(empty);return;
    }
    const dialog=el('dialog','weekly-dialog');dialog.setAttribute('aria-labelledby','weekly-detail-title');
    const head=el('div','weekly-dialog-head'), detailTitle=el('h3'), close=el('button','weekly-close','Close'), detail=el('div','weekly-detail');
    detailTitle.id='weekly-detail-title';close.type='button';close.addEventListener('click',()=>dialog.close());
    head.append(detailTitle,close);dialog.append(head,detail);
    let opener;
    dialog.addEventListener('close',()=>opener?.focus());
    function show(kind,name,rows,index,button){
      opener=button;detailTitle.textContent=name ? `${name} records` : 'All time records';
      const quantity=kind==='habit' ? plural(rows.length,'check-in','check-ins') : plural(rows.length,'time log','time logs');
      detail.replaceChildren(el('p','weekly-detail-period',periods[index].label),el('div','weekly-detail-total',`${formatCount(sum(rows),kind)} · ${rows.length} ${quantity}`));
      for (const row of rows) {
        const line=el('div','weekly-record'), label=el('div');
        label.append(el('strong','',row.description),el('p','',dateFormatFull.format(parseDay(row.day))+(name||kind==='habit' ? '' : ' · '+categories.get(row.name))));
        line.append(label,el('span','',kind==='habit' ? 'Done' : formatCount(row.value,kind)));detail.append(line);
      }
      dialog.showModal();close.focus();
    }
    function value(kind,name,rows,index,klass){
      if (!rows.length) {const missing=el('span','weekly-missing','—');missing.setAttribute('aria-label','No records for this period');return missing;}
      const label=formatCount(sum(rows),kind), button=el('button',klass,label);
      button.type='button';button.setAttribute('aria-label',`${name||'Total time'}, ${index ? 'previous 7 days' : 'last 7 days'}: ${label}, see contributing records`);
      button.addEventListener('click',()=>show(kind,name,rows,index,button));return button;
    }
    if (hasTime) {
      const summary=el('div','weekly-total'), [current,previous]=timePeriods;
      const delta=sum(current)-sum(previous);
      const note=!current.length || !previous.length ? 'Not enough time logs to compare both periods.' : delta===0 ? 'Same logged time as the previous 7 days.' : `${formatCount(Math.abs(delta),'time')} ${delta<0?'less':'more'} logged than the previous 7 days`;
      summary.append(el('div','weekly-total-label','Total time logged'),value('time','',current,0,'weekly-total-value'),el('div','weekly-total-note',note));host.append(summary);
    }
    for (const [kind,label,groups] of [['time','Time by category',timeGroups],['habit','Habit check-ins',habits]]) {
      const rows=groups.map(group=>({ name:group.name, data:periods.map(period=>within(group.records,period)) })).filter(item=>item.data.some(records=>records.length));
      const sec=el('section','weekly-section');sec.append(el('h3','',label));
      if (!rows.length) {sec.append(el('p','weekly-foot','Not enough data for this comparison.'));host.append(sec);continue;}
      const table=el('div','weekly-table');table.setAttribute('role','table');table.setAttribute('aria-label',label);
      const headings=el('div','weekly-row weekly-columns');headings.setAttribute('role','row');
      for(const label of ['', 'Last 7', 'Previous']) {const col=el('span','',label);col.setAttribute('role','columnheader');headings.append(col);}table.append(headings);
      for (const row of rows) {
        const line=el('div','weekly-row');line.setAttribute('role','row');
        const name=el('span','weekly-name',row.name);name.setAttribute('role','rowheader');line.append(name);
        row.data.forEach((records,index)=>{const cell=el('div','weekly-cell');cell.setAttribute('role','cell');cell.append(value(kind,row.name,records,index,'weekly-value'));line.append(cell);});table.append(line);
      }
      sec.append(table);host.append(sec);
    }
    host.append(el('p','weekly-foot','Tap a value to see its records. Days without a record aren’t marked as missed.'),dialog);
  }
  const refreshVisible = () => { if (document.getElementById('reports')?.classList.contains('active')) render(); };
  document.addEventListener('tab:changed', event => { if(event.detail?.tabId==='reports') render(); });
  document.addEventListener('visibilitychange', () => { if(!document.hidden) refreshVisible(); });
  addEventListener('storage', event => { if(event.key==='userHabits'||event.key==='timeLogs'||event.key===null) refreshVisible(); });
  addEventListener('pageshow', refreshVisible);
  refreshVisible();
})();
