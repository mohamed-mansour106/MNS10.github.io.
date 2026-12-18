/* Training animation for the orange line. It has no connection to simulated pressure or flow. */
((global)=>{
'use strict';
function make({THREE,rig,group,fixed,home,tree,readHook,available,onChange,adapter,line='wing',isActive=()=>true}){
 const cyan=line==='reinjection',root=new THREE.Group();root.name=cyan?'CraneCoflexipReinjection':'CraneCoflexipWing';rig.add(root);
 const hidden=[];group.traverse(o=>{if(o.isMesh&&(cyan?/^rigup_reinjection_to_production/:/^rigup_wing_to_choke/).test(o.name)){hidden.push([o,o.visible]);o.visible=false;}});
 const grey=new THREE.MeshStandardMaterial({color:0x222629,roughness:.63,metalness:.3});
 const orange=new THREE.MeshStandardMaterial({color:cyan?0x35cde5:0xf6a137,roughness:.58});
 const targetMat=new THREE.MeshBasicMaterial({color:0x43e5bb});
 const own=[];const mesh=(geo,mat)=>{const o=new THREE.Mesh(geo,mat);root.add(o);own.push(o);return o;};
 const collar=adapter.newCollar(root),face=collar.getObjectByName('ConnectorFace'),lift=collar.getObjectByName('HoseLiftPoint'),back=collar.getObjectByName('FlexibleHoseAnchor');
 if(!face||!lift||!back)throw Error('Hose collar anchors unavailable');
 const painted=[];collar.traverse(o=>{if(o.isMesh&&o.material&&!Array.isArray(o.material)&&/safety yellow|painted boom/i.test(o.material.name)){o.material=o.material.clone();o.material.color.setHex(cyan?0x25cce7:0xf3a22e);painted.push(o.material);}});
 const treeYaw=cyan?Math.PI:0,homeYaw=cyan?-Math.PI/2:Math.PI/2;
 const at=(o)=>rig.worldToLocal(o.getWorldPosition(new THREE.Vector3()));
 function seat(target,yaw){collar.position.set(0,0,0);collar.rotation.y=yaw;collar.updateWorldMatrix(true,true);const offset=at(face);collar.position.copy(target).sub(offset);collar.updateWorldMatrix(true,true);return at(lift);}
 const treeAim=seat(tree,treeYaw),homeAim=seat(home,homeYaw);
 const marker=mesh(new THREE.TorusGeometry(.43,.055,10,24),targetMat);marker.rotation.x=-Math.PI/2;
 mesh(new THREE.BoxGeometry(.55,.28,.55),orange).position.copy(home).add(new THREE.Vector3(-.28,-.38,0));
 const task=global.OFUCraneWork.hoseTask({home:homeAim,tree:treeAim,readHook,available,onChange,near:(h,p)=>!!h&&h.distanceTo(p)<.27,
   beforeAct:s=>{
     if(s.phase==='deck'||s.phase==='connected')return adapter.attach(collar,'HoseLiftPoint');
     adapter.release();if(s.phase==='rig-up')seat(tree,treeYaw);else seat(home,homeYaw);return true;
   }});
 const lengthSegments=54,ringSegments=8,diameter=.122;
 const geo=new THREE.BufferGeometry(),pos=new Float32Array((lengthSegments+1)*(ringSegments+1)*3),nor=new Float32Array(pos.length),indices=[];
 for(let i=0;i<lengthSegments;i++)for(let j=0;j<ringSegments;j++){
  const a=i*(ringSegments+1)+j,b=a+ringSegments+1;indices.push(a,b,a+1,b,b+1,a+1);
 }
 const pAttr=new THREE.BufferAttribute(pos,3),nAttr=new THREE.BufferAttribute(nor,3);
 pAttr.setUsage(THREE.DynamicDrawUsage);nAttr.setUsage(THREE.DynamicDrawUsage);geo.setAttribute('position',pAttr);geo.setAttribute('normal',nAttr);geo.setIndex(indices);
 const tube=mesh(geo,grey);tube.frustumCulled=false;
 const bands=Array.from({length:3},()=>mesh(new THREE.CylinderGeometry(.132,.132,.055,12),orange));const yAxis=new THREE.Vector3(0,1,0);
 const v=new THREE.Vector3(),normal=new THREE.Vector3();
 const blend=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u);};
 let old=null,last=-Infinity;
 function tick(now){
   const state=task.status();marker.visible=isActive()&&!!state.target;
   if(marker.visible)marker.position.copy(state.target).add(new THREE.Vector3(0,-.25,0));
   const end=at(back);if(now-last<19||old&&old.distanceTo(end)<.003)return;
   last=now;old=end.clone();
   // One topology throughout the move: the bends sweep into position, with no extra knot suddenly appearing at the stern.
   const leaving=blend(1,-7,end.x),overWater=blend(-1.7,-10,end.x);
   const tailY=Math.max(5.75,end.y-.30);
   const side=cyan?1:-1;
   const list=cyan?[fixed.clone(),new THREE.Vector3(3.15,6.72,4.72),new THREE.Vector3(2.55,6.76,5.12)]:[fixed.clone(),new THREE.Vector3(9.3,6.78,-3.9),new THREE.Vector3(5.2,6.72,-5.14)];
   list.push(new THREE.Vector3(end.x+1.45,Math.min(7.35,tailY),end.z+.35*side).lerp(new THREE.Vector3(.8,7.29,5.55*side),leaving),
     new THREE.Vector3(end.x+.76,tailY,end.z+.21*side).lerp(new THREE.Vector3(-5.7,4.8,5.42*side),overWater),end);
   const curve=new THREE.CatmullRomCurve3(list,false,'centripetal'),frames=curve.computeFrenetFrames(lengthSegments,false);
   for(let i=0;i<=lengthSegments;i++){
    const center=curve.getPointAt(i/lengthSegments),u=frames.normals[i],w=frames.binormals[i];
    for(let j=0;j<=ringSegments;j++){
     const theta=2*Math.PI*j/ringSegments,k=i*(ringSegments+1)+j;
     normal.copy(u).multiplyScalar(Math.cos(theta)).addScaledVector(w,Math.sin(theta));
     v.copy(center).addScaledVector(normal,diameter);pAttr.setXYZ(k,v.x,v.y,v.z);nAttr.setXYZ(k,normal.x,normal.y,normal.z);
    }
   }
   pAttr.needsUpdate=true;nAttr.needsUpdate=true;
   bands.forEach((b,i)=>{const t=[.31,.63,.90][i];b.position.copy(curve.getPointAt(t));b.quaternion.setFromUnitVectors(yAxis,curve.getTangentAt(t).normalize());});
 }
 function close(){
  adapter.release();for(const [o,v] of hidden)o.visible=v;
  for(const o of own)o.geometry.dispose();[grey,orange,targetMat,...painted].forEach(m=>m.dispose());rig.remove(root);
 }
 tick(0);return {task,tick,close,root};
}
global.OFUCraneHoseView={make};
})(window);
