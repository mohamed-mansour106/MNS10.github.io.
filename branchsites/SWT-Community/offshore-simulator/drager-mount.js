// Physical prop animation for two fictional pre-sealed detector cartridges.
function mountSampleLabDrager(env){
    const {THREE,scene,loader,cube,text,bench,navy,metal,feature,ready,failed}=env;
    const station=new THREE.Group();station.name='07 Dräger detector-tube trainer';station.position.set(2.42,0,8.85);scene.add(station);
    cube('Detector tube bench',station,[0,.98,0],[1.76,.08,1.16],bench);
    cube('Detector tube locker',station,[0,.435,.11],[1.68,.86,.86],navy);
    cube('Locker pull',station,[0,.72,-.34],[.31,.043,.043],metal);
    cube('Detector tube bench splash guard',station,[0,1.46,.515],[1.78,.88,.075],metal);
    const plaque=text(station,'07  DRÄGER TUBE TRAINER',[0,2.17,.47],[1.70,.22],{major:true});plaque.rotation.y=Math.PI;
    const stance={x:2.31,z:7.61,facing:0};
    loader.load('offshore-lab-drager.glb',({scene:dev})=>{
        const names=['TubeH2S','TubeCO2','BandH2S','BandCO2','CouplerH2S','CouplerCO2','PumpTop','PumpBellows'];
        const d=Object.fromEntries(names.map(k=>[k,dev.getObjectByName(k)]));
        if(names.some(k=>!d[k]))return failed('The detector tube model is incomplete.');
        const grip=d.PumpTop.children.find(o=>o.name.replace(/[^a-z]/gi,'')==='Squeezegrip')||d.PumpTop;
        dev.name='Detector tube trainer Blender model';dev.scale.setScalar(.356);dev.rotation.y=Math.PI;dev.position.set(0,1.02,-.07);station.add(dev);
        const rest={H2S:d.TubeH2S.position.clone(),CO2:d.TubeCO2.position.clone()};d.dev=dev;d.grip=grip;
        for(const [key,title] of [['H2S','H₂S · ppm'],['CO2','CO₂ · % vol']]){
            text(d['Tube'+key],title,[.17,.268,.16],[.94,.21],{bg:key==='H2S'?'#57352e':'#493155'});
            for(const type of ['Load','Read'])feature('tube'+type+key,d['Tube'+key],[.16,.01,.10]);
        }
        feature('tubePump',grip,[0,.09,.04]);
        const t0=d.PumpTop.position.y;
        function press(p){d.PumpTop.position.y=t0-.48*p;d.PumpBellows.scale.y=1-.48*p;d.PumpBellows.position.y=.275*.48*p;}
        function move(k,p){const t=d['Tube'+k],a=rest[k];t.position.set(a.x-.30*p,a.y+Math.sin(Math.PI*p)*.30,a.z+.018*p);d['Coupler'+k].visible=p>.97;}
        function stain(k,p){const b=d['Band'+k];b.visible=p>.015;b.scale.x=Math.max(.01,(k==='H2S'?1.12:1.29)*p);}
        const reset=()=>{press(0);for(const k of ['H2S','CO2']){move(k,0);stain(k,0);}};
        dev.traverse(o=>{o.layers.enable(13);if(o.material?.transparent)o.material.depthWrite=false;});reset();ready({device:d,station,stance,press,move,stain,reset});
    },undefined,()=>failed('The detector tube model could not load in this preview.'));
    return {station,stance};
}
