import * as T from '../WTAcademy/3D_Models/OTIS_Panel/libs/three.module.js';
import {chokeGeometry} from './repair-assembly-choke-geometry.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export function makeScene({host,pinHost,state,station,all,place,choose,onLost}){
  const parts=station.parts;
  const scene=new T.Scene(), rig=new T.Group();scene.add(rig);
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.85)); renderer.setClearColor(0,0); renderer.outputColorSpace=T.SRGBColorSpace;
  host.append(renderer.domElement); const canvas=renderer.domElement;
  const camera=new T.OrthographicCamera(-7,7,4,-4,.1,60);camera.position.set(0,0,22);camera.lookAt(0,0,0);
  const fill=new T.HemisphereLight(0xecf6ff,0x63768b,2.9);scene.add(fill);
  function light(col,int,x,y,z){const l=new T.DirectionalLight(col,int);l.position.set(x,y,z);scene.add(l);}
  light(0xffead1,2.35,-3,7,6); light(0xbad0e9,1.25,5,-2,-6);
  const {byId,fixed,shell}=chokeGeometry(station,all);
  const locations=Object.fromEntries(byId), groups=Object.fromEntries([...byId].map(([id,p])=>[id,p.g]));
  rig.add(fixed,shell);shell.visible=false;
  const applyMaterial=(mat,fn)=>Array.isArray(mat)?mat.map(fn):fn(mat);
  const context=[];fixed.traverse(o=>{if(o.isMesh){const opaque=o.material, dim=applyMaterial(opaque,x=>{const d=x.clone();d.transparent=true;d.opacity=.24;d.depthWrite=false;return d;});o.renderOrder=-1;context.push([o,opaque,dim]);}});
  for(const p of parts){const g=groups[p.id];g.userData.part=p.id;g.position.copy(locations[p.id].home);rig.add(g);}
  const fitted=Object.fromEntries(parts.map(p=>{const clone=groups[p.id].clone(true);clone.position.copy(locations[p.id].home);clone.visible=false;rig.add(clone);return [p.id,clone];}));
  const marker=document.createElement('span');marker.className='pin active';marker.hidden=true;marker.setAttribute('aria-hidden','true');pinHost.append(marker);
  const ns='http://www.w3.org/2000/svg';
  const overlay=document.createElementNS(ns,'svg');overlay.classList.add('lab-target-lines');overlay.setAttribute('aria-hidden','true');overlay.hidden=true;pinHost.append(overlay);
  const targets=parts.map((p,i)=>{
    const btn=document.createElement('button');btn.type='button';btn.className='lab-destination';btn.hidden=true;btn.dataset.destination=p.id;
    btn.setAttribute('aria-label',`Destination ${i+1}: ${p.target}`);const n=document.createElement('span');n.textContent=String(i+1);btn.append(n);
    btn.addEventListener('click',()=>choose(p.id));pinHost.append(btn);
    const line=document.createElementNS(ns,'line'), dot=document.createElementNS(ns,'circle');dot.setAttribute('r','2.5');overlay.append(line,dot);
    return {id:p.id,btn,line,dot};
  });
  const highlight=new Map();
  for(const g of Object.values(groups)) for(const m of g.children) if(!highlight.has(m.material)){
    const lit=applyMaterial(m.material,x=>{const z=x.clone();z.emissive.set(0xffb65f);z.emissiveIntensity=.38;return z;});highlight.set(m.material,lit);
  }
  for(const g of Object.values(groups)) for(const m of g.children)m.userData.baseMaterial=m.material;

  const mono=matchMedia('(prefers-reduced-motion: reduce)');
  let w=0,h=0, ax=.51,ay=-.29, ticker=0, stopped=false, drag=null;
  const center=V(0,0,0);const projected=new T.Vector3();
  function update(){if(!ticker&&!stopped)ticker=requestAnimationFrame(draw);}
  function draw(){
    ticker=0; if(!w||!h||stopped)return;
    const playing=state.phase==='exploded', aspect=w/h;
    const halfWidth=playing?4.05:3.70;
    const halfH=Math.max(playing?2.60:2.18,halfWidth/aspect),halfW=halfH*aspect;
    camera.left=-halfW;camera.right=halfW;camera.top=halfH;camera.bottom=-halfH;camera.updateProjectionMatrix();
    rig.rotation.set(ax,ay,0,'YXZ');
    const mid=playing?V(0,.62,0):center;
    rig.position.copy(mid.clone().applyEuler(rig.rotation).multiplyScalar(-1));
    let moving=false;
    shell.visible=Boolean(playing&&(state.held||state.selected));
    for(const [mesh,opaque,dim] of context)mesh.material=playing?dim:opaque;
    for(const [id,g] of Object.entries(groups)){
      const showFitted=playing&&state.placed.has(id);
      g.visible=!(playing&&state.used.has(id));fitted[id].visible=showFitted;
      const target=locations[id][playing?'tray':'home'];
      g.scale.setScalar(playing?locations[id].displayScale:1);g.rotation.z=playing?locations[id].rotation:0;g.rotation.x=playing?locations[id].pitch:0;
      if(mono.matches||g.position.distanceToSquared(target)<.00003)g.position.copy(target);
      else{g.position.lerp(target,.24);moving=true;}
      for(const m of g.children){m.material=state.held===id?highlight.get(m.userData.baseMaterial):m.userData.baseMaterial;
        m.position.y=m.userData.homeY+(playing?(m.userData.trayYOffset||0):0);
        m.scale.setScalar(playing?(m.userData.trayScale||1):1);
      }
    }
    renderer.render(scene,camera);
    const selected=playing&&state.selected;
    marker.hidden=!selected;
    if(selected){
      projected.copy(locations[selected].home).add(locations[selected].focus);rig.localToWorld(projected);projected.project(camera);
      marker.style.left=`${(projected.x*.5+.5)*w}px`;marker.style.top=`${(.5-projected.y*.5)*h}px`;
      marker.textContent=String(parts.findIndex(p=>p.id===selected)+1);
    }
    const held=playing&&state.held;
    overlay.style.display=held?'block':'none';
    overlay.setAttribute('viewBox',`0 0 ${w} ${h}`);
    const left=Math.ceil(parts.length/2);const rows=[parts.slice(0,left).map(p=>p.id),parts.slice(left).map(p=>p.id)];
    targets.forEach(({id,btn,line,dot})=>{
      const show=Boolean(held&&!state.placed.has(id));btn.hidden=!show;line.style.display=dot.style.display=show?'':'none';if(!show)return;
      const row=rows.findIndex(r=>r.includes(id)), cols=rows[row], col=cols.indexOf(id);
      const x=w*(col+1)/(cols.length+1), y=row===0?51:h-61;
      btn.style.left=`${x}px`;btn.style.top=`${y}px`;
      projected.copy(locations[id].home).add(locations[id].focus);rig.localToWorld(projected);projected.project(camera);
      const destX=(projected.x*.5+.5)*w, destY=(.5-projected.y*.5)*h;
      for(const [k,v] of Object.entries({x1:x,y1:y,x2:destX,y2:destY}))line.setAttribute(k,String(v));
      dot.setAttribute('cx',String(destX));dot.setAttribute('cy',String(destY));
    });
    if(moving)update();
  }
  const ro=new ResizeObserver(()=>{w=host.clientWidth;h=host.clientHeight;if(w&&h){renderer.setSize(w,h,false);update();}});ro.observe(host);
  canvas.addEventListener('webglcontextlost',(e)=>{e.preventDefault();stopped=true;ro.disconnect();onLost();},{once:true});
  canvas.addEventListener('pointerdown',(e)=>{if(drag||e.button!==0)return;canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,ax,ay};});
  canvas.addEventListener('pointermove',(e)=>{if(drag?.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>5||drag.moved){drag.moved=true;ax=Math.max(-1.1,Math.min(1.1,drag.ax+dy*.009));ay=drag.ay+dx*.009;update();}});
  canvas.addEventListener('pointerup',(e)=>{
    if(drag?.id!==e.pointerId)return;
    if(!drag.moved&&state.phase==='exploded'){
      const r=canvas.getBoundingClientRect(), ray=new T.Raycaster();
      const loose=Object.entries(groups).filter(([id])=>!state.used.has(id)).map(([,g])=>g);
      const offsets=e.pointerType==='touch'?[[0,0],[7,0],[-7,0],[0,7],[0,-7],[11,0],[-11,0],[0,11],[0,-11]]:[[0,0]];
      for(const [dx,dy] of offsets){
        const point=new T.Vector2((e.clientX+dx-r.left)/r.width*2-1,1-(e.clientY+dy-r.top)/r.height*2);
        ray.setFromCamera(point,camera);const hit=ray.intersectObjects(loose,true)[0];
        let obj=hit?.object;while(obj&&!obj.userData.part)obj=obj.parent;
        if(obj?.userData.part){place(obj.userData.part);break;}
      }
    }
    drag=null;
  });
  canvas.addEventListener('pointercancel',()=>{drag=null;});
  function destroy(){stopped=true;if(ticker)cancelAnimationFrame(ticker);ro.disconnect();
    const cleanup=new Set();rig.traverse(o=>{if(o.geometry)cleanup.add(o.geometry);if(o.material)applyMaterial(o.material,m=>cleanup.add(m));});
    highlight.forEach(x=>applyMaterial(x,m=>cleanup.add(m)));context.forEach(([,o,d])=>{applyMaterial(o,m=>cleanup.add(m));applyMaterial(d,m=>cleanup.add(m));});
    cleanup.forEach(x=>x.dispose());renderer.dispose();canvas.remove();pinHost.replaceChildren();
  }
  return {destroy,update,reset(){ax=.51;ay=-.29;update();},rotate(dir){ay+=dir*.32;update();}};
}
