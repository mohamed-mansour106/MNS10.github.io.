// Generic hydrometer and sample cylinder. Data is fictional and observations are uncorrected.
function mountSampleLabHydrometer(env) {
  const { THREE, scene, loader, cube, text, bench, navy, metal, feature, ready, failed, mat, cyl, variant } = env;
  const water = variant === 'water';
  const suffix = water ? 'Water' : 'Oil';
  const station = new THREE.Group();
  station.name = water ? '06 Water SG and temperature' : '05 Oil API and temperature';
  station.position.set(water ? 2.92 : -2.72, 0, water ? 6.12 : 2.52);
  station.rotation.y = (water ? 1 : -1) * Math.PI / 2;
  scene.add(station);
  cube(`${suffix} hydrometer worktop`, station, [0, .985, 0], [1.92, .08, water ? 1.18 : 1.27], bench);
  cube(`${suffix} hydrometer plinth`, station, [0, .425, .105], [1.83, .85, .91], navy);
  cube('Cabinet pull', station, [0, .72, -.37], [.33, .047, .038], metal);
  cube('Hydrometer splash guard', station, [0, 1.45, .60], [1.94, .95, .08], metal);
  const sign = text(station, water ? '06  WATER SG AND TEMP' : '05  OIL API AND TEMP', [0, 2.26, .51], [1.76, .21], { major: true });
  sign.rotation.y = Math.PI;
  const stance = { x: water ? 1.64 : -1.57, z: water ? 6.12 : 2.52, facing: (water ? 1 : -1) * Math.PI / 2 };
  const read = water ? { value: 1.032, temp: 22, unit: 'SG', values: ['1.024','1.028','1.032','1.036','1.040'] } : { value: 32, temp: 24, unit: '°API', values: ['36','34','32','30','28'] };
  loader.load(water ? 'offshore-lab-water-hydrometer.glb' : 'offshore-lab-oil-hydrometer.glb', ({ scene: dev }) => {
    dev.name = `${suffix} hydrometer Blender model`;
    dev.scale.setScalar(.337); dev.rotation.y = Math.PI;dev.position.set(0, 1.025, -.006);station.add(dev);
    const nodes = ['SampleCylinder','SampleFill','Float','Thermometer'];
    const d = { dev, ...Object.fromEntries(nodes.map(k => [k, dev.getObjectByName(k)])) };
    if (nodes.some(k => !d[k])) return failed('The hydrometer model is incomplete.');
    dev.traverse(o => { o.layers.enable(13); if (o.material?.transparent) o.material.depthWrite = false; });
    const jar = new THREE.Group();jar.name = 'Prepared fictional sample bottle';dev.add(jar);d.jar = jar;
    const tint=mat(water?0x4fabc4:0x9a592e,.32,.14,.89);
    cyl('Sample bottle body',jar,[0,.30,0],.27,.58,tint);
    cyl('Sample bottle neck',jar,[0,.67,0],.11,.17,tint);
    cube('Sample bottle ID band',jar,[0,.315,.265],[.30,.16,.018],metal);
    const rest = { x: -2.04, y: .05, z: .36 };
    const screen = text(d.Thermometer, `${read.temp} °C`, [0,2.52,.123], [.24,.142]);d.screen = screen;
    const dash = text(d.Thermometer, '--', [0,2.52,.124], [.23,.138]);d.dash=dash;
    dev.traverse(o=>o.layers.enable(13));
    const reset = () => {
      jar.position.set(rest.x,rest.y,rest.z);jar.rotation.set(0,0,0);
      d.SampleFill.scale.y=.01;d.SampleFill.visible=false;
      d.Float.position.set(-1.16, .55, -.43);d.Float.rotation.z=-.19;
      d.Thermometer.position.set(1.15,.51,-.55);d.screen.visible=false;d.dash.visible=true;
    };
    feature('hydJar', jar, [0,.35,.20]);
    feature('hydFloat', d.Float, [0,2.01,.11]);
    feature('hydTemp', d.Thermometer, [0,2.50,.13]);
    feature('hydRead', d.Float, [0,1.87,.12]);
    feature('hydTempRead', d.Thermometer, [0,2.51,.13]);
    reset();ready({ device: d, station, stance, reset, read, rest });
  }, undefined, () => failed('The hydrometer model could not load in this preview.'));
  return { station, stance, read };
}
