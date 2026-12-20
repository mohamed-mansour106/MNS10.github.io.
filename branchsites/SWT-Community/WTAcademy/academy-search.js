import {makeEngine} from './academy-search-engine.js?v=1';
const button=document.getElementById('oa-search-launch');
const dialog=document.getElementById('oa-search-dialog');
const log=dialog.querySelector('.oa-search-log');
const caption=dialog.querySelector('.oa-search-caption');
const field=dialog.querySelector('input');
const indexURL=new URL('./academy-search-index.json',import.meta.url);
indexURL.searchParams.set('revision',button.dataset.indexRevision);
const privacy="Questions aren't sent or saved.";
let build, search, flight;
function getIndex(){
 if(flight)return flight;
 flight=(async()=>{
  try{
   const res=await fetch(indexURL,{cache:'no-cache',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)});
   if(!res.ok)throw Error('Index unavailable');
   const d=await res.json();
   if(d.schema!==1 || d.commit!==button.dataset.indexRevision || !Array.isArray(d.docs) || d.docs.length<350)throw Error('Invalid index');
   if(build!==d.commit){search=makeEngine(d.docs);build=d.commit;}
   caption.textContent=`${d.docs.length.toLocaleString()} public sources. ${privacy}`;
  }catch{
   caption.textContent=search?`Using the last available index. ${privacy}`:`Couldn't load the index. Reopen search when you're online. ${privacy}`;
  }
 })().finally(()=>{flight=undefined});
 return flight;
}
function element(tag,cls,value){const x=document.createElement(tag);if(cls)x.className=cls;if(value)x.textContent=value;return x;}
function appendMessage(x){log.append(x);while(log.children.length>21)log.children[1].remove();log.scrollTop=log.scrollHeight;}
async function ask(value){
 const query=value.trim().slice(0,200);
 if(!query)return;
 field.value='';
 const ar=/[\u0600-\u06ff]/.test(query), user=element('div','oa-search-user',query); user.dir='auto';appendMessage(user);
 const answer=element('div','oa-search-answer',ar?'جاري البحث…':'Searching…');answer.dir=ar?'rtl':'ltr'; if(ar)answer.lang='ar';appendMessage(answer);
 if(!search||flight)await getIndex();
 answer.replaceChildren();
 if(!search){answer.textContent=ar?'الفهرس مش متاح. جرّب تفتح الشات تاني لما يرجع الاتصال.':'The index is unavailable. Reopen search when you’re online.';return;}
 const result=search(query); answer.append(element('p','',result.text));
 for(const h of result.hits){
  const source=element('div','oa-search-source');source.dir='ltr';source.lang='en';
  if(h.excerpt)source.append(element('blockquote','',h.excerpt));
  const citation=element('a','',h.title+' ↗');citation.href=h.href;citation.target='_blank';citation.rel='noopener noreferrer';source.append(citation);answer.append(source);
 }
 log.scrollTop=log.scrollHeight;
}
if(typeof dialog.showModal==='function'){
 button.hidden=false;
 button.addEventListener('click',()=>{caption.textContent=`Checking for the latest index. ${privacy}`;dialog.showModal();void getIndex();});
 dialog.querySelector('.oa-search-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>button.focus());
 dialog.querySelector('form').addEventListener('submit',(e)=>{e.preventDefault();void ask(field.value);});
 for(const suggestion of dialog.querySelectorAll('.oa-search-suggestions button'))suggestion.addEventListener('click',()=>void ask(suggestion.textContent));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden && dialog.open)void getIndex();});
}
