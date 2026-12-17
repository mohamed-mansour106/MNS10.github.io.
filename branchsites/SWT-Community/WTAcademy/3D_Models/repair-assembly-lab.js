const $ = (id) => document.getElementById(id);
const parts = [
  {id:'hook', name:'Hook jaw', target:'Moving grip', hint:'Find the long, threaded piece with teeth at its bent end.'},
  {id:'heel', name:'Heel jaw', target:'Fixed grip', hint:'Find the short, rectangular piece with a toothed face.'},
  {id:'pin', name:'Retaining pin', target:'Cross-hole', hint:'Look for the narrow steel cylinder with no threads.'},
  {id:'coil', name:'Coil spring', target:'Spring pocket', hint:'Look for the wire wound into a helix.'},
  {id:'flat', name:'Flat spring', target:'Guide recess', hint:'Look for the formed strip of spring steel.'},
  {id:'nut', name:'Adjusting nut', target:'Adjuster window', hint:'Look for the knurled ring that surrounds the threaded shank.'},
  {id:'handle', name:'Handle / housing', target:'Main frame', hint:'Find the long cast body that supports the other parts.'},
];
const state = {phase:'assembled', placed:new Set(), selected:null, held:null};
const slots = new Map(), tray = new Map();
let scene = null;
const say = (text,kind='') => { $('status').textContent=text; $('status').dataset.kind=kind; };
const partById = new Map(parts.map(p=>[p.id,p]));
function makeButton(id,text,kind){
  const b=document.createElement('button'); b.type='button'; b.textContent=text; b.dataset[kind]=id; return b;
}
for(const [i,p] of parts.entries()){
  const button=makeButton(p.id, `${i+1}. ${p.target}`,'slot');
  button.addEventListener('click',()=>choose(p.id));
  slots.set(p.id,button); $('slot-list').append(button);
}
for(const id of ['flat','handle','hook','coil','heel','nut','pin']){
  const p=partById.get(id), button=makeButton(p.id,p.name,'part');
  button.addEventListener('click',()=>place(p.id));
  tray.set(p.id,button); $('part-list').append(button);
}
function refresh(){
  const playing=state.phase==='exploded', complete=state.phase==='complete';
  $('mode').textContent=complete?'ASSEMBLY COMPLETE':playing?'EXPLODED VIEW':'ASSEMBLED';
  $('disassemble').hidden=playing||complete;
  $('restart').hidden=!playing&&!complete;
  $('restart').textContent=complete?'Play again':'Restart puzzle';
  $('hint').hidden=!playing;
  $('game').hidden=!playing&&!complete;
  $('progress').value=state.placed.size;
  $('progress-count').textContent=`${state.placed.size} / ${parts.length} placed`;
  parts.forEach(({id})=>{
    const placed=state.placed.has(id), slot=slots.get(id), tile=tray.get(id);
    slot.disabled=placed; tile.disabled=placed; slot.classList.toggle('placed',placed); tile.classList.toggle('placed',placed);
    slot.setAttribute('aria-pressed',String(state.selected===id));
    tile.setAttribute('aria-pressed',String(state.held===id));
  });
  $('deselect-part').hidden=!state.held;
  scene?.update();
}
function choose(id){
  if(state.phase!=='exploded'||state.placed.has(id)) return;
  if(state.held){
    if(state.held!==id){say(`${partById.get(state.held).name} does not fit position ${parts.findIndex(p=>p.id===id)+1}. Try another position or use Hint.`,'bad');return;}
    state.selected=id;
    fit(state.held);
    return;
  }
  state.selected=id; refresh();
  say(`Choose the piece for ${partById.get(id).target.toLowerCase()}, from the 3D model or the tray below.`);
}
function place(id){
  if(state.phase!=='exploded'||state.placed.has(id)) return;
  const part=partById.get(id);
  if(!state.selected){
    state.held=id; refresh();
    say(`${part.name} selected. Tap a numbered destination in the 3D view, or choose a position below.`);return;
  }
  if(state.selected!==id){say(`${part.name} does not fit that position. Try another piece or choose Hint.`,'bad');return;}
  fit(id);
}
function fit(id){
  const part=partById.get(id), active=document.activeElement;
  const moveFocus=active===tray.get(id)||active===slots.get(id)||active?.matches('.lab-destination');
  const from3D=active?.matches('.lab-destination');
  state.placed.add(id); state.selected=null; state.held=null;
  if(state.placed.size===parts.length){
    state.phase='complete';
    say('Wrench rebuilt. All seven pieces are in place. This is a virtual training result only.','good');
  }else say(`${part.name} in place. Pick another piece or position.`,'good');
  refresh();
  if(moveFocus)(from3D?$('rotate-right'):([...slots.values()].find(b=>!b.disabled)||$('restart'))).focus({preventScroll:true});
}
function begin(){
  state.phase='exploded'; state.placed.clear(); state.selected=null; state.held=null;
  scene?.reset(); refresh();
  say('Tap a piece in the 3D view, then its destination, or choose a position first below.');
}
$('disassemble').addEventListener('click',()=>{begin();$('restart').focus({preventScroll:true});});
$('restart').addEventListener('click',begin);
$('hint').addEventListener('click',()=>{
  if(state.held){const index=parts.findIndex(p=>p.id===state.held);say(`Try position ${index+1}, ${parts[index].target.toLowerCase()}.`);}
  else if(state.selected) say(partById.get(state.selected).hint);else say('Choose a piece or a position first, then ask for a hint.');
});
$('deselect-part').addEventListener('click',()=>{state.held=null; refresh(); say('Pick a different piece in the 3D view, or choose a position first below.'); $('hint').focus({preventScroll:true});});
$('tool-choice').addEventListener('click',()=>{$('tool-title').setAttribute('tabindex','-1');$('tool-title').focus();});
$('tool-search').addEventListener('input',()=>{
  const q=$('tool-search').value.trim().toLowerCase().split(/\s+/);
  const visible=q.every(t=>'14-inch 14 in straight pipe wrench ridgid 31020 heavy-duty hand tool repair assembly disassembly'.includes(t));
  const bender=q.every(t=>'1/2-inch hand tube tubing bender swagelok ms-htb-8 hand tool repair assembly disassembly'.includes(t));
  const cutter=q.every(t=>$('cutter-choice').dataset.keywords.includes(t));
  const vise=q.every(t=>$('vise-choice').dataset.keywords.includes(t));
  const reamer=q.every(t=>$('reamer-choice').dataset.keywords.includes(t));
  $('reamer-choice').hidden=!reamer;
  $('vise-choice').hidden=!vise;
  $('tool-choice').hidden=!visible; $('bender-choice').hidden=!bender; $('cutter-choice').hidden=!cutter; $('no-tools').hidden=visible||bender||cutter||vise||reamer;
});
for (const b of document.querySelectorAll('[data-doc]')) {
  const dialog=$(b.dataset.doc);
  b.addEventListener('click',()=>dialog.showModal());
  dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
}
$('rotate-left').addEventListener('click',()=>scene?.rotate(-1));
$('rotate-right').addEventListener('click',()=>scene?.rotate(1));
$('reset-view').addEventListener('click',()=>scene?.reset());
function fallback(){
  $('fallback').hidden=false; $('renderer').hidden=true; $('pins').hidden=true;
  $('orbit-help').hidden=true;
  document.querySelector('.orbit').hidden=true;
}
refresh();
import('./repair-assembly-wrench-scene.js').then(({makeScene})=>{
  scene=makeScene({host:$('renderer'),pinHost:$('pins'),state,parts,place,choose,onLost:fallback});
  scene.update();
}).catch(fallback);

