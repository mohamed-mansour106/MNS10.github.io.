(() => {
    'use strict';
    const root=document.getElementById('job-tracker');if(!root)return;
    const $=id=>document.getElementById(id), KEY='los_career_center_v1';
    const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;};
    const button=(text,click,cls='cc-subtle')=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',click);return b;};
    const rows=k=>{try{const p=JSON.parse(localStorage.getItem(k));return Array.isArray(p)?p:[];}catch{return [];}};
    const read=()=>{const raw=localStorage.getItem(KEY);if(raw===null)return {plans:{},skills:[]};const a=JSON.parse(raw);if(!a?.plans||Array.isArray(a.plans)||!Array.isArray(a.skills))throw Error('Saved Career Center records could not be read.');return a;};
    const jobs=()=>rows('os_jobs').filter(j=>j&&Number.isSafeInteger(j.id)), docs=()=>rows('userDocs').filter(d=>d&&Number.isSafeInteger(d.id)&&d.hasFile), getJob=id=>jobs().find(j=>j.id===id);
    const pad=n=>String(n).padStart(2,'0'), keyDay=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
    const addDays=(d,n)=>{const v=new Date(d);v.setDate(v.getDate()+n);return v;};
    const dateOnly=x=>/^\d{4}-\d\d-\d\d$/.test(x||'')?new Date(`${x}T12:00:00`):new Date(x);
    const shortDate=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short'}), dateTime=new Intl.DateTimeFormat('en-GB',{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',hour12:true});
    const goodDate=d=>Number.isFinite(+d), fmtDay=x=>{const d=dateOnly(x);return goodDate(d)?shortDate.format(d):'No date';};
    const isoDay=x=>{const d=dateOnly(x);return goodDate(d)?keyDay(d):null;};
    const fmtMeet=x=>{const d=new Date(x);return goodDate(d)?dateTime.format(d):'No date';};
    const localDateTime=x=>{const d=new Date(x);return goodDate(d)?`${keyDay(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`:'';};
    const newId=()=>crypto.randomUUID?.()||'record-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
    const parseURL=v=>{try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password&&u.href.length<=8192?u.href:null;}catch{return null;}};
    const safeLink=(label,url)=>{const a=el('a',null,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;};
    const plan=(v,id)=>v.plans[id]||{rounds:[]};
    const followDate=(j,p)=>{
        if(['Offer','Rejected'].includes(j.status))return null;
        if(p.follow?.done)return null;
        if(p.follow?.due)return {date:p.follow.due,suggested:false};
        if(j.status!=='Applied'||j.lastFollowUp)return null;
        const applied=dateOnly(j.appliedDate);return goodDate(applied)&&j.appliedDate?{date:keyDay(addDays(applied,5)),suggested:true}:null;
    };
    const roundRows=p=>Array.isArray(p.rounds)?p.rounds:[];
    const label=j=>[j.role,j.company].filter(Boolean).join(' · ');
    let active='apps', selected=null, modalState=null;
    const box=$('cc-content'), detail=$('cc-detail'), modal=$('cc-modal'), applicationControl=$('cc-tabs');
    const block=(parent,title,count)=>{const sec=el('section','cc-block'), head=el('div','cc-spread');head.append(el('h2',null,title));if(count!=null)head.append(el('span','cc-count',String(count)));sec.append(head);parent.append(sec);return sec;};
    function openSource(j){active='apps';drawHome();const b=root.querySelector(`[data-job-details="${j.id}"]`);b?.scrollIntoView({block:'center',behavior:'instant'});b?.focus({preventScroll:true});}
    function sources(){return [
        ...rows('userProjects').filter(p=>p&&Number.isSafeInteger(p.id)).map(p=>({key:`p:${p.id}`,label:p.title,type:'Project',open:()=>{openTab('projects');openTaskModal(p.id);$('tasks-selection-area').scrollIntoView({block:'center',behavior:'instant'});}})),
        ...rows('userCourses').filter(p=>p&&Number.isSafeInteger(p.id)).map(p=>({key:`c:${p.id}`,label:p.name,type:'Certificate / Course',open:()=>{const ls=$('courses-list');openTab(ls.closest('.tab-content').id);ls.scrollIntoView({block:'center',behavior:'instant'});}})),
        ...rows('userStudies').filter(s=>s&&Number.isSafeInteger(s.id)).flatMap(s=>(s.lessons||[]).map((l,i)=>({key:`l:${s.id}:${l?.id??i}`,label:l?.text,type:'Academic Studies lesson',open:()=>{openTab('study-tab');openStudyDetails(s.id);$('lessons-area').scrollIntoView({block:'center',behavior:'instant'});}}))),
    ].filter(s=>s.label);}
    function item(j,sub,description,focus,cls='cc-time'){
        const card=el('article','cc-card');card.append(el('p',cls,sub),el('h3',null,label(j)));if(description)card.append(el('p','cc-muted',description));card.append(button('Open application',()=>drawDetail(j.id,focus)));return card;
    }
    function drawHome(){
        selected=null;detail.hidden=true;$('cc-home').hidden=false;$('job-applications-view').hidden=active!=='apps';box.hidden=active==='apps';box.replaceChildren();
        for(const b of applicationControl.children)b.setAttribute('aria-pressed',String(b.dataset.ccTab===active));
        if(active==='apps')return;
        let v;
        try{v=read();}catch(err){box.append(el('p','cc-error',err.message));return;}
        if(active==='next'){
            const now=new Date(), first=addDays(now,-now.getDay()), last=addDays(first,6), today=keyDay(now);
            const interviews=jobs().flatMap(j=>roundRows(plan(v,j.id)).filter(r=>r.stage==='scheduled'&&goodDate(new Date(r.when))&&+new Date(r.when)>=+now&&keyDay(new Date(r.when))<=keyDay(last)).map(r=>({j,r}))).sort((a,b)=>+new Date(a.r.when)-+new Date(b.r.when));
            const followups=jobs().map(j=>({j,f:followDate(j,plan(v,j.id))})).filter(x=>x.f&&x.f.date<=today).sort((a,b)=>a.f.date.localeCompare(b.f.date));
            const i=block(box,'Interviews this week',interviews.length);i.append(el('p','cc-muted',`${shortDate.format(first)} to ${shortDate.format(last)} · Device time`));
            for(const {j,r} of interviews)i.append(item(j,fmtMeet(r.when),r.title+(r.prep?' · Prep saved':''),`round-${r.id}`));
            if(!interviews.length)i.append(el('p','cc-muted','No upcoming interviews left this week.'));
            const f=block(box,'Follow-ups due',followups.length);
            for(const {j,f:entry} of followups)f.append(item(j,`${entry.date===today?'Today':'Due '+fmtDay(entry.date)}${entry.suggested?' · Suggested':''}`,entry.suggested?'Five days after applying, still marked Applied. Check for a reply first.':plan(v,j.id).follow?.note||'Manually scheduled.','cc-follow','cc-time cc-due'));
            if(!followups.length)f.append(el('p','cc-muted','No follow-ups due.'));
        }
        if(active==='skills'){
            const s=block(box,'Skills backed by evidence',v.skills.length), evidence=sources();
            s.append(button('+ Add skill',()=>edit('skill'),'cc-primary'));
            for(const r of v.skills){const ev=evidence.find(x=>x.key===r.source),card=el('article','cc-card');card.append(el('h3',null,r.name));if(r.next)card.append(el('p','cc-note','Next step: '+r.next));card.append(el('p','cc-muted',ev?`${ev.type} · ${ev.label}`:'The linked evidence isn’t available on this browser.'));const ct=el('div','cc-row');if(ev)ct.append(button('Open evidence',ev.open));ct.append(button('Edit skill',()=>edit('skill',null,r.id)));card.append(ct);s.append(card);}
            if(!v.skills.length)s.append(el('p','cc-muted','Add a skill and link it to an existing project, course or lesson.'));
        }
    }
    applicationControl.addEventListener('click',ev=>{const b=ev.target.closest('[data-cc-tab]');if(b){active=b.dataset.ccTab;drawHome();}});
    $('job-list-body').addEventListener('click',ev=>{const b=ev.target.closest('[data-job-details]');if(b)drawDetail(Number(b.dataset.jobDetails));});
    $('job-add-application').addEventListener('click',()=>{active='apps';drawHome();JobTracker.openModal();});
    function drawDetail(id,focus='',scroll=true){
        const j=getJob(id);if(!j){drawHome();return;}let state;try{state=read();}catch{return;}
        const p=plan(state,id);selected=id;$('cc-home').hidden=true;detail.hidden=false;detail.replaceChildren();
        detail.append(button(active==='apps'?'← Applications':'← Next actions',()=>{if(active==='apps')openSource(j);else{drawHome();applicationControl.querySelector('[aria-pressed=true]')?.focus();}}));
        const title=el('header');title.append(el('p','cc-kicker','APPLICATION'),el('h2',null,j.role),el('p','cc-muted',[j.company,j.status,j.appliedDate?'Applied '+fmtDay(j.appliedDate):''].filter(Boolean).join(' · ')));detail.append(title);
        const refs=el('div','cc-row');if(active!=='apps')refs.append(button('Show in applications',()=>openSource(j))); const ad=parseURL(j.sourceDetail);if(ad)refs.append(safeLink('Original job post ↗',ad));detail.append(refs);
        const cv=block(detail,'CV version sent');const local=p.cv?.docId?docs().find(d=>d.id===p.cv.docId):null;
        if(p.cv){cv.append(el('strong','cc-link-title',p.cv.version||'No version saved'));if(local){cv.append(button('Open linked CV file',()=>Vault.previewDoc(local.id)));}else if(parseURL(p.cv.url)){cv.append(safeLink('Open saved CV ↗',parseURL(p.cv.url)));}else if(p.cv.docId){cv.append(el('p','cc-muted','Linked file is not available on this browser.'));}}
        else if(j.cvLink){const original=parseURL(j.cvLink);if(original)cv.append(safeLink('Open CV link from application ↗',original));else cv.append(el('p','cc-muted','Application reference: '+j.cvLink));}
        else cv.append(el('p','cc-muted','No CV version linked yet.'));
        cv.append(button(p.cv?'Change CV link':'Link CV version',()=>edit('cv',id)));
        if(p.next||j.notes){const step=block(detail,'Preparation & next step');if(j.notes)step.append(el('p','cc-note',j.notes));if(p.next)step.append(el('p','cc-note','Next: '+p.next));step.append(button('Edit next step',()=>edit('next',id)));}
        else detail.append(button('+ Add next step',()=>edit('next',id)));
        const rnd=block(detail,'Interview rounds',roundRows(p).length);
        for(const r of [...roundRows(p)].sort((a,b)=>+new Date(a.when)-+new Date(b.when))){const card=el('article','cc-card');card.id=`round-${r.id}`;card.append(el('h3',null,r.title),el('p','cc-time',`${fmtMeet(r.when)} · ${r.stage[0].toUpperCase()+r.stage.slice(1)}`));if(r.prep)card.append(el('p','cc-note',`Prep questions\n${r.prep}`));if(r.outcome)card.append(el('p','cc-note','Outcome: '+r.outcome));card.append(button('Edit round',()=>edit('round',id,r.id)));rnd.append(card);}
        if(!roundRows(p).length)rnd.append(el('p','cc-muted','No interview rounds recorded.'));rnd.append(button('+ Add round',()=>edit('round',id),'cc-primary'));
        const f=block(detail,'Follow-up');f.id='cc-follow';const due=followDate(j,p);
        if(p.follow?.done)f.append(el('p','cc-time','Completed '+fmtDay(p.follow.done)));
        else if(due)f.append(el('p','cc-time cc-due',`${due.suggested?'Suggested ':''}Due ${fmtDay(due.date)}`));
        else f.append(el('p','cc-muted','No follow-up scheduled.'));
        if(p.follow?.note)f.append(el('p','cc-note',p.follow.note));
        const controls=el('div','cc-row');controls.append(button('Edit follow-up',()=>edit('follow',id)));
        if(due)controls.append(button('Mark complete',()=>{try{const v=read(),x=v.plans[id]??={rounds:[]};x.follow={...x.follow,due:due.date,done:keyDay(new Date())};localStorage.setItem(KEY,JSON.stringify(v));drawDetail(id,'cc-follow');}catch{}},'cc-primary'));f.append(controls);
        f.append(el('p','cc-muted','Completion is a local note only. LOS does not send follow-ups.'));
        if(scroll){const target=focus?$(focus):null;detail.focus({preventScroll:true});(target||detail).scrollIntoView({block:'start',behavior:'instant'});}
    }
    function field(name,label,type,value='',required=false,choices=null){
        const l=el('label',null,label), i=el(choices?'select':type==='textarea'?'textarea':'input');i.name=name;i.required=required;if(i.tagName==='INPUT')i.type=type;if(i.tagName==='TEXTAREA'){i.rows=3;i.maxLength=2200;}if(type==='text')i.maxLength=140;
        if(choices)for(const [v,t] of choices)i.add(new Option(t,v));i.value=value||'';l.append(i);return l;
    }
    function edit(kind,id,itemId){
        let v;try{v=read();}catch{return;}
        const p=plan(v,id), r=roundRows(p).find(x=>x.id===itemId), s=v.skills.find(x=>x.id===itemId), j=getJob(id);modalState={kind,id,itemId};$('cc-error').textContent='';
        const fields=$('cc-fields');fields.replaceChildren();$('cc-modal-summary').textContent=j?label(j):'Link a skill to something you can show.';
        $('cc-modal-title').textContent={cv:'Link CV version',next:'Edit next step',round:r?'Edit interview round':'Add interview round',follow:'Edit follow-up',skill:s?'Edit skill':'Add skill'}[kind];
        if(kind==='cv')fields.append(field('version','CV version label','text',p.cv?.version,true),field('docId','Existing Vault file','select',String(p.cv?.docId||''),false,[['','No local file'],...docs().map(d=>[String(d.id),d.name])]),field('url','Private HTTPS link (optional)','url',p.cv?.url));
        if(kind==='next')fields.append(field('next','Next step','textarea',p.next));
        if(kind==='round')fields.append(field('title','Round name','text',r?.title,true),field('when','Date and time (device time)','datetime-local',r?localDateTime(r.when):'',true),field('stage','Status','select',r?.stage||'scheduled',true,[['scheduled','Scheduled'],['completed','Completed'],['canceled','Canceled']]),field('prep','Prep questions','textarea',r?.prep),field('outcome','Outcome','textarea',r?.outcome));
        if(kind==='follow')fields.append(field('due','Due date','date',p.follow?.due||followDate(j,p)?.date||'',true),field('done','Completed date (optional)','date',p.follow?.done),field('note','Next follow-up action','textarea',p.follow?.note));
        if(kind==='skill')fields.append(field('name','Skill','text',s?.name,true),field('source','Evidence','select',s?.source,true,[['','Choose existing evidence'],...sources().map(x=>[x.key,`${x.type}: ${x.label}`])]),field('next','Next learning step','textarea',s?.next));
        modal.showModal();
    }
    $('cc-form').addEventListener('submit',ev=>{
        ev.preventDefault();if(!modalState)return;
        try{
            const {kind,id,itemId}=modalState, v=read(), f=new FormData(ev.currentTarget), val=k=>String(f.get(k)||'').trim();let focus='';
            if(kind==='skill'){
                if(!val('name')||!sources().some(x=>x.key===val('source')))throw Error('Enter a skill and choose existing evidence.');
                const row={id:itemId||newId(),name:val('name'),source:val('source'),next:val('next')};const i=v.skills.findIndex(x=>x.id===itemId);if(i<0)v.skills.push(row);else v.skills[i]=row;
            }else{
                if(!getJob(id))throw Error('The source application is no longer available.');
                const p=v.plans[id]??={rounds:[]};
                if(kind==='cv'){
                    if(!val('version')||val('url')&&!parseURL(val('url')))throw Error('Enter a version and use HTTPS for an external link.');
                    if(val('docId')&&!docs().some(d=>d.id===Number(val('docId'))))throw Error('Choose an available local file.');
                    p.cv={version:val('version'),docId:Number(val('docId'))||null,url:val('url')};
                }
                if(kind==='next')p.next=val('next');
                if(kind==='follow'){const due=isoDay(val('due')),done=val('done')?isoDay(val('done')):null;if(!due||done&&done>keyDay(new Date()))throw Error('Use a valid due date and no future completion date.');p.follow={due,done,note:val('note')};focus='cc-follow';}
                if(kind==='round'){
                    const when=new Date(val('when')); if(!val('title')||!goodDate(when))throw Error('Enter a valid round title and time.');
                    const row={id:itemId||newId(),title:val('title'),when:when.toISOString(),stage:val('stage'),prep:val('prep'),outcome:val('outcome')};
                    p.rounds=roundRows(p);const i=p.rounds.findIndex(x=>x.id===itemId);if(i<0)p.rounds.push(row);else p.rounds[i]=row;focus=`round-${row.id}`;
                }
            }
            localStorage.setItem(KEY,JSON.stringify(v));modal.close();kind==='skill'?drawHome():drawDetail(id,focus);
        }catch(err){$('cc-error').textContent=err.message||'Could not save on this browser.';}
    });
    $('cc-cancel').addEventListener('click',()=>modal.close());
    document.addEventListener('tab:changed',e=>{if(e.detail?.tabId==='job-tracker')drawHome();});
    addEventListener('storage',e=>{if((e.key===KEY||e.key==='os_jobs')&&root.classList.contains('active'))selected===null?drawHome():drawDetail(selected,'',false);});
    drawHome();
})();
