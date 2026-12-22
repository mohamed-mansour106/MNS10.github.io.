(() => {
'use strict';
const $=id=>document.getElementById(id), elem=(tag,txt)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;return n}, short=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const pad=n=>String(n).padStart(2,'0'), day=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const hhmm=(d=new Date())=>`${pad(d.getHours())}:${pad(d.getMinutes())}`;
const check=(h,d)=>h.schedule?((h.scheduleChecks||{})[d]??(h.history||[]).includes(d)):!!h.completed;
const falls=(s,date)=>s&&day(date)>=s.start&&(s.repeat==='once'?day(date)===s.start:s.repeat==='daily'||(s.days||[]).includes(date.getDay()));
const scheduleText=s=>s.repeat==='daily'?'Every day':s.repeat==='weekly'?(s.days||[]).map(i=>short[i]).join(' · '):`Once · ${s.start}`;
const upcoming=(s,today)=>{for(let i=1;i<=7;i++){const d=new Date(today);d.setDate(d.getDate()+i);if(falls(s,d))return day(d)}return s.start>day(today)?s.start:'Later'};
let editing, lastDay='', visibleNotices=new Set(), reminderTimeout;
const setStatus=s=>{$('habit-schedule-status').textContent=s};
function open(h){
 editing=h;const s=h?.schedule;$('habit-schedule-title').textContent=h?'Edit habit':'New habit';$('habit-schedule-name').value=h?.name??'';$('habit-schedule-date').value=s?.start??day();$('habit-schedule-time').value=s?.time??'';$('habit-schedule-repeat').value=s?.repeat??'once';$('habit-schedule-reminder').checked=!!s?.remind;setStatus('');
 const selected=s?.days??[];for(const item of $('habit-weekdays').querySelectorAll('input'))item.checked=selected.includes(Number(item.value));
 $('habit-weekdays').hidden=$('habit-schedule-repeat').value!=='weekly';$('habit-schedule-dialog').showModal();
}
Habits.openModal=()=>open(null);Habits.add=Habits.openModal;Habits.edit=id=>{const r=Habits.list.find(h=>h.id===id);if(r)open(r)};
Habits.toggle=function(id){
 const h=this.list.find(r=>r.id===id);if(!h)return;
 const d=day(), on=!check(h,d);h.completed=on;h.history??=[];
 if(h.schedule){h.scheduleChecks??={};h.scheduleChecks[d]=on;}
 if(on&&!h.history.includes(d)){h.history.push(d);this.addXP(this.xpPerHabit)}
 this.saveAndRender();
};
const row=(h,d,other=false)=>{
 const done=h.schedule&&other?false:check(h,d);const line=elem('div');line.className='habit-scheduled-row'+(done?' habit-checked':'');line.dataset.habit=h.id;
 const name=elem('button',h.name); name.className='habit-name-button';name.type='button';name.dir='auto';name.onclick=()=>Habits.showCalendar(h.id);
 const info=elem('div');if(h.schedule){const t=elem('time',h.schedule.time);t.dateTime=h.schedule.time;info.append(t)}info.append(name);if(h.schedule)info.append(elem('small',scheduleText(h.schedule)+(h.schedule.remind?' · Reminder on':'')));else info.append(elem('small','No time set'));line.append(info);
 const ctrl=elem('div');ctrl.className='habit-controls';
 if(!other){const lab=elem('label'),cb=elem('input');cb.type='checkbox';cb.checked=done;cb.setAttribute('aria-label',`Complete ${h.name}`);cb.onchange=()=>Habits.toggle(h.id);lab.append(cb);ctrl.append(lab);}
 for(const [text,title,action] of [['✎','Edit',()=>Habits.edit(h.id)],['×','Delete',()=>Habits.delete(h.id)]]){const b=elem('button',text);b.type='button';b.setAttribute('aria-label',`${title} ${h.name}`);b.onclick=action;ctrl.append(b)}line.append(ctrl);return line;
};
Habits.render=function(){
 const list=$('habit-list');if(!list)return;const now=new Date(), date=day(now); lastDay=date;
 const sorted=this.list.map((h,i)=>({h,i})).filter(x=>falls(x.h.schedule,now)).sort((a,b)=>a.h.schedule.time.localeCompare(b.h.schedule.time)||a.i-b.i).map(x=>x.h);
 const notToday=this.list.filter(h=>h.schedule&&!falls(h.schedule,now)); const older=this.list.filter(h=>!h.schedule);
 const renderGroup=(title,rows,other=false)=>{if(rows.length){const head=elem('p',title);head.className='habit-group-label';list.append(head,...rows.map(h=>row(h,date,other)))}};
 list.replaceChildren();renderGroup('Today · by time',sorted);renderGroup('No time set',older);renderGroup('Other days',notToday.sort((a,b)=>(upcoming(a.schedule,now)+a.schedule.time).localeCompare(upcoming(b.schedule,now)+b.schedule.time)),true);
 if(!this.list.length)list.append(elem('p','No habits yet.'));
};
function tick(){
 if(document.visibilityState!=='visible')return;
 const now=new Date(), d=day(now), t=hhmm(now);if(d!==lastDay){visibleNotices=new Set();$('habit-reminder-banner').textContent='';Habits.render();}
 const due=Habits.list.filter(h=>h.schedule?.remind&&h.schedule.time===t&&falls(h.schedule,now)&&!check(h,d)&&!visibleNotices.has(h.id));
 if(due.length){for(const h of due)visibleNotices.add(h.id);const message='Habit reminder: '+due.map(h=>h.name).join(', ');$('habit-reminder-banner').textContent=message;if(!$('habits').classList.contains('active')){const toast=$('habit-global-reminder');toast.textContent=message;clearTimeout(reminderTimeout);reminderTimeout=setTimeout(()=>{toast.textContent=''},12000)}}
}
document.addEventListener('DOMContentLoaded',()=>{
 for(let d=0;d<7;d++){const label=elem('label',short[d]), cb=elem('input');cb.type='checkbox';cb.value=d;label.append(cb);$('habit-weekdays').append(label)}
 $('habit-schedule-repeat').onchange=()=>{$('habit-weekdays').hidden=$('habit-schedule-repeat').value!=='weekly';setStatus('')};
 $('habit-schedule-cancel').onclick=()=>$('habit-schedule-dialog').close();
 $('habit-schedule-form').onsubmit=event=>{event.preventDefault();const name=$('habit-schedule-name').value.trim(), start=$('habit-schedule-date').value, time=$('habit-schedule-time').value, repeat=$('habit-schedule-repeat').value, days=[...$('habit-weekdays').querySelectorAll('input:checked')].map(x=>Number(x.value));
 if(!name||!start||!time){setStatus('Enter the name, date and time.');return}if(repeat==='weekly'&&!days.length){setStatus('Pick one or more weekdays.');return}
 const schedule={start,time,repeat,days:repeat==='weekly'?days:[],remind:$('habit-schedule-reminder').checked};
 if(editing){Object.assign(editing,{name,schedule});}else{Habits.list.push({id:'habit-'+crypto.randomUUID(),name,schedule,completed:false,history:[]});}
 Habits.saveAndRender();$('habit-schedule-dialog').close();tick();};
 document.addEventListener('visibilitychange',tick);setInterval(tick,15000);tick();
});
})();
