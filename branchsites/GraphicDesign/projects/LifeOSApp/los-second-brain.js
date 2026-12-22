(() => {
    'use strict';
    const root=document.getElementById('study-tab');if(!root)return;
    const $=id=>document.getElementById(id), el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;};
    const KEY='los_second_brain_v1';
    const groups={note:['Note','Notes'],book:['Book','Books'],course:['Course','Courses'],idea:['Idea','Ideas'],project:['Project','Projects']};
    const nodeButton=(text,action,cls='sb-subtle')=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',action);return b;};
    function source(key){try{const parsed=JSON.parse(localStorage.getItem(key));return Array.isArray(parsed)?parsed:[];}catch{return [];}}
    const empty=()=>({books:[],tags:{},links:[]});
    function read(){const raw=localStorage.getItem(KEY);if(raw===null)return empty();const v=JSON.parse(raw);if(!v||!Array.isArray(v.books)||!Array.isArray(v.links)||!v.tags||Array.isArray(v.tags))throw Error('Local knowledge records could not be read.');return v;}
    const norm=x=>String(x??'').normalize('NFKC').toLowerCase().replace(/[\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').trim();
    const limit=(value,n=320)=>{value=String(value??'');return value.length>n?value.slice(0,n-1)+'…':value;};
    // Parse stored styled notes into text without mounting the source markup or loading it.
    const plain=x=>{const t=document.createElement('template');t.innerHTML=String(x??'');for(const n of t.content.querySelectorAll('script,style,iframe,object,embed'))n.remove();for(const n of t.content.querySelectorAll('p,div,li,br,blockquote,h1,h2,h3'))n.after(document.createTextNode('\n'));return t.content.textContent.replace(/\n{3,}/g,'\n\n').trim();};
    const original=(kind,value,legacy)=>value===undefined||value===null?`${kind}:legacy:${JSON.stringify(legacy)}`:`${kind}:id:${String(value)}`;
    let state,items=[],byId=new Map(),noteId=null,mode='list',sourceId=null;
    const lessonRef=(s,l)=>original('lesson',l.id==null?null:`${s.id}/${l.id}`,[s.id,l.text]);
    // Assign identities before the first link can be saved. Preserve content, order and existing IDs.
    function migrateIds(){
        const prior=new Map();const values=new Map();const changes=new Map();const aliases=new Map();
        for(const key of ['userIdeas','userStudies']){
            const raw=localStorage.getItem(key);prior.set(key,raw);if(raw===null)continue;
            try{const a=JSON.parse(raw);if(Array.isArray(a))values.set(key,a);}catch{}
        }
        function assign(row,legacy,to){
            if(!row||typeof row!=='object'||Array.isArray(row)||typeof row.text!=='string'&&typeof row.title!=='string')return false;
            if(row.id!=null){if(aliases.has(legacy))aliases.set(legacy,null);return false;}
            row.id=crypto.randomUUID();aliases.set(legacy,aliases.has(legacy)?null:to(row.id));return true;
        }
        for(const [key,a] of values){let count=0;
            if(key==='userIdeas')for(const v of a){if(v&&assign(v,original('idea',null,[v.date,v.title]),id=>original('idea',id)))count++;}
            else for(const study of a){if(!study||study.id==null||!Array.isArray(study.lessons))continue;for(const l of study.lessons)if(l&&assign(l,original('lesson',null,[study.id,l.text]),id=>original('lesson',`${study.id}/${id}`)))count++;}
            if(count)changes.set(key,JSON.stringify(a));
        }
        if(changes.size===0)return;
        const raw=localStorage.getItem(KEY);prior.set(KEY,raw);
        if(raw!==null){
            const v=read();let touched=false;
            const translate=k=>aliases.get(k)||k;
            for(const [k,tags] of Object.entries(v.tags)){const to=translate(k);if(to===k)continue;v.tags[to]??=tags;delete v.tags[k];touched=true;}
            const seen=new Set();v.links=v.links.map(pair=>{if(!Array.isArray(pair)||pair.length!==2)return pair;const next=pair.map(translate);touched||=next.some((x,i)=>x!==pair[i]);return next;}).filter(pair=>{if(!Array.isArray(pair)||pair.length!==2)return true;const id=JSON.stringify([...pair].sort());if(seen.has(id)||pair[0]===pair[1])return false;seen.add(id);return true;});
            if(touched)changes.set(KEY,JSON.stringify(v));
        }
        if([...prior].some(([k,v])=>localStorage.getItem(k)!==v))throw Error('Records changed in another tab. Try again.');
        const applied=[];try{for(const [k,v] of changes){localStorage.setItem(k,v);applied.push(k);}}
        catch(error){for(const k of applied.reverse()){try{localStorage.setItem(k,prior.get(k));}catch{}}throw error;}
    }
    function index(){
        state=read(); const rows=[];
        function row(kind,id,title,origin,body,sourceTags=[],go=null){ if(!String(title??'').trim())return;rows.push({kind,id,title:String(title),origin,body:String(body??''),tags:[...new Set([...sourceTags,...(Array.isArray(state.tags[id])?state.tags[id]:[])].filter(t=>typeof t==='string'&&t.trim()))],go}); }
        for(const [i,v] of source('userIdeas').entries()){
            if(!v)continue;
            const name=v.board===2?'Brainstorming Board 2':'Brainstorming Board';
            row('idea',original('idea',v.id,[v.date,v.title]),v.title,name,v.content,[v.category],()=>{openTab('idea');document.querySelector(`#${v.board===2?'ideas-board-2':'ideas-board'} [data-note-index="${i}"]`)?.scrollIntoView({block:'center',behavior:'instant'});});
        }
        for(const s of source('userStudies')){
            if(!s||s.id==null)continue;
            const jump=()=>{showSearch(false);if(!root.classList.contains('active'))openTab('study-tab');openStudyDetails(s.id);};
            row('course',original('study',s.id),s.title,'Academic Studies',[s.instructor, ...(s.lessons||[]).map(a=>a?.text)].filter(Boolean).join(' · '),[],()=>{jump();$('lessons-area').scrollIntoView({block:'start',behavior:'instant'});});
            for(const [i,l] of (s.lessons||[]).entries()){
                if(!l)continue;
                row('note',lessonRef(s,l),l.text,s.title,(Array.isArray(l.pages)&&l.pages.length?l.pages:[l.note]).filter(Boolean).map(plain).join('\n\n'),[],()=>{jump();openNoteBook(i);$('active-book').classList.add('open');$('book-section').scrollIntoView({block:'center',behavior:'instant'});});
                if(rows.at(-1)?.id===lessonRef(s,l)) rows.at(-1).loc=[s.id,i];
            }
        }
        for(const v of source('userCourses')){
            if(!v||v.id==null)continue;
            row('course',original('course',v.id),v.name,'Certifications & Courses',[v.instructor,v.date,v.expiry].filter(Boolean).join(' · '),[],()=>{const p=$('courses-list');openTab(p.closest('.tab-content').id);p.scrollIntoView({block:'center',behavior:'instant'});});
        }
        for(const p of source('userProjects')){
            if(!p||p.id==null)continue;
            row('project',original('project',p.id),p.title,'Engineering Projects',[p.description,...(p.tasks||[]).flatMap(a=>[a?.text,...(a?.subtasks||[]).map(x=>x?.text)])].filter(Boolean).join('\n'),[p.tag],()=>{openTab('projects');openTaskModal(p.id);});
        }
        for(const b of state.books){if(b?.id!=null)row('book',original('book',b.id),b.title,b.author||'Book library',b.notes);}
        const n=new Map();for(const v of rows)n.set(v.id,(n.get(v.id)||0)+1);
        // Never guess which of two identical legacy titles was meant.
        for(const [i,v] of rows.entries())if(n.get(v.id)>1){v.id=`ambiguous:${i}:${v.id}`;v.unlinked=true;}
        byId=new Map(rows.map(v=>[v.id,v]));items=rows;
    }
    function edge(count){const ns='http://www.w3.org/2000/svg', svg=document.createElementNS(ns,'svg');svg.setAttribute('class','sb-connector');svg.setAttribute('viewBox','0 0 100 35');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(ns,'path');path.setAttribute('d',count===1?'M50 0V19H25V35':'M50 0V19M25 35V19H75V35');svg.append(path);return svg;}
    let draft;
    const modal=$('sb-modal'), form=$('sb-modal-form');
    function field(name,label,type,value='',required=false,ref=null){
        const l=el('label',null,label), f=el(type==='textarea'?'textarea':type==='select'?'select':'input');f.name=name;f.required=required;if(f.tagName==='INPUT')f.type='text';
        if(type==='select'){f.add(new Option('Choose a record',''));for(const item of items.filter(v=>!v.unlinked&&v.id!==ref)){const relation=related(ref).some(r=>r.id===item.id);f.add(new Option(`${relation?'Linked · ':''}${groups[item.kind][0]}: ${item.title}`,item.id));}}
        else {f.value=value;f.maxLength=type==='textarea'?5000:160;if(type==='textarea')f.rows=4;}
        l.append(f);return l;
    }
    function editor(kind,item){
        draft={kind,id:item?.id,fromSource:$('study-source').open};$('sb-modal-error').textContent='';$('sb-modal-title').textContent=kind==='book'?(item?'Edit book':'Add book'):kind==='tags'?'Edit tags':'Link or unlink a record';const box=$('sb-fields');box.replaceChildren();
        if(kind==='book')box.append(field('title','Book title','text',item?.title,true),field('author','Author (optional)','text',item&&item.origin!=='Book library'?item.origin:''),field('notes','Notes (optional)','textarea',item?.body));
        if(kind==='tags')box.append(field('tags','Tags, separated by commas','text',(state.tags[item.id]||[]).join(', ')));
        if(kind==='link')box.append(field('target','Connect with','select','',true,item.id),el('p','study-muted','A new link appears on both records. Choosing an already linked record removes the connection from both.'));
        modal.showModal();
    }
    form.addEventListener('submit',e=>{
        e.preventDefault();if(!draft)return;
        try{
            const f=new FormData(form), v=read(),{kind,id}=draft;let showId=id;
            if (kind==='book') {
                const title=f.get('title').trim();if(!title)throw Error('Enter a book title.');
                const i=id?v.books.findIndex(b=>original('book',b.id)===id):-1;if(id&&i<0)throw Error('The book no longer exists.');
                const book={id:v.books[i]?.id??(crypto.randomUUID?.()||String(Date.now()+Math.random())),title,author:f.get('author').trim(),notes:f.get('notes').trim()};
                if(i<0)v.books.push(book);else v.books[i]=book;showId=original('book',book.id);
            }
            if(kind==='tags')v.tags[id]=[...new Set(f.get('tags').split(',').map(t=>t.trim().replace(/^#+/,'')).filter(Boolean))].slice(0,12);
            if(kind==='link'){
                const target=f.get('target');if(!target||!byId.has(target)||id===target)throw Error('Choose another record.');
                const at=v.links.findIndex(x=>Array.isArray(x)&&x.includes(id)&&x.includes(target));if(at<0)v.links.push([id,target]);else v.links.splice(at,1);
            }
            localStorage.setItem(KEY,JSON.stringify(v));index();modal.close();if(draft.fromSource||kind==='book')openSource(byId.get(showId));else paintNote();if(!$('study-search').hidden)results();
        }catch(err){$('sb-modal-error').textContent=err.message||'Could not save the change.';}
    });
    function related(id){return [...new Set(state.links.filter(p=>Array.isArray(p)&&p.length===2&&p.includes(id)).map(p=>p[0]===id?p[1]:p[0]))].map(x=>byId.get(x)).filter(Boolean);}
    function recordButton(item,action,summary=false){
        const b=nodeButton(null,action,'study-record');b.dataset.sbRef=item.id;
        b.append(el('strong',null,item.title),el('small',null,summary?item.origin:groups[item.kind][0]));
        if(summary&&item.body)b.append(el('small',null,limit(item.body.replace(/\s+/g,' '),74)));
        return b;
    }
    function activate(item){if(item.kind==='note'||item.id.startsWith('study:id:'))item.go?.();else openSource(item);}
    function results(){
        const box=$('sb-results');box.replaceChildren();const filter=$('study-search-type').value;
        $('sb-add-book').hidden=filter!=='book';
        const q=norm($('sb-query').value).replace(/#/g,'').split(/\s+/).filter(Boolean);
        if(!q.length&&filter==='all'){box.append(el('p','study-muted','Search saved notes, books, courses, ideas and projects.'));return;}
        const score=v=>q.reduce((n,t)=>n<0?-1:n+(norm(v.title).includes(t)?4:norm(v.tags.join(' ')).includes(t)?2:norm(v.body+' '+v.origin).includes(t)?1:-1000),0);
        const matches=items.map(v=>[v,score(v)]).filter(([v,n])=>n>=0&&(filter==='all'||v.kind===filter)).sort((a,b)=>b[1]-a[1]);
        const count=el('p','study-muted',matches.length?`${matches.length} ${matches.length===1?'result':'results'}`:'No matching records.');count.setAttribute('role','status');box.append(count);
        for(const [kind,[,label]] of Object.entries(groups)){
            const group=matches.filter(([v])=>v.kind===kind);if(!group.length)continue;
            const list=el('div','study-result-group');list.append(el('h3',null,label),...group.map(([v])=>recordButton(v,()=>activate(v),true)));box.append(list);
        }
    }
    function safeIndex(){try{migrateIds();index();return true;}catch{items=[];byId=new Map();return false;}}
    function showSearch(open,query){
        $('study-search').hidden=!open; $('study-search-toggle').setAttribute('aria-expanded',String(open));
        for(const id of ['study-grid','lessons-area','book-section'])$(id).hidden=open;
        if(!open){if(document.activeElement===$('sb-query'))$('study-search-toggle').focus({preventScroll:true});return;}
        if(query!==undefined){$('sb-query').value=query;$('study-search-type').value='all';}
        if(safeIndex())results();else $('sb-results').replaceChildren(el('p','study-muted','Saved records could not be read. Nothing was changed.'));
        $('sb-query').focus({preventScroll:true});root.scrollIntoView({block:'start',behavior:'instant'});document.querySelector('main').scrollTop=0;
    }
    function toTag(tag){if($('study-source').open)$('study-source').close();showSearch(true,'#'+tag);}
    function actions(item){
        const bar=el('div','study-dialog-actions');
        if(item.unlinked){bar.append(el('p','study-muted','This record shares its title with another older record. Tagging and linking are unavailable until the records have distinct IDs.'));return bar;}
        bar.append(nodeButton('Edit tags',()=>editor('tags',item),'study-quiet'),nodeButton('Link record',()=>editor('link',item),'study-green'));
        if(item.kind==='book')bar.append(nodeButton('Edit book',()=>editor('book',item),'study-quiet'));
        return bar;
    }
    function openSource(item){
        if(!item)return;
        const d=$('study-source');sourceId=item.id;
        const title=el('h2',null,item.title);title.id='study-source-title';
        const tagBar=el('div','study-dialog-actions');tagBar.append(...item.tags.map(t=>nodeButton('#'+t,()=>toTag(t),'study-quiet')));
        const footer=el('div','study-dialog-actions');footer.append(nodeButton('Close',()=>d.close(),'study-quiet'));if(item.go)footer.append(nodeButton('Open original',()=>{d.close();item.go();},'study-green'));
        const links=el('div','study-source-links');for(const v of related(item.id))links.append(recordButton(v,()=>{d.close();activate(v);}));
        d.replaceChildren(el('p','study-muted',item.origin),title,el('p','study-source-text',item.body||'No saved text.'),tagBar,actions(item));
        if(links.children.length)d.append(el('h3',null,'Linked records'),links);d.append(footer);if(!d.open)d.showModal();
    }
    function paintNote(open=!$('study-note-relations').hidden){
        const area=$('study-note-relations'), row=$('study-note-chips'), toggle=$('study-note-links'), item=byId.get(noteId);
        area.hidden=!open;$('note-text').hidden=open;toggle.textContent=open?'Back to note':'Links';toggle.setAttribute('aria-expanded',String(open));
        const next=item?related(item.id):[];row.hidden=open;row.replaceChildren();area.replaceChildren();
        $('study-note-name').textContent=item?.title??$('book-title').textContent;
        if(!item){row.append(el('span',null,'Tags and links unavailable'));toggle.disabled=true;return;}
        toggle.disabled=false;
        if(item.tags.length){const tags=el('div','study-note-strip');for(const t of item.tags)tags.append(nodeButton('#'+t,()=>toTag(t),'study-note-tag'));row.append(tags);}
        if(next.length){const links=el('div','study-note-strip');for(const v of next){const b=nodeButton('↗ '+v.title,()=>activate(v),'study-note-chip');b.title=v.title;links.append(b);}row.append(links);}
        if(!row.children.length)row.append(el('span',null,'No tags or links yet'));
        if(!open)return;
        const head=el('div','study-note-head');head.append(el('strong',null,'Linked records'));
        for(const value of ['list','graph']){const b=nodeButton(value==='list'?'List':'Graph',()=>{mode=value;paintNote(true);},'study-quiet');b.id='study-note-'+value;b.setAttribute('aria-pressed',String(mode===value));head.append(b);}
        area.append(head,actions(item));
        const list=el('div','study-note-list');list.id='study-note-list';
        if(!next.length)list.append(el('p','study-muted','No linked records yet.'));
        else if(mode==='list')for(const v of next)list.append(recordButton(v,()=>activate(v)));
        else{
            const chart=el('div','study-note-graph');chart.setAttribute('aria-label','Direct links from this note');chart.append(el('div','study-note-focus',item.title));
            const shown=next.slice(0,4);for(let i=0;i<shown.length;i+=2){const batch=shown.slice(i,i+2), branches=el('div','study-note-branches');for(const v of batch)branches.append(recordButton(v,()=>activate(v)));if(i+2<shown.length)branches.classList.add('study-note-continue');chart.append(edge(batch.length),branches);}
            list.append(chart);if(next.length>4)list.append(nodeButton(`See all ${next.length} in List`,()=>{mode='list';paintNote(true);},'study-quiet'));
        }
        area.append(list);
    }
    document.addEventListener('study:note',e=>{const {studyId,index:i}=e.detail;safeIndex();noteId=items.find(v=>v.loc?.[0]===studyId&&v.loc[1]===i)?.id??null;mode='list';paintNote(false);});
    $('study-note-links').addEventListener('click',()=>paintNote($('study-note-relations').hidden));
    $('study-search-toggle').addEventListener('click',()=>showSearch($('study-search').hidden));
    $('sb-query').addEventListener('input',()=>{if(safeIndex())results();});
    $('sb-query').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();showSearch(false);}});
    $('study-search-type').addEventListener('change',results);
    $('sb-close').addEventListener('click',()=>modal.close());$('sb-add-book').addEventListener('click',()=>editor('book'));
    $('study-source').addEventListener('close',()=>{if(!$('study-source').open)sourceId=null;});
    document.addEventListener('tab:changed',e=>{if(e.detail?.tabId==='study-tab'){showSearch(false);safeIndex();if(noteId)paintNote();}});
    addEventListener('storage',e=>{if(![KEY,'userIdeas','userStudies','userCourses','userProjects',null].includes(e.key))return;if(safeIndex()){if(!$('study-search').hidden)results();if(noteId)paintNote();if(sourceId&&$('study-source').open){const item=byId.get(sourceId);if(item)openSource(item);else $('study-source').close();}}});
    safeIndex();
})();
