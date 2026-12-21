/* LifeOS local backups. This reads only the data types listed below. */
(() => {
  'use strict';
  const format = 'LifeOS local data backup';
  const limit = 6 * 1024 * 1024;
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
  const finance = v => fields(v,['years']) && obj(v.years) && Object.keys(v.years).length <= 100 && Object.entries(v.years).every(([y,yv])=>
    /^\d{4}$/.test(y) && fields(yv,['months']) && obj(yv.months) && Object.entries(yv.months).every(([m,mv])=>
      /^(?:[0-9]|1[01])$/.test(m) && fields(mv,['salary','transactions']) && money(mv.salary) && list(mv.transactions,tx)));
  const rules = {
    userTasks: ['Daily planner', v => list(v,x=>fields(x,['id','title','status','tag','priority','archived','completedAt','source']) &&
      (idText(x.id)||idNum(x.id)) && small(x.title) && ['todo','doing','done'].includes(x.status) && optional(x,'tag',small) && optional(x,'priority',small) &&
      optional(x,'archived',v=>typeof v==='boolean') && optional(x,'completedAt',small) && optional(x,'source',small))],
    userHabits: ['Habits', v => list(v,x=>fields(x,['id','name','completed','history']) && (idText(x.id)||idNum(x.id)) && small(x.name) &&
      typeof x.completed==='boolean' && Array.isArray(x.history) && x.history.length<=20000 && x.history.every(d=>typeof d==='string' && /^\d{4}-\d{2}-\d{2}$/.test(d)))],
    os_finance_v3: ['Finances', finance],
    os_goals_v1: ['Goals', v => list(v,x=>fields(x,['id','title','type','cat','desc','date','rawDate','progress']) && idNum(x.id) && small(x.title) &&
      ['type','cat','desc','date','rawDate'].every(k=>optional(x,k,small)) && Number.isInteger(x.progress) && x.progress>=0 && x.progress<=100)],
    os_journal: ['Journal', v => list(v,x=>fields(x,['id','date','time','mood','tag','text']) && idNum(x.id) && small(x.text) &&
      ['date','time','mood','tag'].every(k=>optional(x,k,small)))],
  };
  const status = document.getElementById('lifeos-backup-status');
  const dialog = document.getElementById('lifeos-restore');
  const preview = document.getElementById('lifeos-restore-preview');
  const apply = document.getElementById('lifeos-restore-apply');
  const input = document.getElementById('lifeos-backup-file');
  let pending;
  const report = line => { status.textContent=line; };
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
  function download() {
    try {
      const saved=snapshot(), blob=new Blob([JSON.stringify(saved,null,2)],{type:'application/json'});
      if (blob.size>limit) { report('This backup is too large. Nothing was changed.'); return; }
      if (!Object.keys(saved.data).length) {report('No supported data is ready to back up. Nothing was changed.');return;}
      const href=URL.createObjectURL(blob), a=document.createElement('a');
      a.href=href;a.download=`LifeOS_Backup_${saved.createdAt.slice(0,10)}.json`;document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(href),60000);
      report(saved.skipped.length ? `Backup download started. Could not include: ${saved.skipped.join(', ')}. The original data remains on this device.` : 'Backup download started. Keep this file private.');
    } catch { report('Could not export from this browser. Nothing was changed.'); }
  }
  function prepare(doc) {
    if (!obj(doc)||doc.format!==format||doc.version!==1||!obj(doc.data)) throw Error('Choose a LifeOS backup created by this version. No data was changed.');
    const writes=[], notes=[];
    for (const key of Object.keys(doc.data)) {
      if (!has(rules,key)) { notes.push('An unsupported section was ignored.'); continue; }
      const [label,check]=rules[key]; const incoming=doc.data[key];
      if (!check(incoming)) throw Error(`${label} in this backup is invalid. No data was changed.`);
      const prior=localStorage.getItem(key); let existing;
      try { existing=prior===null?(key==='os_finance_v3'?{years:{}}:[]):JSON.parse(prior); } catch { existing=null; }
      if (!check(existing)) { notes.push(`${label}: existing data was left untouched.`); continue; }
      const merged=(key==='os_finance_v3'?mergeFinance:mergeList)(existing,incoming);
      if (merged.added) writes.push({key,prior,value:JSON.stringify(merged.data)});
      notes.push(`${label}: ${merged.added} to add, ${merged.kept} already present and unchanged.`);
    }
    return {writes,notes};
  }
  input.addEventListener('change',async () => {
    pending=null; const file=input.files?.[0]; input.value=''; if(!file)return;
    if(file.size>limit){report('This file is too large. No data was changed.');return;}
    try {
      let doc; try { doc=JSON.parse(await file.text()); } catch { throw Error('This is not a valid JSON file. No data was changed.'); }
      pending=prepare(doc);preview.textContent='';
      for (const line of pending.notes) { const li=document.createElement('li');li.textContent=line;preview.append(li); }
      if(!pending.notes.length){const li=document.createElement('li');li.textContent='The file has no supported records.';preview.append(li);}
      apply.disabled=!pending.writes.length;dialog.showModal();
    } catch(e) { report(e instanceof Error ? e.message : 'Could not read this backup. No data was changed.'); }
  });
  apply.addEventListener('click',() => {
    if(!pending?.writes.length)return;
    const writes=pending.writes; pending=null;
    if(writes.some(x=>localStorage.getItem(x.key)!==x.prior)){dialog.close();report('Data changed while the preview was open. Open the file again to review the updated preview.');return;}
    const applied=[];
    try {
      for (const x of writes) {localStorage.setItem(x.key,x.value);applied.push(x);}
    } catch {
      let rollbackFailed=false;
      for(const x of applied.reverse()){ try {if(x.prior===null)localStorage.removeItem(x.key);else localStorage.setItem(x.key,x.prior);} catch { rollbackFailed=true; } }
      dialog.close();report(rollbackFailed?'Could not finish or fully roll back. Keep your backup and do not clear browser data.':'Could not restore from this browser. Earlier changes were undone.');return;
    }
    dialog.close();report('Restore complete. Reloading LifeOS…');setTimeout(()=>location.reload(),650);
  });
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
