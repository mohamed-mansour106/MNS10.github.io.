(() => {
    'use strict';
    const root = document.getElementById('money-studio');
    if (!root) return;
    const $ = id => document.getElementById(id);
    const KEY = 'los_money_studio_v1';
    const number = new Intl.NumberFormat('en-AE', {minimumFractionDigits: 0, maximumFractionDigits: 2});
    const monthShort = new Intl.DateTimeFormat('en', {month:'short'});
    const monthLong = new Intl.DateTimeFormat('en', {month:'long', year:'numeric'});
    const form = $('ms-editor-form'), dialog = $('ms-editor');
    const definitions = {
        goals: {singular:'goal', list:'ms-goal-list', empty:'No savings goals yet.', fields:[['target','Target amount','money',true,.01],['saved','Amount set aside','money',true],['due','Target date','date']]},
        balance: {singular:'item', list:'ms-balance-list', empty:'No assets or liabilities tracked yet.', fields:[['side','Type','side',true],['value','Current amount','money',true]]},
        investments: {singular:'holding', list:'ms-investment-list', empty:'No holdings tracked yet.', fields:[['cost','Cost','money',true],['value','Current value','money',true]]},
        debts: {singular:'debt', list:'ms-debt-list', empty:'No debts tracked yet.', fields:[['remaining','Remaining balance','money',true],['minimum','Minimum payment','money'],['apr','Annual interest rate (%)','number'],['due','Next payment date','date']]}
    };
    const EMPTY = () => ({goals:[],balance:[],investments:[],debts:[]});
    const read = () => {
        const raw = localStorage.getItem(KEY);
        if (raw === null) return EMPTY();
        const data = JSON.parse(raw);
        if (!data || Object.entries(definitions).some(([k,d]) => !Array.isArray(data[k]) || data[k].some(r => !r || typeof r.id !== 'string' || typeof r.name !== 'string' || d.fields.some(([id,,type,required,min]) => (r[id] == null ? required : (type === 'money' || type === 'number') ? !Number.isSafeInteger(r[id]) || r[id] < (min ? Math.round(min*100) : 0) : type === 'side' ? !['asset','liability'].includes(r[id]) : typeof r[id] !== 'string'))))) throw Error('Invalid stored records');
        return data;
    };
    const money = x => x == null ? 'No data' : `${x < 0 ? '−' : ''}AED ${number.format(Math.abs(x)/100)}`;
    const cents = n => (typeof n === 'number' || (typeof n === 'string' && n.trim())) && Number.isFinite(Number(n)) && Number.isSafeInteger(Math.round(Number(n)*100)) ? Math.round(Number(n)*100) : null;
    const sum = (list,key) => list.reduce((total,r) => total+r[key], 0);
    const node = (tag, cls, str) => { const el=document.createElement(tag); if(cls) el.className=cls; if(str!==undefined) el.textContent=str; return el; };
    const text = (id,str) => { $(id).textContent=str; };
    const paint = (id,value,signed=false) => { const el=$(id); el.textContent=money(value); el.classList.toggle('ms-negative',signed && value<0); el.classList.toggle('ms-positive',signed && value>0); };
    function cashFlow() {
        const y=$('fin-year'), m=$('fin-month');
        if (!y.value || !m.value) return;
        let data={};
        try { data=JSON.parse(localStorage.getItem('os_finance_v3'))?.years || {}; } catch {}
        const series=Array.from({length:6},(_,i)=>{
            const date=new Date(Number(y.value),Number(m.value)-5+i,1);
            const record=data[date.getFullYear()]?.months?.[date.getMonth()];
            return {date,income:cents(record?.salary),expenses:Array.isArray(record?.transactions)?record.transactions.reduce((s,t)=>s+(cents(t?.amount)??0),0):null};
        });
        const active=series.at(-1);
        paint('ms-income',active.income); paint('ms-expenses',active.expenses);
        const total=active.income==null || active.expenses==null ? null : active.income-active.expenses;
        paint('ms-flow',total,true);
        text('ms-flow-note',total===null?'Income minus expenses':total<0?'Expenses exceeded income':'Income minus expenses');
        text('ms-cash-period',`${monthLong.format(active.date)} · Last six months`);
        const values=series.flatMap(a=>[a.income??0,a.expenses??0]);
        const high=Math.max(1,...values), low=Math.min(0,...values), span=high-low, baseline=-low*100/span;
        const trend=$('ms-trend'), exact=$('ms-trend-data');
        trend.replaceChildren(); exact.replaceChildren();
        if (series.every(a=>a.income===null&&a.expenses===null)) {
            trend.classList.add('ms-trend-empty');trend.append(node('p','ms-muted','No income or expense records in these six months.'));
        } else {
            trend.classList.remove('ms-trend-empty');
            for (const info of series) {
                const group=node('div','ms-trend-group');group.setAttribute('role','listitem');group.setAttribute('aria-label',`${monthLong.format(info.date)}: ${money(info.income)} income, ${money(info.expenses)} expenses`);
                const bars=node('div','ms-trend-bars');bars.setAttribute('aria-hidden','true');
                bars.style.setProperty('--ms-baseline',`${baseline}%`);
                for(const v of [info.income,info.expenses]) {
                    const slot=node('span','ms-bar-slot');
                    if(v!==null){const bar=node('i',v===0?'ms-zero':'');bar.style.height=`${Math.abs(v)*100/span}%`;bar.style.bottom=`${(Math.min(0,v)-low)*100/span}%`;slot.append(bar);}
                    bars.append(slot);
                }
                group.append(bars,node('b',null,monthShort.format(info.date)));trend.append(group);
            }
        }
        const row=(a,b,c)=>{const line=node('div','ms-month-row');line.append(node('span',null,a),node('span',null,b),node('span',null,c));exact.append(line);};
        row('Month','Income','Expenses');for(const info of series) row(monthShort.format(info.date),money(info.income),money(info.expenses));
    }
    function renderManual() {
        let state;
        try { state=read(); } catch {state=null;}
        const {goals,balance,investments,debts}=state??EMPTY();
        const asset=sum(balance.filter(r=>r.side==='asset'),'value')+sum(investments,'value'), liability=sum(balance.filter(r=>r.side==='liability'),'value')+sum(debts,'remaining');
        const recorded=Boolean(balance.length+investments.length+debts.length);
        paint('ms-net',recorded?asset-liability:null,true);paint('ms-assets-total',recorded?asset:null);paint('ms-liabilities-total',recorded?liability:null);
        paint('ms-portfolio-total',investments.length?sum(investments,'value'):null);paint('ms-portfolio-gain',investments.length?sum(investments,'value')-sum(investments,'cost'):null,true);
        const min=debts.filter(r=>r.remaining>0&&r.minimum!=null);
        paint('ms-debt-total',debts.length?sum(debts,'remaining'):null);paint('ms-debt-minimums',min.length?sum(min,'minimum'):null);
        for(const [key,rows] of Object.entries({goals,balance,investments,debts})) {
            const list=$(definitions[key].list);list.replaceChildren();
            if(!state){list.append(node('p','ms-muted','Saved manual records could not be read. Nothing was changed.'));continue;}
            if(!rows.length){list.append(node('p','ms-muted',definitions[key].empty));continue;}
            for(const r of rows) {
                const record=node('article','ms-record'), info=node('div'), edit=node('button',null,'Edit');edit.type='button';edit.dataset.msEdit=r.id;edit.dataset.msType=key;edit.setAttribute('aria-label',`Edit ${r.name}`);
                const meta=key==='goals'?[`${money(r.saved)} of ${money(r.target)}`,r.due&&`Target date: ${r.due}`]:key==='balance'?[money(r.value),r.side==='asset'?'Asset':'Liability']:key==='investments'?[money(r.value),`Cost ${money(r.cost)} · Gain / loss ${money(r.value-r.cost)}`]:[money(r.remaining),[r.minimum!=null&&`Min. ${money(r.minimum)}`,r.apr!=null&&`${number.format(r.apr/100)}% APR`,r.due&&`Due ${r.due}`].filter(Boolean).join(' · ')];
                info.append(node('h4',null,r.name),node('strong',null,meta[0]));if(meta[1])info.append(node('p','ms-muted',meta[1]));record.append(info,edit);
                if(key==='goals') {const prog=node('progress');prog.max=r.target;prog.value=Math.min(r.saved,r.target);prog.setAttribute('aria-label',`Goal progress for ${r.name}`);record.append(prog);}
                list.append(record);
            }
        }
    }
    let current, invoker;
    function openEditor(key,id,button) {
        let record=null;try{record=id?read()[key].find(r=>r.id===id):null;}catch{}
        if(id&&!record)return;
        current={key,id,original:record};invoker=button;
        const def=definitions[key];text('ms-editor-title',`${id?'Edit':'Add'} ${def.singular}`);text('ms-editor-error','');$('ms-remove').hidden=!id;
        const target=$('ms-editor-fields');target.replaceChildren();
        for(const [f,label,type,required,min] of [['name','Name','text',true],...def.fields]) {
            const field=node('label',null,label+(required?'':' (optional)')), input=node(type==='side'?'select':'input');input.name=f;input.required=!!required;
            if(type==='side'){input.add(new Option('Asset','asset'));input.add(new Option('Liability','liability'));}
            else {input.type=['money','number'].includes(type)?'number':type;if(input.type==='number'){input.inputMode='decimal';input.step='.01';input.min=String(min??0);input.max='999999999999.99';}if(type==='text')input.maxLength=80;}
            if(record?.[f]!=null) input.value=(type==='money'||type==='number')?String(record[f]/100):record[f];
            field.append(input);target.append(field);
        }
        dialog.showModal();
    }
    root.addEventListener('click', ev => {
        const tab=ev.target.closest('[data-ms-tab]'),add=ev.target.closest('[data-ms-add]'),edit=ev.target.closest('[data-ms-edit]');
        if(tab){for(const b of root.querySelectorAll('[data-ms-tab]')){const active=b===tab;b.setAttribute('aria-pressed',String(active));$(`ms-${b.dataset.msTab}`).hidden=!active;}return;}
        if(add)openEditor(add.dataset.msAdd,undefined,add);
        if(edit)openEditor(edit.dataset.msType,edit.dataset.msEdit,edit);
    });
    dialog.addEventListener('close',()=>{
        if(!dialog.open){const button=invoker;current=undefined;invoker=undefined;if(button?.isConnected)button.focus({preventScroll:true});}
    });
    $('ms-cancel').addEventListener('click',()=>dialog.close());
    function commit(remove) {
        if(!current) return;
        try {
            const {key,id,original}=current, data=read();
            const index=id?data[key].findIndex(r=>r.id===id):-1;
            if(id && (index<0 || JSON.stringify(data[key][index])!==JSON.stringify(original))) throw Error('This record changed in another tab. Close the form and try again.');
            if(remove) {if(!id||!confirm(`Delete this ${definitions[key].singular}?`))return;data[key].splice(index,1);}
            else {
                const fields=new FormData(form),name=fields.get('name').trim();
                if(!name)throw Error('Enter a name.');
                if(data[key].some(r=>r.id!==id&&r.name.trim().normalize('NFC').toLowerCase()===name.normalize('NFC').toLowerCase()&&(key!=='balance'||r.side===fields.get('side'))))throw Error('This name is already used in this area. Edit the existing record or use a different name.');
                const out={id:id??(crypto.randomUUID?.()||'local-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)),name};
                for(const [f,,type,required] of definitions[key].fields) { const val=fields.get(f); if(val!==''||required)out[f]=(type==='money'||type==='number')?cents(val):val; }
                if(index>=0)data[key][index]=out;else data[key].push(out);
            }
            localStorage.setItem(KEY,JSON.stringify(data));
            dialog.close(); renderManual();
            const match=id&&[...root.querySelectorAll('[data-ms-edit]')].find(el=>el.dataset.msEdit===id);
            (match||root.querySelector(`[data-ms-add=${key}]`))?.focus({preventScroll:true});
        } catch(err) {text('ms-editor-error', err.message==='Invalid stored records'?'Saved records could not be read. Nothing was changed.':err.name==='QuotaExceededError'||err.name==='SecurityError'?'This device could not save the change.':err.message);}
    }
    form.addEventListener('submit',e=>{e.preventDefault();commit(false);});$('ms-remove').addEventListener('click',()=>commit(true));
    document.addEventListener('los:finance-rendered',cashFlow);
    addEventListener('storage',e=>{if(e.key==='os_finance_v3'||e.key===null)cashFlow();if(e.key===KEY||e.key===null)renderManual();});
    document.addEventListener('DOMContentLoaded',()=>{cashFlow();renderManual();});
})();
