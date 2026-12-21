'use strict';
let currentFocus=3,currentMood=3;
function switchTrack(type,button){
 const panel=document.getElementById(`${type}-form`);if(!panel)return;
 document.querySelectorAll('#time-tracking .track-form').forEach(f=>f.classList.toggle('active',f===panel));
 document.querySelectorAll('#time-tracking .track-tab').forEach(t=>t.classList.toggle('active',t===button));
}
function timeRating(scope,value){document.querySelectorAll(`#time-tracking .${scope}-rating button`).forEach((b,i)=>{b.classList.toggle('active',i+1===value);b.setAttribute('aria-pressed',String(i+1===value));});}
function setMood(value){currentMood=value;timeRating('mood',value);}
function setFocus(value){currentFocus=value;timeRating('focus',value);}
function calculateDuration(start,end){
 if(!/^\d\d:\d\d$/.test(start||'')||!/^\d\d:\d\d$/.test(end||''))return 0;
 const minutes=value=>{const [h,m]=value.split(':').map(Number);return h*60+m;};
 return (minutes(end)-minutes(start)+1440)%1440;
}
function timeStatus(message){document.getElementById('time-tracker-status').textContent=message;}
function logTime(category){
 if(!['oil','study','business','personal'].includes(category))return;
 const field=id=>document.getElementById(id)?.value||'';
 const date=field(`${category}-date`);
 if(!date)return timeStatus('Select a date for this session.');
 const duration=category==='study'?Number(field('study-duration')):calculateDuration(field(`${category}-start`),field(`${category}-end`));
 if(!Number.isInteger(duration)||duration<1||duration>1440)return timeStatus('Enter a session duration between 1 minute and 24 hours.');
 const record={id:Date.now(),category,type:field(`${category}-type`)||'General',date,duration,mood:category==='personal'?currentMood:null,focus:category==='study'?currentFocus:null,timestamp:new Date().toISOString()};
 if(category==='business'){record.workType=field('business-type-input');record.outcome=field('business-outcome');}
 try{
  const raw=localStorage.getItem('timeLogs'), logs=raw?JSON.parse(raw):[];
  if(!Array.isArray(logs))throw Error();
  const ids=new Set(logs.map(row=>row?.id));while(ids.has(record.id))record.id++;
  logs.push(record);localStorage.setItem('timeLogs',JSON.stringify(logs));
 }catch{return timeStatus('Could not save this session. Existing logs were not changed.');}
 renderLogs();timeStatus(`Saved ${Math.floor(duration/60)}h ${duration%60}m.`);
}
function renderLogs(){
 const box=document.getElementById('logs-container'), logs=LifeSummary.list('timeLogs').slice().reverse();box.replaceChildren();
 if(!logs.length){box.textContent='No logs yet';return;}
 const el=(tag,text='')=>{const n=document.createElement(tag);n.textContent=text;return n;};
 const table=el('table');table.style.cssText='width:100%;border-collapse:collapse;text-align:left;font-size:.9rem;min-width:340px';
 const body=el('tbody'), head=el('thead'), top=el('tr');
 for(const name of ['Date','Category','Duration','Details']){const th=el('th',name);th.scope='col';th.style.padding='8px';top.append(th);}head.append(top);table.append(head,body);
 for(const row of logs){
  const t=el('tr'), dur=Number.isFinite(row.duration)?`${Math.floor(row.duration/60)}h ${row.duration%60}m`:'—';
  const rating=row.focus!=null?`Focus ${row.focus}/5`:row.mood!=null?`Mood ${row.mood}/5`:'';
  for(const v of [row.date,String(row.category||'General').toUpperCase(),dur,[row.type,row.outcome,rating].filter(Boolean).join(' · ')]){const c=el('td',String(v??''));c.style.padding='8px';t.append(c);}body.append(t);
 }
 box.append(table);
}
document.addEventListener('DOMContentLoaded',()=>{setFocus(3);setMood(3);renderLogs();});
