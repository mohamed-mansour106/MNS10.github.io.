// Accommodation Sample Testing Lab: electric and pneumatic centrifuge stations.
function makeSampleTestingLab(){
    const panel=id('ofu-slab'), tags=id('ofu-slab-tags'), read=id('ofu-slab-read'), start=id('menu-sample-lab');
    const vec=V, W=()=>vec(0,0,0), Y=vec(0,1,0);
    const s={mode:'deck',room:null,door:null,shell:null,device:null,st:'closed',cycle:0,pending:null,loaded:new Set,seen:new Set,mark:null,renderFit:'',orig:null,angle:0,note:'',last:0,features:{},pageLocks:[],setups:{},selected:'electric',route:null,offset:0};
    const wash=mat(0xd5e3e5,.68), trim=mat(0x517f87,.56), doorCoat=mat(0x377579,.44),floor=mat(0x455c62,.91),bench=mat(0xd5e2e3,.45),metal=mat(0x567384,.43,.38),navy=mat(0x233f50,.58),teal=mat(0x176d6d,.52),brass=mat(0xd2b36e,.43,.38), amber=mat(0xc38639,.32), black=mat(0x20333c,.71), ice=mat(0x88dadd,.35,.02,.63);
    function mat(color,roughness,metalness=0,opacity=1){return new THREE.MeshStandardMaterial({color,roughness,metalness,opacity,transparent:opacity!==1,depthWrite:opacity===1});}
    function cube(name,parent,pos,size,material){const o=new THREE.Mesh(new THREE.BoxGeometry(...size),material);o.name=name;o.position.set(...pos);parent.add(o);return o;}
    function cyl(name,parent,pos,r,h,material){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,24),material);o.name=name;o.position.set(...pos);parent.add(o);return o;}
    function text(parent,word,at,size,style={}){const c=document.createElement('canvas');c.width=768;c.height=192;const d=c.getContext('2d');d.fillStyle=style.bg||'#154852';d.fillRect(0,0,c.width,c.height);d.fillStyle='#eafdfb';d.strokeStyle=style.border||'#9be3ce';d.lineWidth=4;d.strokeRect(7,7,754,178);d.textAlign='center';d.textBaseline='middle';let px=word.length>19?44:56;if(style.major)px=64;d.font='800 '+px+'px system-ui';d.fillText(word,384,96,712);const t=new THREE.CanvasTexture(c);if('colorSpace'in t)t.colorSpace=THREE.SRGBColorSpace;const p=new THREE.Mesh(new THREE.PlaneGeometry(...size),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide,toneMapped:false}));p.position.set(...at);parent.add(p);return p;}
    function feature(name,obj,local,features=s.features){features[name]=()=>obj.localToWorld(vec(...local));}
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
        const signBase=cube('Training fit plan sign',ins,[0,2.22,9.421],[3.2,.52,.035],navy);const sign=text(ins,'SAMPLE TESTING LAB',[0,2.22,9.396],[3.11,.46],{major:true});sign.rotation.y=Math.PI;
        makeRanarex(ins);
        makePTB(ins);
        makeHydrometer(ins,'oil');
        makeHydrometer(ins,'water');
        makeDrager(ins);
        for(const x of [-2.30,2.30]){const light=new THREE.PointLight(0xe1fff7,.38,6,1.75);light.position.set(x,2.45,3.24);ins.add(light);}
        feature('door',door,[1.04,1.07,-.12]);s.doorFeature=s.features.door;
        makeBench(ins,'electric',4.52,'01  ELECTRIC CENTRIFUGE','offshore-lab-electric.glb');
        makeBench(ins,'air',7.92,'02  PNEUMATIC CENTRIFUGE','offshore-lab-pneumatic.glb');
        receiveBench('electric');
        // The door face can be selected from the simulator itself as well as via Controls.
        outside.traverse(o=>{if(o.isMesh)o.userData.sampleLabEntrance=true;});door.traverse(o=>{if(o.isMesh)o.userData.sampleLabEntrance=true;});
        s.outside=outside;
        room.traverse(o=>o.layers.enable(13));deckTread.layers.set(13);
    }
    function makeBench(ins,key,z,stationName,asset){
        const air=key==='air',station=new THREE.Group(),features={door:s.doorFeature};station.position.set(0,0,z);station.name=stationName;ins.add(station);
        const slot=s.setups[key]={key,offset:z-4.52,station,features,device:null,props:[],st:'closed',cycle:0,loaded:new Set,seen:new Set,angle:0};
        cube('Centrifuge worktop',station,[0,.985,0],[2.98,.080,1.13],bench);cube('Fixed bench plinth',station,[0,.43,.08],[2.86,.855,.79],navy);
        for(const x of [-1.02,-.34,.34,1.02]){cube('Lab storage door',station,[x,.46,-.334],[.62,.68,.035],trim);cube('Lab storage drawer pull',station,[x,.67,-.375],[.23,.04,.05],metal);}
        cube('Splash guard',station,[0,1.30,.49],[2.98,.58,.09],wash);const label=text(station,stationName,[0,1.75,.481],[1.85,.25],{major:true});label.rotation.y=Math.PI;
        cube('Task placard post',station,[-1.22,1.45,.15],[.38,.85,.075],metal);
        const label2=text(station,air?'AIR DRIVE':'BS&W',[1.14,1.48,.04],[.47,.15]);label2.rotation.y=Math.PI;
        for(const x of [-1.03,1.03])addRack(station,x,-.25);
        slot.props=[sampleProp(station,-1.03,-.25,brass,'Tube A'),sampleProp(station,1.03,-.25,teal,'Tube B')];
        for(const [ix,x] of [-1.03,1.03].entries()){const mark=text(station,ix?'B':'A',[x,1.022,-.454],[.145,.08]);mark.rotation.x=-Math.PI/2;mark.rotation.z=Math.PI;}
        feature('A',slot.props[0],[0,.224,0],features);feature('B',slot.props[1],[0,.224,0],features);
        if(air){const source=new THREE.Group();source.position.set(-.78,1.10,-.39);station.add(source);
            cube('Simulated air supply base',source,[0,0,0],[.25,.14,.20],navy);slot.airLever=new THREE.Group();slot.airLever.position.set(0,.062,0);source.add(slot.airLever);
            cube('Simulated air supply lever',slot.airLever,[0,.069,-.025],[.08,.15,.07],teal);slot.airLever.rotation.x=-.7;
            feature('arm',slot.airLever,[0,.125,-.058],features);const _label=text(source,'AIR SOURCE',[0,.31,-.005],[.34,.10]);_label.rotation.y=Math.PI;
        }
        loader.load(asset,g=>{const dev=g.scene;const by=n=>dev.getObjectByName(n);const poses={lid:by('LidPivot'),rotor:by('RotorPivot'),a:by('BucketA'),b:by('BucketB'),A:by('SampleA'),B:by('SampleB'),fa:by('SeparatedA'),fb:by('SeparatedB'),knobA:by('Pushbutton'),handle:by('Front lift handle'),reg:by('AirRegulator'),needle:by('AirNeedle'),c:by('IdleC'),d:by('IdleD'),hose:[]};
            if(Object.values(poses).slice(0,8).some(x=>!x)||air&&(!poses.reg||!poses.needle||!poses.c||!poses.d)){s.note='The Blender model is incomplete.';draw();return;}
            dev.name=stationName+' Blender model';dev.scale.setScalar(.263);dev.rotation.y=Math.PI;dev.position.set(0,1.032,-.045);station.add(dev);dev.traverse(o=>{o.layers.enable(13);if(o.material?.transparent)o.material.depthWrite=false;if(/^Air flow overlay/.test(o.name))poses.hose.push(o);});slot.device=poses;
            feature('lid',poses.lid,[0,.22,2.50],features);feature('close',poses.lid,[0,.23,2.50],features);
            if(air){feature('start',poses.reg,[0,.08,.11],features);feature('stop',poses.reg,[0,.08,.11],features);}else feature('start',dev,[.76,.68,1.88],features);
            feature('readA',poses.A,[0,.202,0],features);feature('readB',poses.B,[0,.202,0],features);
            prepare(poses,slot);if(s.selected===key)s.device=poses;draw();
        },undefined,()=>{s.note='An instrument could not load in this preview.';draw();});
    }
    function makeRanarex(ins){
        const station=new THREE.Group(),features={door:s.doorFeature};station.position.set(-2.62,0,6.17);station.rotation.y=-Math.PI/2;station.name='03 Ranarex Gas Gravitometer';ins.add(station);
        const slot=s.setups.gas={key:'gas',offset:0,station,features,device:null,props:[],st:'gas-check',cycle:0,loaded:new Set,seen:new Set,angle:0};
        cube('Ranarex worktop',station,[0,.985,0],[1.79,.08,1.31],bench);cube('Fixed instrument bench plinth',station,[0,.43,.08],[1.67,.855,.92],navy);
        cube('Storage drawer pull',station,[0,.73,-.405],[.35,.045,.044],metal);
        const sign=text(station,'03  RANAREX  /  GAS SG',[0,2.38,.51],[1.65,.22],{major:true});sign.rotation.y=Math.PI;
        loader.load('offshore-lab-ranarex.glb',g=>{const dev=g.scene;dev.name='Ranarex Blender model';dev.scale.setScalar(.355);dev.rotation.y=Math.PI;dev.position.set(0,1.023,-.065);station.add(dev);
            const d=Object.fromEntries(['DialPanel','Cutaway','GaugeNeedle','RatioCam','ControlDial','GasWheel','AirWheel','GasImpulse','AirImpulse'].map(k=>[k,dev.getObjectByName(k)]));
            if(Object.values(d).some(v=>!v)){s.note='The Ranarex model is incomplete.';draw();return;}
            d.dev=dev;d.pulses=[];dev.traverse(o=>{o.layers.enable(13);if(/^(Air|Gas) flow pulse/.test(o.name))d.pulses.push(o);});
            // Attach the front dial to a side hinge so the operator can expose the comparison wheels.
            d.hinge=new THREE.Group();d.hinge.position.set(-1.47,0,1.007);dev.add(d.hinge);d.hinge.attach(d.DialPanel);
            d.grip=new THREE.Object3D();d.grip.position.set(1.12,1.50,1.108);dev.add(d.grip);d.hinge.attach(d.grip);
            for(const k of ['checkGas','sampleGas','runGas'])feature(k,d.ControlDial,[0,0,.118],features);
            for(const k of ['openGas','closeGas'])feature(k,d.grip,[0,0,0],features);
            feature('readGas',d.DialPanel,[0,2.17,1.21],features);
            slot.device=d;prepare(d,slot);if(s.selected==='gas')s.device=d;draw();
        },undefined,()=>{s.note='The Ranarex model could not load in this preview.';draw();});
    }
    function makePTB(ins){
        const features={door:s.doorFeature};const slot=s.setups.ptb={key:'ptb',offset:0,features,device:null,props:[],st:'ptb-check',cycle:0,loaded:new Set,seen:new Set,angle:0};
        const m=mountSampleLabPTB({THREE,scene:ins,loader,cube,text,bench,navy,metal,feature:(key,obj,local)=>feature(key,obj,local,features),ready:model=>{
            Object.assign(slot,model);if(s.selected==='ptb')s.device=slot.device;draw();
        },failed:note=>{s.note=note;draw();}});
        Object.assign(slot,m);
    }
    function makeHydrometer(ins,variant){
        const features={door:s.doorFeature};const slot=s.setups[variant]={key:variant,offset:0,features,device:null,props:[],st:'hyd-fill',cycle:0,loaded:new Set,seen:new Set,angle:0};
        const m=mountSampleLabHydrometer({variant,THREE,scene:ins,loader,cube,cyl,text,mat,bench,navy,metal,feature:(key,obj,local)=>feature(key,obj,local,features),ready:model=>{
            Object.assign(slot,model);if(s.selected===variant)s.device=slot.device;draw();
        },failed:note=>{s.note=note;draw();}});Object.assign(slot,m);
    }
    function makeDrager(ins){
        const features={door:s.doorFeature};const slot=s.setups.tubes={key:'tubes',offset:0,features,device:null,props:[],st:'tube-loadH',cycle:0,loaded:new Set,seen:new Set,angle:0};
        const m=mountSampleLabDrager({THREE,scene:ins,loader,cube,text,bench,navy,metal,feature:(key,obj,local)=>feature(key,obj,local,features),ready:model=>{Object.assign(slot,model);if(s.selected==='tubes')s.device=slot.device;draw();},failed:note=>{s.note=note;draw();}});Object.assign(slot,m);
    }
    const isAir=()=>s.selected==='air',isGas=()=>s.selected==='gas',isPTB=()=>s.selected==='ptb',isHydro=()=>['oil','water'].includes(s.selected),isTubes=()=>s.selected==='tubes',isSide=()=>isGas()||isPTB()||isHydro()||isTubes(),activeSpin=()=>['spin','air-spin','air-stop','air-coast','gas-checking','gas-measuring','ptb-checking','ptb-measuring','hyd-settle','hyd-measuring','tube-developH','tube-developC'].includes(s.st);
    const stationKeys=['electric','air','gas','ptb','oil','water','tubes'];
    const stationNo={electric:'01',air:'02',gas:'03',ptb:'04',oil:'05',water:'06',tubes:'07'};
    const stationName={electric:'electric centrifuge',air:'pneumatic centrifuge',gas:'Ranarex',ptb:'salt analyzer',oil:'oil hydrometer',water:'water hydrometer',tubes:'detector tube trainer'};
    const gasNear=()=>Math.hypot(worker.position.x+1.59,worker.position.z-6.17)<.98;
    const ptbNear=()=>Math.hypot(worker.position.x-1.60,worker.position.z-2.42)<.88;
    const hydroSlot=()=>s.setups[s.selected];
    const hydroNear=()=>{const a=hydroSlot().stance;return Math.hypot(worker.position.x-a.x,worker.position.z-a.z)<.95;};
    const tubeSlot=()=>s.setups.tubes, tubeNear=()=>Math.hypot(worker.position.x-2.31,worker.position.z-7.61)<.86;
    const sideNear=()=>isGas()?gasNear():isPTB()?ptbNear():isTubes()?tubeNear():hydroNear();
    const relZ=()=>worker.position.z-s.offset;
    function backupBench(){const old=s.setups[s.selected];for(const key of ['st','cycle','loaded','seen','angle'])old[key]=s[key];}
    function receiveBench(key){const next=s.setups[key];s.selected=key;for(const v of ['offset','station','features','device','props','st','cycle','loaded','seen','angle'])s[v]=next[v];}
    function chooseBench(key){if(s.mode!=='inside'||s.selected===key||s.pending||s.route||activeSpin()||!s.setups[key]?.device)return;
        stopOperatorMovement();const from=s.selected;backupBench();receiveBench(key);s.mark=null;s.note='';id('ofu-slab-value').value='';id('ofu-slab-second-value').value='';
        const z=worker.position.z, exitZ=from==='electric'?Math.max(1.02,Math.min(z,3.64)):from==='air'?Math.max(5.90,z):from==='water'?6.12:from==='tubes'?7.52:6.17, destZ={electric:3.34,air:6.70,gas:6.17,ptb:2.42,water:6.12,tubes:7.61}[key],destX={electric:0,air:0,gas:-1.59,ptb:1.60,water:1.64,tubes:2.31}[key];
        const laneX=exitZ<3.49?1.74:2.08, via=vec(2.08,0,3.68);
        let waypoints;
        if(key==='ptb')waypoints=from==='electric'?[vec(1.64,0,Math.min(3.68,z)),vec(1.60,0,destZ)]:[vec(2.08,0,exitZ),via,vec(1.74,0,3.68),vec(1.60,0,destZ)];
        else if(from==='ptb')waypoints=key==='electric'?[vec(1.62,0,3.34),vec(0,0,3.34)]:[vec(1.76,0,3.60),via,vec(2.08,0,destZ),vec(destX,0,destZ)];
        else waypoints=[vec(laneX,0,exitZ),...(laneX<2?[vec(laneX,0,3.64),via]:[]),vec(2.08,0,destZ),vec(destX,0,destZ)];
        if(key==='oil'||from==='oil'){
            const Z=2.52, cross=vec(1.74,0,Z), left=vec(-1.57,0,Z);
            if(key==='oil')waypoints=from==='electric'?[vec(-1.24,0,Math.min(z,3.59)),left]:from==='ptb'?[left]:[vec(2.08,0,exitZ),via,cross,left];
            else if(key==='electric')waypoints=[vec(-1.57,0,3.34),vec(0,0,3.34)];
            else if(key==='ptb')waypoints=[vec(1.60,0,2.42)];
            else waypoints=[cross,vec(1.74,0,3.65),via,vec(2.08,0,destZ),vec(destX,0,destZ)];
        }
        if(from==='tubes')waypoints.unshift(vec(2.13,0,7.44));
        if(from==='water'&&key==='gas')waypoints=[vec(-1.59,0,6.17)];
        if(from==='gas'&&key==='water')waypoints=[vec(1.64,0,6.12)];
        s.route={waypoints,face:key==='oil'||key==='gas'?-Math.PI/2:key==='ptb'||key==='water'?Math.PI/2:0,sideGate:[from,key].some(k=>k==='ptb'||k==='oil'||k==='water')};draw();
    }
    function walkRoute(dt){let a=s.route;if(!a)return;const p=a.waypoints[0];const displacement=p.clone().sub(worker.position),dist=displacement.length();const stride=1.72*dt;
        if(dist<=Math.max(.025,stride)){worker.position.copy(p);a.waypoints.shift();if(!a.waypoints.length){s.route=null;worker.quaternion.copy(qYaw(a.face));draw();}return;}
        const q=qYaw(Math.atan2(displacement.x,displacement.z));worker.quaternion.slerp(q,Math.min(1,dt*10));worker.position.addScaledVector(displacement,stride/dist);
    }
    function allowed(){return !!(s.room&&worker&&worker.children.some(c=>c.userData.operatorAsset==='r03')&&dataCabin.mode==='deck'&&!voyage.sailing&&!arrivalBusy()&&!shr.view&&!extraDeck.active&&!sandAction&&!tankSight.active&&!sepHardware.active&&!acDeck.active&&!stDeck.active&&!meterDeck.active&&!omDeck.active&&!gmDeck.active&&!boomDeck.active&&!separatorView&&!chokeView&&!tankView&&!document.querySelector('dialog[open]')&&!craneControls?.active&&id('ofu-start').getAttribute('aria-pressed')!=='true');}
    function startLab(){
        if(s.mode!=='deck'||!allowed()){valveNotice('Leave the current drill or wait for the operator before entering the lab.');return;}
        stopOperatorMovement();displaySheet('');closeEquipment();clearWalkOffer();if(s.selected!=='electric'){backupBench();receiveBench('electric');}
        s.orig={parent:worker.parent,pos:worker.position.clone(),q:worker.quaternion.clone(),enabled:controls.enabled,view:isWorkerView,near:camera.near,fov:camera.fov,cp:camera.position.clone(),cq:camera.quaternion.clone(),ct:controls.target.clone(),mask:camera.layers.mask,shell:s.shell.visible};
        s.room.add(worker);
        s.layers=new Map();for(const node of [worker,s.shell,...vessel.children.filter(n=>/^(Deck|deckhouse2|bridge|win_.*|funnel.*|bulwark.*|Hull|hull.*)$/i.test(n.name)),...scene.children.filter(n=>n.isLight||n.name==='Sea')])node?.traverse(o=>{if(!s.layers.has(o)){s.layers.set(o,o.layers.mask);if(o.name!=='Deck')o.layers.enable(13);}});
        worker.position.set(.21,0,-2.48);worker.quaternion.identity();worker.visible=true;s.mode='approach';s.ins.visible=true;s.front.visible=true;s.outside.visible=true;s.door.visible=true;s.shell.visible=true;s.door.rotation.y=0;s.note='';s.mark=null;s.last=0;
        camera.clearViewOffset();camera.near=.035;camera.fov=innerWidth<520?70:58;camera.updateProjectionMatrix();camera.layers.set(13);
        setOperatorView(true);id('operator-scene-select').hidden=true;document.body.classList.add('slab-view');panel.hidden=false;tags.hidden=false;draw();
    }
    function exitLab(){
        if(s.mode==='deck')return false;
        stopOperatorMovement();if(s.pending)restoreBones(s.pending);if((isAir()||isSide())&&(s.pending||activeSpin()||s.st==='air-armed'))reset();s.pending=null;s.mode='deck';s.route=null;s.mark=null;s.ins.visible=false;s.outside.visible=true;s.door.visible=true;s.shell.visible=s.orig.shell;s.door.rotation.y=0;
        for(const [o,mask] of s.layers)o.layers.mask=mask;
        s.orig.parent.add(worker);worker.position.copy(s.orig.pos);worker.quaternion.copy(s.orig.q);lastOperatorFrame=null;document.body.classList.remove('slab-view','slab-reach','slab-reading');
        panel.hidden=tags.hidden=read.hidden=true;camera.near=s.orig.near;camera.fov=s.orig.fov;camera.layers.mask=s.orig.mask;camera.position.copy(s.orig.cp);camera.quaternion.copy(s.orig.cq);camera.updateProjectionMatrix();controls.target.copy(s.orig.ct);
        setOperatorView(s.orig.view);controls.enabled=s.orig.enabled;(s.orig.view?id('btn-f'):id('nav-controls')).focus({preventScroll:true});return true;
    }
    const smooth=sandSmooth;
    const info={closed:['Open the lid','Use the indicated handle.'],load:['Load the two samples','Tap each tube to place it in an opposing carrier.'],latched:['Start the centrifuge','Press the teal start control to run the training cycle.'],spin:['Watch the rotor','The simulated lid stays locked until the rotor has stopped.'],stopped:['Open the lid after full stop','Inspect both graduated samples.'],read:['Read Tubes A and B','Tap each tube and read the upper edge of the separated fraction.'],report:['Record BS&W','The pair represents 100 mL of original crude. Record the combined fraction as a percentage.'],done:['Result recorded','The fictional result is 1.4% BS&W by volume.']};
    const title=id('ofu-slab-title'),instruction=id('ofu-slab-task'),status=id('ofu-slab-status'),choices=id('slab-stations');
    const airInfo={
      'air-ready':['Enable the simulated air supply','Flip the air source lever.'],
      'air-armed':['Start the pneumatic drive','Turn the blue regulator on. Watch the gauge and the air path.'],
      'air-spin':['Watch the pneumatic rotor','The gauge rises and the rotor carriers swing out. The lid stays locked.'],
      'air-stop':['Turn the regulator off','The simulation has reached the cutoff cue. Turn the regulator off to let the rotor coast.'],
      'air-coast':['Wait for a full stop','The air is off. The lid stays locked while the rotor coasts.'],
      done:['Result recorded','The fictional result is 1.2% BS&W by volume.']
    };
    const gasStages={
        'gas-check':['Check reference air','Turn the case selector to its reference-air position.'],
        'gas-checking':['Reference comparison','The two simulated chambers both contain reference air.'],
        'gas-select':['Select the fictional sample','Use the case selector to choose the simulated gas.'],
        'gas-open':['Expose the comparison chambers','Open the conceptual training cutaway by its dial-panel handle.'],
        'gas-run':['Compare sample and reference','Use the selector to begin the training comparison. The upper chamber uses the sample, the lower chamber uses reference air.'],
        'gas-measuring':['Comparing sample and reference','Watch the two impellers and the response of the ratio linkage.'],
        'gas-close':['Close the dial panel','Bring the analog dial back into view.'],
        'gas-read':['Read gas specific gravity','Inspect the pointer on the stabilized training dial.'],
        'report':['Record gas specific gravity','Report the observed ratio to reference air. It has no units.'],
        'done':['Result recorded','The fictional gas specific gravity is 0.80 relative to air.']};
    const ptbStages={
      'ptb-check':['Check the reference','Press the analyzer’s reference-check key.'],
      'ptb-checking':['Checking the reference','The analyzer is checking its fictional reference.'],
      'ptb-jar':['Place the prepared sample','Move the fictional sample jar beneath the electrode pair.'],
      'ptb-probe':['Lower the electrode pair','Bring the model electrodes into the mock sample.'],
      'ptb-start':['Start the salt measurement','Press the measurement key and watch the simulated conductivity signal.'],
      'ptb-measuring':['Measuring the sample','Wait for the fictional PTB value to stabilize.'],
      'ptb-lift':['Raise the electrode pair','Lift the electrodes out of the jar.'],
      'ptb-read':['Read salt in crude','Inspect the stable value on the analyzer.'],
      'report':['Record salt in crude','Enter the analyzer reading in PTB, pounds of salt per thousand barrels of crude.'],
      'done':['Result recorded','The fictional salt-in-crude result is 18.4 PTB.']};
    const hydroStages={
      'hyd-fill':['Fill the sample cylinder','Use the prepared fictional sample bottle.'],
      'hyd-place':['Lower the hydrometer','Pick up the hydrometer and lower it into the cylinder.'],
      'hyd-settle':['Let the hydrometer float','The weighted float is settling against the simulated liquid surface.'],
      'hyd-temp':['Measure the sample temperature','Place the thermometer in the sample and wait for its reading.'],
      'hyd-measuring':['Measuring temperature','The training thermometer display is stabilizing.'],
      'hyd-read':['Read the scale and temperature','Inspect the hydrometer at the liquid surface and read the thermometer.'],
      'report':['Record the readings','Enter both observed values. The training readings are not corrected to a reference temperature.'],
      'done':['Result recorded','Both fictional observations have been recorded.']};
    const tubeStages={
        'tube-loadH':['Select the H₂S training tube','Move the sealed mock tube to the simulator holder.'],
        'tube-runH':['Run the H₂S demonstration','Operate the blue pump handle to start the fictional stain animation.'],
        'tube-developH':['Watch the H₂S stain','Wait for the fictional stain edge to stop moving.'],
        'tube-readH':['Read the H₂S tube','Inspect where the stain ends on the fictional ppm scale.'],
        'tube-loadC':['Select the CO₂ training tube','Use the other sealed mock tube. It has its own scale.'],
        'tube-runC':['Run the CO₂ demonstration','Operate the blue pump handle again in the simulation.'],
        'tube-developC':['Watch the CO₂ stain','Wait for the fictional stain edge to stop moving.'],
        'tube-readC':['Read the CO₂ tube','Inspect where the stain ends on the fictional volume-percent scale.'],
        'report':['Record both tube readings','Enter the H₂S reading in ppm and the CO₂ reading in percent by volume.'],
        'done':['Result recorded','Both readings are fictional. Do not use them for exposure or clearance decisions.']};
    for(const name of stationKeys)id('slab-choice-'+name).onclick=()=>chooseBench(name);
    const labels={door:'Open accommodation door',lid:'Open lid',A:'Load Tube A',B:'Load Tube B',arm:'Enable air supply',stop:'Turn regulator off',close:'Close & latch',start:'Press Start',readA:'Read Tube A',readB:'Read Tube B',checkGas:'Check reference air',sampleGas:'Select sample',openGas:'Open dial panel',runGas:'Compare gas and air',closeGas:'Close dial panel',readGas:'Inspect SG dial',ptbRef:'Check reference',ptbJar:'Move sample jar',ptbProbe:'Lower electrodes',ptbRun:'Measure salt',ptbLift:'Raise electrodes',ptbRead:'Inspect PTB display',hydJar:'Move sample bottle',hydFloat:'Place hydrometer',hydTemp:'Place thermometer',hydRead:'Inspect the scale',hydTempRead:'Read temperature',tubeLoadH2S:'Move H₂S tube',tubeLoadCO2:'Move CO₂ tube',tubePump:'Press blue handle',tubeReadH2S:'Inspect H₂S scale',tubeReadCO2:'Inspect CO₂ scale'};
    for(const [key,label] of Object.entries(labels)){const b=document.createElement('button');b.type='button';b.className='slab-hot';b.id='slab-hot-'+key;b.hidden=true;b.innerHTML='<i aria-hidden="true"></i><span></span>';b.querySelector('span').textContent=label;b.onclick=()=>tap(key);tags.append(b);}
    function actions(){
        if(s.mode==='approach')return s.door.rotation.y>1.12?[]:['door'];if(s.mode!=='inside'||s.route||!s.device)return [];
        if(isTubes())return !tubeNear()?[]:({'tube-loadH':['tubeLoadH2S'],'tube-runH':['tubePump'],'tube-readH':['tubeReadH2S'],'tube-loadC':['tubeLoadCO2'],'tube-runC':['tubePump'],'tube-readC':['tubeReadCO2'],'report':s.mark==='H2S'?['tubeReadCO2']:['tubeReadH2S']}[s.st]||[]);
        if(isHydro())return !hydroNear()?[]:({'hyd-fill':['hydJar'],'hyd-place':['hydFloat'],'hyd-temp':['hydTemp'],'hyd-read':s.seen.has('scale')?['hydTempRead']:['hydRead'],'report':s.mark==='scale'?['hydTempRead']:['hydRead']}[s.st]||[]);
        if(isPTB())return !ptbNear()?[]:({'ptb-check':['ptbRef'],'ptb-jar':['ptbJar'],'ptb-probe':['ptbProbe'],'ptb-start':['ptbRun'],'ptb-lift':['ptbLift'],'ptb-read':['ptbRead'],'report':['ptbRead']}[s.st]||[]);
        if(isGas())return !gasNear()?[]:({'gas-check':['checkGas'],'gas-select':['sampleGas'],'gas-open':['openGas'],'gas-run':['runGas'],'gas-close':['closeGas'],'gas-read':['readGas'],'report':['readGas']}[s.st]||[]);
        if(relZ()<2.52||relZ()>4.13)return [];
        if(s.st==='air-ready')return ['arm'];if(s.st==='air-armed')return ['start'];if(s.st==='air-stop')return ['stop','lid'];
        if(['closed','stopped','spin','air-spin','air-coast'].includes(s.st))return ['lid'];
        if(s.st==='load')return [...(!s.loaded.has('A')?['A']:[]),...(!s.loaded.has('B')?['B']:[]),...(s.loaded.size===2?['close']:[])];
        if(s.st==='latched')return ['start'];if(['read','report'].includes(s.st))return ['readA','readB'];return [];
    }
    function draw(){
        if(s.mode==='deck')return;
        const entry=s.mode==='approach',walk=!entry&&(isSide()?!sideNear():relZ()<2.52);
        const pair=entry?['Accommodation entrance',s.door.rotation.y>1.12?'Walk through the open Lab 2 door using ↑ or W.':'Walk forward to the labeled door to reach the handle.']:s.route?['Walking to Station '+stationNo[s.selected],'Follow the operator through the same lab.']:walk?['Walk to Station '+stationNo[s.selected],'Use ↑ or W to approach the '+stationName[s.selected]+'.']:!s.device?['Loading the Blender instrument','Keep the operator near the bench.']:(isTubes()?tubeStages[s.st]:isHydro()?hydroStages[s.st]:isPTB()?ptbStages[s.st]:isGas()?gasStages[s.st]:(isAir()&&airInfo[s.st]||info[s.st]));
        title.textContent=pair[0];instruction.textContent=pair[1];status.textContent=s.pending?s.pending.note:s.note;choices.hidden=entry;
        for(const name of stationKeys){const b=id('slab-choice-'+name);b.setAttribute('aria-pressed',String(s.selected===name));b.disabled=!s.setups[name]?.device||!!s.route||!!s.pending||activeSpin();}
        const open=!!s.mark||['report','done'].includes(s.st)&&s.mode==='inside'&&!walk&&!s.route;read.hidden=!open;document.body.classList.toggle('slab-reading',open);id('ofu-slab-record').hidden=s.st!=='report';id('ofu-slab-repeat').hidden=s.st!=='done';
        const two=isHydro()||isTubes();id('ofu-slab-temp-row').hidden=!two;id('ofu-slab-temp-row').querySelector('label').textContent=isTubes()?'CO₂ (% by volume)':'Temperature (°C)';const submit=id('ofu-slab-submit'),form=id('ofu-slab-record'),target=two?form:id('ofu-slab-primary-row');form.classList.toggle('slab-two-fields',two);if(submit.parentElement!==target)target.append(submit);id('ofu-slab-units').textContent=isTubes()?'H₂S (ppm)':isHydro()?(s.selected==='oil'?'Observed oil gravity (°API)':'Observed water SG (unitless)'):isPTB()?'Salt in crude (PTB)':isGas()?'Gas SG (unitless)':'BS&W (% by volume)';const zone=id('ofu-slab-figure');zone.innerHTML=s.mark?(isTubes()?tubeDisplay(s.mark):isHydro()?hydroDisplay(s.mark):isPTB()?ptbDisplay():isGas()?gasDial(s.mark):tip(s.mark)):'';zone.hidden=!s.mark;
        id('slab-hot-lid').classList.toggle('slab-locked',activeSpin());
    }
    function prepare(d=s.device,slot=s.setups[s.selected]){if(!d)return;if(['ptb','oil','water','tubes'].includes(slot?.key)){slot.reset();return;}if(slot?.key==='gas'){d.hinge.rotation.y=0;d.Cutaway.visible=false;d.ControlDial.rotation.z=0;d.GaugeNeedle.rotation.z=0;d.RatioCam.rotation.z=0;for(const w of ['GasWheel','AirWheel','GasImpulse','AirImpulse'])d[w].rotation.z=0;return;}d.lid.rotation.x=0;d.rotor.rotation.y=0;d.a.rotation.z=0;d.b.rotation.z=0;
        for(const k of ['A','B']){d[k].position.y=0;d[k].visible=false;}d.fa.visible=d.fb.visible=false;
        if(slot?.key==='air'){d.reg.rotation.z=0;d.needle.rotation.z=.95;d.c.rotation.x=d.d.rotation.x=0;for(const section of d.hose)section.visible=false;slot.airLever.rotation.x=-.7;}
    }
    function reset(){s.st=isTubes()?'tube-loadH':isHydro()?'hyd-fill':isPTB()?'ptb-check':isGas()?'gas-check':'closed';s.loaded.clear();s.seen.clear();s.mark=null;s.note='';s.cycle=0;s.angle=0;id('ofu-slab-value').value='';id('ofu-slab-second-value').value='';for(const prop of s.props||[]){prop.visible=true;prop.position.y=1.025;}prepare();draw();}
    function fieldsNear(key){if(key==='door')return worker.position.z> -1.62;const point=s.room.worldToLocal(s.features[key]());return Math.hypot(point.x-worker.position.x,point.z-worker.position.z)<2.10;}
    function tap(key){
        if(s.pending||!actions().includes(key)||!fieldsNear(key))return;
        if(key==='lid'&&activeSpin()){s.note='Interlock: the rotor is still moving.';draw();return;}
        if(s.mark)s.mark=null;
        const bones={};worker.traverse(o=>{if(o.isBone)bones[o.name]=o;});
        const keys=['L','R'].flatMap(e=>['upper_arm','forearm','hand','thigh','shin','foot'].map(k=>k+e));if(!keys.every(k=>bones[k]))return;
        const pt=s.room.worldToLocal(s.features[key]());const tube=key==='A'||key==='B';
        let bx=THREE.MathUtils.clamp(pt.x,-1.19,1.19), bz=key==='door'?-.48:Math.min(3.74+s.offset,pt.z-.29);
        if(key==='close')bz=3.78+s.offset;if(isGas()&&key!=='door'){bx=-1.51;bz=THREE.MathUtils.clamp(pt.z,5.57,6.72);}if(isPTB()&&key!=='door'){bx=1.67;bz=THREE.MathUtils.clamp(pt.z,1.72,3.19);}
        if(tube){bx=key==='A'?-.88:.88;bz=3.72+s.offset;}
        
        if(isHydro()&&key!=='door'){const a=hydroSlot().stance;bx=a.x;bz=THREE.MathUtils.clamp(pt.z,a.z-.72,a.z+.68);}
        if(isTubes()&&key!=='door'){bx=THREE.MathUtils.clamp(pt.x,1.82,2.92);bz=7.70;}
        const sound={tubeLoadH2S:'Operator places the mock H₂S tube',tubeLoadCO2:'Operator places the mock CO₂ tube',tubePump:'Operator moves the simulated pump grip',tubeReadH2S:'Operator checks the H₂S stain edge',tubeReadCO2:'Operator checks the CO₂ stain edge',door:'Operator opens the accommodation door',lid:'Operator grips the centrifuge lid',A:'Operator transfers Tube A',B:'Operator transfers Tube B',close:'Operator latches the lid',arm:'Operator flips the air supply lever',stop:'Operator turns the regulator off',start:isAir()?'Operator turns the regulator on':'Operator presses the start control',readA:'Operator checks Tube A',readB:'Operator checks Tube B',checkGas:'Operator turns the selector to reference air',sampleGas:'Operator selects the fictional sample',openGas:'Operator opens the dial panel',runGas:'Operator starts the gas comparison',closeGas:'Operator closes the dial panel',readGas:'Operator checks the dial at eye level',ptbRef:'Operator presses the reference-check key',ptbJar:'Operator moves the prepared sample jar',ptbProbe:'Operator lowers the electrode pair',ptbRun:'Operator presses the measurement key',ptbLift:'Operator lifts the electrodes',ptbRead:'Operator reads the PTB display',hydJar:'Operator transfers the fictional sample',hydFloat:'Operator lowers the weighted hydrometer',hydTemp:'Operator places the thermometer',hydRead:'Operator checks the liquid line at eye level',hydTempRead:'Operator checks the temperature display'};
        const pend={key,note:sound[key],bones,t:performance.now(),from:worker.position.clone(),q:worker.quaternion.clone(),stand:vec(bx,0,bz),rotStart:key==='door'?s.door.rotation.y:s.device?.lid?.rotation.x||0,gasHinge:s.device?.hinge?.rotation.y,gasDial:s.device?.ControlDial?.rotation.z,low:key==='hydRead'?.24:key==='start'?.20:key==='door'?.06:tube?.17:key==='close'?.04:.085,restore:keys.map(k=>[bones[k],bones[k].quaternion.clone()])};
        s.pending=pend;stopOperatorMovement();s.note='';document.body.classList.add('slab-reach');draw();
    }
    function restoreBones(a){for(const [bone,q] of a.restore)bone.quaternion.copy(q);}
    function finish(key){
        if(key==='door'){s.door.rotation.y=1.52;s.shell.visible=false;worker.position.x=0;worker.quaternion.identity();s.note='Accommodation door open.';}
        else if(isTubes())finishTube(key);
        else if(isHydro())finishHydro(key);
        else if(isPTB())finishPTB(key);
        else if(isGas())finishGas(key);
        else if(key==='lid'){s.st=s.st==='stopped'?'read':'load';s.note=s.st==='read'?'Rotor stopped. Both samples are ready to read.':'Lid open. Load the two tubes.';}
        else if(key==='A'||key==='B'){s.loaded.add(key);s.note=s.loaded.size===2?'Opposing pair loaded. Close and latch the lid.':`Tube ${key} seated. Load the opposite tube.`;}
        else if(key==='close'){s.st=isAir()?'air-ready':'latched';s.note='Lid latched.';}
        else if(key==='arm'){s.st='air-armed';s.note='Simulated air supply enabled.';}
        else if(key==='start'){s.st=isAir()?'air-spin':'spin';s.cycle=performance.now();s.note='Cycle running. Lid locked.';}
        else if(key==='stop'){s.st='air-coast';s.cycle=performance.now();s.note='Regulator off. The rotor is coasting.';}
        else {s.mark=key.at(-1);s.seen.add(s.mark);if(s.seen.size===2)s.st='report';s.note=`Tube ${s.mark}: read the highlighted boundary.`;}
        draw();
    }
    function finishTube(key){
        const slot=tubeSlot();
        if(key.startsWith('tubeLoad')){const gas=key.endsWith('H2S')?'H2S':'CO2';slot.move(gas,1);s.st=gas==='H2S'?'tube-runH':'tube-runC';s.note='Sealed training tube in place.';}
        else if(key==='tubePump'){s.st=s.st==='tube-runH'?'tube-developH':'tube-developC';s.cycle=performance.now();s.note='Watch the simulated color front.';}
        else{const gas=key.endsWith('H2S')?'H2S':'CO2';s.mark=gas;s.seen.add(gas);s.st=s.seen.size===2?'report':'tube-loadC';s.note=gas==='H2S'?'Read the line in ppm.':'Read the line in percent by volume.';}
    }
    function tubeDisplay(gas){
        const h=gas==='H2S',a=h?['0','1','2','3','4','5']:['0.00','0.02','0.04','0.06','0.08','0.10'],edge=h?130:164,unit=h?'ppm':'% by volume',name=h?'H₂S':'CO₂';
        return `<svg viewBox="0 0 236 117" role="img" aria-label="Fictional ${name} stain ends at ${h?'3 ppm':'0.08 percent by volume'}"><text x="118" y="17" fill="#b8f5e5" text-anchor="middle" font-size="13" font-weight="750">${name} · STAIN EDGE</text><rect x="28" y="31" width="175" height="34" rx="11" fill="#bfd8d6" stroke="#f0fffb"/><path d="M38 34 H${edge} V62 H38 Q31 60 31 49 Q31 36 38 34" fill="${h?'#ae542e':'#c04676'}"/><path d="M${edge} 27 V73" stroke="#ffe6aa" stroke-width="2" stroke-dasharray="4 2"/>${a.map((v,i)=>`<path d="M${28+34*i} 65v8" stroke="#edf8f6"/><text x="${28+34*i}" y="85" text-anchor="middle" fill="#edf8f6" font-size="11">${v}</text>`).join('')}<text x="118" y="108" text-anchor="middle" fill="#d7e7ed" font-size="11">Fictional scale · ${unit}</text></svg>`;
    }
    function finishHydro(key){
        if(key==='hydJar'){s.st='hyd-place';s.note='The cylinder now contains a fictional sample.';}
        else if(key==='hydFloat'){s.st='hyd-settle';s.cycle=performance.now();s.note='Weighted float released.';}
        else if(key==='hydTemp'){s.st='hyd-measuring';s.cycle=performance.now();s.note='Thermometer in the sample.';}
        else {s.mark=key==='hydRead'?'scale':'temperature';s.seen.add(s.mark);if(s.seen.size===2)s.st='report';s.note=key==='hydRead'?'Read the indicated liquid surface.':'Read the thermometer display.';}
    }
    function hydroDisplay(which){const a=hydroSlot().read,t=s.selected==='oil'?'OBSERVED OIL GRAVITY':'OBSERVED WATER SG';
        if(which==='temperature')return `<svg viewBox="0 0 236 114" role="img" aria-label="Fictional sample temperature: ${a.temp} degrees Celsius"><text x="118" y="20" fill="#b0f1dd" text-anchor="middle" font-size="13" font-weight="750">SAMPLE TEMPERATURE</text><rect x="17" y="29" width="202" height="58" rx="7" fill="#0c212b" stroke="#9dc9c9"/><text x="118" y="70" text-anchor="middle" fill="#b5ffe7" font-size="36">${a.temp} °C</text><text x="118" y="105" text-anchor="middle" fill="#dbeaed" font-size="11">Observed temperature · fictional sample</text></svg>`;
        return `<svg viewBox="0 0 236 173" role="img" aria-label="Fictional liquid surface aligns with ${a.value} ${a.unit}"><text x="118" y="17" text-anchor="middle" fill="#b0f1dd" font-weight="740" font-size="13">${t}</text><rect x="35" y="31" width="29" height="113" rx="5" fill="#517783" stroke="#acd3d8"/><path d="M25 86H122" stroke="#ffd28f" stroke-width="2" stroke-dasharray="3 3"/>${a.values.map((v,i)=>`<path d="M54 ${44+21*i}h17" stroke="#d4eaf2"/><text x="79" y="${48+21*i}" fill="#ecf8f6" font-size="12">${v}</text>`).join('')}<text x="131" y="90" fill="#ffd28f" font-size="11">Liquid surface</text><text x="118" y="160" text-anchor="middle" fill="#dbeaed" font-size="11">${a.unit==='SG'?'Uncorrected SG, unitless':'Observed °API · not corrected to 60 °F'}</text></svg>`;
    }
    function finishPTB(key){const slot=s.setups.ptb;
        if(key==='ptbRef'){s.st='ptb-checking';s.cycle=performance.now();slot.display('REF CHECK');s.note='Reference check in progress.';}
        else if(key==='ptbJar'){s.st='ptb-probe';s.note='Prepared fictional sample seated beneath the probe.';}
        else if(key==='ptbProbe'){s.st='ptb-start';s.note='Both electrodes are in the simulated sample.';}
        else if(key==='ptbRun'){s.st='ptb-measuring';s.cycle=performance.now();slot.display('MEASURING');s.note='The signal represents simulated conductivity.';}
        else if(key==='ptbLift'){s.st='ptb-read';s.note='Probe clear of the jar. The display holds the result.';}
        else if(key==='ptbRead'){s.st='report';s.mark='ptb';s.note='Use the displayed PTB value.';}
    }
    function ptbDisplay(){return `<svg viewBox="0 0 236 116" role="img" aria-label="The fictional salt analyzer shows 18.4 PTB"><text x="118" y="19" fill="#a9efde" text-anchor="middle" font-size="13" font-weight="750">SALT IN CRUDE</text><rect x="13" y="30" width="210" height="58" rx="7" fill="#0a1c25" stroke="#9ac8c6"/><text x="36" y="70" fill="#b5ffe7" font-size="37" font-weight="790">18.4</text><text x="151" y="69" fill="#ebfff7" font-size="18" font-weight="720">PTB</text><text x="118" y="108" text-anchor="middle" fill="#d8e9ef" font-size="11">Pounds per thousand barrels of crude</text></svg>`;}
    function finishGas(key){const d=s.device;
        if(key==='checkGas'){s.st='gas-checking';s.cycle=performance.now();s.note='Reference air is simulated in both chambers.';}
        else if(key==='sampleGas'){s.st='gas-open';s.note='Fictional gas sample selected.';}
        else if(key==='openGas'){s.st='gas-run';d.hinge.rotation.y=-1.90;d.Cutaway.visible=true;s.note='Upper: sample gas. Lower: reference air.';}
        else if(key==='runGas'){s.st='gas-measuring';s.cycle=performance.now();s.note='The ratio linkage responds to the simulated density difference.';}
        else if(key==='closeGas'){s.st='gas-read';d.hinge.rotation.y=0;d.Cutaway.visible=false;s.note='Comparison complete. The pointer is stable.';}
        else if(key==='readGas'){s.st='report';s.mark='sample';s.note='Read the highlighted graduation and record it.';}
    }
    function gasDial(kind){
        const reference=kind==='air',vals=['0.60','0.70','0.80','0.90','1.00'],pt=(a,r)=>[118+Math.sin(a)*r,110-Math.cos(a)*r];const a=reference?1.10:0;
        return `<svg viewBox="0 0 236 143" role="img" aria-label="${reference?'Reference air check: 1.000':'The fictional Ranarex pointer is at 0.80'}"><text x="118" y="17" fill="#b8f5e5" text-anchor="middle" font-size="13" font-weight="750">${reference?'REFERENCE AIR CHECK':'GAS SG RELATIVE TO AIR'}</text>${vals.map((v,i)=>{const a=(i-2)*.55,[x,y]=pt(a,58),[e,f]=pt(a,68),[tx,ty]=pt(a,85);return `<path d="M${x} ${y}L${e} ${f}" stroke="#b2ced5"/><text x="${tx}" y="${ty+5}" fill="#e4f5f8" text-anchor="middle" font-size="12">${v}</text>`;}).join('')}<path d="M118 110L${pt(a,63).join(' ')}" stroke="#ffd494" stroke-width="3"/><circle cx="118" cy="110" r="5" fill="#9bccc9"/><text x="118" y="135" text-anchor="middle" fill="#d7e7ed" font-size="11">${reference?'Air to air: 1.000':'Unitless ratio · training dial'}</text></svg>`;
    }
    function tip(k){const y=k==='A'?(isAir()?78:62):46;const value=k==='A'?(isAir()?'0.4':'0.6'):'0.8';return `<svg viewBox="0 0 175 122" role="img" aria-label="Tube ${k} graduation aligns to ${value} milliliters"><defs><clipPath id="slab-tipclip"><path d="M37 30h40l-16 79h-8z"/></clipPath></defs><text x="9" y="16" fill="#e9fff6" font-size="13" font-weight="700">Tube ${k} · graduation</text><path d="M37 30h40l-16 79h-8z" fill="#9f673e" stroke="#d5e0e4" stroke-width="2"/><g clip-path="url(#slab-tipclip)"><rect x="33" y="${y}" width="47" height="70" fill="#6ccada"/><rect x="33" y="95" width="47" height="15" fill="#6f4032"/></g><g fill="#e4f3f4" font-size="12" font-family="monospace">${[1,.8,.6,.4,.2].map((v,i)=>`<path d="M78 ${30+i*16}h14" stroke="#deedef"/><text x="98" y="${34+i*16}">${v.toFixed(1)}</text>`).join('')}<text x="123" y="106">mL</text></g><path d="M42 ${y}h51" stroke="#ffdc96" stroke-dasharray="3 2"/></svg>`;}
    function record(e){e.preventDefault();if(s.st!=='report')return;
        if(isTubes()){const parse=k=>{const t=id(k).value.trim().replace(',','.');return /^\d+(?:\.\d+)?$/.test(t)?Number(t):NaN;};if(parse('ofu-slab-value')!==3||parse('ofu-slab-second-value')!==.08){s.note='Not quite. Check each stain edge and its units.';draw();return;}s.st='done';s.mark=null;s.note='Correct: 3 ppm H₂S and 0.08% CO₂ by volume.';draw();return;}
        if(isHydro()){const a=hydroSlot().read,parse=k=>{const t=id(k).value.trim().replace(',','.');return /^\d+(?:\.\d+)?$/.test(t)?Number(t):NaN;};
            if(parse('ofu-slab-value')!==a.value||parse('ofu-slab-second-value')!==a.temp){s.note='Not quite. Recheck the liquid-line value and the temperature in °C.';draw();return;}
            s.st='done';s.mark=null;s.note=`Correct: ${a.value} ${a.unit} observed at ${a.temp} °C. No reference-temperature correction applied.`;draw();return;
        }const v=id('ofu-slab-value').value.trim().replace(',','.');if(!/^\d+(?:\.\d+)?$/.test(v)||Math.abs(Number(v)-(isPTB()?18.4:isGas()?.80:isAir()?1.2:1.4))>.0001){s.note=isPTB()?'Not quite. Recheck the value and record it in PTB.':isGas()?'Not quite. Recheck the stabilized pointer on the gas SG dial.':'Not quite. Add the two indicated mL readings on the 100 mL crude basis.';draw();return;}s.st='done';s.mark=null;s.note=isPTB()?'Correct: 18.4 pounds of salt per thousand barrels of crude.':isGas()?'Correct. This sample is less dense than the reference air.':isAir()?'Correct: 0.4 + 0.8 = 1.2 mL on the 100 mL crude basis.':'Correct: 0.6 + 0.8 = 1.4 mL on the 100 mL crude basis.';draw();}
    function playReach(now,dt){
        const p=s.pending;if(!p)return false;const k=p.key,d=s.device,e=now-p.t,r=matchMedia('(prefers-reduced-motion: reduce)').matches;
        const ap=smooth(e/(r?130:420)),reach=smooth((e-(r?105:300))/(r?140:440)),act=smooth((e-(r?225:800))/(r?190:590)),release=smooth((e-(r?400:1270))/(r?115:350));
        worker.position.copy(p.from).lerp(p.stand,ap);worker.position.y=-p.low*reach*(1-release);
        const point=s.room.worldToLocal(s.features[k]());const face=Math.atan2(point.x-worker.position.x,point.z-worker.position.z);worker.quaternion.slerp(qYaw(face),Math.max(.15,ap));worker.updateWorldMatrix(true,true);
        if(k==='door'){s.door.rotation.y=act*1.52;if(act>.17)s.shell.visible=false;}
        else if(isTubes()){
            const slot=tubeSlot();if(k==='tubePump')slot.press(act*(1-release));else if(k.startsWith('tubeLoad')){const h=k.endsWith('H2S');slot.move(h?'H2S':'CO2',act);if(!h)slot.move('H2S',1-act);}
        }
        else if(isHydro()){
            const slot=hydroSlot(),rest=slot.rest,lerp=THREE.MathUtils.lerp,arc=Math.sin(act*Math.PI);
            if(k==='hydJar'){const lift=smooth(act*3),back=smooth((act-.60)/.40);d.jar.position.set(lerp(lerp(rest.x,-.98,lift),rest.x,back),lerp(lerp(rest.y,2.13,lift),rest.y,back),lerp(lerp(rest.z,.10,lift),rest.z,back));d.jar.rotation.z=-(smooth((act-.20)/.3)-back)*1.23;d.SampleFill.visible=act>.20;d.SampleFill.scale.y=Math.max(.01,smooth((act-.25)/.43));}
            else if(k==='hydFloat'){d.Float.position.set(lerp(-1.16,-.37,act),lerp(.55,.18,act)+arc*.74,lerp(-.43,0,act));d.Float.rotation.z=-.19*(1-act);}
            else if(k==='hydTemp'){d.Thermometer.position.set(lerp(1.15,.11,act),lerp(.51,-.015,act)+arc*.55,lerp(-.55,.11,act));}
        }
        else if(isPTB()){
            if(k==='ptbJar'){d.SampleVessel.position.set(THREE.MathUtils.lerp(2.35,1.03,act),THREE.MathUtils.lerp(-.33,0,act)+Math.sin(act*Math.PI)*.40,THREE.MathUtils.lerp(.18,0,act));}
            if(k==='ptbProbe'||k==='ptbLift')d.Probe.position.y=k==='ptbProbe'?THREE.MathUtils.lerp(.20,-.51,act):THREE.MathUtils.lerp(-.51,.20,act);
        }
        else if(isGas()){
            const a={checkGas:-.45,sampleGas:-1.05,runGas:-1.62}[k];if(a!==undefined)d.ControlDial.rotation.z=THREE.MathUtils.lerp(p.gasDial,a,act);
            if(k==='openGas'||k==='closeGas'){d.hinge.rotation.y=THREE.MathUtils.lerp(p.gasHinge,k==='openGas'?-1.90:0,act);d.Cutaway.visible=Math.abs(d.hinge.rotation.y)>.08;}
        }
        else if(k==='lid'||k==='close')d.lid.rotation.x=THREE.MathUtils.lerp(p.rotStart,k==='lid'?-1.29:0,act);
        else if(k==='arm')s.setups.air.airLever.rotation.x=THREE.MathUtils.lerp(-.7,.60,act);
        else if(isAir()&&(k==='start'||k==='stop'))d.reg.rotation.z=k==='start'?-1.45*act:-1.45*(1-act);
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
    function benchAim(eye,target){eye.z+=s.offset;target.z+=s.offset;aim(eye,target);}
    function aim(eye,target){camera.position.copy(s.room.localToWorld(eye));camera.lookAt(s.room.localToWorld(target));}
    function fitGas(portrait){const open=s.device?.Cutaway.visible,reach=!!s.pending;
        const aimAt=open?vec(-2.60,1.56,6.60):vec(-2.68,1.57,6.18);
        const eye=vec(portrait?.62:1.03,reach?2.11:2.24,open?5.74:5.48);aim(eye,aimAt);
    }
    function fitPTB(portrait){const close=s.mark||s.st==='ptb-read',move=s.pending?.key;
        const z=move==='ptbJar'?2.85:move==='ptbProbe'||move==='ptbLift'?2.85:2.60;
        aim(vec(portrait?-.62:-1.25,close?2.22:2.31,z-1.05),vec(2.53,1.37,z));
    }
    function fitTube(portrait){const action=s.pending?.key,center=action==='tubePump'?2.49:2.40;aim(vec(portrait?1.90:1.61,2.20,portrait?6.47:6.19),vec(center,1.48,8.65));}
    function fitHydro(portrait){const a=hydroSlot().stance,dir=a.x>0?1:-1,work=s.pending?.key;
        const z=a.z+(work==='hydJar'?.13:work==='hydTemp'?-.12:0);
        aim(vec(a.x-dir*(portrait?2.34:3.03),work==='hydRead'?1.88:2.21,z+(s.selected==='water'?.88:-dir*.99)),vec(a.x+dir*1.10,1.43,z));
    }
    function fit(){const a=camera.aspect,portrait=a<.84;const fov=s.route?(portrait?97:80):isSide()&&s.mode==='inside'?(portrait?86:64):portrait?(isAir()&&s.mode==='inside'&&!s.route&&!s.pending?(activeSpin()?70:96):70):58;if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix();}if(s.mode==='approach'){const near=worker.position.z> -1.65;const atDoor=s.door.rotation.y>1.12;if(!near&&!s.pending)aim(vec(portrait?-2.48:-4.92,3.26,-6.37),vec(-.2,1.93,-.06));else if(s.pending)aim(vec(portrait?-2.14:-3.05,1.88,-3.55),vec(0,1.12,-.11));else aim(vec(atDoor?.76:.68,1.89,worker.position.z-2.73),vec(.015,1.31,-.03));}
    else if(isTubes()&&!s.route&&s.mode==='inside')fitTube(portrait);
    else if(isHydro()&&!s.route&&s.mode==='inside')fitHydro(portrait);
    else if(isPTB()&&!s.route&&s.mode==='inside')fitPTB(portrait);
    else if(isGas()&&!s.route&&s.mode==='inside')fitGas(portrait);
    else if(s.pending){
        // A three-quarter angle keeps the rigged operator's hand and front panel visible together.
        const side=['A','readA','arm'].includes(s.pending.key)?-1:1;benchAim(vec(side*(portrait?2.04:2.58),portrait?2.12:1.94,portrait?1.82:2.54),vec(side*.24,1.14,4.06));
    }else if(s.route){const p=worker.position,sideShift=s.route.sideGate&&p.z<3.55?-1.72:p.x<.65&&p.z>5.40?.64:2.05;aim(vec(THREE.MathUtils.clamp(p.x+sideShift,-3.26,3.26),2.23,Math.max(.36,p.z-.95)),vec(p.x,1.13,p.z));}
    else if(s.mode==='inside'&&relZ()>2.45){const spinning=activeSpin();if(isAir()&&portrait&&!spinning)benchAim(vec(0,2.22,1.65),vec(0,1.22,4.04));else benchAim(vec(portrait?.72:2.90,spinning?2.36:portrait?2.12:1.89,spinning?2.27:portrait?(innerWidth<365?-.55:.12):2.16),vec(0,spinning?1.28:1.10,4.04));}
    else{const q=worker.quaternion,y=worker.position.y;const lead=vec(0,0,1).applyQuaternion(q);const pos=worker.position.clone();const eye=pos.clone().addScaledVector(lead,-(portrait?2.26:2.55)).add(vec(.92,1.90-y,0));const target=pos.clone().addScaledVector(lead,1.40).add(vec(0,1.23-y,0));aim(eye,target);}}
    function placeTags(now){
        const list=!s.pending?actions().filter(fieldsNear):[];
        for(const key of Object.keys(labels)){const fn=s.features[key];
            const b=id('slab-hot-'+key),eligible=!!fn&&list.includes(key);
            if(!b)continue;if(!eligible){b.hidden=true;continue;}
            const w=fn(),q=w.project(camera),x=(q.x*.5+.5)*innerWidth,y=(.5-q.y*.5)*innerHeight;
            if(q.z< -1||q.z>1||x<15||x>innerWidth-15||y<panel.getBoundingClientRect().bottom+17||y>innerHeight-54){b.hidden=true;continue;}
            b.hidden=false;b.style.left=x+'px';b.style.top=y+'px';b.style.setProperty('--slab-label-offset',(Math.max(64,Math.min(innerWidth-64,x))-x)+'px');const t=b.querySelector('span');t.textContent=key==='lid'?(activeSpin()?'Lid locked':'Open lid'):key==='start'&&isAir()?'Turn regulator on':labels[key];
        }
    }
    function update(now){
        if(s.mode==='deck'){start.disabled=!allowed();return false;}
        const dt=s.last?Math.min(.115,(now-s.last)/1000):.016;s.last=now;
        const wants=Number(moveState.f)-Number(moveState.b),turn=Number(moveState.l)-Number(moveState.r),previous=worker.position.clone(),wasSideNear=isSide()&&sideNear();
        if(s.route){walkRoute(dt);}else if(!s.pending&&!s.mark){
            if(turn)worker.quaternion.premultiply(qYaw(turn*dt*1.80));
            if(wants){const f=vec(0,0,1).applyQuaternion(worker.quaternion);const next=worker.position.clone().addScaledVector(f,dt*1.52*wants);next.x=THREE.MathUtils.clamp(next.x,s.mode==='approach'?-.50:-3.1,s.mode==='approach'?.50:3.1);const zmax=s.mode==='approach'?s.door.rotation.y>1.12?.48:-.54:isSide()?8.60:3.65+s.offset;next.z=THREE.MathUtils.clamp(next.z,s.mode==='approach'?-2.80:.24,zmax);if(s.mode==='approach'||Object.values(s.setups).every(slot=>slot.key==='oil'?(Math.abs(next.z-2.52)>1.04||next.x>-1.98):slot.key==='ptb'?(Math.abs(next.z-2.42)>1.04||next.x<1.98):slot.key==='gas'?(Math.abs(next.z-6.17)>.98||next.x>-1.89):slot.key==='water'?(Math.abs(next.z-6.12)>1.01||next.x<2.12):slot.key==='tubes'?(next.z<8.16||next.x<1.54):(Math.abs(next.x)>1.70||Math.abs(next.z-slot.station.position.z)>.73)))worker.position.copy(next);}
        }
        offshoreOperatorAnimation?.(now,worker.position.distanceTo(previous)/Math.max(dt,.001)*(s.route?1:Math.sign(wants)));
        if(s.mode==='approach'&&worker.position.z>.33){s.mode='inside';s.note='';s.shell.visible=false;draw();}
        if(isSide()?wasSideNear!==sideNear():(previous.z<s.offset+2.52)!==(relZ()<2.52))draw();
        playReach(now,dt);
        if(isTubes()&&activeSpin()&&s.device){const k=s.st==='tube-developH'?'H2S':'CO2',p=Math.min(1,(now-s.cycle)/2100);tubeSlot().stain(k,smooth(p));if(p===1){s.st=k==='H2S'?'tube-readH':'tube-readC';s.note='The simulated stain edge is stable.';draw();}}
        else if(isHydro()&&activeSpin()&&s.device){const d=s.device,settling=s.st==='hyd-settle',progress=Math.min(1,(now-s.cycle)/(settling?2430:1870));
            if(settling){d.Float.position.y=.18+Math.sin(progress*19)*.125*(1-progress);d.Float.rotation.z=.085*Math.sin(progress*19)*(1-progress);}
            if(progress===1){s.st=settling?'hyd-temp':'hyd-read';s.note=settling?'Hydrometer settled.':'The thermometer display is stable.';if(!settling){d.screen.visible=true;d.dash.visible=false;}draw();}
        }else if(isPTB()&&activeSpin()&&s.device){
            const d=s.device,slot=s.setups.ptb,check=s.st==='ptb-checking',progress=Math.min(1,(now-s.cycle)/(check?1700:3300));
            if(!check){d.Signal.visible=true;d.Signal.scale.setScalar(1+.09*Math.sin((now-s.cycle)*.021));}
            if(progress===1){s.st=check?'ptb-jar':'ptb-lift';s.note=check?'The fictional reference passed.':'Measurement stable. Lift the electrode pair.';slot.display(check?'REF OK':'18.4 PTB');d.Signal.visible=false;draw();}
        }else if(isGas()&&activeSpin()&&s.device){const d=s.device,check=s.st==='gas-checking',duration=check?2450:4100,progress=Math.min(1,(now-s.cycle)/duration);
            const m=smooth(progress);d.GaugeNeedle.rotation.z=check?m*(-1.40):THREE.MathUtils.lerp(-1.40,.435,m);d.RatioCam.rotation.z=check?0:-.47*m;
            for(const key of ['Gas','Air']){d[key+'Wheel'].rotation.z+=dt*11;d[key+'Impulse'].rotation.z=check?-.17:(key==='Gas'?-.32:-.17)*m;}
            for(const [i,part] of d.pulses.entries())part.visible=(Math.floor(now/124)+i)%5<4;
            if(progress===1){s.st=check?'gas-select':'gas-close';s.note=check?'Air-to-air reference check reads 1.000.':'The simulated gas comparison is stable.';for(const part of d.pulses)part.visible=true;draw();}
        }else if(activeSpin()&&s.device){const d=s.device,elapsed=now-s.cycle;
            let speed=0,stopped=false;
            if(s.st==='spin'){const p=Math.min(1,elapsed/6600);speed=Math.min(1,p/.21,(1-p)/.26);stopped=p>=1;}
            else if(s.st==='air-spin'){speed=Math.min(1,elapsed/1400);if(elapsed>=4850){s.st='air-stop';s.note='Cutoff cue reached. Turn the regulator off.';draw();}}
            else if(s.st==='air-stop')speed=1;
            else {speed=Math.max(0,1-elapsed/2450);stopped=speed<=0;}
            s.angle+=speed*dt*15;d.rotor.rotation.y=s.angle;d.a.rotation.z=-speed*1.12;d.b.rotation.z=speed*1.12;
            if(isAir()){d.c.rotation.x=speed*1.12;d.d.rotation.x=-speed*1.12;d.needle.rotation.z=.95-(s.st==='air-coast'?speed*.61:speed)*2.30;
                for(const [ix,seg] of d.hose.entries())seg.visible=s.st!=='air-coast'&&(Math.floor(now/85)+ix)%9<5;}
            if(stopped){s.st='stopped';s.note='Rotor stopped. Lid unlocked.';d.rotor.rotation.y=0;d.fa.visible=d.fb.visible=true;draw();}}
        const portal=s.mode==='approach'||worker.position.z<1.35;s.front.visible=portal||s.mode==='inside'&&!s.route&&(isPTB()||isHydro());s.outside.visible=portal;s.door.visible=portal;
        fit();camera.updateMatrixWorld(true);placeTags(now);
        return true;
    }
    start.onclick=startLab;id('ofu-slab-exit').onclick=exitLab;id('ofu-slab-record').addEventListener('submit',record);
    id('ofu-slab-repeat').onclick=()=>{if(s.st==='done'||s.st==='report'){reset();id('btn-f').focus({preventScroll:true});}};
    window.addEventListener('keydown',e=>{if(s.mode==='deck')return;if(e.key==='Escape'&&!e.defaultPrevented){e.preventDefault();if(s.mark&&s.st==='read'){s.mark=null;draw();}else exitLab();}if(e.key.toLowerCase()==='c'&&!e.target.matches('input,textarea'))e.stopImmediatePropagation();},true);
    return {make,update,start:startLab,active:()=>s.mode!=='deck',canWalk:()=>s.mode!=='deck'&&!s.pending&&!s.mark&&!s.route,hit:o=>{for(let p=o;p;p=p.parent)if(p.userData.sampleLabEntrance)return true;return false;}};
}
