/* Preview-only payload state. The host supplies verified hooks, berths and scene anchors. */
((global)=>{
'use strict';
const phases=Object.freeze({DECK:'deck',UP:'rig-up',TREE:'connected',DOWN:'rig-down',DONE:'complete'});
function hoseTask({near,readHook,home,tree,onChange,available,beforeAct=()=>true}){
  let phase=phases.DECK;
  const carried=()=>phase===phases.UP||phase===phases.DOWN;
  const final=()=>phase===phases.DONE;
  function status(){
    switch(phase){
      case phases.DECK:return {phase,step:1,target:home,action:'Hook hose at deck cradle',hint:'Bring the hook to the deck-side lifting marker.'};
      case phases.UP:return {phase,step:2,target:tree,action:'Set hose at flowhead',hint:'Move the suspended hose end to the flowhead marker.'};
      case phases.TREE:return {phase,step:3,target:tree,action:'Hook hose at flowhead',hint:'Return the hook to the flowhead lifting marker for rig down.'};
      case phases.DOWN:return {phase,step:4,target:home,action:'Set hose in deck cradle',hint:'Bring the suspended hose end back to the deck marker.'};
      default:return {phase,step:5,target:null,action:'Complete',hint:'The hose is back in the deck cradle.'};
    }
  }
  function act(){
    const s=status();if(!available()||!s.target||!near(readHook(),s.target))return false;
    if(!beforeAct(s))return false;
    if(phase===phases.DECK)phase=phases.UP;
    else if(phase===phases.UP)phase=phases.TREE;
    else if(phase===phases.TREE)phase=phases.DOWN;
    else if(phase===phases.DOWN)phase=phases.DONE;
    onChange(status());return true;
  }
  function end(){if(carried())return readHook();if(phase===phases.TREE)return tree;return home;}
  return {status,act,end,carried,final};
}
function deckTask({near,readHook,pickup,landing,onChange,available,beforeAct=()=>true}){
  let step=0,current=pickup;const carrying=()=>step===1;
  function status(){
    if(!step)return {step:1,target:pickup,action:'Hook practice skid',hint:'Bring the hook to the disconnected skid lifting marker.'};
    if(step===1)return {step:2,target:landing,action:'Set skid on landing pad',hint:'Move the suspended practice skid to the marked landing pad.'};
    return {step:3,target:null,action:'Complete',hint:'The practice skid is in its new position.'};
  }
  function act(){
    const s=status();if(!available()||!s.target||!near(readHook(),s.target))return false;
    if(!beforeAct(s))return false;
    if(++step===2)current=landing;onChange(status());return true;
  }
  return {status,act,carried:carrying,end:()=>carrying()?readHook():current,final:()=>step===2};
}
function hoseSequence({wing,reinjection}){
 const lines=[wing,wing,reinjection,reinjection,reinjection,reinjection,wing,wing];
 let step=0;
 const current=()=>lines[step]||null;
 function status(){
  const view=current();if(!view)return {step:9,target:null,action:'Complete',hint:'Both hoses are back in their deck cradles.'};
  const state=view.task.status(),label=view===wing?'Wing-to-Choke':'Reinjection';
  return {...state,step:step+1,hint:`${step<4?'Rig up':'Rig down'} ${step%4+1}/4 · ${label}. ${state.hint}`};
 }
 function act(){const view=current();if(!view||!view.task.act())return false;step++;return true;}
 return {status,act,carried:()=>!!current()?.task.carried(),current,final:()=>step===8};
}
global.OFUCraneWork={hoseTask,deckTask,hoseSequence};
})(typeof window==='undefined'?globalThis:window);
