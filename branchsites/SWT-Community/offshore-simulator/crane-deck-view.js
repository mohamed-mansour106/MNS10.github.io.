/* Disconnected example of an existing modeled deck skid (chemical pump). */
((global)=>{
'use strict';
function make({THREE,rig,vessel,pickup,landing,readHook,available,onChange,adapter}){
 const root=new THREE.Group();root.name='CraneDeckPractice';
 const skid=new THREE.Group();skid.name='DisconnectedPracticeChemicalSkid';root.add(skid);
 const raw=new THREE.Group();
 const p=new THREE.Vector3(),q=new THREE.Quaternion(),scale=new THREE.Vector3();
 const inv=new THREE.Matrix4().copy(rig.matrixWorld).invert();
 vessel.traverseVisible(o=>{
  if(!o.isMesh||!/^chem_(post|foot|railx|raily|base|tank|frame|guard|pump|motor)/i.test(o.name))return;
  o.updateWorldMatrix(true,false);const m=o.clone(false);new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld).decompose(p,q,scale);
  m.position.copy(p);m.quaternion.copy(q);m.scale.copy(scale);raw.add(m);
 });
 if(raw.children.length<5)throw Error('The modeled chemical skid is not available');
 const bounds=new THREE.Box3().setFromObject(raw);const h=bounds.max.y-bounds.min.y;
 if(!(h>0&&h<5))throw Error('Practice skid height is invalid');
 const c=bounds.getCenter(new THREE.Vector3());raw.position.set(-c.x,-bounds.min.y,-c.z);skid.add(raw);
 const pad=new THREE.MeshStandardMaterial({color:0x278878,transparent:true,opacity:.69,depthWrite:false});
 const halo=new THREE.MeshBasicMaterial({color:0x96efc8});
 const made=[];
 function mesh(geo,material,parent=root){const o=new THREE.Mesh(geo,material);made.push(o);parent.add(o);return o;}
 const dims=bounds.getSize(new THREE.Vector3());
 for(const spot of [pickup,landing]){
  const padMesh=mesh(new THREE.BoxGeometry(dims.x+.5,.023,dims.z+.5),pad);padMesh.position.copy(spot).add(new THREE.Vector3(0,.016,0));
 }
 const marker=mesh(new THREE.TorusGeometry(.40,.048,10,24),halo);marker.rotation.x=-Math.PI/2;
 const liftOffset=h+.27;
 const getAnchor=spot=>spot.clone().add(new THREE.Vector3(0,liftOffset,0));
 const eye=new THREE.Object3D();eye.name="PracticeSkidLiftPoint";eye.position.y=liftOffset;skid.add(eye);
 const task=global.OFUCraneWork.deckTask({pickup:getAnchor(pickup),landing:getAnchor(landing),readHook,available,onChange,near:(h,p)=>!!h&&h.distanceTo(p)<.27,beforeAct:s=>{if(s.step===1)return adapter.attach(skid,"PracticeSkidLiftPoint");adapter.release();return true;}});
 function tick(){const pos=task.end(),target=task.status().target;if(pos&&!task.carried())skid.position.copy(pos).y-=liftOffset;
  marker.visible=!!target;if(target)marker.position.copy(target);}
 function close(){adapter.release();for(const o of made)o.geometry.dispose();pad.dispose();halo.dispose();rig.remove(root);}
 rig.add(root);tick();return {task,tick,close,root};
}
global.OFUCraneDeckView={make};
})(window);
