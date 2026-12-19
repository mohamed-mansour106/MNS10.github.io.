/* Activity state and view are separate from crane drive control. */
((global)=>{
'use strict';
function mount({panel,near,readHook,onExit,onTarget,controller,drive,onGuideStop}){
 const root=panel.querySelector('[data-crane-job]'),name=root.querySelector('[data-job-title]');
 const message=root.querySelector('[data-job-step]'),distance=root.querySelector('[data-job-distance]');
 const act=root.querySelector('[data-job-action]'),guide=root.querySelector('[data-job-guide]'),exit=root.querySelector('[data-job-exit]');
 let current=null,held=null,next=0;let lastFrame=0,blocked=false;
 function stop(){
  if(!held)return;
  const p=held;held=null;guide.classList.remove('is-held');onGuideStop?.();
  if(p.kind==='pointer'&&guide.hasPointerCapture(p.id))guide.releasePointerCapture(p.id);
 }
 const atTarget=(hook,target)=>!!current&&near(hook,target,current.profile);
 function paint(now){
  if(!current||now<next)return;
  next=now+110;
  const state=current.view.task.status(),hook=readHook(),target=state.target;onTarget?.(target);
  message.textContent=(blocked&&held?"Preview clearance limit. Release and adjust the crane.":state.hint);distance.hidden=!target||!hook;
  if(!distance.hidden)distance.textContent=`Hook to marker: ${hook.distanceTo(target).toFixed(1)} m`;
  act.hidden=!target;act.disabled=!target||!atTarget(hook,target);act.textContent=state.action;
  guide.hidden=!target||!drive;guide.disabled=!!target&&atTarget(hook,target);
  if(guide.disabled||guide.hidden)stop();
 }
 function open(job){
  if(current||!job?.view?.task)return false;
  current=job;root.hidden=false;name.textContent=job.title;next=0;paint(performance.now());return true;
 }
 function close(){
  if(!current)return;
  stop();const view=current.view;current=null;root.hidden=true;view.close();onTarget?.(null);onExit?.();
 }
 function tick(now){
  if(!current)return;
  if(panel.hidden){close();return;}
  current.view.tick(now);
  const dt=Math.min(.12,Math.max(0,(now-lastFrame)/1000));lastFrame=now;
  if(held&&drive){
   const s=current.view.task.status();
   for(let remaining=dt;remaining>0.00001&&held;remaining-=.04){
    if(!s.target||atTarget(readHook(),s.target)){stop();break;}
    blocked=drive(s.target,Math.min(remaining,.04),current.view.task.carried(),current.profile)===false;
    if(blocked)break;
   }
  }
  paint(now);
 }
 guide.addEventListener('pointerdown',e=>{
  if(!current||guide.disabled||e.button!==0||held)return;
  e.preventDefault();controller()?.stop();lastFrame=performance.now();held={kind:'pointer',id:e.pointerId};guide.setPointerCapture(e.pointerId);guide.classList.add('is-held');
 });
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])guide.addEventListener(ev,e=>{if(held?.kind==='pointer'&&e.pointerId===held.id)stop();});
 guide.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)&&!held&&current&&!guide.disabled){e.preventDefault();controller()?.stop();lastFrame=performance.now();held={kind:'keyboard'};guide.classList.add('is-held');}});
 guide.addEventListener('keyup',e=>{if(['Enter',' '].includes(e.key)&&held?.kind==='keyboard'){e.preventDefault();stop();}});
 guide.addEventListener('blur',()=>{if(held?.kind==='keyboard')stop();});window.addEventListener('blur',stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 act.addEventListener('click',()=>{stop();if(current?.view.task.act()){next=0;paint(performance.now());}});
 exit.addEventListener('click',close);
 return {open,close,tick,stop,get active(){return !!current;}};
}
global.OFUCraneWorkPanel={mount};
})(window);
