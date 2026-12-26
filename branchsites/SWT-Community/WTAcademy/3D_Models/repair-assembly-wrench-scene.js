import {addAssemblyTouch,addAssemblyOperator} from './repair-interaction-upgrade.js';
import * as T from './OTIS_Panel/libs/three.module.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const paint=new T.MeshStandardMaterial({color:0xc3312d,metalness:.28,roughness:.38});
const inset=new T.MeshStandardMaterial({color:0x781e20,metalness:.16,roughness:.52});
const steel=new T.MeshStandardMaterial({color:0xc6ccd4,metalness:.48,roughness:.29});
const cut=new T.MeshStandardMaterial({color:0x697789,metalness:.44,roughness:.39});
const dark=new T.MeshStandardMaterial({color:0x414c5e,metalness:.51,roughness:.38});
const spring=new T.MeshStandardMaterial({color:0x78a9bd,metalness:.51,roughness:.28});
function shape(points){const s=new T.Shape();points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s;}
function mesh(group,geom,mat,x=0,y=0,z=0){const m=new T.Mesh(geom,mat);m.position.set(x,y,z);group.add(m);return m;}
function extrude(group,s,depth,mat,bevel=.03){
  const geo=new T.ExtrudeGeometry(s,{depth,curveSegments:18,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,steps:1});
  geo.translate(0,0,-depth/2); return mesh(group,geo,mat);
}
const profile=(g,pts,d,mat,b)=>extrude(g,shape(pts),d,mat,b);
function box(g,x,y,z,w,h,d,mat){return mesh(g,new T.BoxGeometry(w,h,d),mat,x,y,z);}
function ring(g,rOuter,rInner,depth,mat){const s=new T.Shape();s.absarc(0,0,rOuter,0,Math.PI*2,false);const h=new T.Path();h.absarc(0,0,rInner,0,Math.PI*2,true);s.holes.push(h);const m=extrude(g,s,depth,mat,.018);m.rotation.y=Math.PI/2;return m;}
function helix(g,turns,r,length,wire,axis,mat){
  const steps=Math.ceil(turns*24);const points=[];
  for(let i=0;i<=steps;i++){const a=i/steps*Math.PI*2*turns;const h=(i/steps-.5)*length;points.push(axis==='x'?V(h,r*Math.cos(a),r*Math.sin(a)):V(r*Math.cos(a),r*Math.sin(a),h));}
  const curve=new T.CatmullRomCurve3(points);return mesh(g,new T.TubeGeometry(curve,steps,wire,8,false),mat);
}
function build(){
  const g={};for(const k of ['handle','hook','heel','nut','flat','coil','pin'])g[k]=new T.Group();
  // I-beam handle and an open cast housing. The heel jaw is a separate piece.
  const body=shape([[-6.85,-.32],[-7,-.18],[-7,.11],[-6.84,.28],[-6.55,.32],[-5.68,.17],[-3.13,.26],[-2.02,.38],[-1.48,.57],[-1.08,1.05],[-.42,1.19],[.24,1.11],[.33,.67],[-.2,.35],[-.82,-.05],[-1.02,-.62],[-1.5,-.75],[-2.28,-.42],[-3.24,-.34],[-5.85,-.38],[-6.68,-.43]]);
  const hangingHole=new T.Path();hangingHole.absarc(-6.58,-.047,.123,0,Math.PI*2,true);body.holes.push(hangingHole);
  const bezel=new T.Path(); bezel.moveTo(-1.54,-.13);bezel.lineTo(-1.33,.26);bezel.lineTo(-.91,.53);bezel.lineTo(-.68,.43);bezel.lineTo(-.66,.14);bezel.lineTo(-.87,-.44);bezel.lineTo(-1.2,-.51);bezel.closePath();body.holes.push(bezel);
  extrude(g.handle,body,.42,paint,.045);
  const web=[[-6.26,-.18],[-5.64,-.08],[-3.19,-.038],[-2.24,.03],[-1.8,.17],[-2.15,-.19],[-3.24,-.19],[-5.75,-.22],[-6.23,-.31]];
  for(const z of [-.227,.227]){const webMesh=profile(g.handle,web,.025,inset,.015);webMesh.position.z=z;}
  for(const z of [-.42,.42]){
    const cheek=profile(g.handle,[[-1.63,-.46],[-1.3,.25],[-.95,.61],[-.45,.86],[.13,.89],[.14,.46],[-.35,.12],[-.67,-.28],[-.74,-.51],[-1.17,-.61]],.28,paint,.055);cheek.position.z=z;
    const jawBed=profile(g.handle,[[-.53,.59],[-.44,1.28],[-.07,1.25],[.28,1.12],[.25,.65]],.22,paint,.035);jawBed.position.z=z;
  }
  // Long hook jaw, threaded shank and serrated face.
  const hook=shape([[-1.95,-.23],[-1.91,.19],[.44,.21],[.83,.31],[1.06,.58],[1.19,1.02],[1.17,1.56],[1.31,1.69],[1.57,1.62],[1.77,1.34],[1.82,.86],[1.7,.43],[1.44,.11],[.94,-.19],[.53,-.23]]);
  extrude(g.hook,hook,.49,steel,.065);
  const thread=helix(g.hook,10,.265,1.77,.036,'x',cut);thread.position.set(-.89,-.01,0);
  for(let i=0;i<7;i++){
    const y=.86+i*.102;profile(g.hook,[[1.23,y-.055],[1.14,y],[1.25,y+.02]],.51,cut,.015);
  }
  // Fixed heel with a narrower tongue on the underside.
  profile(g.heel,[[-.37,-.33],[.04,-.31],[.1,-.15],[.28,-.1],[.27,.39],[-.09,.41],[-.36,.31]],.62,steel,.053);
  for(let i=0;i<6;i++){
    const y=-.075+i*.078; profile(g.heel,[[.27,y-.04],[.353,y+.008],[.273,y+.032]],.62,cut,.013);
  }
  ring(g.nut,.53,.28,.34,dark);
  for(const x of [-.185,.185]){const m=ring(g.nut,.545,.29,.055,steel);m.position.x=x;}
  for(let i=0;i<34;i++){const a=i/34*Math.PI*2;const m=box(g.nut,0,Math.cos(a)*.531,Math.sin(a)*.531,.3,.046,.044,cut);m.rotation.x=a;}
  const pin=mesh(g.pin,new T.CylinderGeometry(.092,.092,.98,20),steel);pin.rotation.x=Math.PI/2;
  for(const z of [-.467,.467]){const cap=mesh(g.pin,new T.CylinderGeometry(.097,.086,.036,20),cut,0,0,z);cap.rotation.x=Math.PI/2;}
  // This two-piece training representation follows the one spring callout.
  helix(g.coil,5,.123,.42,.035,'z',spring);
  profile(g.flat,[[-.28,-.22],[-.15,-.09],[-.044,.265],[.07,.32],[.16,.28],[.16,.22],[.09,.23],[.03,.18],[-.06,-.15],[-.22,-.25]],.25,spring,.026);
  return g;
}
// Offsets place model pieces in a display tray, not along a physical service path.
const locations={
  handle:{home:V(-.65,-.66,0),tray:V(-.6,-1.65,0)}, hook:{home:V(-.21,-.18,0),tray:V(1.3,2.52,0)},
  heel:{home:V(-1.0,.64,0),tray:V(-2.96,1.11,0)}, nut:{home:V(-1.95,-.2,0),tray:V(-5.32,1.53,0)},
  flat:{home:V(-1.40,-.09,.3),tray:V(3.1,.85,0)}, coil:{home:V(-1.72,-.29,-.3),tray:V(-.19,1.01,0)},
  pin:{home:V(-.72,.19,0),tray:V(3.12,-.85,0)},
};
export function makeScene({host,pinHost,state,parts,place,choose,onLost}){
  const scene=new T.Scene(), rig=new T.Group();scene.add(rig);
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.85)); renderer.setClearColor(0,0); renderer.outputColorSpace=T.SRGBColorSpace;
  host.append(renderer.domElement); const canvas=renderer.domElement;
  const camera=new T.OrthographicCamera(-7,7,4,-4,.1,60);camera.position.set(0,0,22);camera.lookAt(0,0,0);
  const fill=new T.HemisphereLight(0xecf6ff,0x63768b,2.9);scene.add(fill);
  function light(col,int,x,y,z){const l=new T.DirectionalLight(col,int);l.position.set(x,y,z);scene.add(l);}
  light(0xffead1,2.35,-3,7,6); light(0xa8cdff,1.9,5,-2,-6);
  const groups=build();
  for(const p of parts){const g=groups[p.id];g.userData.part=p.id;g.position.copy(locations[p.id].home);rig.add(g);}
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
  const ghost=new T.Group();rig.add(ghost);ghost.visible=false;
  const ink=new T.LineBasicMaterial({color:0x7dbdff,transparent:true,opacity:.35,depthTest:false,depthWrite:false});
  for(const id of ['handle','hook']){
    const mesh=groups[id].children[0], guide=new T.LineSegments(new T.EdgesGeometry(mesh.geometry,29),ink);
    guide.position.copy(locations[id].home);guide.renderOrder=2;ghost.add(guide);
  }
  const highlight=new Map();
  for(const g of Object.values(groups)) for(const m of g.children) if(!highlight.has(m.material)){
    const lit=m.material.clone();lit.emissive.set(0xffb65f);lit.emissiveIntensity=.35;highlight.set(m.material,lit);
  }
  for(const g of Object.values(groups)) for(const m of g.children)m.userData.baseMaterial=m.material;

  const centers={handle:V(-4.4,0,.28),hook:V(1.3,1.24,.27),heel:V(.05,.22,.36),nut:V(0,0,.48),flat:V(-.07,.12,.2),coil:V(0,0,.19),pin:V(0,0,.55)};
  const mono=matchMedia('(prefers-reduced-motion: reduce)');
  let w=0,h=0, ax=.15,ay=-.30, ticker=0, stopped=false, panX=0,panY=0,zoom=1;
  const center=V(-2.25,.19,0);const projected=new T.Vector3();
  function update(){if(!ticker&&!stopped)ticker=requestAnimationFrame(draw);}
  const focusPart=parts.find(p=>p.id==='hook')||parts[0];
  const operator=addAssemblyOperator(host,scene,update,()=>({part:focusPart.name.toLowerCase(),action:'surface',note:'The part is identified without moving puzzle pieces.'}));
  function draw(){
    ticker=0; if(!w||!h||stopped)return;
    const playing=state.phase==='exploded', aspect=w/h;
    const halfWidth=playing?6.44:5.95;
    const halfH=Math.max(playing?3.82:2.57,halfWidth/aspect),halfW=halfH*aspect;
    camera.left=-halfW+panX;camera.right=halfW+panX;camera.top=halfH+panY;camera.bottom=-halfH+panY;camera.zoom=zoom;camera.updateProjectionMatrix();
    rig.rotation.set(ax,ay,-.1,'YXZ');
    const mid=playing?V(-1.79,.22,0):center;
    rig.position.copy(mid.clone().applyEuler(rig.rotation).multiplyScalar(-1));
    let moving=false;
    ghost.visible=Boolean(playing&&state.held);
    for(const [id,g] of Object.entries(groups)){
      const exploded=playing&&!state.placed.has(id), target=locations[id][exploded?'tray':'home'];
      if(mono.matches||g.position.distanceToSquared(target)<.00003)g.position.copy(target);
      else{g.position.lerp(target,.24);moving=true;}
      for(const m of g.children)m.material=state.held===id?highlight.get(m.userData.baseMaterial):m.userData.baseMaterial;
      g.rotation.set(exploded&&(id==='nut'||id==='coil')?.27:0,exploded&&id==='pin'?.48:0,exploded&&id==='handle'?.05:0);
    }
    const part=focusPart.id;
    const focus=locations[part].home.clone().add(centers[part]);rig.localToWorld(focus);
    const showOperator=operator.render(focus,halfW,halfH,!playing,camera);if(showOperator)moving=true;
    renderer.render(scene,camera);
    const selected=playing&&state.selected;
    marker.hidden=!selected;
    if(selected){
      projected.copy(locations[selected].home).add(centers[selected]);rig.localToWorld(projected);projected.project(camera);
      marker.style.left=`${(projected.x*.5+.5)*w}px`;marker.style.top=`${(.5-projected.y*.5)*h}px`;
      marker.textContent=String(parts.findIndex(p=>p.id===selected)+1);
    }
    const held=playing&&state.held;
    overlay.style.display=held?'block':'none';
    overlay.setAttribute('viewBox',`0 0 ${w} ${h}`);
    const rows=[['handle','nut','flat','hook'],['coil','heel','pin']];
    targets.forEach(({id,btn,line,dot})=>{
      const show=Boolean(held&&!state.placed.has(id));btn.hidden=!show;line.style.display=dot.style.display=show?'':'none';if(!show)return;
      const row=rows.findIndex(r=>r.includes(id)), cols=rows[row], col=cols.indexOf(id);
      const x=w*(col+1)/(cols.length+1), y=row===0?53:h-66;
      btn.style.left=`${x}px`;btn.style.top=`${y}px`;
      projected.copy(locations[id].home).add(centers[id]);rig.localToWorld(projected);projected.project(camera);
      const destX=(projected.x*.5+.5)*w, destY=(.5-projected.y*.5)*h;
      for(const [k,v] of Object.entries({x1:x,y1:y,x2:destX,y2:destY}))line.setAttribute(k,String(v));
      dot.setAttribute('cx',String(destX));dot.setAttribute('cy',String(destY));
    });
    if(moving)update();
  }
  const ro=new ResizeObserver(()=>{w=host.clientWidth;h=host.clientHeight;if(w&&h){renderer.setSize(w,h,false);update();}});ro.observe(host);
  canvas.addEventListener('webglcontextlost',(e)=>{e.preventDefault();stopped=true;ro.disconnect();onLost();},{once:true});
  addAssemblyTouch(canvas,{
     rot(dx,dy){ax=Math.max(-1.1,Math.min(1.1,ax+dy*.009));ay+=dx*.009;update();},
     move(dx,dy,f){const span=(camera.right-camera.left)/Math.max(w,1)/camera.zoom;panX=Math.max(-5,Math.min(5,panX-dx*span));panY=Math.max(-5,Math.min(5,panY+dy*span));zoom=Math.max(.68,Math.min(2.5,zoom*f));update();},
     tap(e){
    if(state.phase==='exploded'){
      const r=canvas.getBoundingClientRect(), ray=new T.Raycaster();
      const loose=Object.entries(groups).filter(([id])=>!state.placed.has(id)).map(([,g])=>g);
      const offsets=e.pointerType==='touch'?[[0,0],[7,0],[-7,0],[0,7],[0,-7],[11,0],[-11,0],[0,11],[0,-11]]:[[0,0]];
      for(const [dx,dy] of offsets){
        const point=new T.Vector2((e.clientX+dx-r.left)/r.width*2-1,1-(e.clientY+dy-r.top)/r.height*2);
        ray.setFromCamera(point,camera);const hit=ray.intersectObjects(loose,true)[0];
        let obj=hit?.object;while(obj&&!obj.userData.part)obj=obj.parent;
        if(obj?.userData.part){place(obj.userData.part);break;}
      }
    }
     }
  });
  return {update,reset(){ax=.15;ay=-.30;panX=0;panY=0;zoom=1;update();},rotate(dir){ay+=dir*.32;update();}};
}
