/* Local summaries for the LifeOS analytics cards. */
(() => {
  const tracked=['userTasks','userHabits','os_finance_v3','os_goals_v1','os_journal','userProjects','userStudies','timeLogs','lifeData','os_calendar_events'];
  const readList=key=>{
    try { const result=JSON.parse(localStorage.getItem(key)||'[]'); return Array.isArray(result)?result:[]; }
    catch { return []; }
  };
  let timeChart;
  const dayKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  function renderTime() {
    const canvas=document.getElementById('analysisChart');
    const state=document.getElementById('analysis-time-status');
    const d=new Date(), dates=[];
    for(let i=6;i>=0;i--) dates.push(new Date(d.getFullYear(),d.getMonth(),d.getDate()-i));
    const sums=new Map(dates.map(date=>[dayKey(date),0]));
    for(const item of readList('timeLogs')) {
      if(item && sums.has(item.date) && Number.isFinite(item.duration) && item.duration>0) sums.set(item.date,sums.get(item.date)+item.duration);
    }
    if(timeChart){timeChart.destroy();timeChart=null;}
    const minutes=Array.from(sums.values());
    if(!minutes.some(Boolean)){canvas.hidden=true;state.textContent='No time logged in the last 7 days.';return;}
    state.textContent='';canvas.hidden=false;
    if(typeof Chart==='undefined'){canvas.hidden=true;state.textContent=`${minutes.reduce((a,b)=>a+b,0)} minutes logged in the last 7 days.`;return;}
    timeChart=new Chart(canvas,{type:'bar',data:{labels:dates.map(date=>date.toLocaleDateString(undefined,{weekday:'short'})),datasets:[{label:'Minutes',data:minutes,backgroundColor:'#60a5fa'}]},options:{animation:false,plugins:{legend:{labels:{color:'#cbd5e1'}}},scales:{y:{beginAtZero:true,ticks:{color:'#cbd5e1'}},x:{ticks:{color:'#cbd5e1'}}}}});
  }
  function render() {
    const tasks=readList('userTasks').filter(t=>t&&!t.archived);
    const finished=tasks.filter(t=>t.status==='done').length;
    const docs=readList('userDocs');
    const now=Date.now();
    const urgent=docs.filter(d=>{
      const expires=d?.expiryDate?new Date(d.expiryDate).getTime():NaN;
      return expires>now&&expires-now<=30*86400000;
    }).length;
    const bytes=new Blob(tracked.map(key=>localStorage.getItem(key)||'')).size;
    const update=(id,value)=>{const target=document.getElementById(id);if(target)target.textContent=value;};
    update('prod-score',tasks.length?`${Math.round(100*finished/tasks.length)}%`:'No tasks yet');
    update('storage-health',bytes<1024?`${bytes} B`:`${(bytes/1024).toFixed(1)} KB`);
    update('doc-risk',String(urgent));
    const rows=[['Tasks',tasks.length],['Habits',readList('userHabits').length],['Goals',readList('os_goals_v1').length],['Projects',readList('userProjects').length],['Journal',readList('os_journal').length]];
    const list=document.getElementById('data-breakdown');list.replaceChildren();
    for(const [label,count] of rows){const row=document.createElement('li');row.textContent=`${label}: ${count}`;list.append(row);}
    const hasProjects=readList('userProjects').length>0;
    for(const id of ['analysis-project-completion','analysis-project-breakdown']) document.getElementById(id).hidden=!hasProjects;
    update('analysis-project-empty',hasProjects?'':'No saved projects to chart yet.');
    requestAnimationFrame(()=>{
      if(hasProjects&&typeof Chart!=='undefined') for(const id of ['overallChart','barChart']) Chart.getChart(id)?.resize();
      renderTime();
    });
  }
  document.addEventListener('DOMContentLoaded',render);
  document.addEventListener('tab:changed',event=>{if(event.detail?.tabId==='analysis')render();});
})();
