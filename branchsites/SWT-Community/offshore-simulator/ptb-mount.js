// Accommodation station 04, a generic conductivity-based salt-in-crude trainer.
// Mount inside the existing lab only. Inputs and readings are fictional; no sampling instructions.
function mountSampleLabPTB(env) {
  const { THREE, scene, loader, cube, text, bench, navy, metal, feature, ready, failed } = env;
  const station = new THREE.Group();
  station.name = '04 Salt in crude (PTB)';
  station.position.set(2.82, 0, 2.42);
  station.rotation.y = Math.PI / 2;
  scene.add(station);
  cube('Salt analyzer worktop', station, [0, .985, 0], [1.91, .08, 1.23], bench);
  cube('Fixed analyzer plinth', station, [0, .425, .105], [1.82, .85, .91], navy);
  cube('Analyzer cabinet pull', station, [0, .72, -.37], [.33, .047, .038], metal);
  cube('Analyzer splash guard', station, [0, 1.47, .58], [1.98, .97, .08], metal);
  const sign = text(station, '04  SALT IN CRUDE  /  PTB', [0, 2.14, .51], [1.75, .21], { major: true });
  sign.rotation.y = Math.PI;
  const stance = { x: 1.60, z: 2.42, facing: Math.PI / 2 };
  loader.load('offshore-lab-ptb.glb', ({ scene: dev }) => {
    dev.name = 'Salt in crude analyzer Blender model';
    dev.scale.setScalar(.322);
    dev.rotation.y = Math.PI;
    dev.position.set(0, 1.026, -.02);
    station.add(dev);
    const vessels = ['SampleVessel', 'Probe', 'Signal'];
    const d = { dev, ...Object.fromEntries(vessels.map(k => [k, dev.getObjectByName(k)])) };
    if (vessels.some(k => !d[k])) return failed('The salt analyzer model is incomplete.');
    dev.traverse(o => { o.layers.enable(13); if (o.material?.transparent) o.material.depthWrite = false; });
    const readout = text(dev, 'SALT / PTB', [-1.12, 1.43, 1.085], [1.42, .36]);
    readout.layers.enable(13);
    d.readout = readout;
    d.readoutModes = Object.fromEntries(['REF CHECK', 'REF OK', 'MEASURING', '18.4 PTB', 'SALT / PTB'].map(label => {
      const face = text(dev, label, [-1.12, 1.43, 1.085], [1.42, .36]);
      face.layers.enable(13);
      return [label, face];
    }));
    readout.visible = false;
    const display = label => { for (const [name, face] of Object.entries(d.readoutModes)) face.visible = name === label; };
    d.Signal.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.emissive?.setHex(0x24a999);o.material.emissiveIntensity=.7;}});
    const reset = () => {
      d.SampleVessel.position.set(2.35, -.33, .18);
      d.Probe.position.set(1.03, .20, 0);
      d.Signal.position.y = .97;
      d.Signal.visible = false;
      display('SALT / PTB');
    };
    feature('ptbRef', dev, [-1.51, .89, 1.085]);
    feature('ptbJar', d.SampleVessel, [0, .99, .41]);
    feature('ptbProbe', d.Probe, [0, 1.82, .075]);
    feature('ptbLift', d.Probe, [0, 1.82, .075]);
    feature('ptbRun', dev, [-.73, .89, 1.085]);
    feature('ptbRead', readout, [0, 0, .025]);
    reset();
    ready({ device: d, station, stance, reset, display });
  }, undefined, () => failed('The salt analyzer model could not load in this preview.'));
  return { station, stance };
}
