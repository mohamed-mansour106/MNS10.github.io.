(()=>{'use strict';
const $=id=>document.getElementById(id), host=$('water-trial');if(!host)return;
const storageKey='los-water-settings-v1', fmt=new Intl.NumberFormat('en-US');
let storage=true,state=null,seen='';
try{const read=localStorage.getItem(storageKey),data=read?JSON.parse(read):null;if(data?.plan&&Array.isArray(data.logs))state=data;}catch{storage=false;}
const linked=document.createElement('div');linked.id='w-habit';linked.hidden=true;$('habit-list').after(linked);
const clock=()=>new Date(), day=(d=clock())=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
const text=(id,s)=>{$(id).textContent=s;}, value=id=>$(id).value;
function num(id){const s=value(id);if(!/^\d{1,4}$/.test(s)||+s>5000)return null;return +s;}
function minutes(s){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(s))return null;const [h,m]=s.split(':').map(Number);return h*60+m;}
function slots(start,end,count){if(!count)return [];const from=minutes(start),to=minutes(end);if(from===null||to===null)throw Error('Choose the start and end of your reminder window.');const span=(to-from+1440)%1440;if(span<(count-1)*30)throw Error('Use a wider window or fewer reminders (at least 30 minutes apart).');return Array.from({length:count},(_,i)=>(from+Math.round(span*i/(count-1)))%1440);}
const time=m=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
function collect(){const mode=value('w-mode');let goal=num('w-goal');if(mode==='manual'&&goal===null)throw Error('Enter a target in mL, or 0 for no target.');
if(mode==='estimate'){if($('w-health').checked)throw Error('Use your own target or no target instead of this estimate.');const ref=+value('w-reference'),food=num('w-food'),drinks=num('w-drinks');if(![2000,2500].includes(ref)||food===null||drinks===null)throw Error('Select the reference and estimate food and other drinks (0 if none).');goal=Math.max(0,ref-food-drinks);}
const start=value('w-start'),end=value('w-end'),count=+value('w-count');return {mode,goal,size:+value('w-size'),times:slots(start,end,count),count,start,end,link:$('w-link').checked,manual:value('w-goal'),reference:value('w-reference'),food:value('w-food'),drinks:value('w-drinks')};}
function persist(){if(!storage)return;try{if(state)localStorage.setItem(storageKey,JSON.stringify(state));else localStorage.removeItem(storageKey);}catch{storage=false;}}
const waterValue=$('water-text'),waterDate=$('water-last'),waterFill=$('water-bar');
function setWhenDiff(n,v){if(n.textContent!==v)n.textContent=v;}
function render(){const p=state?.plan,active=!!p;$('w-tools').hidden=!active;const legacy=$('legacy-water-note');if(legacy)legacy.hidden=!active;linked.hidden=!p?.link;if(!p)return;
 const today=day(),logs=state.logs.filter(x=>x.day===today),total=logs.reduce((n,e)=>n+e.ml,0),last=logs.at(-1);
 setWhenDiff(waterValue,`${fmt.format(total)}${p.goal?' / '+fmt.format(p.goal):''} mL`);setWhenDiff(waterDate,last?'Last logged: '+new Date(last.at).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}):'No water logged today');
 waterFill.style.width=(p.goal?Math.min(100,total/p.goal*100):0)+'%';waterFill.style.background='var(--accent,#3b82f6)';
 text('w-log',`+ ${p.size} mL`);$('w-undo').disabled=!last;const line=p.goal?`${fmt.format(total)} / ${fmt.format(p.goal)} mL today`:`${fmt.format(total)} mL today`;
 if(p.link&&!linked.contains(document.activeElement)){const heading=document.createElement('strong'),desc=document.createElement('p');heading.textContent='Drink water';desc.textContent=line;linked.replaceChildren(heading,desc);}
 text('w-schedule',p.times.length?'In-app reminders: '+p.times.map(time).join(' · '):'Reminders off');$('w-preview').hidden=!p.times.length;if(!p.times.length)$('w-alert').hidden=true;}
function formMode(){const estimate=value('w-mode')==='estimate';$('w-manual').hidden=estimate;$('w-estimate').hidden=!estimate;$('w-reference-inputs').hidden=$('w-health').checked;$('w-window').hidden=value('w-count')==='0';}
function populate(){const p=state?.plan;if(p){for(const [k,v] of Object.entries({mode:p.mode,goal:p.manual,size:p.size,count:p.count,start:p.start,end:p.end,reference:p.reference,food:p.food,drinks:p.drinks}))$('w-'+k).value=v;$('w-link').checked=p.link;$('w-health').checked=false;}formMode();}
function sample(isSample){$('w-alert').hidden=false;text('w-alert-note',isSample?'On-screen preview only.':'Your scheduled in-app reminder.');}
const dialog=$('w-dialog');$('w-open').onclick=()=>{if(dialog.open)return;$('w-form').reset();populate();text('w-error','');dialog.showModal();dialog.scrollTop=0;$('w-cancel').focus();};
$('w-cancel').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{if(!dialog.open&&document.activeElement===document.body)$('w-open').focus();});
for(const k of ['w-mode','w-health','w-count'])$(k).onchange=formMode;
$('w-form').noValidate=true;$('w-form').onsubmit=e=>{e.preventDefault();try{const plan=collect();const {goal,size,times,count,start,end,link}=plan;state={plan:{mode:'manual',manual:String(goal),goal,size,times,count,start,end,link},logs:state?.logs.filter(x=>x.day===day())||[],seen:state?.seen||''};persist();dialog.close();text('w-error','');$('w-alert').hidden=true;text('w-state',storage?'Water plan saved on this device.':'Water plan active for this page only. Browser storage is unavailable.');render();$('w-log').focus();}catch(err){text('w-error',err.message);}};
$('w-reset').onclick=()=>{state=null;seen='';persist();$('w-form').reset();formMode();dialog.close();$('w-alert').hidden=true;if(typeof Health!=='undefined')Health.updateUI();render();$('w-open').focus();};
$('w-log').onclick=()=>{if(!state)return;const now=clock(),d=day(now);state.logs=state.logs.filter(x=>x.day===d).slice(-199);state.logs.push({day:d,at:+now,ml:state.plan.size});persist();text('w-state','Water logged once.');render();};
$('w-undo').onclick=()=>{if(!state)return;const i=state.logs.findLastIndex(x=>x.day===day());if(i<0)return;state.logs.splice(i,1);persist();text('w-state','Last water log removed.');render();};
$('w-preview').onclick=()=>sample(true);
new MutationObserver(()=>{if(state)render();}).observe(waterValue,{childList:true});
let priorDay=day();function tick(){const d=clock(),m=d.getHours()*60+d.getMinutes(),k=day(d)+'/'+m;if(day(d)!==priorDay){priorDay=day(d);if(state){state.logs=state.logs.filter(x=>x.day===priorDay);persist();}render();}if(!state||document.hidden||!host.getClientRects().length||seen===k||state.seen===k||!state.plan.times.includes(m))return;seen=k;state.seen=k;persist();sample(false);}
window.addEventListener('storage',e=>{if(e.key!==storageKey)return;try{state=e.newValue?JSON.parse(e.newValue):null;}catch{state=null;}if(!state&&typeof Health!=='undefined')Health.updateUI();render();});
setInterval(tick,12000);document.addEventListener('visibilitychange',tick);populate();render();
})();
