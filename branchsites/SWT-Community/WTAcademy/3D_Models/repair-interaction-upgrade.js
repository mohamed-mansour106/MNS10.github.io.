import * as T from './OTIS_Panel/libs/three.module.js';
const limit=(x,a,b)=>Math.max(a,Math.min(b,x));
export function addAssemblyTouch(canvas,{rot,move,tap}){
 const points=new Map();let moved=false;
 const pair=()=>{const [a,b]=[...points.values()];return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(10,Math.hypot(b.x-a.x,b.y-a.y))}:null;};
 canvas.style.touchAction='none';canvas.style.overscrollBehavior='contain';canvas.style.userSelect='none';
 canvas.addEventListener('pointerdown',e=>{if(e.button!==0||points.size>=2)return;moved=points.size>0;points.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener('pointermove',e=>{const a=points.get(e.pointerId);if(!a)return;const pre=pair(),dx=e.clientX-a.x,dy=e.clientY-a.y;if(!moved&&Math.hypot(dx,dy)<5)return;moved=true;a.x=e.clientX;a.y=e.clientY;const post=pair();if(pre&&post)move(post.x-pre.x,post.y-pre.y,post.d/pre.d);else rot(dx,dy);});
 canvas.addEventListener('pointerup',e=>{if(points.delete(e.pointerId)&&!moved&&!points.size)tap(e);});
 const cancel=e=>{if(points.delete(e.pointerId))moved=true;};canvas.addEventListener('pointercancel',cancel);canvas.addEventListener('lostpointercapture',cancel);
 const tip=canvas.closest('.viewport')?.querySelector('#orbit-help');if(tip)tip.textContent='Drag to rotate · two fingers to pan or pinch';
}
export function addAssemblyOperator(host,scene,update,description=()=>({part:"practice part",action:"point",note:"No puzzle pieces moved."})){
 const actor=new T.Group();scene.add(actor);actor.renderOrder=3;
 const orange=new T.MeshStandardMaterial({color:0xf49a47,roughness:.84}), gold=new T.MeshStandardMaterial({color:0xf7d24a}), navy=new T.MeshStandardMaterial({color:0x23384f}), skin=new T.MeshStandardMaterial({color:0xc4825a}), reflect=new T.MeshStandardMaterial({color:0xf9e99d});
 const V=(x,y,z)=>new T.Vector3(x,y,z),Y=V(0,1,0);
 function mesh(g,m,x,y,z){const o=new T.Mesh(g,m);o.position.set(x,y,z);actor.add(o);return o;}
 function box(m,x,y,z,w,h,d){return mesh(new T.BoxGeometry(w,h,d),m,x,y,z);}
 function bone(r,m){return mesh(new T.CylinderGeometry(r,r,1,12),m,0,0,0);}
 function place(b,a,z){const d=z.clone().sub(a);b.position.copy(a).addScaledVector(d,.5);b.quaternion.setFromUnitVectors(Y,d.clone().normalize());b.scale.y=Math.max(.01,d.length());}
 box(orange,0,1.12,0,.47,.52,.29);box(reflect,0,1.0,.153,.47,.06,.016);box(reflect,.11,1.23,.153,.052,.21,.018);box(reflect,-.11,1.23,.153,.052,.21,.018);
 mesh(new T.SphereGeometry(.143,14,10),skin,0,1.48,0);mesh(new T.SphereGeometry(.177,16,10,0,Math.PI*2,0,Math.PI/2),gold,0,1.55,0);mesh(new T.CylinderGeometry(.205,.205,.045,18),gold,0,1.545,0);
 const legs=[bone(.074,navy),bone(.074,navy)], feet=[box(navy,0,0,0,.16,.11,.23),box(navy,0,0,0,.16,.11,.23)];
 const arm=bone(.061,orange),arm2=bone(.056,orange),free=bone(.06,orange),hand=mesh(new T.SphereGeometry(.068,10,8),skin,0,0,0);
 const mark=new T.Mesh(new T.RingGeometry(.17,.212,30),new T.MeshBasicMaterial({color:0xf8d75d,depthTest:false,side:T.DoubleSide}));mark.renderOrder=8;scene.add(mark);mark.visible=false;
 const bar=document.createElement('div');bar.className='controls ofu-assembly-demo';bar.style.margin='8px 0 12px';
 bar.style.display='flex';bar.style.flexWrap='wrap';bar.style.alignItems='center';bar.style.gap='8px';
 const button=document.createElement('button');button.type='button';button.textContent='Watch operator inspect';button.style.minHeight='44px';
 const status=document.createElement('span');status.setAttribute('role','status');status.style.fontSize='.88rem';bar.append(button,status);
 const viewport=host.closest('.viewport'); (viewport||host).insertAdjacentElement('afterend',bar);
 let started=null, p=0, phase=-1, initiated=false;
 const slate=box(navy,0,0,0,.20,.31,.045);slate.visible=false;
 const card=box(gold,0,0,0,.19,.10,.025);card.visible=false;
 button.addEventListener('click',()=>{started=performance.now();initiated=true;phase=-1;update();});
 function render(focus,hw,hh,enabled,camera){
  if(!enabled){bar.style.display='none';actor.visible=false;mark.visible=false;started=null;p=0;initiated=false;status.textContent='';return false;}
  bar.style.display='flex';actor.visible=true;
  const {part,action,note}=description();
  const verb={point:'points to',gauge:'reads the face of',tag:'checks the identification on',trace:'traces the connection at',surface:'checks the visible surface of'}[action]||'points to';
  if(started!==null){p=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(performance.now()-started)/2800);const s=p<.51?0:p<.81?1:2;if(s!==phase){phase=s;status.textContent=['Walking to the model.',`Operator ${verb} the ${part}.`,part==='practice part'?'Practice part identified. No puzzle pieces moved.':`${note} Equipment state unchanged.`][s];}if(p>=1)started=null;}
  const progress=limit(p/.52,0,1), walk=progress*progress*(3-2*progress), reach=limit((p-.52)/.27,0,1), sway=p>0&&p<.52?Math.sin(progress*8*Math.PI)*.19:0;
  const cx=camera?(camera.left+camera.right)/2:0,cy=camera?(camera.top+camera.bottom)/2:0,z=camera?.zoom||1;
  hw/=z;hh/=z;
  const scale=limit(Math.min(hw*.33,hh*.43),.28,1.33);actor.scale.setScalar(scale);
  const tx=focus.x,ty=focus.y,sign=focus.x>cx-hw*.30?1:-1;
  const endX=limit(tx-sign*.98*scale,cx-hw*.86,cx+hw*.86);
  const endY=limit(ty-1.18*scale,cy-hh*.86,cy+hh*.73);
  const entryX=cx-sign*hw*.74, entryY=cy-hh*.67;
  actor.position.set(entryX*(1-walk)+endX*walk,entryY*(1-walk)+endY*walk+Math.abs(sway)*.19*scale,Math.min(17.5,Math.max(focus.z+.80*scale,1.35*scale)));
  actor.rotation.y=sign>0?0:Math.PI;
  for(const i of [0,1]){const x=i===0?-.111:.111,z=i===0?sway:-sway;feet[i].position.set(x,.05,z+.04);place(legs[i],V(x,.83,0),V(x,.14,z));}
  actor.updateMatrixWorld(true);
  const toward=actor.worldToLocal(V(focus.x,focus.y,focus.z));
  const shoulder=V(.25,1.27,0),a=shoulder.clone();
  const start=V(.38,1.01,.17),aim=V(limit(toward.x,.30,1.12),limit(toward.y,.50,1.66),limit(toward.z,-.99,.28));
  if(action==='gauge')aim.lerp(V(.45,1.34,.09),.36);
  if(action==='trace')aim.y+=Math.sin(p*24)*.10*(p>.62&&p<.93?1:0);
  const h=start.lerp(aim,reach),e=shoulder.clone().lerp(h,.53);e.y-=.16;e.z+=.11;
  place(arm,a,e);place(arm2,e,h);hand.position.copy(h);place(free,V(-.24,1.24,0),V(-.30,1.0,-sway));
  slate.visible=action==='gauge'&&p>=.55;slate.position.set(-.30,1.07,.22);slate.rotation.z=.28;
  card.visible=action==='tag'&&p>=.57;card.position.copy(h).add(V(.10,.025,.035));
  mark.position.copy(focus);mark.position.z+=.17*scale;mark.scale.setScalar(scale*(initiated&&p<1?1+.16*Math.sin(p*33):1));mark.visible=initiated&&p>=.62;
  return started!==null;
 }
 return {render,destroy(){bar.remove();for(const o of [...actor.children,mark]){o.geometry?.dispose();o.material?.dispose();}scene.remove(actor,mark);}};
}
