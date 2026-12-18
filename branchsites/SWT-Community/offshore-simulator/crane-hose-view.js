/* Training animation for the orange line. It has no connection to simulated pressure or flow. */
((global)=>{
'use strict';
function make({THREE,rig,group,fixed,home,tree,readHook,available,onChange,adapter}){
 const root=new THREE.Group();root.name='CraneCoflexipExercise';rig.add(root);
 const hidden=[];group.traverse(o=>{if(o.isMesh&&/^rigup_wing_to_choke/.test(o.name)){hidden.push([o,o.visible]);o.visible=false;}});
 const grey=new THREE.MeshStandardMaterial({color:0x222629,roughness:.63,metalness:.3});
 const orange=new THREE.MeshStandardMaterial({color:0xf6a137,roughness:.58});
 const targetMat=new THREE.MeshBasicMaterial({color:0x43e5bb});
 const own=[];const mesh=(geo,mat)=>{const o=new THREE.Mesh(geo,mat);root.add(o);own.push(o);return o;};
 const collar=adapter.newCollar(root),face=collar.getObjectByName('ConnectorFace'),lift=collar.getObjectByName('HoseLiftPoint'),back=collar.getObjectByName('FlexibleHoseAnchor');
 if(!face||!lift||!back)throw Error('Hose collar anchors unavailable');
 const at=(o)=>rig.worldToLocal(o.getWorldPosition(new THREE.Vector3()));
 function seat(target,yaw){collar.position.set(0,0,0);collar.rotation.y=yaw;collar.updateWorldMatrix(true,true);const offset=at(face);collar.position.copy(target).sub(offset);collar.updateWorldMatrix(true,true);return at(lift);}
 const treeAim=seat(tree,0),homeAim=seat(home,Math.PI/2);
 const marker=mesh(new THREE.TorusGeometry(.43,.055,10,24),targetMat);marker.rotation.x=-Math.PI/2;
 mesh(new THREE.BoxGeometry(.55,.28,.55),orange).position.copy(home).add(new THREE.Vector3(-.28,-.38,0));
 const task=global.OFUCraneWork.hoseTask({home:homeAim,tree:treeAim,readHook,available,onChange,near:(h,p)=>!!h&&h.distanceTo(p)<.27,
   beforeAct:s=>{
     if(s.phase==='deck'||s.phase==='connected')return adapter.attach(collar,'HoseLiftPoint');
     adapter.release();if(s.phase==='rig-up')seat(tree,0);else seat(home,Math.PI/2);return true;
   }});
 let tube=null,old=null,last=-Infinity;
 function tick(now){
   const state=task.status();marker.visible=!!state.target;
   if(state.target)marker.position.copy(state.target).add(new THREE.Vector3(0,-.25,0));
   const end=at(back);if(now-last<90||old&&old.distanceTo(end)<.045)return;
   last=now;old=end.clone();
   const list=[fixed.clone(),new THREE.Vector3(9.3,6.78,-3.9),new THREE.Vector3(5.2,6.72,-5.14)];
   if(end.x<0){list.push(new THREE.Vector3(.8,7.29,-5.55),new THREE.Vector3(-5.7,4.8,-5.42));}
   const penultimate=end.clone().add(new THREE.Vector3(.8,-.23,-.34));if(end.distanceTo(penultimate)>.2)list.push(penultimate);
   list.push(end);
   const geo=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(list,false,'centripetal'),45,.122,8,false);
   if(tube){tube.geometry.dispose();tube.geometry=geo;}else tube=mesh(geo,grey);
 }
 function close(){
  adapter.release();for(const [o,v] of hidden)o.visible=v;
  for(const o of own)o.geometry.dispose();[grey,orange,targetMat].forEach(m=>m.dispose());rig.remove(root);
 }
 tick(0);return {task,tick,close,root};
}
global.OFUCraneHoseView={make};
})(window);
