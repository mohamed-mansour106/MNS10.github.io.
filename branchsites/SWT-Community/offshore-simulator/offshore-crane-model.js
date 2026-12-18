/* Simulator-only adapter for the original Blender deck crane. */
(function(global){
'use strict';
const M={slew:'slew',luff:'main',hoist:'hoist',extend:'ext'};
const fromPose=p=>({slew:p.slew,luff:-p.main,hoist:-p.hoist,extend:p.ext*24});
const toPose={slew:v=>v,luff:v=>-v,hoist:v=>-v,extend:v=>v/24};
const reference={label:'PALFINGER telescopic boom cranes',url:'https://www.palfinger.com/europe/en/our-products/deck-equipment/marine-and-offshore-cranes/telescopic-boom-cranes.html',specs:[
 ['Inspiration','PALFINGER PTM 1800 marine telescope. This is an original simulation, not a certified installation.'],
 ['Manufacturer range','12–36 m outreach; listed lifting range 16–1.8 t by configuration and radius. The simulator does not apply these ratings.'],
 ['Placement','The flange is close to the deck edge. Slew is limited in this practice scene.']
]};
async function load({THREE,loader,rig,vessel,scene}){
 const scenePath='offshore-long-deck-crane.glb',operatorPath='offshore-crane-operator.glb';
 const get=url=>new Promise((resolve,reject)=>loader.load(url,resolve,undefined,reject));
 const [crane,op,collar]=await Promise.all([get(scenePath),get(operatorPath),get('offshore-hose-end-collar.glb')]);
 const root=crane.scene;root.name='DeckCraneAssembly';root.userData.inspect='DeckCrane';
 const link=global.OFULongCraneRig.bind(THREE,crane), start=global.OFULongCraneRig.STOW;
 const deck=vessel.getObjectByName('Deck');if(!deck)throw Error('Deck surface not found');
 const x=20.18,z=-6.175;rig.updateWorldMatrix(true,true);
 const above=rig.localToWorld(new THREE.Vector3(x,20,z)),below=rig.localToWorld(new THREE.Vector3(x,0,z));
 const ray=new THREE.Raycaster(above,below.sub(above).normalize());
 const deckHits=ray.intersectObject(deck,true);
 if(!deckHits.length)throw Error('Deck crane footprint not over deck');
 const deckY=rig.worldToLocal(deckHits[0].point.clone()).y;
 const rise=.84;
 const plinth=new THREE.Mesh(new THREE.CylinderGeometry(.90,.93,rise,32),new THREE.MeshStandardMaterial({color:0x3c454c,metalness:.28,roughness:.67}));
 plinth.name='Crane preview pedestal riser';plinth.position.set(x,deckY+rise/2,z);root.add(plinth);
 link.base.position.set(x,deckY+rise+.004,z);link.base.rotation.y=-Math.PI/2;
 const station=link.base.getObjectByName('CraneConsole');station.position.z=2.35;station.position.y=-rise;station.rotation.y=Math.PI;link.operatorAnchor.position.z=2.90;link.operatorAnchor.position.y=-rise;link.operatorAnchor.rotation.y=Math.PI;
 const tickOp=link.makeOperator(op);op.scene.name='CraneOperator';
 const inverse=new THREE.Matrix4(), matrices=new THREE.Matrix4(), box=new THREE.Box3(), sweep=new THREE.Box3(new THREE.Vector3(-25,deckY-1,-26),new THREE.Vector3(56,deckY+45,27));
 const moving=[];
 const byName=new Map();root.traverse(o=>byName.set(o.name.replace(/[^a-z0-9]/gi,'').toLowerCase(),o));
 // Conservative per-component boxes in the vessel frame, never a single box for the entire arm.
 for(const name of ['largetaperedouterboom','telescopicboxsection1','telescopicboxsection2','telescopicboxsection3','telescopicboxsection4','tiphead','hoistcable','hookrig','livelinkage','hpuandrotatingtailhousing']){
  const n=byName.get(name);if(!n)throw Error('Crane collision component missing: '+name);
  n.traverse(o=>{if(o.isMesh)moving.push(o);});
 }
 const fixed=[plinth];for(const name of ['Pedestal','CraneConsole'])link.base.getObjectByName(name).traverse(o=>{if(o.isMesh)fixed.push(o);});
 function rigBounds(o,target){
  const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
  if(!g.boundingBox?.isBox3)return false;
  matrices.multiplyMatrices(inverse,o.matrixWorld);
  target.copy(g.boundingBox).applyMatrix4(matrices);return true;
 }
 let sceneObstacles=[],lastScan=-Infinity, lastBlock=null;
 function obstacles(now){
  if(now-lastScan<1800)return sceneObstacles;
  lastScan=now;sceneObstacles=[];rig.updateWorldMatrix(true,true);inverse.copy(rig.matrixWorld).invert();
  const consider=o=>{
   if(!o.isMesh||!o.geometry)return;
   for(let p=o;p&&p!==rig;p=p.parent)if(p===root||p===deck||/^(Hull|Operator|CraneCoflexipWing|CraneCoflexipReinjection|CraneDeckPractice)$/i.test(p.name))return;
   if(!rigBounds(o,box)||!box.intersectsBox(sweep)||box.max.y<deckY+.055)return;
   // Effects have no collision surface. Ignore names of hidden/additive flame geometry.
   if(o.material?.transparent&&o.material.depthWrite===false&&!/hose|pipe/i.test(o.name))return;
   sceneObstacles.push({name:o.name,box:box.clone(),geometry:o.geometry,matrix:matrices.clone(),faces:null});
  };
  rig.traverseVisible(consider);if(scene)for(const st of scene.children.filter(o=>/^Station_[AB]$/.test(o.name))){st.updateWorldMatrix(true,true);st.traverseVisible(consider);}
  return sceneObstacles;
 }
 const invBox=new THREE.Matrix4(),localBox=new THREE.Box3();
 const tri=new THREE.Triangle(),aabb=new THREE.Box3();
 function getFaces(obstacle){
   if(obstacle.faces)return obstacle.faces;
   const {geometry:g,matrix}=obstacle,p=g.attributes.position,index=g.index;
   if(!p)return [];
   const count=index?.count??p.count, faces=[];
   const v=Array.from({length:p.count},(_,i)=>new THREE.Vector3().fromBufferAttribute(p,i).applyMatrix4(matrix));
   const at=i=>v[index?index.getX(i):i];
   for(let i=0;i+2<count;i+=3){const a=at(i),b=at(i+1),c=at(i+2);faces.push({a,b,c,bounds:new THREE.Box3().setFromPoints([a,b,c])});}
   return obstacle.faces=faces;
 }
 function collision(now,items=moving,includeDeck=true){
  const list=obstacles(now);root.updateWorldMatrix(true,true);inverse.copy(rig.matrixWorld).invert();
  for(const o of items){
   if(!rigBounds(o,box))continue;
   box.expandByScalar(items===fixed?0:.012);
   if(includeDeck&&items!==fixed&&box.min.y<deckY+.10&&box.min.x>=0&&box.max.x<58&&box.min.z>-8&&box.max.z<8)return o.name+' / deck plane';
   let snap=false;
   for(const obs of list){
    if(!box.intersectsBox(obs.box))continue;
    if(!snap){invBox.copy(matrices).invert();localBox.copy(o.geometry.boundingBox).expandByScalar(.014);snap=true;}
    for(const f of getFaces(obs)){
     if(!box.intersectsBox(f.bounds))continue;
     tri.a.copy(f.a).applyMatrix4(invBox);tri.b.copy(f.b).applyMatrix4(invBox);tri.c.copy(f.c).applyMatrix4(invBox);
     if(localBox.intersectsTriangle(tri))return o.name+' / '+obs.name;
    }
   }
  }
  return null;
 }
 let lastMoved=-Infinity,lastFrame=null,guidePlan=null,payload=null;
 function applyPose(next){
  const old=link.read().pose,result=link.setPose(next);
  const carried=[];if(payload?.name==='DisconnectedPracticeChemicalSkid')payload.traverse(o=>{if(o.isMesh)carried.push(o);});
  const hit=(result.blocked==='tip-clearance'&&result.blocked)||collision(performance.now())||(carried.length&&collision(performance.now(),carried,false));
  if(hit){lastBlock=hit;link.setPose(old);return false;}
  lastBlock=null;
  if(Object.keys(old).some(k=>Math.abs(old[k]-result.pose[k])>1e-6))lastMoved=performance.now();
  return fromPose(result.pose);
 }
 function reset(){
  if(payload)return false;
  const old=link.read().pose;link.setPose(start);guidePlan=null;
  lastBlock=collision(performance.now());
  if(lastBlock){link.setPose(old);return false;}
  lastMoved=-Infinity;return fromPose(link.read().pose);
 }
 const apply=(key,value)=>applyPose({[M[key]]:toPose[key](value)});
 const ranges={slew:[-40,94,33,'°'],luff:[-9,77,25,'°'],extend:[0,24,4.8,'m'],hoist:[-30,-.33,3.2,'m']};
 const tipRise=(p)=>2.93-(11.25+24*p.ext)*Math.sin(p.main*Math.PI/180)-.206*Math.cos(p.main*Math.PI/180);
 const carryLine=(p,height)=>Math.max(.34,Math.min(29.95,tipRise(p)-.62-height));
 const smoothJob=t=>t*t*t*(10+t*(-15+6*t));
 const gentleRates={slew:11,main:13,ext:.130,hoist:1.80};
 let followed=null;
 function guide(target,dt,carried=false,profile='deck'){
  if(!target||dt<=0)return;
  const gentle=profile==='hose';
  if(!guidePlan||guidePlan.target.distanceTo(target)>.01||guidePlan.gentle!==gentle){
   const deckJob=!gentle&&target.z>0;
   const goal=link.solveTarget(rig.localToWorld(target.clone()),{preferredMain:deckJob?-59:(gentle&&target.z>3?-54:-29)});
   if(!goal.reachable){lastBlock=goal.reason;return false;}
   const p=link.read().pose,at=goal.pose;
   const travelHeight=gentle?Math.min(5.55,tipRise(p)-1.10,tipRise(at)-1.10):null;
   const high={...p,hoist:travelHeight===null?Math.min(p.hoist,.57):Math.min(p.hoist,carryLine(p,travelHeight))};
   const path=[high];
   if(Math.abs(p.slew-at.slew)>11){const clearance=gentle?-64:-59;const a={...high,main:Math.min(p.main,clearance),ext:0},b={...high,slew:at.slew,main:clearance,ext:0};if(travelHeight!==null){a.hoist=carryLine(a,travelHeight);b.hoist=carryLine(b,travelHeight);}path.push(a,b);}
   path.push({...at,hoist:travelHeight===null?Math.min(at.hoist,.57):carryLine(at,travelHeight)},at);
   guidePlan={target:target.clone(),seq:path,step:0,gentle,segment:null,travelHeight};
  }
  const cur=link.read().pose,m=guidePlan;let goal=m.seq[m.step];
  const close=(v,k)=>Math.abs(v-cur[k])<(k==='ext'?.0005:.012);
  while(m.step<m.seq.length-1&&Object.entries(goal).every(([k,v])=>close(v,k))){m.step++;m.segment=null;goal=m.seq[m.step];}
  if(gentle){
   if(!m.segment){
    const factor=carried?1.12:1;
    const duration=Math.max(.48,...Object.entries(goal).map(([k,v])=>factor*Math.abs(v-cur[k])/gentleRates[k]));
    m.segment={from:cur,duration,elapsed:0};
   }
   const seg=m.segment,next=Math.min(seg.duration,seg.elapsed+dt),blend=smoothJob(next/seg.duration),pose={};
   for(const [k,v] of Object.entries(goal))pose[k]=seg.from[k]+(v-seg.from[k])*blend;
   if(m.travelHeight!==null&&m.step>0&&m.step<m.seq.length-1)pose.hoist=carryLine(pose,m.travelHeight);
   const actual=applyPose(pose);if(actual!==false)seg.elapsed=next;
   return actual;
  }
  const speeds={slew:20,main:23,ext:.20,hoist:3.1};const pose={};
  for(const [k,v] of Object.entries(goal)){const delta=v-cur[k],max=speeds[k]*dt;pose[k]=Math.abs(delta)<=max?v:cur[k]+Math.sign(delta)*max;}
  return applyPose(pose);
 }
 function newCollar(parent){const o=collar.scene.clone(true);parent.add(o);return o;}
 function attach(o,name){if(payload||!link.attachPayload(o,name,.28))return false;payload=o;return true;}
 function release(){payload=null;link.releasePayload();}
 const workSpots={hose:[3.5,6.66,-4.95],reinjection:[2.8,6.69,5.45],deck:[[13.3,6.19,5.80],[19.05,6.19,6.10]]};
 const defaults=fromPose(start);
 const motions=Object.entries(ranges).map(([key,[min,max,speed,unit]])=>({key,min,max,speed,unit,start:defaults[key],display:key==='hoist'?v=>-v:null}));
 return {root,reference,motions,apply,applyPose,reset,link,collar,newCollar,attach,release,guide,clearGuide:()=>{guidePlan=null;},pauseGuide:()=>{if(guidePlan)guidePlan.segment=null;},workSpots,hookPoint:()=>rig.worldToLocal(link.read().payloadAnchor.clone()),read:()=>link.read(),fixedClearance:()=>collision(performance.now(),fixed),lastBlock:()=>lastBlock,checkStowed:()=>collision(performance.now()),
   frame({fitDeckInspection,rig,fitAll}){
     let center=new THREE.Vector3(x-4.3,deckY+4.5,z-.45),dims=[6.9,4.3,3.7];
     const dir=new THREE.Vector3(.24,.85,-1);
     if(fitAll){
       root.updateWorldMatrix(true,true);inverse.copy(rig.matrixWorld).invert();
       const frameBox=new THREE.Box3();for(const mesh of [...moving,...fixed])if(rigBounds(mesh,box))frameBox.union(box);
       frameBox.expandByPoint(new THREE.Vector3(x+1.1,deckY+1.9,z));
       if(!frameBox.isEmpty()){const extent=frameBox.getSize(new THREE.Vector3());dims=[extent.x/2+.27,extent.y/2+.28,extent.z/2+.25];frameBox.getCenter(center);}
     }
     fitDeckInspection(rig.localToWorld(center),dims,dir,fitAll?.56:.43);
   },
   frameLoad({fitDeckInspection,rig,target,dt=null}){
     if(!target)return;
     if(dt===null||!followed)followed=target.clone();
     else followed.lerp(target,1-Math.exp(-5*Math.min(.08,dt)));
     const center=rig.localToWorld(followed.clone().add(new THREE.Vector3(0,-.45,0)));
     fitDeckInspection(center,[3.4,2.05,3.3],new THREE.Vector3(.32,.88,-1),.52);
   },
   tick(now){const dt=lastFrame===null?0:(now-lastFrame)/1000;lastFrame=now;tickOp(dt,now-lastMoved<100);}};
}
global.OFUDeckCrane={load};
})(window);
