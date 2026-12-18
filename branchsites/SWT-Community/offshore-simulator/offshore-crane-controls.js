/* Standalone input controller. The model adapter supplies motions and preview limits. */
((global)=>{
'use strict';
const names={slew:['Slew','Left','Right'],luff:['Boom','Lower','Raise'],hoist:['Hook line','Lower','Raise'],knuckle:['Knuckle','Fold','Unfold'],extend:['Extension','Retract','Extend']};
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
function create({panel, opener, onFocus, mayMove, returnFocus=opener}){
  const rows=panel.querySelector('[data-crane-rows]');
  const closeButton=panel.querySelector('[data-crane-close]');
  const stateLabel=panel.querySelector('[data-crane-state]');
  const reference=panel.querySelector('[data-crane-reference]');
  const resetButton=panel.querySelector('[data-crane-reset]');
  panel.querySelector('[data-crane-fit]')?.addEventListener('click',()=>{if(canMove()){stop();onFocus(true);}});
  const motors=new Map();
  let attachment=null, held=null, last=null, nextPaint=0;
  const canMove=()=>!!attachment&&!panel.hidden&&mayMove()&&!document.hidden;
  const fmt=(n,unit)=>{const rounded=Number(n.toFixed(unit==='°'?0:1));return `${rounded}${unit==='°'?'':' '}${unit}`;};
  function paint(now){
    if(held)stateLabel.textContent=held.limit?'Preview limit reached':'Moving · release to stop';
    else stateLabel.textContent=canMove()?'Ready · hold a control':'Crane controls unavailable in this view';
    if(now<nextPaint)return;
    nextPaint=now+90;
    for(const m of motors.values())m.output.textContent=fmt(m.display?m.display(m.value):m.value,m.unit);
  }
  function stop(){
    if(!held)return;
    const {button,pointer}=held;
    held=null;last=null;
    button.classList.remove('is-held');
    if(pointer!==null&&button.hasPointerCapture(pointer))button.releasePointerCapture(pointer);
    paint(performance.now());
  }
  function open(){
    if(!attachment||!mayMove())return false;
    stop();
    panel.hidden=false;
    opener.setAttribute('aria-expanded','true');
    onFocus();
    paint(performance.now());
    closeButton.focus({preventScroll:true});
    return true;
  }
  function close({focus=false}={}){
    if(panel.hidden)return;
    stop();panel.hidden=true;
    opener.setAttribute('aria-expanded','false');
    if(focus&&returnFocus.getClientRects().length)returnFocus.focus({preventScroll:true});
  }
  function bind(button,motor,dir){
    const action=(kind,pointer=null)=>{
      if(!canMove()||held)return false;
      held={button,motor,dir,pointer,kind,limit:false};
      last=performance.now();
      button.classList.add('is-held');paint(last);
      return true;
    };
    const stopPointer=e=>{if(held?.kind==='pointer'&&held?.button===button&&held.pointer===e.pointerId)stop();};
    const actionKey=e=>e.key===' '||e.key==='Enter';
    button.addEventListener('pointerdown',e=>{
      if(e.button!==0||!canMove())return;
      e.preventDefault();
      if(action('pointer',e.pointerId))button.setPointerCapture(e.pointerId);
    });
    for(const event of ['pointerup','lostpointercapture','pointercancel'])button.addEventListener(event,stopPointer);
    button.addEventListener('keydown',e=>{if(actionKey(e)){e.preventDefault();if(!e.repeat)action('keyboard');}});
    button.addEventListener('keyup',e=>{if(actionKey(e)){e.preventDefault();if(held?.kind==='keyboard'&&held.button===button)stop();}});
    button.addEventListener('blur',()=>{if(held?.kind==='keyboard'&&held.button===button)stop();});
    // A synthesized click (e.g. assistive technology) makes one small preview step.
    button.addEventListener('click', e=>{
      if(e.detail!==0||held||!canMove())return;
      apply(motor,motor.value+dir*motor.speed*.15);nextPaint=0;paint(performance.now());
    });
  }
  function apply(motor,proposed){
    const value=clamp(proposed,motor.min,motor.max);
    // Let model geometry veto a posed movement. No real-world capacity is calculated.
    const resolved=attachment.apply(motor.key,value);
    if(resolved===false)return true;
    if(resolved&&typeof resolved==='object'){for(const [k,v] of Object.entries(resolved)){if(motors.has(k)&&Number.isFinite(v))motors.get(k).value=v;}}else motor.value=value;
    return Math.abs(motor.value-proposed)>1e-5;
  }
  function adopt(values){
    for(const [k,v] of Object.entries(values||{}))if(motors.has(k)&&Number.isFinite(v))motors.get(k).value=v;
    paint(performance.now());
  }
  function tick(now){
    if(!held){last=null;return;}
    if(!canMove()){stop();return;}
    const dt=last===null?0:clamp((now-last)/1000,0,.05);
    last=now;
    const {motor,dir}=held;
    if(dt>0){held.limit=apply(motor,motor.value+dir*motor.speed*dt);paint(now);}
  }
  function mount(model){
    if(attachment||!model||typeof model.apply!=='function'||!Array.isArray(model.motions)||model.motions.length<3)return false;
    const keys=new Set();
    for(const m of model.motions){
      if(!Object.hasOwn(names,m.key)||keys.has(m.key)||![m.min,m.max,m.start,m.speed].every(Number.isFinite)||m.min>=m.max||m.start<m.min||m.start>m.max||m.speed<=0||!['°','m'].includes(m.unit))return false;
      keys.add(m.key);
    }
    if(!['slew','luff','hoist'].every(k=>keys.has(k)))return false;
    attachment=model;
    for(const config of model.motions){
      const m={...config,value:config.start};
      const [label,minus,plus]=names[m.key];
      const row=document.createElement('div');row.className='ofu-crane-row';row.setAttribute('role','group');row.setAttribute('aria-label',label);
      const title=document.createElement('span');title.textContent=label;
      const output=document.createElement('output');output.setAttribute('aria-label',`${label} preview position`);m.output=output;title.append(output);
      const button=(lab,dir)=>{const el=document.createElement('button');el.type='button';el.textContent=lab;el.setAttribute('aria-label',`${label}: ${lab.toLowerCase()}`);el.dataset.craneMotion=`${m.key}:${dir}`;bind(el,m,dir);return el;};
      row.append(title,button(minus,-1),button(plus,1));rows.append(row);motors.set(m.key,m);
    }
    if(model.reference?.url&&model.reference?.label){
      const u=new URL(model.reference.url);
      if(u.protocol==='https:'){const link=document.createElement('a');link.href=u.href;link.target='_blank';link.rel='noopener noreferrer';link.textContent=model.reference.label;reference.append(link);}
    }
    for(const [label,value] of (model.reference?.specs||[])){
      const row=document.createElement('li');row.textContent=`${label}: ${value}`;reference.querySelector('ul').append(row);
    }
    if(resetButton)resetButton.disabled=typeof model.reset!=='function';
    opener.hidden=false;opener.disabled=false;
    paint(performance.now());return true;
  }
  resetButton?.addEventListener('click',()=>{
    if(!canMove()||!attachment.reset)return;
    stop();const r=attachment.reset();if(r===false){stateLabel.textContent='Stow position unavailable in this view';return;}
    for(const [k,v] of Object.entries(r)){if(motors.has(k)&&Number.isFinite(v))motors.get(k).value=v;}
    nextPaint=0;paint(performance.now());stateLabel.textContent='Reset to stowed pose';
  });
  closeButton.addEventListener('click',()=>close({focus:true}));
  window.addEventListener('blur',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();close({focus:true});}});
  return {open,close,stop,tick,mount,adopt,get ready(){return !!attachment;},get active(){return !panel.hidden;}};
}
global.OFUCraneControls={create};
})(window);
