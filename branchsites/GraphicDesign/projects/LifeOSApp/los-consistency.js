(() => {
    'use strict';
    const $=id=>document.getElementById(id), root=$('los-consistency');if(!root)return;
    const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    const shift=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
    const dayFmt=new Intl.DateTimeFormat('en-GB',{weekday:'short'}), dateFmt=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short'});
    const pct=n=>Math.round(n*100)+'%';
    const STORE='los_consistency_v1';
    const own=(v,k)=>Object.hasOwn(v,k);
    const dayOk=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s+'T12:00:00Z').toISOString().slice(0,10)===s;
    const hasId=x=>typeof x==='string'&&x.length>0||Number.isSafeInteger(x);
    const readList=k=>{const raw=localStorage.getItem(k);if(raw===null)return [];const v=JSON.parse(raw);if(!Array.isArray(v))throw Error('invalid source');return v;};
    const actionDate=t=>['scheduledDate','dueDate','date'].map(k=>t[k]).find(dayOk);
    const display=(title,unit)=>typeof title==='string'&&title.trim()?title.trim().slice(0,240):unit;
    const localLabel=d=>d.toLocaleDateString();
    function actionComplete(t,day,now){
        if(t.status==='todo'||t.status==='doing')return false;
        if(t.status!=='done')return null;
        const stamp=t.completedAt;
        if(stamp===day||stamp===localLabel(now))return true;
        if(dayOk(stamp))return false;
        if(typeof stamp==='string'&&/^\d{4}-\d\d-\d\dT.*(?:Z|[+-]\d\d:\d\d)$/.test(stamp)&&Number.isFinite(Date.parse(stamp)))return key(new Date(stamp))===day;
        return null;
    }
    function collect(now){
        const date=key(now), byId=new Map();let uncertain=false, off=false;
        const add=(id,kind,title,done)=>{if(!id)return void(uncertain=true);const next={id,kind,title,done};const old=byId.get(id);if(old&&old.done!==done)uncertain=true;else if(!old)byId.set(id,next);};
        const events=new Map(), collided=new Set();
        for(const e of readList('os_calendar_events')){if(!hasId(e?.id))continue;const id=String(e.id);if(events.has(id))collided.add(id);else events.set(id,e);}
        for(const h of readList('userHabits')){
            if(!h||!h.schedule)continue;
            const sc=h.schedule;if(!dayOk(sc.start)||!['once','daily','weekly'].includes(sc.repeat)||sc.repeat==='weekly'&&(!Array.isArray(sc.days)||!sc.days.length||!sc.days.every(d=>Number.isInteger(d)&&d>=0&&d<=6))){uncertain=true;continue;}
            if(date<sc.start)continue;
            if(sc.repeat==='once'&&date!==sc.start)continue;
            if(sc.repeat==='weekly'&&!sc.days.includes(now.getDay())){off=true;continue;}
            const checks=h.scheduleChecks,marked=checks&&typeof checks==='object'&&own(checks,date)?checks[date]:undefined;
            const done=marked===undefined?(Array.isArray(h.history)?h.history.includes(date):null):typeof marked==='boolean'?marked:null;
            add(hasId(h.id)?'habit:'+h.id:null,'habit',display(h.name,'Scheduled habit'),done);
        }
        for(const t of readList('userTasks')){
            if(!t)continue;
            const related=t.calendarId==null?null:events.get(String(t.calendarId));
            const fromEvent=typeof related?.start==='string'?related.start.slice(0,10):null;
            const dateTask=actionDate(t)||(dayOk(fromEvent)?fromEvent:null);if(dateTask!==date)continue;
            if(t.calendarId!=null&&collided.has(String(t.calendarId))){uncertain=true;continue;}
            // A dated row in the planner counts; calendar-only appointments and the undated backlog don't.
            if(t.archived&&t.status!=='done')continue;
            const p=t.projectLink||related?.projectLink;
            const linked=p&&[p.projectId,p.mainTaskId,p.subtaskId].every(hasId)?'project:'+JSON.stringify([String(p.projectId),String(p.mainTaskId),String(p.subtaskId)]):null;
            const id=linked||(related?'calendar:'+t.calendarId:hasId(t.id)?'task:'+t.id:null);
            add(id,'task',display(t.title,'Planned action'),actionComplete(t,date,now));
        }
        return {date,plan:[...byId.values()].sort((a,b)=>a.id.localeCompare(b.id)),known:!uncertain,rest:off&&!byId.size&&!uncertain};
    }
    let lastPaint='',queued=false;
    function storeSnapshot(now){
        const day=key(now),raw=localStorage.getItem(STORE);
        const data=raw===null?{activated:day,days:{}}:JSON.parse(raw);
        if(!dayOk(data?.activated)||!data.days||typeof data.days!=='object'||Array.isArray(data.days))throw Error('invalid snapshot store');
        if(day<data.activated||Object.keys(data.days).some(d=>d>day))return [];
        let s;try{s=collect(now);}catch{s={date:day,plan:[],known:false,rest:false};}
        if(JSON.stringify(data.days[day])!==JSON.stringify(s)){
            data.days[day]=s;
            const cut=key(shift(now,-180));for(const d of Object.keys(data.days))if(d<cut)delete data.days[d];
            if(localStorage.getItem(STORE)!==raw)return Object.values(data.days).filter(row=>row.date!==day);
            localStorage.setItem(STORE,JSON.stringify(data));
        }
        return Object.values(data.days);
    }
    function tick(){
        const now=new Date();let rows=[];try{rows=storeSnapshot(now);}catch{}
        const sign=JSON.stringify([key(now),rows.filter(r=>r?.date>=key(shift(now,-7)))]);
        if(sign!==lastPaint){lastPaint=sign;paint(rows,now);}
    }
    const schedule=()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;tick();});};
    function summarize(snapshot){
        if(!snapshot?.known||!Array.isArray(snapshot.plan))return {state:'unknown'};
        const byId=new Map();
        for(const p of snapshot.plan){
            if(!p||!['habit','task'].includes(p.kind)||!p.id)continue;
            if(byId.has(p.id)&&p.done!==byId.get(p.id).done)return {state:'unknown'};
            if(!byId.has(p.id))byId.set(p.id,p);
        }
        const plan=[...byId.values()];if(!plan.length)return {state:snapshot.rest?'rest':'empty'};
        if(plan.some(p=>p.done!==true&&p.done!==false))return {state:'unknown'};
        const done=plan.filter(x=>x.done).length, total=plan.length, ratio=done/total;
        return {state:done===total?'kept':done===0?'missed':'partial',done,total,ratio,remaining:plan.filter(x=>!x.done)};
    }
    const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
    const phrase={kept:'Plan kept',partial:'Partially kept',missed:'Plan missed',rest:'Planned rest day',empty:'No plan',unknown:'No verified record'};
    const countText=entry=>`${entry.done} of ${entry.total} commitments kept`;
    function paint(snapshotRows, now){
        const entries=new Map(snapshotRows.map(r=>[r.date,r]));
        const dates=Array.from({length:7},(_,i)=>shift(now,i-7));
        const week=dates.map(d=>({d,...summarize(entries.get(key(d)))}));
        const scored=week.filter(r=>r.ratio!==undefined), kept=scored.filter(r=>r.state==='kept').length;
        const unknown=week.filter(r=>r.state==='unknown').length, rest=week.filter(r=>r.state==='rest').length, empty=week.filter(r=>r.state==='empty').length;
        const today=summarize(entries.get(key(now)));
        $('lc-today').textContent=today.ratio===undefined?(['rest','empty'].includes(today.state)?'No plan':'No score'):pct(today.ratio);
        $('lc-today-detail').textContent=today.ratio===undefined?(['rest','empty'].includes(today.state)?'No commitments scheduled':'No verified snapshot'):`${today.done} of ${today.total} kept · In progress`;
        $('lc-week').textContent=scored.length?pct(scored.reduce((v,r)=>v+r.ratio,0)/scored.length):'No score';
        $('lc-coverage').textContent=scored.length?`${kept} of ${scored.length} planned ${scored.length===1?'day':'days'} kept`:'No scored days yet';
        $('lc-date-range').textContent=`${dateFmt.format(dates[0])} to ${dateFmt.format(dates.at(-1))}`;
        const wrap=$('lc-days');wrap.replaceChildren();
        let active;
        const choose=(r,b)=>{if(active)active.setAttribute('aria-pressed','false');active=b;b.setAttribute('aria-pressed','true');$('lc-day-info').textContent=`${dayFmt.format(r.d)} ${dateFmt.format(r.d)}: ${r.ratio===undefined?phrase[r.state]:countText(r)}.`;};
        for(const entry of week){
            const label=dayFmt.format(entry.d), b=make('button',`lc-day lc-${entry.state}`);b.type='button';b.dataset.date=key(entry.d);b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',`${label} ${dateFmt.format(entry.d)}: ${entry.ratio===undefined?phrase[entry.state]:countText(entry)}`);
            b.append(make('span','lc-day-icon',{kept:'✓',partial:'½',missed:'×',rest:'–',empty:'–',unknown:'?'}[entry.state]),make('span','lc-day-name',label));b.addEventListener('click',()=>choose(entry,b));wrap.append(b);
        }
        $('lc-day-info').textContent=[`${scored.length} scored`,rest?`${rest} rest ${rest===1?'day':'days'}`:null,empty?`${empty} with no plan`:null,unknown?`${unknown} unverified`:null].filter(Boolean).join(' · ');
        const next=today.remaining?.[0];$('lc-next').replaceChildren(make('strong',null,'Next: '),document.createTextNode(next?next.title+'.':today.state==='kept'?'Today’s plan is kept. Extra tasks won’t change this score.':['rest','empty'].includes(today.state)?'If this is a rest day, leave it unplanned.':'Only verified plans contribute to the score.'));
    }
    function hook(o,key){const fn=o?.[key];if(typeof fn!=='function')return;o[key]=function(...args){try{return fn.apply(this,args);}finally{schedule();}};}
    document.addEventListener('DOMContentLoaded',()=>{hook(Planner,'renderTasks');hook(Habits,'saveAndRender');schedule();},{once:true});
    for(const name of ['visibilitychange','tab:changed','calendar:event-saved'])document.addEventListener(name,schedule);
    addEventListener('pageshow',schedule);addEventListener('focus',schedule);
    addEventListener('storage',e=>{if(e.key===null||[STORE,'userTasks','userHabits','os_calendar_events'].includes(e.key))schedule();});
    setInterval(()=>{if(!document.hidden)schedule();},15000);
})();
