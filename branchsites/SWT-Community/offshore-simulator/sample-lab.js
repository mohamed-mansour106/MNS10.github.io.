// OFU accommodation room / Electric Centrifuge private candidate. Mounted into the existing vessel rig and uses the existing operator.
function makeSampleTestingLab(){
    const panel=id('ofu-slab'), tags=id('ofu-slab-tags'), read=id('ofu-slab-read'), start=id('menu-sample-lab');
    const vec=V, W=()=>vec(0,0,0), Y=vec(0,1,0);
    const s={mode:'deck',room:null,door:null,shell:null,device:null,st:'closed',cycle:0,pending:null,loaded:new Set,seen:new Set,mark:null,renderFit:'',orig:null,angle:0,note:'',last:0,features:{},pageLocks:[]};
    const wash=mat(0xd5e3e5,.68), trim=mat(0x517f87,.56), doorCoat=mat(0x377579,.44),floor=mat(0x455c62,.91),bench=mat(0xd5e2e3,.45),metal=mat(0x567384,.43,.38),navy=mat(0x233f50,.58),teal=mat(0x176d6d,.52),brass=mat(0xd2b36e,.43,.38), amber=mat(0xc38639,.32), black=mat(0x20333c,.71), ice=mat(0x88dadd,.35,.02,.63);
    function mat(color,roughness,metalness=0,opacity=1){return new THREE.MeshStandardMaterial({color,roughness,metalness,opacity,transparent:opacity!==1,depthWrite:opacity===1});}
    function cube(name,parent,pos,size,material){const o=new THREE.Mesh(new THREE.BoxGeometry(...size),material);o.name=name;o.position.set(...pos);parent.add(o);return o;}
    function cyl(name,parent,pos,r,h,material){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,24),material);o.name=name;o.position.set(...pos);parent.add(o);return o;}
    function text(parent,word,at,size,style={}){const c=document.createElement('canvas');c.width=768;c.height=192;const d=c.getContext('2d');d.fillStyle=style.bg||'#154852';d.fillRect(0,0,c.width,c.height);d.fillStyle='#eafdfb';d.strokeStyle=style.border||'#9be3ce';d.lineWidth=4;d.strokeRect(7,7,754,178);d.textAlign='center';d.textBaseline='middle';let px=word.length>19?44:56;if(style.major)px=64;d.font='800 '+px+'px system-ui';d.fillText(word,384,96,712);const t=new THREE.CanvasTexture(c);if('colorSpace'in t)t.colorSpace=THREE.SRGBColorSpace;const p=new THREE.Mesh(new THREE.PlaneGeometry(...size),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide,toneMapped:false}));p.position.set(...at);parent.add(p);return p;}
    function feature(name,obj,local){s.features[name]=()=>obj.localToWorld(vec(...local));}
    function addRack(parent,x,z){cube('Tube rack base',parent,[x,1.021,z],[.29,.042,.28],black);for(const dz of [-.09,.09])cube('Rack side',parent,[x,1.088,z+dz],[.29,.11,.026],metal);}
    function sampleProp(parent,x,z,color,label){const root=new THREE.Group();root.position.set(x,1.025,z);parent.add(root);cyl(label+' body',root,[0,.11,0],.046,.22,ice);cyl(label+' simulated fluid',root,[0,.088,0],.033,.169,amber);cyl(label+' cap',root,[0,.218,0],.052,.038,color);return root;}
    function make(mounted){
        if(s.room||!rig||!vessel)return;
        const shell=vessel.getObjectByName('deckhouse1');if(!shell)return;const bounds=new THREE.Box3().setFromObject(shell);const a=rig.worldToLocal(bounds.getCenter(W()));if(a.x<42||a.x>50)return;
        const room=new THREE.Group();room.name='Accommodation • Sample Testing Lab';room.position.set(39,6.28,-2.28);room.rotation.y=Math.PI/2;rig.add(room);s.room=room;s.shell=shell;
        const outside=new THREE.Group();outside.name='Lab 2 accommodation doorway outer frame';room.add(outside);
        cube('Port side door frame',outside,[-.65,.98,-.055],[.12,2.16,.13],metal);cube('Starboard side door frame',outside,[.65,.98,-.055],[.12,2.16,.13],metal);
        cube('Door lintel',outside,[0,2.08,-.06],[1.42,.13,.13],metal);const deckTread=cube('Accommodation deck viewing surface',outside,[-2.27,-.043,-6.15],[15.92,.085,12.32],floor);cube('Threshold',outside,[0,.005,-.035],[1.42,.055,.42],metal);
        const door=new THREE.Group();door.position.set(-.591,.03,-.09);room.add(door);s.door=door;
        cube('Accommodation lab access door',door,[.592,1.01,0],[1.18,1.99,.105],doorCoat);cube('Door kick panel',door,[.592,.25,-.06],[1.13,.19,.024],metal);cube('Door viewing glass',door,[.57,1.42,-.063],[.38,.33,.028],navy);cube('Door latch',door,[1.047,1.025,-.094],[.163,.038,.063],brass);
        const plaque=text(outside,'ACCOMMODATION • LAB 2',[0,2.39,-.109],[1.91,.324],{major:true});plaque.rotation.y=Math.PI;
        const placard=text(door,'SAMPLE TESTING',[.591,1.80,-.14],[.90,.225]);placard.rotation.y=Math.PI;
        const ins=new THREE.Group();s.front=new THREE.Group();ins.add(s.front);ins.name='Lab 2 interior';room.add(ins);s.ins=ins;ins.visible=false;
        // Co-located within the first accommodation tier, not a teleport or a separate deck structure.
        cube('Lab nonslip floor',ins,[0,-.034,4.75],[7.12,.065,9.52],floor);
        for(let z=0.65;z<9.40;z+=.68)cube('Floor seam',ins,[0,.001,z],[7.1,.002,.013],trim);
        for(const x of [-3.58,3.58]){cube('Accommodation bulkhead',ins,[x,1.39,4.75],[.12,2.78,9.5],wash);cube('Bump rail',ins,[x,1.03,4.75],[.138,.095,9.5],trim);}
        cube('Back bulkhead',ins,[0,1.39,9.51],[7.22,2.78,.12],wash);cube('Back rail',ins,[0,.95,9.424],[7.1,.095,.055],trim);cube('Lab headliner',ins,[0,2.78,4.75],[7.2,.10,9.5],wash);
        for(const z of [1.6,4.10,6.75,8.65]){cube('Ceiling luminaire',ins,[0,2.72,z],[3.32,.04,.14],new THREE.MeshBasicMaterial({color:0xc8eef0}));}
        for(const x of [-2.13,2.13]){cube('Entry wall wing',s.front,[x,1.36,.015],[2.94,2.72,.08],wash);cube('Entry cove',s.front,[x,.24,0],[2.95,.075,.11],trim);}
        cube('Exit sign mount',s.front,[0,2.42,.082],[.91,.30,.055],teal);text(s.front,'EXIT TO DECK',[0,2.42,.115],[.82,.24]);
        const station=new THREE.Group();station.position.set(0,0,4.52);ins.add(station);s.station=station;
        cube('Electric centrifuge worktop',station,[0,.985,0],[2.98,.080,1.13],bench);cube('Fixed bench plinth',station,[0,.43,.08],[2.86,.855,.79],navy);
        for(const x of [-1.02,-.34,.34,1.02]){cube('Lab storage door',station,[x,.46,-.334],[.62,.68,.035],trim);cube('Lab storage drawer pull',station,[x,.67,-.375],[.23,.04,.05],metal);}
        cube('Splash guard',station,[0,1.30,.49],[2.98,.58,.09],wash);const label=text(station,'01  ELECTRIC CENTRIFUGE',[0,1.75,.481],[1.59,.25],{major:true});label.rotation.y=Math.PI;
        const rail=cube('Task placard post',station,[-1.22,1.45,.15],[.38,.85,.075],metal);
        const label2=text(station,'BS&W',[1.14,1.47,.04],[.47,.15]);label2.rotation.y=Math.PI;
        for(const x of [-1.03,1.03]){addRack(station,x,-.25);}
        s.props=[sampleProp(station,-1.03,-.25,brass,'Tube A'),sampleProp(station,1.03,-.25,teal,'Tube B')];
        for(const [ix,x] of [-1.03,1.03].entries()){const mark=text(station,ix?'B':'A',[x,1.022,-.454],[.145,.08]);mark.rotation.x=-Math.PI/2;mark.rotation.z=Math.PI;}
        const loc=cube('Training fit plan sign',ins,[0,2.21,9.421],[3.2,.55,.035],navy);const sign=text(ins,'SAMPLE TESTING LAB',[0,2.21,9.396],[3.11,.49],{major:true});sign.rotation.y=Math.PI;
        // Empty future bench bays are deliberate; unapproved equipment is not mounted.
        for(const x of [-2.62,2.62]){cube('Empty side lab workbench',ins,[x,.83,7.55],[1.12,.09,2.03],bench);cube('Side bench storage',ins,[x,.38,7.55],[1.02,.80,1.93],navy);}
        for(const x of [-2.30,2.30]){const light=new THREE.PointLight(0xe1fff7,.38,6,1.75);light.position.set(x,2.45,3.24);ins.add(light);}
        feature('door',door,[1.04,1.07,-.12]);feature('A',s.props[0],[0,.224,0]);feature('B',s.props[1],[0,.224,0]);
        loader.load('offshore-lab-electric.glb',g=>{const dev=g.scene;const by=n=>dev.getObjectByName(n);const poses={lid:by('LidPivot'),rotor:by('RotorPivot'),a:by('BucketA'),b:by('BucketB'),A:by('SampleA'),B:by('SampleB'),fa:by('SeparatedA'),fb:by('SeparatedB'),knobA:by('Pushbutton'),knobB:by('Pushbutton.001'),handle:by('Front lift handle')};
            if(Object.values(poses).slice(0,8).some(x=>!x)){s.note='The Blender model is incomplete.';return;}
            dev.name='Electric centrifuge Blender model';dev.scale.setScalar(.263);dev.rotation.y=Math.PI;dev.position.set(0,1.032,-.045);station.add(dev);dev.traverse(o=>o.layers.enable(13));s.device=poses;
            feature('lid',poses.lid,[0,.22,2.50]);feature('close',poses.lid,[0,.23,2.50]);feature('start',dev,[.76,.68,1.88]);feature('readA',poses.A,[0,.202,0]);feature('readB',poses.B,[0,.202,0]);
            dev.traverse(o=>{if(o.material?.transparent)o.material.depthWrite=false;});prepare();draw();
        },undefined,()=>{s.note='The centrifuge could not load. Exit and reload this simulator preview.';draw();});
        // The door face can be selected from the simulator itself as well as via Controls.
        outside.traverse(o=>{if(o.isMesh)o.userData.sampleLabEntrance=true;});door.traverse(o=>{if(o.isMesh)o.userData.sampleLabEntrance=true;});
        s.outside=outside;
        room.traverse(o=>o.layers.enable(13));deckTread.layers.set(13);
    }
    function allowed(){return !!(s.room&&worker&&worker.children.some(c=>c.userData.operatorAsset==='r03')&&dataCabin.mode==='deck'&&!voyage.sailing&&!arrivalBusy()&&!shr.view&&!extraDeck.active&&!sandAction&&!tankSight.active&&!sepHardware.active&&!acDeck.active&&!stDeck.active&&!meterDeck.active&&!omDeck.active&&!gmDeck.active&&!boomDeck.active&&!separatorView&&!chokeView&&!tankView&&!document.querySelector('dialog[open]')&&!craneControls?.active&&id('ofu-start').getAttribute('aria-pressed')!=='true');}
    function startLab(){
        if(s.mode!=='deck'||!allowed()){valveNotice('Leave the current drill or wait for the operator before entering the lab.');return;}
        stopOperatorMovement();displaySheet('');closeEquipment();clearWalkOffer();
        s.orig={parent:worker.parent,pos:worker.position.clone(),q:worker.quaternion.clone(),enabled:controls.enabled,view:isWorkerView,near:camera.near,fov:camera.fov,cp:camera.position.clone(),cq:camera.quaternion.clone(),ct:controls.target.clone(),mask:camera.layers.mask,shell:s.shell.visible};
        s.room.add(worker);
        s.layers=new Map();for(const node of [worker,s.shell,...vessel.children.filter(n=>/^(Deck|deckhouse2|bridge|win_.*|funnel.*|bulwark.*|Hull|hull.*)$/i.test(n.name)),...scene.children.filter(n=>n.isLight||n.name==='Sea')])node?.traverse(o=>{if(!s.layers.has(o)){s.layers.set(o,o.layers.mask);if(o.name!=='Deck')o.layers.enable(13);}});
        worker.position.set(.21,0,-2.48);worker.quaternion.identity();worker.visible=true;s.mode='approach';s.ins.visible=true;s.front.visible=true;s.outside.visible=true;s.door.visible=true;s.shell.visible=true;s.door.rotation.y=0;s.note='';s.mark=null;s.last=0;
        camera.clearViewOffset();camera.near=.035;camera.fov=innerWidth<520?70:58;camera.updateProjectionMatrix();camera.layers.set(13);
        setOperatorView(true);id('operator-scene-select').hidden=true;document.body.classList.add('slab-view');panel.hidden=false;tags.hidden=false;draw();
    }
    function exitLab(){
        if(s.mode==='deck')return false;
        stopOperatorMovement();if(s.pending)restoreBones(s.pending);s.pending=null;s.mode='deck';s.mark=null;s.ins.visible=false;s.outside.visible=true;s.door.visible=true;s.shell.visible=s.orig.shell;s.door.rotation.y=0;
        for(const [o,mask] of s.layers)o.layers.mask=mask;
        s.orig.parent.add(worker);worker.position.copy(s.orig.pos);worker.quaternion.copy(s.orig.q);lastOperatorFrame=null;document.body.classList.remove('slab-view','slab-reach','slab-reading');
        panel.hidden=tags.hidden=read.hidden=true;camera.near=s.orig.near;camera.fov=s.orig.fov;camera.layers.mask=s.orig.mask;camera.position.copy(s.orig.cp);camera.quaternion.copy(s.orig.cq);camera.updateProjectionMatrix();controls.target.copy(s.orig.ct);
        setOperatorView(s.orig.view);controls.enabled=s.orig.enabled;(s.orig.view?id('btn-f'):id('nav-controls')).focus({preventScroll:true});return true;
    }
    const smooth=sandSmooth;
    const info={closed:['Open the lid','Use the indicated handle.'],load:['Load the two samples','Tap each tube to place it in an opposing carrier.'],latched:['Start the centrifuge','Press the teal start control to run the training cycle.'],spin:['Watch the rotor','The simulated lid stays locked until the rotor has stopped.'],stopped:['Open the lid after full stop','Inspect both graduated samples.'],read:['Read Tubes A and B','Tap each tube and read the upper edge of the separated fraction.'],report:['Record BS&W','The pair represents 100 mL of original crude. Record the combined fraction as a percentage.'],done:['Result recorded','The fictional result is 1.4% BS&W by volume.']};
    const title=id('ofu-slab-title'),instruction=id('ofu-slab-task'),status=id('ofu-slab-status');
    const labels={door:'Open accommodation door',lid:'Open lid',A:'Load Tube A',B:'Load Tube B',close:'Close & latch',start:'Press Start',readA:'Read Tube A',readB:'Read Tube B'};
    for(const [key,label] of Object.entries(labels)){const b=document.createElement('button');b.type='button';b.className='slab-hot';b.id='slab-hot-'+key;b.hidden=true;b.innerHTML='<i aria-hidden="true"></i><span></span>';b.querySelector('span').textContent=label;b.onclick=()=>tap(key);tags.append(b);}
    function actions(){
        if(s.mode==='approach')return s.door.rotation.y>1.12?[]:['door'];if(s.mode!=='inside'||!s.device||worker.position.z<2.52||worker.position.z>4.13)return [];
        if(['closed','stopped','spin'].includes(s.st))return ['lid'];
        if(s.st==='load')return [...(!s.loaded.has('A')?['A']:[]),...(!s.loaded.has('B')?['B']:[]),...(s.loaded.size===2?['close']:[])];
        if(s.st==='latched')return ['start'];if(['read','report'].includes(s.st))return ['readA','readB'];return [];
    }
    function draw(){
        if(s.mode==='deck')return;
        const entry=s.mode==='approach',walk=!entry&&worker.position.z<2.52;
        const pair=entry?['Accommodation entrance',s.door.rotation.y>1.12?'Walk through the open Lab 2 door using ↑ or W.':'Walk forward to the labeled door to reach the handle.']:walk?['Walk to Station 01','Use ↑ or W to approach the electric centrifuge.']:!s.device?['Loading the Blender instrument','Keep the operator near the bench.']:info[s.st];
        title.textContent=pair[0];instruction.textContent=pair[1];status.textContent=s.pending?s.pending.note:s.note;
        const open=!!s.mark||['report','done'].includes(s.st)&&s.mode==='inside'&&!walk;read.hidden=!open;document.body.classList.toggle('slab-reading',open);id('ofu-slab-record').hidden=s.st!=='report';id('ofu-slab-repeat').hidden=s.st!=='done';
        const zone=id('ofu-slab-figure');zone.innerHTML=s.mark?tip(s.mark):'';zone.hidden=!s.mark;
        id('slab-hot-lid').classList.toggle('slab-locked',s.st==='spin');
    }
    function prepare(){if(!s.device)return;const d=s.device;d.lid.rotation.x=0;d.rotor.rotation.y=0;s.angle=0;d.a.rotation.z=0;d.b.rotation.z=0;for(const k of ['A','B']){d[k].position.y=0;d[k].visible=false;}d.fa.visible=d.fb.visible=false;}
    function reset(){s.st='closed';s.loaded.clear();s.seen.clear();s.mark=null;s.note='';s.cycle=0;s.angle=0;id('ofu-slab-value').value='';for(const prop of s.props||[]){prop.visible=true;prop.position.y=1.025;}prepare();draw();}
    function fieldsNear(key){if(key==='door')return worker.position.z> -1.62;const point=s.room.worldToLocal(s.features[key]());return Math.hypot(point.x-worker.position.x,point.z-worker.position.z)<2.10;}
    function tap(key){
        if(s.pending||!actions().includes(key)||!fieldsNear(key))return;
        if(s.st==='spin'){s.note='Interlock: the rotor is still moving.';draw();return;}
        if(s.mark)s.mark=null;
        const bones={};worker.traverse(o=>{if(o.isBone)bones[o.name]=o;});
        const keys=['L','R'].flatMap(e=>['upper_arm','forearm','hand','thigh','shin','foot'].map(k=>k+e));if(!keys.every(k=>bones[k]))return;
        const pt=s.room.worldToLocal(s.features[key]());const tube=key==='A'||key==='B';
        let bx=THREE.MathUtils.clamp(pt.x,-1.19,1.19), bz=key==='door'?-.48:Math.min(3.74,pt.z-.29);
        if(key==='close')bz=3.78;
        if(tube){bx=key==='A'?-.88:.88;bz=3.72;}
        
        const sound={door:'Operator opens the accommodation door',lid:'Operator grips the centrifuge lid',A:'Operator transfers Tube A',B:'Operator transfers Tube B',close:'Operator latches the lid',start:'Operator presses the start control',readA:'Operator checks Tube A',readB:'Operator checks Tube B'};
        const pend={key,note:sound[key],bones,t:performance.now(),from:worker.position.clone(),q:worker.quaternion.clone(),stand:vec(bx,0,bz),rotStart:key==='door'?s.door.rotation.y:s.device.lid.rotation.x,low:key==='start'?.20:key==='door'?.06:tube?.17:key==='close'?.04:.085,restore:keys.map(k=>[bones[k],bones[k].quaternion.clone()])};
        s.pending=pend;stopOperatorMovement();s.note='';document.body.classList.add('slab-reach');draw();
    }
    function restoreBones(a){for(const [bone,q] of a.restore)bone.quaternion.copy(q);}
    function finish(key){
        if(key==='door'){s.door.rotation.y=1.52;s.shell.visible=false;worker.position.x=0;worker.quaternion.identity();s.note='Accommodation door open.';}
        else if(key==='lid'){s.st=s.st==='stopped'?'read':'load';s.note=s.st==='read'?'Rotor stopped. Both samples are ready to read.':'Lid open. Load the two tubes.';}
        else if(key==='A'||key==='B'){s.loaded.add(key);s.note=s.loaded.size===2?'Opposing pair loaded. Close and latch the lid.':`Tube ${key} seated. Load the opposite tube.`;}
        else if(key==='close'){s.st='latched';s.note='Lid latched.';}
        else if(key==='start'){s.st='spin';s.cycle=performance.now();s.note='Cycle running. Lid locked.';}
        else {s.mark=key.at(-1);s.seen.add(s.mark);if(s.seen.size===2)s.st='report';s.note=`Tube ${s.mark}: read the highlighted boundary.`;}
        draw();
    }
    function tip(k){const y=k==='A'?62:46;const value=k==='A'?'0.6':'0.8';return `<svg viewBox="0 0 175 122" role="img" aria-label="Tube ${k} graduation aligns to ${value} milliliters"><defs><clipPath id="slab-tipclip"><path d="M37 30h40l-16 79h-8z"/></clipPath></defs><text x="9" y="16" fill="#e9fff6" font-size="13" font-weight="700">Tube ${k} · graduation</text><path d="M37 30h40l-16 79h-8z" fill="#9f673e" stroke="#d5e0e4" stroke-width="2"/><g clip-path="url(#slab-tipclip)"><rect x="33" y="${y}" width="47" height="70" fill="#6ccada"/><rect x="33" y="95" width="47" height="15" fill="#6f4032"/></g><g fill="#e4f3f4" font-size="12" font-family="monospace">${[1,.8,.6,.4,.2].map((v,i)=>`<path d="M78 ${30+i*16}h14" stroke="#deedef"/><text x="98" y="${34+i*16}">${v.toFixed(1)}</text>`).join('')}<text x="123" y="106">mL</text></g><path d="M42 ${y}h51" stroke="#ffdc96" stroke-dasharray="3 2"/></svg>`;}
    function record(e){e.preventDefault();if(s.st!=='report')return;const v=id('ofu-slab-value').value.trim().replace(',','.');if(!/^\d+(?:\.\d+)?$/.test(v)||Math.abs(Number(v)-1.4)>.0001){s.note='Not quite. Add the two indicated mL readings on the 100 mL crude basis.';draw();return;}s.st='done';s.mark=null;s.note='Correct: 0.6 + 0.8 = 1.4 mL on the 100 mL crude basis.';draw();}
    function playReach(now,dt){
        const p=s.pending;if(!p)return false;const k=p.key,d=s.device,e=now-p.t,r=matchMedia('(prefers-reduced-motion: reduce)').matches;
        const ap=smooth(e/(r?130:420)),reach=smooth((e-(r?105:300))/(r?140:440)),act=smooth((e-(r?225:800))/(r?190:590)),release=smooth((e-(r?400:1270))/(r?115:350));
        worker.position.copy(p.from).lerp(p.stand,ap);worker.position.y=-p.low*reach*(1-release);
        const point=s.room.worldToLocal(s.features[k]());const face=Math.atan2(point.x-worker.position.x,point.z-worker.position.z);worker.quaternion.slerp(qYaw(face),Math.max(.15,ap));worker.updateWorldMatrix(true,true);
        if(k==='door'){s.door.rotation.y=act*1.52;if(act>.17)s.shell.visible=false;}
        else if(k==='lid'||k==='close')d.lid.rotation.x=THREE.MathUtils.lerp(p.rotStart,k==='lid'?-1.29:0,act);
        else if(k==='start'&&d.knobA){if(p.buttonZ===undefined)p.buttonZ=d.knobA.position.z;d.knobA.position.z=p.buttonZ-act*(1-release)*.048;}
        const pick=k==='A'||k==='B';let grip=s.features[k]();
        if(pick){const prop=s.props[k==='A'?0:1],dest=d[k];if(!p.pick){p.pick=prop.position.clone();p.dest=s.station.worldToLocal(dest.localToWorld(vec(0,.23,0)));}prop.position.copy(p.pick).lerp(p.dest.clone().add(vec(0,-.23,0)),act);prop.position.y+=Math.sin(act*Math.PI)*.22;grip=prop.localToWorld(vec(0,.20,0));if(act>=.99){prop.visible=false;dest.visible=true;}}
        const bones=p.bones;if(!p.side)p.side=['L','R'].sort((a,b)=>bones['upper_arm'+a].getWorldPosition(W()).distanceTo(grip)-bones['upper_arm'+b].getWorldPosition(W()).distanceTo(grip))[0];
        const side=p.side,pole=worker.localToWorld(vec(side==='L'?-.86:.86,-.35,.10)).sub(worker.getWorldPosition(W()));
        for(const b of ['L','R']){const foot=worker.localToWorld(vec(b==='L'?-.13:.13,-worker.position.y,-.032)), knee=worker.localToWorld(vec(0,0,1)).sub(worker.getWorldPosition(W()));if(worker.position.y<-.002)solveSandLimb(bones['thigh'+b],bones['shin'+b],bones['foot'+b],foot,knee);}
        const hand=bones['hand'+side].getWorldPosition(W());solveSandLimb(bones['upper_arm'+side],bones['forearm'+side],bones['hand'+side],hand.lerp(grip,reach*(1-release)),pole);
        if(e>(r?555:1710)){restoreBones(p);worker.position.y=0;if(k==='start'&&d.knobA&&p.buttonZ!==undefined)d.knobA.position.z=p.buttonZ;s.pending=null;document.body.classList.remove('slab-reach');finish(k);}
        return true;
    }
    function aim(eye,target){camera.position.copy(s.room.localToWorld(eye));camera.lookAt(s.room.localToWorld(target));}
    function fit(){const a=camera.aspect,portrait=a<.84;if(s.mode==='approach'){const near=worker.position.z> -1.65;const atDoor=s.door.rotation.y>1.12;if(!near&&!s.pending)aim(vec(portrait?-2.48:-4.92,3.26,-6.37),vec(-.2,1.93,-.06));else if(s.pending)aim(vec(portrait?-2.14:-3.05,1.88,-3.55),vec(0,1.12,-.11));else aim(vec(atDoor?.76:.68,1.89,worker.position.z-2.73),vec(.015,1.31,-.03));}
    else if(s.pending){
        // A three-quarter angle keeps the rigged operator's hand and front panel visible together.
        const side=['A','readA'].includes(s.pending.key)?-1:1;aim(vec(side*(portrait?2.04:2.58),portrait?2.12:1.94,portrait?1.82:2.54),vec(side*.24,1.14,4.06));
    }else if(s.mode==='inside'&&worker.position.z>2.45){const spinning=s.st==='spin';aim(vec(portrait?.72:2.90,spinning?2.36:portrait?2.12:1.89,spinning?2.27:portrait?(innerWidth<365?-.55:.12):2.16),vec(0,spinning?1.28:1.10,4.04));}
    else{const q=worker.quaternion,y=worker.position.y;const lead=vec(0,0,1).applyQuaternion(q);const pos=worker.position.clone();const eye=pos.clone().addScaledVector(lead,-(portrait?2.26:2.55)).add(vec(.92,1.90-y,0));const target=pos.clone().addScaledVector(lead,1.40).add(vec(0,1.23-y,0));aim(eye,target);}}
    function placeTags(now){
        const list=!s.pending?actions().filter(fieldsNear):[];
        for(const [key,fn] of Object.entries(s.features)){
            const b=id('slab-hot-'+key),eligible=list.includes(key);
            if(!eligible){b.hidden=true;continue;}
            const w=fn(),q=w.project(camera),x=(q.x*.5+.5)*innerWidth,y=(.5-q.y*.5)*innerHeight;
            if(q.z< -1||q.z>1||x<15||x>innerWidth-15||y<panel.getBoundingClientRect().bottom+17||y>innerHeight-54){b.hidden=true;continue;}
            b.hidden=false;b.style.left=x+'px';b.style.top=y+'px';b.style.setProperty('--slab-label-offset',(Math.max(64,Math.min(innerWidth-64,x))-x)+'px');const t=b.querySelector('span');t.textContent=key==='lid'?(s.st==='spin'?'Lid locked':'Open lid'):labels[key];
        }
    }
    function update(now){
        if(s.mode==='deck'){start.disabled=!allowed();return false;}
        const dt=s.last?Math.min(.115,(now-s.last)/1000):.016;s.last=now;
        const wants=Number(moveState.f)-Number(moveState.b),turn=Number(moveState.l)-Number(moveState.r),previous=worker.position.clone();
        if(!s.pending&&!s.mark){
            if(turn)worker.quaternion.premultiply(qYaw(turn*dt*1.80));
            if(wants){const f=vec(0,0,1).applyQuaternion(worker.quaternion);const next=worker.position.clone().addScaledVector(f,dt*1.52*wants);next.x=THREE.MathUtils.clamp(next.x,s.mode==='approach'?-.50:-3.1,s.mode==='approach'?.50:3.1);const zmax=s.mode==='approach'?s.door.rotation.y>1.12?.48:-.54:3.65;next.z=THREE.MathUtils.clamp(next.z,s.mode==='approach'?-2.80:.24,zmax);worker.position.copy(next);}
        }
        offshoreOperatorAnimation?.(now,worker.position.distanceTo(previous)/Math.max(dt,.001)*Math.sign(wants));
        if(s.mode==='approach'&&worker.position.z>.33){s.mode='inside';s.note='';s.shell.visible=false;draw();}
        if((previous.z<2.52)!==(worker.position.z<2.52))draw();
        playReach(now,dt);
        if(s.st==='spin'&&s.device){const p=Math.min(1,(now-s.cycle)/6600),speed=Math.min(1,p/.21,(1-p)/.26);s.angle+=speed*dt*15;s.device.rotor.rotation.y=s.angle;s.device.a.rotation.z=-speed*1.12;s.device.b.rotation.z=speed*1.12;
            if(p>=1){s.st='stopped';s.note='Rotor stopped. Lid unlocked.';s.device.rotor.rotation.y=0;s.device.fa.visible=s.device.fb.visible=true;draw();}}
        const portal=s.mode==='approach'||worker.position.z<1.35;s.front.visible=portal;s.outside.visible=portal;s.door.visible=portal;
        fit();camera.updateMatrixWorld(true);placeTags(now);
        return true;
    }
    start.onclick=startLab;id('ofu-slab-exit').onclick=exitLab;id('ofu-slab-record').addEventListener('submit',record);
    id('ofu-slab-repeat').onclick=()=>{if(s.st==='done'||s.st==='report'){reset();id('btn-f').focus({preventScroll:true});}};
    window.addEventListener('keydown',e=>{if(s.mode==='deck')return;if(e.key==='Escape'&&!e.defaultPrevented){e.preventDefault();if(s.mark&&s.st==='read'){s.mark=null;draw();}else exitLab();}if(e.key.toLowerCase()==='c'&&!e.target.matches('input,textarea'))e.stopImmediatePropagation();},true);
    return {make,update,start:startLab,active:()=>s.mode!=='deck',canWalk:()=>s.mode!=='deck'&&!s.pending&&!s.mark,hit:o=>{for(let p=o;p;p=p.parent)if(p.userData.sampleLabEntrance)return true;return false;}};
}
