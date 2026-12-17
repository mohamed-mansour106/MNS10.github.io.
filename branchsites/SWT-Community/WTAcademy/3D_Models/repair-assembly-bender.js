const $=id=>document.getElementById(id);
const say=(text,kind='')=>{$('status').textContent=text;$('status').dataset.kind=kind;};
const hints={die:'Find the large body with the circular bend cradle.', 'short-handle':'Look for the shorter plain steel lever.', 'long-handle':'Look for the longer plain steel lever.',grip:'Look for a ribbed rubber sleeve.',nameplate:'Find the curved plate with angle marks.',link:'Find the steel bridge with a hole at each end.',latch:'Find the swinging hook that keeps the tube in position.', 'latch-screw':'Find the short screw for the latch stop.', 'link-spring-washer':'Find one of the two larger gold-colored rings.', 'latch-spring-washer':'Find the smallest gold-colored ring.', 'shoulder-screw':'Find a stepped pin with a broad head.', 'roll-support':'Find the block with two roll seats.',clevis:'Find the forked piece that connects to the short handle.', 'roll-die':'Find a grooved wheel that guides the tube.', 'lock-dowel':'Find a small straight locating pin.', 'clevis-pin':'Find the wider cross-pin that joins the fork.'};
const target={grip:['Short-handle end','Long-handle end'], 'link-spring-washer':['Roll-side spring seat','Die-side spring seat'], 'shoulder-screw':['Roll-side pivot','Die-side pivot'], 'roll-die':['Outer roll seat','Inner roll seat'], 'lock-dowel':['Outer roll locating hole','Inner roll locating hole']};
const r=await fetch(new URL('./tube-bender-model.json',import.meta.url));
if(!r.ok){say('The tube bender puzzle data is not available. Open Manual for the parts diagram.','bad');throw new Error(`Tube bender data could not load: ${r.status}`);}
const data=await r.json();
const stations=data.modules.map(s=>({...s,parts:s.components.flatMap(x=>Array.from({length:x.quantity},(_,i)=>({id:x.quantity===1?x.id:`${x.id}-${i+1}`,type:x.id,name:x.name,target:target[x.id]?.[i]??x.target,hint:hints[x.id],number:i+1}))),state:{phase:'assembled',placed:new Set(),used:new Set(),selected:null,held:null},badge:false}));
const all=stations.flatMap(x=>x.parts), byId=new Map(all.map(p=>[p.id,p]));
let station,state,scene,sceneSeq=0,rotatingEnabled=true;
const slots=new Map(),tray=new Map(),tab=new Map();
const button=(text,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.addEventListener('click',fn);return b;};
const match=(part,slot)=>byId.get(part).type===byId.get(slot).type;
const completeCount=()=>stations.filter(s=>s.badge).length;
function refresh(){
 const playing=state.phase==='exploded', complete=state.phase==='complete';
 $('mode').textContent=complete?'STATION COMPLETE':playing?'EXPLODED VIEW':'ASSEMBLED';
 $('disassemble').hidden=playing||complete;$('restart').hidden=!playing&&!complete;
 $('restart').textContent=complete?'Play again':'Restart station';$('hint').hidden=!playing;$('game').hidden=!playing&&!complete;
 $('progress').max=station.parts.length;$('progress').value=state.placed.size;
 $('progress-count').textContent=`${state.placed.size} / ${station.parts.length} placed`;
 $('task-title').textContent=station.name;
 for(const p of station.parts){
  const [slot,piece]=[slots.get(p.id),tray.get(p.id)];slot.disabled=state.placed.has(p.id);piece.disabled=state.used.has(p.id);
  slot.classList.toggle('placed',slot.disabled);piece.classList.toggle('placed',piece.disabled);
  slot.setAttribute('aria-pressed',String(state.selected===p.id));piece.setAttribute('aria-pressed',String(state.held===p.id));
 }
 for(const s of stations){const b=tab.get(s.id);b.setAttribute('aria-pressed',String(s===station));b.dataset.complete=String(s.badge);b.setAttribute('aria-label',`${s.name}${s.badge?', completed':''}`);}
 $('deselect-part').hidden=!state.held;scene?.update();
}
function choose(id){
 if(state.phase!=='exploded'||state.placed.has(id))return;
 if(state.held){if(!match(state.held,id)){say(`${byId.get(state.held).name} does not fit that position. Try another one or tap Hint.`,'bad');return;}fit(state.held,id);return;}
 state.selected=id;refresh();say(`Find the piece for ${byId.get(id).target.toLowerCase()} in 3D or in the tray.`);
}
function place(id){
 if(state.phase!=='exploded'||state.used.has(id))return;
 if(!state.selected){state.held=id;refresh();say(`${byId.get(id).name} selected. Tap a numbered destination in the 3D view, or choose a position below.`);return;}
 if(!match(id,state.selected)){say(`${byId.get(id).name} does not fit that position. Try another piece or tap Hint.`,'bad');return;}
 fit(id,state.selected);
}
function fit(id,slot){
 const active=document.activeElement,origin3D=active?.matches('.lab-destination'), refocus=origin3D||active===slots.get(slot)||active===tray.get(id);
 state.used.add(id);state.placed.add(slot);state.held=state.selected=null;
 if(state.placed.size===station.parts.length){
  station.badge=true;state.phase='complete';
  say(completeCount()===stations.length?'Tube bender rebuilt: all 21 pieces across three stations. Virtual training only.':`${station.name} complete. ${completeCount()} of ${stations.length} stations finished. Choose another station to continue.`,'good');
 }else say(`${byId.get(id).name} in place. Pick another piece or position.`,'good');
 refresh();if(refocus)(origin3D&&state.phase==='exploded'&&rotatingEnabled?$('rotate-right'):[...slots.values()].find(b=>!b.disabled)||$('restart')).focus({preventScroll:true});
}
function begin(){
 state.phase='exploded';state.placed.clear();state.used.clear();state.selected=state.held=null;scene?.reset();refresh();
 say('Tap a loose 3D piece and then its numbered destination, or choose a position first below.');
}
const visual=import('./repair-assembly-bender-scene.js').catch(()=>null);
function fallback(){scene?.destroy();scene=null;rotatingEnabled=false;$('fallback').hidden=false;$('renderer').hidden=$('pins').hidden=$('orbit-help').hidden=true;document.querySelector('.orbit').hidden=true;}
function switchStation(s){
 if(s===station)return;
 scene?.destroy();scene=null;station=s;state=s.state;
 $('renderer').hidden=$('pins').hidden=$('orbit-help').hidden=false;document.querySelector('.orbit').hidden=false;$('fallback').hidden=true;rotatingEnabled=true;
 slots.clear();tray.clear();$('slot-list').replaceChildren();$('part-list').replaceChildren();
 station.parts.forEach((p,i)=>{const a=button(`${i+1}. ${p.target}`,()=>choose(p.id));a.dataset.slot=p.id;slots.set(p.id,a);$('slot-list').append(a);});
 const order=station.parts.slice(2).reverse().concat(station.parts.slice(0,2));
 order.forEach(p=>{const count=station.parts.filter(x=>x.type===p.type).length;const b=button(p.name+(count>1?` ${p.number}`:''),()=>place(p.id));b.dataset.part=p.id;tray.set(p.id,b);$('part-list').append(b);});
 if(state.phase==='complete')say(`${s.name} complete. ${completeCount()} of ${stations.length} stations finished.`,'good');
 else if(state.held)say(`${byId.get(state.held).name} selected. Choose where it fits.`);
 else if(state.selected)say(`Find the piece for ${byId.get(state.selected).target.toLowerCase()}.`);
 else if(state.phase==='exploded')say('Continue this station. Tap a loose 3D piece or choose a position below.');
 else say(`Disassemble ${s.name.toLowerCase()} to inspect the pieces.`);
 refresh();const seq=++sceneSeq;
 visual.then(module=>{if(seq!==sceneSeq)return;if(!module){fallback();return;}try{scene=module.makeScene({host:$('renderer'),pinHost:$('pins'),state,station:s,all,place,choose,onLost:fallback});scene.update();}catch(e){console.error(e);$('renderer').replaceChildren();$('pins').replaceChildren();fallback();}});
}
for(const s of stations){const b=button(s.name,()=>switchStation(s));b.dataset.station=s.id;tab.set(s.id,b);$('stations').append(b);}
$('disassemble').addEventListener('click',()=>{begin();$('restart').focus({preventScroll:true});});$('restart').addEventListener('click',begin);
$('hint').addEventListener('click',()=>{
 if(state.held){const i=station.parts.findIndex(p=>!state.placed.has(p.id)&&match(state.held,p.id));say(`Try position ${i+1}, ${station.parts[i].target.toLowerCase()}.`);}
 else if(state.selected)say(byId.get(state.selected).hint);else say('Choose a piece or a position first, then ask for a hint.');
});
$('deselect-part').addEventListener('click',()=>{state.held=null;refresh();say('Pick a different loose piece, or choose a position first.');$('hint').focus({preventScroll:true});});
$('tool-choice').addEventListener('click',()=>{$('tool-title').setAttribute('tabindex','-1');$('tool-title').focus();});
$('tool-search').addEventListener('input',()=>{const q=$('tool-search').value.trim().toLowerCase().split(/\s+/);let shown=0;for(const tool of document.querySelectorAll('[data-keywords]')){tool.hidden=!q.every(t=>tool.dataset.keywords.includes(t));shown+=!tool.hidden;}$('no-tools').hidden=Boolean(shown);});
for(const b of document.querySelectorAll('[data-doc]')){const dialog=$(b.dataset.doc);b.addEventListener('click',()=>dialog.showModal());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});}
$('rotate-left').addEventListener('click',()=>scene?.rotate(-1));$('rotate-right').addEventListener('click',()=>scene?.rotate(1));$('reset-view').addEventListener('click',()=>scene?.reset());
switchStation(stations[0]);
