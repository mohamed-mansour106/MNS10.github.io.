/* OFU long telescope training rig. Three.js r128-compatible; no scene or UI side effects on load. */
(function (global) {
  'use strict';
  const D=Math.PI/180, PICK_OFFSET=.62, STROKE=6, TELESCOPE_COUNT=4;
  const STOW=Object.freeze({slew:0,main:-17,ext:0,hoist:2.8});
  const LIMITS=Object.freeze({slew:[-180,180],main:[-77,10],ext:[0,1],hoist:[.33,30]});
  const clamp=(n,low,high)=>Math.max(low,Math.min(high,n));
  function bind(THREE,gltf){
    const base=gltf.scene.getObjectByName('CraneBase');if(!base)throw Error('CraneBase missing');
    const find=(n,p=base)=>{const o=p.getObjectByName(n);if(!o)throw Error('Missing crane rig node: '+n);return o;};
    const slew=find('Slew'),boom=find('Boom'),drum=find('HoistDrum'),tip=find('CableExit'),cable=find('HoistCable'),hook=find('HookRig'),pick=find('CargoAttach'),operator=find('CraneOperatorAnchor');
    const slides=Array.from({length:TELESCOPE_COUNT},(_,i)=>find('Telescope'+(1+i)));
    const limbs=['LuffPort','LuffStarboard'].map(k=>({a:find(k+'AnchorA'),b:find(k+'AnchorB'),barrel:find(k+'Barrel'),rod:find(k+'Rod')}));
    const top=new THREE.Vector3(),bottom=new THREE.Vector3(),up=new THREE.Vector3(0,1,0),a=new THREE.Vector3(),b=new THREE.Vector3(),d=new THREE.Vector3();
    let state={...STOW},fixedFloor=0,held=null;
    function localOf(o,parent,out){return parent.worldToLocal(o.getWorldPosition(out));}
    function arm(p){
      slew.rotation.y=p.slew*D;boom.rotation.x=p.main*D;slides.forEach(o=>{o.position.z=STROKE*p.ext;});
      base.updateWorldMatrix(true,true);localOf(tip,base,top);
    }
    function updatePayload(){
      if(!held)return;
      const {payload,point}=held,parent=payload.parent;
      if(!parent)throw Error('Add the training payload to the scene before lifting');
      const dest=localOf(pick,parent,new THREE.Vector3()),from=localOf(point,parent,new THREE.Vector3());
      payload.position.add(dest.sub(from));payload.updateWorldMatrix(true,true);
    }
    function refresh(p,floor){
      p.hoist=Math.min(p.hoist,top.y-floor-PICK_OFFSET);
      limbs.forEach(k=>{
        localOf(k.a,k.barrel.parent,a);localOf(k.b,k.barrel.parent,b);d.subVectors(b,a);
        const len=d.length();if(len<1e-5)return;d.multiplyScalar(1/len);
        for(const node of [k.barrel,k.rod]){node.position.copy(a);node.quaternion.setFromUnitVectors(up,d);}
        k.barrel.scale.y=Math.min(2,len*.87);k.rod.scale.y=len;
      });
      cable.position.copy(top);cable.scale.y=p.hoist;
      bottom.copy(top);bottom.y-=p.hoist;hook.position.copy(bottom);hook.rotation.y=p.slew*D;
      drum.rotation.x=-(p.hoist-STOW.hoist)/.265;
      base.updateWorldMatrix(true,true);updatePayload();
    }
    function read(){return {pose:{...state},radius:Math.hypot(top.x,top.z),tip:top.clone(),hook:bottom.clone(),payloadAnchor:pick.getWorldPosition(new THREE.Vector3())};}
    function setPose(partial={},options={}){
      const next={...state},floor=Number.isFinite(options.minPayloadY)?options.minPayloadY:fixedFloor;
      for(const k in LIMITS) if(Number.isFinite(partial[k])) next[k]=clamp(partial[k],...LIMITS[k]);
      arm(next);
      if(top.y<Math.max(1.2,floor+PICK_OFFSET+LIMITS.hoist[0])){
        arm(state);refresh(state,fixedFloor);return {...read(),blocked:'tip-clearance'};
      }
      const limited=next.hoist>top.y-floor-PICK_OFFSET;refresh(next,floor);state=next;fixedFloor=floor;
      return {...read(),blocked:limited?'hoist-clearance':null};
    }
    // Analytic scene locator for local tests and optional teaching guidance. Returns a pose; never moves the model.
    function solveTarget(world,options={}){
      const q=base.worldToLocal(world.clone()),r=Math.hypot(q.x,q.z),azimuth=Math.atan2(q.x,q.z)/D;
      if(r>36.01)return {reachable:false,radius:r,reason:'outreach'};
      const lo=LIMITS.main[0],hi=LIMITS.main[1],prefer=Number.isFinite(options.preferredMain)?options.preferredMain:-16;
      const threshold=Number.isFinite(options.minPayloadY)?options.minPayloadY:fixedFloor;
      if(q.y<threshold-1e-5)return {reachable:false,radius:r,reason:'below training zone floor'};
      let best=null;
      for(let angle=lo;angle<=hi;angle+=.25){
        const c=Math.cos(angle*D),s=Math.sin(angle*D),L=(r-.75+.206*s)/c;
        const ext=(L-11.25)/24;
        if(ext<-.00001||ext>1.00001)continue;
        const tipY=2.93-L*s-.206*c,hoist=tipY-PICK_OFFSET-q.y;
        if(tipY<1.2||hoist<LIMITS.hoist[0]||hoist>LIMITS.hoist[1])continue;
        const score=Math.abs(angle-prefer);if(!best||score<best.score)best={score,reachable:true,radius:r,pose:{slew:azimuth,main:angle,ext:clamp(ext,0,1),hoist}};
      }
      return best||{reachable:false,radius:r,reason:'luff or hoist range'};
    }
    function attachPayload(payload,pickPointName,maxGap=.23){
      if(held)return false;if(!payload.parent)return false;
      const p=find(pickPointName,payload);
      if(pick.getWorldPosition(a).distanceTo(p.getWorldPosition(b))>maxGap)return false;
      held={payload,point:p};updatePayload();return true;
    }
    function releasePayload(){const previous=held?.payload||null;held=null;return previous;}
    function makeOperator(source){
      const m=source.scene;operator.add(m);m.traverse(o=>{if(o.isSkinnedMesh)o.frustumCulled=false;});
      const ci=THREE.AnimationClip.findByName(source.animations,'ConsoleIdle'),cw=THREE.AnimationClip.findByName(source.animations,'Operate');if(!ci||!cw)throw Error('Missing crane console actions');
      const mix=new THREE.AnimationMixer(m),i=mix.clipAction(ci),w=mix.clipAction(cw);let active=i;i.play();mix.update(.001);
      return (seconds,operating)=>{const next=operating?w:i;if(next!==active){next.reset().setEffectiveWeight(1).play();active.crossFadeTo(next,.16,false);active=next;}mix.update(clamp(seconds,0,.05));};
    }
    setPose(STOW);
    return {base,operatorAnchor:operator,cableExit:tip,hookRig:hook,cargoAttach:pick,setPose,read,solveTarget,attachPayload,releasePayload,makeOperator};
  }
  global.OFULongCraneRig={bind,STOW,LIMITS};
})(window);
