/* LifeOS local backups. This reads only the data types listed below. */
(() => {
  'use strict';
  const format = 'LifeOS local data backup';
  const limit = 64 * 1024 * 1024;
  const attachmentCapacity = 42 * 1024 * 1024;
  const storageLimitMessage = 'The combined backup is too large for this browser. No backup was created; your data remains here. Download important attachments separately.';
  const exporting = document.getElementById('lifeos-backup-export');
  let restoring=false;
  const obj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  const small = v => typeof v === 'string' && v.length <= 50000 && !/[<>\u0000]/.test(v);
  const idText = v => typeof v === 'string' && /^[A-Za-z0-9_-]{1,100}$/.test(v);
  const idNum = v => Number.isSafeInteger(v) && v >= 0;
  const money = v => typeof v === 'number' && Number.isFinite(v) && Math.abs(v) <= 1e15;
  const has = (v,k) => Object.hasOwn(v,k);
  const optional = (v,k,fn) => !has(v,k) || fn(v[k]);
  const fields = (v,names) => obj(v) && Object.keys(v).every(k => names.includes(k));
  const list = (v,rule) => Array.isArray(v) && v.length <= 20000 && v.every(rule) && new Set(v.map(x=>String(x.id))).size === v.length;
  const tx = v => fields(v,['id','name','amount','category','date']) && idNum(v.id) && small(v.name) && money(v.amount) && small(v.category) && small(v.date);
  const shares = v => Array.isArray(v) && v.length===6 && v.every(n=>Number.isInteger(n)&&n>=0&&n<=10000) && v.reduce((a,b)=>a+b,0)===10000;
  const finance = v => fields(v,['years']) && obj(v.years) && Object.keys(v.years).length <= 100 && Object.entries(v.years).every(([y,yv])=>
    /^\d{4}$/.test(y) && fields(yv,['months']) && obj(yv.months) && Object.entries(yv.months).every(([m,mv])=>
      /^(?:[0-9]|1[01])$/.test(m) && fields(mv,['salary','transactions','budgetShares']) && money(mv.salary) && list(mv.transactions,tx) && optional(mv,'budgetShares',shares)));
  const bool = x => typeof x==='boolean';
  const short = x => typeof x==='string' && x.length<=50000 && !x.includes('\u0000');
  const dayText = x => typeof x==='string' && /^\d{4}-\d\d-\d\d$/.test(x) && Number.isFinite(Date.parse(x));
  const timeText = x => typeof x==='string' && x.length<=60 && /^\d{4}-\d\d-\d\d(?:[T ]\d\d:\d\d(?::\d\d(?:\.\d{1,3})?)?(?:Z|[+-]\d\d:\d\d)?)?$/.test(x) && Number.isFinite(Date.parse(x));
  const emptyDay = x => x===''||dayText(x);
  const color = x => typeof x==='string'&&/^(?:#[A-Fa-f0-9]{3,8}|[a-zA-Z]{1,20})$/.test(x);
  const projectLink = l => fields(l,['projectId','mainTaskId','subtaskId']) && idNum(l.projectId) && idNum(l.mainTaskId) && idText(l.subtaskId);
  const calendarRule = e => fields(e,['id','title','start','end','allDay','backgroundColor','borderColor','reminder','notified','color','projectLink']) && (idText(e.id)||idNum(e.id)) && small(e.title) && timeText(e.start) && optional(e,'end',v=>v===null||timeText(v)) && ['allDay','reminder','notified'].every(k=>optional(e,k,bool)) && ['backgroundColor','borderColor','color'].every(k=>optional(e,k,color)) && optional(e,'projectLink',projectLink);
  const jobRule = j => fields(j,['id','company','role','cvLink','source','sourceDetail','appliedDate','status','salary','notes','lastFollowUp']) && idNum(j.id) && short(j.company)&&short(j.role)&&timeText(j.appliedDate) && ['Applied','Interview','Rejected','Offer'].includes(j.status) && ['cvLink','source','sourceDetail','notes'].every(k=>optional(j,k,short)) && optional(j,'salary',money) && optional(j,'lastFollowUp',v=>v===null||v===''||timeText(v));
  const rating = v => v===null||Number.isInteger(v)&&v>=1&&v<=5;
  const timeRule = r => fields(r,['id','category','type','date','duration','mood','focus','timestamp','workType','outcome']) && idNum(r.id) && ['oil','study','business','personal'].includes(r.category)&&short(r.type)&&dayText(r.date)&&Number.isSafeInteger(r.duration)&&Math.abs(r.duration)<=525600 && ['mood','focus'].every(k=>optional(r,k,rating)) && ['workType','outcome'].every(k=>optional(r,k,short)) && optional(r,'timestamp',timeText);
  const subRule = t => fields(t,['text','done','id'])&&small(t.text)&&bool(t.done)&&optional(t,'id',idText);
  const projectTask = t => fields(t,['id','text','subtasks'])&&idNum(t.id)&&small(t.text)&&Array.isArray(t.subtasks)&&t.subtasks.length<=5000&&t.subtasks.every(subRule);
  const projectRule = p => fields(p,['id','title','tag','description','tasks','progress','completed','status'])&&idNum(p.id)&&small(p.title)&&list(p.tasks,projectTask)&&['tag','description','status'].every(k=>optional(p,k,small))&&optional(p,'progress',money)&&optional(p,'completed',bool);
  const courseRule = c => fields(c,['id','name','instructor','date','expiry'])&&idNum(c.id)&&small(c.name)&&optional(c,'instructor',small)&&['date','expiry'].every(k=>optional(c,k,emptyDay));
  const formatting = new Set(['B','STRONG','I','EM','U','S','STRIKE','SPAN','MARK','P','DIV','BR','UL','OL','LI','BLOCKQUOTE','H1','H2','H3','PRE','CODE']);
  const note = v=>{
    if(!short(v))return false;
    const el=document.createElement('template');el.innerHTML=v;
    const tree=el.content.querySelectorAll('*');if(tree.length>5000)return false;
    return [...tree].every(n=>n.namespaceURI==='http://www.w3.org/1999/xhtml'&&formatting.has(n.tagName)&&[...n.attributes].every(a=>a.name==='style'&&/^(?:\s*(?:background-color|color)\s*:\s*(?:#[0-9a-fA-F]{3,8}|rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)|[a-zA-Z]{1,20})\s*;?\s*)+$/.test(a.value)));
  };
  const lessons = l => Array.isArray(l)&&l.length<=5000&&l.every(v=>fields(v,['id','text','done','note','pages'])&&small(v.text)&&bool(v.done)&&optional(v,'id',idText)&&optional(v,'note',note)&&optional(v,'pages',a=>Array.isArray(a)&&a.length<=5000&&a.every(note)));
  const studyRule = s => fields(s,['id','title','instructor','lessons'])&&idNum(s.id)&&small(s.title)&&optional(s,'instructor',small)&&lessons(s.lessons);
  const manualMoneyKey = 'los_money_studio_v1';
  const manualMoneyLabels = {goals:'Savings Goals',balance:'Assets & Liabilities',investments:'Investments Portfolio',debts:'Debt Tracker'};
  const emptyMoney = () => ({goals:[],balance:[],investments:[],debts:[]});
  const manualCents = v => idNum(v) && v <= 99999999999999;
  const manualNameKey = (row,key) => (key==='balance'?row.side+':':'')+row.name.trim().normalize('NFC').toLowerCase();
  const manualFields = {
    goals: {target: x=>manualCents(x)&&x>0,saved:manualCents,due:dayText},
    balance: {side: x=>x==='asset'||x==='liability',value:manualCents},
    investments: {cost:manualCents,value:manualCents},
    debts: {remaining:manualCents,minimum:manualCents,apr:manualCents,due:dayText},
  };
  const manualOptional = new Set(['due','minimum','apr']);
  const manualRules = value => fields(value,Object.keys(manualMoneyLabels)) && Object.keys(manualMoneyLabels).every(k=>{
    const checks=manualFields[k],rs=value[k];
    return list(rs,r=>fields(r,['id','name',...Object.keys(checks)]) && idText(r.id) && short(r.name) && r.name.length<=80 && !!r.name.trim() && Object.entries(checks).every(([f,valid])=>manualOptional.has(f)?optional(r,f,valid):valid(r[f]))) && new Set(rs.map(r=>manualNameKey(r,k))).size===rs.length;
  });
  function mergeManualMoney(current,incoming) {
    const data=emptyMoney(), notes=[];let added=0,kept=0;
    for(const [k,label] of Object.entries(manualMoneyLabels)){
      const ids=new Set(current[k].map(r=>r.id)),names=new Set(current[k].map(r=>manualNameKey(r,k)));
      const missing=incoming[k].filter(r=>!ids.has(r.id)&&!names.has(manualNameKey(r,k)));
      data[k]=[...current[k],...missing];added+=missing.length;kept+=incoming[k].length-missing.length;
      notes.push(`${label}: ${missing.length} to add · ${incoming[k].length-missing.length} kept`);
    }
    return {data,added,kept,notes};
  }
  const studiesMetaKey='los_second_brain_v1';
  const emptyStudiesMeta=()=>({books:[],tags:{},links:[]});
  const sourceRef=x=>typeof x==='string'&&x.length<=500&&/^(?:book|lesson|idea|course|study|project):(?:id|legacy):/.test(x)&&!x.includes('\u0000');
  const booksRule=b=>fields(b,['id','title','author','notes'])&&idText(b.id)&&short(b.title)&&!!b.title.trim()&&short(b.author)&&short(b.notes);
  const studyMetaRule=v=>fields(v,['books','tags','links'])&&list(v.books,booksRule)&&obj(v.tags)&&Object.keys(v.tags).length<=20000&&Object.entries(v.tags).every(([k,a])=>sourceRef(k)&&Array.isArray(a)&&a.length<=100&&a.every(x=>short(x)&&x.length<=1000))&&Array.isArray(v.links)&&v.links.length<=20000&&v.links.every(p=>Array.isArray(p)&&p.length===2&&p[0]!==p[1]&&p.every(sourceRef));
  const ideaRule=v=>fields(v,['id','title','content','category','board','x','y','zIndex','rotation','date'])&&idText(v.id)&&short(v.title)&&short(v.content)&&['category','date'].every(k=>optional(v,k,short))&&['x','y','zIndex','rotation'].every(k=>optional(v,k,money))&&optional(v,'board',b=>b===1||b===2);
  function mergeStudiesMeta(current,incoming){
    const b=mergeList(current.books,incoming.books),tags={...current.tags},links=[...current.links];
    let added=b.added,kept=b.kept;
    for(const [k,a] of Object.entries(incoming.tags)){if(has(tags,k))kept++;else{tags[k]=a;added++;}}
    const pair=p=>JSON.stringify([...p].sort());const recorded=new Set(links.map(pair));
    for(const p of incoming.links){const id=pair(p);if(recorded.has(id))kept++;else{recorded.add(id);links.push(p);added++;}}
    return {data:{books:b.data,tags,links},added,kept};
  }
  const consistencyKey='los_consistency_v1';
  const consistencyCommit=x=>fields(x,['id','kind','title','done'])&&short(x.id)&&x.id.length<=400&&['habit','task'].includes(x.kind)&&short(x.title)&&x.title.length<=240&&(x.done===null||bool(x.done));
  const consistencyRule=v=>fields(v,['activated','days'])&&dayText(v.activated)&&obj(v.days)&&Object.keys(v.days).length<=181&&Object.entries(v.days).every(([k,x])=>dayText(k)&&k>=v.activated&&fields(x,['date','plan','known','rest'])&&x.date===k&&bool(x.known)&&bool(x.rest)&&list(x.plan,consistencyCommit));
  function mergeConsistency(current,incoming){const days={...current.days};let added=0,kept=0;for(const [k,x] of Object.entries(incoming.days)){if(has(days,k))kept++;else{days[k]=x;added++;}}const cut=Object.keys(days).sort().slice(-181);return {data:{activated:[current.activated,incoming.activated].sort()[0],days:Object.fromEntries(cut.map(k=>[k,days[k]]))},added,kept};}
  const careerKey='los_career_center_v1';
  const emptyCareer=()=>({plans:{},skills:[]});
  const careerText=(v,n)=>short(v)&&v.length<=n;
  const safeHttps=v=>{if(v==='')return true;if(!careerText(v,8192))return false;try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}};
  const careerCv=v=>fields(v,['version','docId','url'])&&careerText(v.version,140)&&!!v.version.trim()&&optional(v,'docId',id=>id===null||idNum(id))&&optional(v,'url',safeHttps);
  const careerRound=r=>fields(r,['id','title','when','stage','prep','outcome'])&&idText(r.id)&&careerText(r.title,140)&&!!r.title.trim()&&timeText(r.when)&&r.when.includes('T')&&['scheduled','completed','canceled'].includes(r.stage)&&['prep','outcome'].every(k=>optional(r,k,v=>careerText(v,2200)));
  const careerFollow=f=>fields(f,['due','done','note'])&&dayText(f.due)&&optional(f,'done',v=>v===null||dayText(v))&&optional(f,'note',v=>careerText(v,2200));
  const careerPlan=p=>fields(p,['cv','next','rounds','follow'])&&list(p.rounds,careerRound)&&optional(p,'cv',careerCv)&&optional(p,'next',v=>careerText(v,2200))&&optional(p,'follow',careerFollow);
  const careerSkill=x=>fields(x,['id','name','source','next'])&&idText(x.id)&&careerText(x.name,140)&&!!x.name.trim()&&typeof x.source==='string'&&/^(?:[pc]:[0-9]{1,16}|l:[0-9]{1,16}:[a-zA-Z0-9_-]{1,100})$/.test(x.source)&&optional(x,'next',v=>careerText(v,2200));
  const careerRule=v=>fields(v,['plans','skills'])&&obj(v.plans)&&Object.keys(v.plans).length<=20000&&Object.entries(v.plans).every(([id,p])=>/^\d{1,16}$/.test(id)&&Number.isSafeInteger(Number(id))&&careerPlan(p))&&list(v.skills,careerSkill);
  function mergeCareer(current,incoming){const plans={...current.plans},skill=mergeList(current.skills,incoming.skills);let added=skill.added,kept=skill.kept;
    for(const [id,next] of Object.entries(incoming.plans)){
      if(!has(plans,id)){plans[id]=next;added++;continue;}
      const before=plans[id],rounds=mergeList(before.rounds,next.rounds);const v={...before,rounds:rounds.data};added+=rounds.added;kept+=rounds.kept;
      for(const p of ['cv','next','follow'])if(has(next,p)){if(has(before,p))kept++;else{v[p]=next[p];added++;}}
      plans[id]=v;
    }
    return {data:{plans,skills:skill.data},added,kept};
  }
  const rules = {
    os_calendar_events:['Calendar',v=>list(v,calendarRule)],
    os_jobs:['Job applications',v=>list(v,jobRule)],
    [careerKey]:['Job Tracker CV, interviews, follow-ups and skills',careerRule],
    timeLogs:['Time Tracker',v=>list(v,timeRule)],
    userProjects:['Projects',v=>list(v,projectRule)],
    userCourses:['Courses',v=>list(v,courseRule)],
    userStudies:['Study notes',v=>list(v,studyRule)],
    userIdeas:['Brainstorming',v=>list(v,ideaRule)],
    [studiesMetaKey]:['Study books, tags and links',studyMetaRule],
    [consistencyKey]:['Life Consistency history',consistencyRule],
    userTasks: ['Daily planner', v => list(v,x=>fields(x,['id','title','status','tag','priority','archived','completedAt','source','calendarId','projectLink']) &&
      (idText(x.id)||idNum(x.id)) && small(x.title) && ['todo','doing','done'].includes(x.status) && optional(x,'tag',small) && optional(x,'priority',small) &&
      optional(x,'archived',v=>typeof v==='boolean') && optional(x,'completedAt',v=>v===null||small(v)) && optional(x,'source',small) && optional(x,'calendarId',v=>idText(v)||idNum(v)) && optional(x,'projectLink',projectLink))],
    userHabits: ['Habits', v => list(v,x=>fields(x,['id','name','completed','history']) && (idText(x.id)||idNum(x.id)) && small(x.name) &&
      typeof x.completed==='boolean' && Array.isArray(x.history) && x.history.length<=20000 && x.history.every(d=>typeof d==='string' && /^\d{4}-\d{2}-\d{2}$/.test(d)))],
    os_finance_v3: ['Finances', finance],
    [manualMoneyKey]: ['Manual finance trackers', manualRules],
    os_goals_v1: ['Goals', v => list(v,x=>fields(x,['id','title','type','cat','desc','date','rawDate','progress']) && idNum(x.id) && small(x.title) &&
      ['type','cat','desc','date','rawDate'].every(k=>optional(x,k,small)) && Number.isInteger(x.progress) && x.progress>=0 && x.progress<=100)],
    os_journal: ['Journal', v => list(v,x=>fields(x,['id','date','time','mood','tag','text']) && idNum(x.id) && small(x.text) &&
      ['date','time','mood','tag'].every(k=>optional(x,k,small)))],
  };
  // Profile, logs, mind map and file list: added only where this device has none.
  const scalar = v => small(v) || money(v) || bool(v);
  const record = names => v => fields(v,names) && Object.values(v).every(scalar);
  const rows = names => v => Array.isArray(v) && v.length<=20000 && v.every(record(names));
  // web links, or a Windows file path saved from a laptop; never script or data URLs
  const link = v => typeof v==='string' && v.length<=8192 && (/^https?:\/\/[^\s"'<>\\]+$/.test(v) || /^[A-Za-z]:\\[^"'<>\u0000-\u001f]*$/.test(v));
  const folder = (v,depth=0) => depth<20 && fields(v,['id','name','folders','files']) && idText(v.id) && small(v.name) && Array.isArray(v.folders) && v.folders.every(f=>folder(f,depth+1)) && Array.isArray(v.files) && v.files.every(f=>fields(f,['id','name','url'])&&idText(f.id)&&small(f.name)&&link(f.url));
  const fillEmpty = empty => (current,incoming) => empty(current) && !empty(incoming) ? {data:incoming,added:1,kept:0} : {data:current,added:0,kept:1};
  const mergeRows = (current,incoming) => { const seen=new Set(current.map(x=>JSON.stringify(x))); const add=incoming.filter(x=>!seen.has(JSON.stringify(x))); return {data:[...current,...add],added:add.length,kept:incoming.length-add.length}; };
  const noList = v => !v.length, noKeys = v => !Object.keys(v).length, noFiles = v => !v.folders?.length && !v.files?.length;
  // File Manager: add the incoming folders and links to what is already there, matched by id
  const countLinks = n => (n.folders || []).reduce((s, f) => s + 1 + countLinks(f), 0) + (n.files || []).length;
  const mergeFolder = (a, b) => {
    const out = {id: a.id, name: a.name, folders: [...(a.folders || [])], files: [...(a.files || [])]};
    for (const f of (b.folders || [])) {
      const i = out.folders.findIndex(x => String(x.id) === String(f.id));
      if (i === -1) out.folders.push(f); else out.folders[i] = mergeFolder(out.folders[i], f);
    }
    for (const f of (b.files || [])) if (!out.files.some(x => String(x.id) === String(f.id))) out.files.push(f);
    return out;
  };
  const mergeLinks = (current, incoming) => {
    const before = countLinks(current), data = mergeFolder(current, incoming);
    return {data, added: countLinks(data) - before, kept: before};
  };
  // records that carry an id are matched on it, so a newer copy of the same record never doubles up
  const rowKey = x => (x.id === undefined || x.id === null) ? 'c:' + JSON.stringify(x) : 'id:' + String(x.id);
  const mergeRowsById = (current,incoming) => { const seen=new Set(current.map(rowKey)); const add=incoming.filter(x=>!seen.has(rowKey(x))); return {data:[...current,...add],added:add.length,kept:incoming.length-add.length}; };
  // AI Resources Directory: folders of tools. Additive only, matched by folder name and link.
  const aiTool = t => fields(t,['name','desc','link']) && short(t.name) && !!t.name.trim() && t.name.length<=200 &&
    optional(t,'desc',short) && typeof t.link==='string' && /^https:\/\/[^\s"'<>\\]+$/.test(t.link) && t.link.length<=8192;
  const aiDirectory = v => obj(v) && Object.keys(v).length<=200 && Object.entries(v).every(([folderName,list]) =>
    short(folderName) && !!folderName.trim() && folderName.length<=80 && Array.isArray(list) && list.length<=500 && list.every(aiTool));
  function mergeAiDirectory(current, incoming) {
    const data = {};
    let added = 0, kept = 0;
    for (const [name, list] of Object.entries(current)) data[name] = [...list];
    for (const [name, list] of Object.entries(incoming)) {
      if (!data[name]) data[name] = [];
      for (const tool of list) {
        if (data[name].some(t => t.link === tool.link)) { kept++; continue; }
        data[name].push(tool); added++;
      }
    }
    return {data, added, kept};
  }
  const extras = {
    lifeData: ['Daily focus log', rows(['date','type','must','growth','future','wake','study','gym','delay','rating']), mergeRows, []],
    userPersonality: ['Personality traits', rows(['id','name','level','notes']), mergeRowsById, []],
    userExperience: ['Experience', rows(['id','role','company','location','start','end','desc']), mergeRowsById, []],
    userProfileInfo: ['Profile', record(['name','title','Mail','phone','archetype']), fillEmpty(noKeys), {}],
    userHealth: ['Health numbers', record(['weight','water','sleep']), fillEmpty(noKeys), {}],
    mindmapNodes: ['Mind map ideas', rows(['id','text','x','y']), fillEmpty(noList), []],
    mindmapLinks: ['Mind map links', rows(['from','to']), fillEmpty(noList), []],
    myFileData: ['File Manager links', v=>folder(v), mergeLinks, {id:'root',name:'Home',folders:[],files:[]}],
    os_ai_directory: ['AI Resources Directory', aiDirectory, mergeAiDirectory, {}],
  };
  for (const [key,[label,check]] of Object.entries(extras)) rules[key]=[label,check];
  const status = document.getElementById('lifeos-backup-status');
  const dialog = document.getElementById('lifeos-restore');
  const preview = document.getElementById('lifeos-restore-preview');
  const apply = document.getElementById('lifeos-restore-apply');
  const input = document.getElementById('lifeos-backup-file');
  let pending;
  let reportTimer; const report = line => {clearTimeout(reportTimer);status.hidden=false;status.textContent=line;reportTimer=setTimeout(()=>{status.hidden=true;},12000);};
  const mergeList = (current,incoming) => {
    const ids = new Set(current.map(x=>String(x.id)));
    const add = incoming.filter(x=>!ids.has(String(x.id)));
    return {data:[...current,...add],added:add.length,kept:incoming.length-add.length};
  };
  function mergeFinance(current,incoming) {
    const data=structuredClone(current); let added=0,kept=0;
    for (const [y, v] of Object.entries(incoming.years)) {
      data.years[y] ??= {months:{}};
      for (const [m,source] of Object.entries(v.months)) {
        const existing=data.years[y].months[m];
        if (!existing) { data.years[y].months[m]=source; added+=1+source.transactions.length; continue; }
        const result=mergeList(existing.transactions,source.transactions);
        existing.transactions=result.data;
        added+=result.added; kept+=1+result.kept;
        if (has(source,'budgetShares')) {
          if (has(existing,'budgetShares')) kept++;
          else {existing.budgetShares=source.budgetShares;added++;}
        }
      }
    }
    return {data,added,kept};
  }
  function snapshot() {
    const data={}, skipped=[];
    for (const [key,[label,check]] of Object.entries(rules)) {
      const raw=localStorage.getItem(key);
      if (raw===null) continue;
      try { const value=JSON.parse(raw); if (!check(value)) throw Error(); data[key]=value; }
      catch { skipped.push(label); }
    }
    return {format,version:1,createdAt:new Date().toISOString(),data,skipped};
  }
  const docText = (v,max) => typeof v==='string' && v.length<=max && !v.includes('\u0000');
  const fileMime = v => typeof v==='string' && v.length<=150 && /^[a-z0-9!#$%&'*+.^_`|~\/-]*$/i.test(v);
  const fileName = v => docText(v,500) && !/[\u0000-\u001f\u007f/\\]/.test(v);
  const dateText = v => typeof v==='string' && v.length===24 && Number.isFinite(Date.parse(v)) && new Date(v).toISOString()===v;
  const recordValid = v => fields(v,['id','name','expiryDate','category','notes','type','updatedAt','attachment']) && idNum(v.id) && docText(v.name,1000) && docText(v.category,1000) && docText(v.notes,50000) && docText(v.expiryDate,64) && fileMime(v.type) && (v.updatedAt===null||dateText(v.updatedAt)) && has(v,'attachment');
  const blobAsBase64 = blob => new Promise((resolve,reject)=>{
    const reader=new FileReader();reader.onload=()=>{const text=reader.result;const i=text.indexOf(',');if(i===-1) reject(Error());else resolve(text.slice(i+1));};
    reader.onerror=reader.onabort=()=>reject(Error()); reader.readAsDataURL(blob);
  });
  async function snapshotVault() {
    const docs=await Vault.getAllDocs();
    if(docs.length>3000 || docs.reduce((n,d)=>n+(d.file instanceof Blob?d.file.size:0),0)>attachmentCapacity) throw Error(storageLimitMessage);
    const out=[];
    for(const d of docs){
      if(d.file!=null && !(d.file instanceof Blob))throw Error('A Document Vault attachment could not be read. No backup was created; the original is unchanged.');
      const f=d.file; const last=d.updatedAt?new Date(d.updatedAt):null;
      const doc={id:d.id,name:d.name,category:d.category,expiryDate:d.expiryDate,notes:d.notes??'',type:d.type||f?.type||'',updatedAt:last&&Number.isFinite(+last)?last.toISOString():null,attachment:null};
      if(!recordValid(doc))throw Error('A Document Vault record could not be read. No backup was created; the original is unchanged.');
      if(f){
        const type=f.type||doc.type;
        if(!fileMime(type)) throw Error('A Document Vault attachment has an unsupported file type. No backup was created; the original is unchanged.');
        const original=f.name||d.name||'Attachment';
        const name=original.replace(/[\u0000-\u001f\u007f/\\]/g,'_').slice(0,500)||'Attachment';
        doc.attachment={name,type,size:f.size,lastModified:Number.isSafeInteger(f.lastModified)&&f.lastModified>=0?f.lastModified:0,base64:await blobAsBase64(f)};
      }
      out.push(doc);
    }
    return out;
  }
  function readVault(data){
    const invalid='Document Vault in this backup is invalid. No data was changed.';
    if(!Array.isArray(data)||data.length>3000||!data.every(recordValid)||new Set(data.map(d=>d.id)).size!==data.length)throw Error(invalid);
    let total=0;
    return data.map(d=>{
      const a=d.attachment; let file=null;
      if(a!==null){
        if(!fields(a,['name','type','size','lastModified','base64'])||!fileName(a.name)||!a.name||!fileMime(a.type)||!idNum(a.size)||!idNum(a.lastModified)||typeof a.base64!=='string'||a.base64.length!==4*Math.ceil(a.size/3)||(total+=a.size)>attachmentCapacity)throw Error(invalid);
        const parts=[];let bytes=0;
        for(let i=0;i<a.base64.length;i+=65536){
          const part=a.base64.slice(i,i+65536);let raw;
          try {raw=atob(part);if(btoa(raw)!==part||(i+65536<a.base64.length&&part.endsWith('=')))throw Error();} catch{throw Error(invalid);}
          const buf=new Uint8Array(raw.length);for(let j=0;j<raw.length;j++)buf[j]=raw.charCodeAt(j);bytes+=buf.length;parts.push(buf);
        }
        if(bytes!==a.size)throw Error(invalid);
        file=new File(parts,a.name,{type:a.type,lastModified:a.lastModified});
      }
      return {id:d.id,name:d.name,expiryDate:d.expiryDate,category:d.category,notes:d.notes,type:d.type,updatedAt:d.updatedAt===null?null:new Date(d.updatedAt),file};
    });
  }
  const isPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  let savePanel;
  // On a phone the download has to come from a tap: a scripted click on a JSON blob is handed to
  // whatever app claims the type ("Open with WPS Office") instead of being saved to Downloads.
  function showSave(name,href,blob) {
    if (savePanel) savePanel.remove();
    const panel=document.createElement('div');
    panel.id='lifeos-backup-save';
    panel.setAttribute('role','dialog');
    panel.setAttribute('aria-label','Save backup');
    panel.style.cssText='position:fixed;z-index:1002;left:50%;transform:translateX(-50%);bottom:64px;width:min(420px,calc(100% - 24px));background:#161b2a;color:#f1f5f9;border:1px solid #64748b;border-radius:12px;padding:14px;font-size:13px;line-height:1.5;box-shadow:0 12px 30px rgba(0,0,0,.45)';
    const text=document.createElement('p');
    text.style.cssText='margin:0 0 10px';
    text.textContent=`Backup ready: ${name}. Tap Save the file and it goes to your Downloads folder.`;
    const row=document.createElement('div');
    row.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
    const save=document.createElement('a');
    save.href=href;save.download=name;save.textContent='Save the file';
    save.style.cssText='flex:1 1 140px;text-align:center;text-decoration:none;background:#3b82f6;color:#fff;padding:11px;border-radius:8px;font-weight:600';
    row.append(save);
    const file=new File([blob],name,{type:'application/json'});
    if (navigator.canShare?.({files:[file]})) {
      const share=document.createElement('button');
      share.type='button';share.textContent='Send to another app';
      share.style.cssText='flex:1 1 140px;background:transparent;color:#f1f5f9;border:1px solid #64748b;padding:11px;border-radius:8px;font-size:13px';
      share.addEventListener('click',()=>{navigator.share({files:[file],title:name}).catch(()=>{});});
      row.append(share);
    }
    const done=document.createElement('button');
    done.type='button';done.textContent='Done';
    done.style.cssText='flex:0 0 70px;background:transparent;color:#94a3b8;border:1px solid #334155;padding:11px;border-radius:8px;font-size:13px';
    done.addEventListener('click',()=>{panel.remove();savePanel=null;URL.revokeObjectURL(href);});
    row.append(done);
    panel.append(text,row);
    document.body.append(panel);
    savePanel=panel;
  }
  async function download() {
    if(exporting.disabled)return;
    exporting.disabled=true;report('Preparing your local backup…');
    try {
      const saved=snapshot();saved.version=2;saved.vault=await snapshotVault();
      const blob=new Blob([JSON.stringify(saved)],{type:'application/octet-stream'});
      if (blob.size>limit) {report(storageLimitMessage);return;}
      if (!Object.keys(saved.data).length && !saved.vault.length) {report('No supported data is ready to back up. Nothing was changed.');return;}
      const name=`LifeOS_Backup_${saved.createdAt.slice(0,10)}.json`;
      const href=URL.createObjectURL(blob);
      if (isPhone) showSave(name,href,blob);
      else {
        const a=document.createElement('a');
        a.href=href;a.download=name;a.rel='noopener';a.style.display='none';
        document.body.append(a);a.click();a.remove();
        setTimeout(()=>URL.revokeObjectURL(href),60000);
      }
      const skipped=saved.skipped.length?` Could not include: ${saved.skipped.join(', ')}. The original data remains on this device.`:'';
      report(isPhone ? `Backup ready.${skipped} Tap Save the file, then keep the file private.` : `Backup download started.${skipped} This file is not encrypted. Keep it private.`);
    } catch (error) {
      const message = error?.message;
      report(message===storageLimitMessage || (typeof message==='string' && message.startsWith('A Document Vault ')) ? message : 'Could not export the complete backup from this browser. No data was changed.');
    } finally {exporting.disabled=false;}
  }
  function prepare(doc) {
    if (!obj(doc)||doc.format!==format||![1,2].includes(doc.version)||!obj(doc.data)) throw Error('Choose a LifeOS local backup. No data was changed.');
    const writes=[], notes=[];
    for (const key of Object.keys(doc.data)) {
      if (!has(rules,key)) { notes.push('An unsupported section was ignored.'); continue; }
      const [label,check]=rules[key]; const incoming=doc.data[key];
      if (!check(incoming)) throw Error(`${label} in this backup is invalid. No data was changed.`);
      const prior=localStorage.getItem(key); let existing;
      try { existing=prior===null?(key==='os_finance_v3'?{years:{}}:key===manualMoneyKey?emptyMoney():key===studiesMetaKey?emptyStudiesMeta():key===consistencyKey?{activated:incoming.activated,days:{}}:key===careerKey?emptyCareer():has(extras,key)?structuredClone(extras[key][3]):[]):JSON.parse(prior); } catch { existing=null; }
      if (!check(existing)) { notes.push(`${label}: existing data was left untouched.`); continue; }
      const merged=(key==='os_finance_v3'?mergeFinance:key===manualMoneyKey?mergeManualMoney:key===studiesMetaKey?mergeStudiesMeta:key===consistencyKey?mergeConsistency:key===careerKey?mergeCareer:has(extras,key)?extras[key][2]:mergeList)(existing,incoming);
      if (key==='mindmapLinks' && localStorage.getItem('mindmapNodes')!==null && JSON.parse(localStorage.getItem('mindmapNodes'))?.length) { notes.push(`${label}: existing mind map was left untouched.`); continue; }
      if (merged.added) writes.push({key,prior,value:JSON.stringify(merged.data)});
      if(merged.notes) notes.push(...merged.notes);
      else notes.push(`${label}: ${merged.added} to add, ${merged.kept} already present and unchanged.`);
    }
    return {writes,notes,vault:doc.version===2?readVault(doc.vault):null};
  }
  input.addEventListener('change',async () => {
    if(restoring)return;pending=null; const file=input.files?.[0]; input.value=''; if(!file)return;
    if(file.size>limit){report('This file is too large. No data was changed.');return;}
    try {
      let doc; try { doc=JSON.parse(await file.text()); } catch { throw Error('This is not a valid JSON file. No data was changed.'); }
      const candidate=prepare(doc);preview.textContent='';
      if(candidate.vault?.length){
        try {await Vault.initDB();}catch{throw Error('Document Vault could not open. No data was changed.');}
        const ids=new Set(await new Promise((resolve,reject)=>{
          const req=Vault.db.transaction(Vault.storeName).objectStore(Vault.storeName).getAllKeys();
          req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(Error('Could not read Document Vault. No data was changed.'));
        }));
        const all=candidate.vault;
        candidate.vault=all.filter(d=>!ids.has(d.id));
        candidate.notes.push(`Document Vault: ${candidate.vault.length} to add (${candidate.vault.filter(d=>d.file).length} with attachments), ${all.length-candidate.vault.length} already present and unchanged.`);
      }
      clearTimeout(reportTimer);status.hidden=true;status.textContent='';
      pending=candidate;
      for (const line of pending.notes) { const li=document.createElement('li');li.textContent=line;preview.append(li); }
      if(!pending.notes.length){const li=document.createElement('li');li.textContent='The file has no supported records.';preview.append(li);}
      apply.disabled=!pending.writes.length&&!pending.vault?.length;dialog.showModal();
    } catch(e) { report(e instanceof Error ? e.message : 'Could not read this backup. No data was changed.'); }
  });
  const stale='Data changed while the preview was open. Open the file again to review the updated preview.';
  apply.addEventListener('click',async () => {
    if(restoring||!pending||(!pending.writes.length&&!pending.vault?.length))return;
    const {writes,vault}=pending;pending=null;restoring=true;apply.disabled=true;
    const applied=[];
    let failure='Could not restore from this browser. Earlier changes were undone.';
    const applyLocal=()=>{
      if(writes.some(x=>localStorage.getItem(x.key)!==x.prior)){failure=stale;throw Error();}
      for(const x of writes){localStorage.setItem(x.key,x.value);applied.push(x);}
    };
    dialog.addEventListener('cancel',blockCancel);
    const cancel=dialog.querySelector('form button');cancel.disabled=true;
    try {
      if(vault?.length){
        await Vault.initDB();
        await new Promise((resolve,reject)=>{
          const transaction=Vault.db.transaction(Vault.storeName,'readwrite');
          transaction.oncomplete=resolve;transaction.onabort=()=>reject(Error());
          const store=transaction.objectStore(Vault.storeName), keys=store.getAllKeys();
          keys.onsuccess=()=>{
            try{
              const ids=new Set(keys.result);
              if(vault.some(d=>ids.has(d.id))){failure=stale;throw Error();}
              for(const d of vault)store.add(d);
              applyLocal();
            }catch{transaction.abort();}
          };
        });
      } else applyLocal();
    }catch{
      let rollbackFailed=false;
      for(const x of applied.reverse())try{
        if(localStorage.getItem(x.key)!==x.value){rollbackFailed=true;continue;}
        if(x.prior===null)localStorage.removeItem(x.key);else localStorage.setItem(x.key,x.prior);
      }catch{rollbackFailed=true;}
      report(rollbackFailed?'Could not finish or fully roll back. Keep your backup and do not clear browser data.':failure);
      dialog.close();return;
    }finally{restoring=false;cancel.disabled=false;dialog.removeEventListener('cancel',blockCancel);}
    dialog.close();report('Restore complete. Reloading LifeOS…');setTimeout(()=>location.reload(),650);
  });
  function blockCancel(event){event.preventDefault();}
  dialog.addEventListener('close',()=>{pending=null;});
  document.getElementById('lifeos-backup-export').addEventListener('click',download);
  document.getElementById('lifeos-backup-import').addEventListener('click',()=>input.click());
  // Disable new credential writes, without changing or reading any stored user values.
  if(typeof CredentialVault==='object') {
    let revealing=false;
    const el=(type,text,cls)=>{const node=document.createElement(type);if(text)node.textContent=text;if(cls)node.className=cls;return node;};
    CredentialVault.loadAccounts=function(){
      if(!revealing)return;
      const grid=this.accountsGrid;
      grid.replaceChildren();
      let accounts;
      try {accounts=this.getAccounts();if(!Array.isArray(accounts))throw Error();} catch {grid.append(el('p','Existing data could not be read. It was not changed.'));return;}
      const query=this.searchInput?.value.trim().toLowerCase()||'';
      const val=v=>typeof v==='string'?v:'';
      for(const account of accounts){
        if(!account||typeof account!=='object')continue;
        const site=val(account.site), user=val(account.user), email=val(account.email), url=val(account.url);
        if(query&&![site,user,email,url].some(s=>s.toLowerCase().includes(query)))continue;
        const card=el('div','','account-card');card.append(el('h4',site||'Saved account'));
        if(url)card.append(el('p',url));
        const status=el('p');status.setAttribute('role','status');
        for(const [label,value] of [['Username',user],['Email',email],['Password',val(account.password)]]){
          if(!value)continue;
          const row=el('div','','detail-row');
          row.append(el('span',label==='Password'?'Password: ••••••••':`${label}: ${value}`));
          const copy=el('button',`Copy ${label.toLowerCase()}`);copy.type='button';
          copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(value);status.textContent=`${label} copied.`;}catch{status.textContent='This browser did not allow copying.';}});
          row.append(copy);card.append(row);
        }
        const remove=el('button','Remove this entry');remove.type='button';
        remove.addEventListener('click',()=>this.deleteAccount(account.id));card.append(remove,status);grid.append(card);
      }
      if(!grid.children.length)grid.append(el('p',query?'No matching entries.':'No accounts saved in this browser.'));
    };
    CredentialVault.unlockVault=function(){
      revealing=!revealing;
      this.secureArea.classList.toggle('hidden',!revealing);
      this.secureArea.style.display=revealing?'block':'none';
      this.unlockButton.setAttribute('aria-expanded',String(revealing));
      this.unlockButton.textContent=revealing?'Hide existing entries':'Show existing entries on this device';
      if(revealing) this.loadAccounts(); else this.accountsGrid.replaceChildren();
    };
    CredentialVault.saveAccount=()=>{ alert('New passwords cannot be saved here. Use a trusted password manager.'); };
  }
})();
