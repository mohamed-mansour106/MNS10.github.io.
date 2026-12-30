/* Wellhead & Christmas Tree - step-by-step assembly trainer (pilot)
   Model: Sculta GLB (Z-up). Stages 1-5 only; stages 6-7 hidden in this pilot. */
(function () {
  'use strict';

  var STAGES = [
    { id: 'casing', label: 'Casing head', match: /^(s0|b0|g3)/,
      manual: 'First flanged spool landed on the conductor casing. It carries the casing hanger bowl, gives access to the casing annulus through its two side outlets, and provides the top flange the tubing head lands on.',
      sop: ['Clean the top flange face and ring groove; fit a new ring gasket.',
            'Land the spool square and engage all studs by hand.',
            'Torque the studs in a star pattern in three passes.',
            'Pressure-test the connection before the next spool goes on.'] },
    { id: 'tubing', label: 'Tubing head', match: /^(s1|b1)/,
      manual: 'Lands on the casing head and carries the tubing hanger. Its side outlets give access to the tubing-casing annulus for pressure monitoring and bleed-off.',
      sop: ['Check the bowl and seal area are clean and undamaged.',
            'Fit a new gasket, land the spool, engage the studs by hand.',
            'Torque in a star pattern in three passes.',
            'Test the annulus outlet connections before picking up the tree.'] },
    { id: 'lower-master', label: 'Lower master valve', match: /^(s2|b2)/,
      manual: 'The lower master isolates the well below the upper master. It stays open in normal production and is only closed to work on the upper master or the tree above it.',
      sop: ['Confirm the valve is fully open before make-up; a closed gate can trap pressure.',
            'New gasket, land square, hand-tighten the studs.',
            'Torque in a star pattern, then operate the valve once through its full travel.'] },
    { id: 'upper-master', label: 'Upper master valve', match: /^(s3|b3)/,
      manual: 'The upper master is the primary barrier under the tree; the crew closes it first in an emergency. It sits directly under the flow tee.',
      sop: ['New gasket on the spool flange, land the valve square.',
            'Torque the studs in a star pattern in three passes.',
            'Function-test the valve and record the turns to close.'] },
    { id: 'tee', label: 'Flow tee and wings', match: /^(s4|b4|g1|g2)/,
      manual: 'Takes flow from the tubing and splits it to the two wings; the swab valve lands on its top flange. The production wing carries the choke that controls the flow rate.',
      sop: ['Make up the tee on the upper master with a new gasket and torque in a star pattern.',
            'Fit the wing valves, then the choke on the production wing.',
            'Test each wing connection before the masters are opened.'] }
  ];

  STAGES.forEach(function (s, i) { s.index = i; s.done = false; s.meshes = []; });

  var canvas = document.getElementById('scene');
  var msgEl = document.getElementById('msg');
  var stepEl = document.getElementById('step');
  var trayEl = document.getElementById('tray');
  var fitBtn = document.getElementById('fit');
  var hintBtn = document.getElementById('hint');
  var infoEl = document.getElementById('info');
  var infoTitle = document.getElementById('info-title');
  var infoManual = document.getElementById('info-manual');
  var infoSop = document.getElementById('info-sop');

  var renderer, scene, camera, controls, raycaster, pointer;
  var state = { next: 0, active: null, busy: false };
  var tweens = [];
  var GHOST_LIFT = 0.95;

  function init() {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
    else if ('outputEncoding' in renderer) renderer.outputEncoding = THREE.sRGBEncoding;

    scene = new THREE.Scene();
    /* no env map: keeps the frame cheap on phones */
    camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(2.6, 2.2, 3.4);

    controls = new THREE.OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 2.2;
    controls.maxDistance = 9;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.target.set(0, 1.1, 0);

    var hemi = new THREE.HemisphereLight(0xdfe9ff, 0x1a2233, 0.75);
    scene.add(hemi);
    var key = new THREE.DirectionalLight(0xffffff, 1.55);
    key.position.set(4.5, 7.5, 5.0);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1; key.shadow.camera.far = 20;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3;
    key.shadow.camera.top = 4; key.shadow.camera.bottom = -1;
    scene.add(key);
    var fill = new THREE.DirectionalLight(0x9dc4ff, 0.55);
    fill.position.set(-5, 3.5, -4);
    scene.add(fill);
    var rim = new THREE.DirectionalLight(0x8fb8ff, 0.55);
    rim.position.set(-2.5, 3.0, -5.0);
    scene.add(rim);

    var ground = new THREE.Mesh(
      new THREE.CircleGeometry(6, 64),
      new THREE.ShadowMaterial({ opacity: 0.35 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.001;
    ground.receiveShadow = true;
    scene.add(ground);

    var guide = new THREE.Group();
    window.__guide = guide;
    var ringMat = new THREE.MeshBasicMaterial({ color: 0x3f6ea8, transparent: true, opacity: 0.55 });
    var ring = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.006, 8, 64), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.003;
    guide.add(ring);
    var axis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.004, 0.004, 2.5, 8),
      new THREE.MeshBasicMaterial({ color: 0x2c4c72, transparent: true, opacity: 0.45 })
    );
    axis.position.y = 1.25;
    guide.add(axis);
    scene.add(guide);

    raycaster = new THREE.Raycaster();
    pointer = new THREE.Vector2();

    loadModel();
    buildTray();
    bindUI();
    resize();
    window.addEventListener('resize', resize);
    animate();
  }

  function loadModel() {
    var loader = new THREE.GLTFLoader();
    loader.load('tree.glb', function (gltf) {
      var root = gltf.scene;
      /* the GLB is already Y-up (sculta_yup: true) */
      root.updateMatrixWorld(true);

      var meshes = [];
      root.traverse(function (o) { if (o.isMesh) meshes.push(o); });

      STAGES.forEach(function (st) {
        st.group = new THREE.Group();
        st.group.name = 'stage-' + st.id;
        scene.add(st.group);
      });

      meshes.forEach(function (m) {
        var st = null;
        for (var i = 0; i < STAGES.length; i++) {
          if (STAGES[i].match.test(m.name)) { st = STAGES[i]; break; }
        }
        if (!st) { m.visible = false; return; }   /* stages 6-7 are not in the pilot */
        m.updateMatrixWorld(true);
        var world = m.matrixWorld.clone();
        if (m.parent) m.parent.remove(m);
        m.matrix.copy(world);
        m.matrix.decompose(m.position, m.quaternion, m.scale);
        if (m.material) {
          var mats = Array.isArray(m.material) ? m.material : [m.material];
          mats.forEach(function (mm) {
            if (mm.metalness !== undefined) mm.metalness = Math.min(mm.metalness, 0.60);
            if (mm.roughness !== undefined) mm.roughness = Math.max(mm.roughness, 0.36);
            mm.envMapIntensity = 1;
          });
        }
        m.castShadow = true;
        m.receiveShadow = true;
        m.userData.stage = st;
        st.group.add(m);
        st.meshes.push(m);
        st.group.visible = false;
      });

      var missing = STAGES.filter(function (s) { return s.meshes.length === 0; });
      if (missing.length) console.warn('stages with no geometry:', missing.map(function (s) { return s.id; }));

      console.log('pilot loaded: meshes per stage', STAGES.map(function(s){return s.id+':'+s.meshes.length;}).join(', '));
      window.__pilot = { scene: scene, camera: camera, renderer: renderer, stages: STAGES, controls: controls, state: state };
      frameModel();
      setStep(0);
      say('Pick a part from the tray to begin.', '');
    }, function (ev) { if (ev && ev.total) console.log('progress', ev.loaded + '/' + ev.total); }, function (err) {
      console.error('GLB load failed', err);
      say('The model did not load.', 'bad');
    });
  }

  function frameModel() {
    var box = new THREE.Box3();
    STAGES.forEach(function (st) {
      box.expandByObject(st.group);
    });
    var size = box.getSize(new THREE.Vector3());
    var center = box.getCenter(new THREE.Vector3());
    var vFov = camera.fov * Math.PI / 180;
    var hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
    var distV = (size.y / 2) / Math.tan(vFov / 2);
    var distH = (Math.max(size.x, size.z) / 2) / Math.tan(hFov / 2);
    var dist = Math.max(distV, distH) * 1.18;
    var dir = new THREE.Vector3(0.62, 0.40, 0.86).normalize();
    controls.target.set(center.x, center.y, center.z);
    camera.position.copy(center).addScaledVector(dir, dist);
    camera.near = dist / 50;
    camera.far = dist * 12;
    camera.updateProjectionMatrix();
    controls.update();
  }

  function buildTray() {
    trayEl.innerHTML = '';
    STAGES.forEach(function (st) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = st.label;
      b.dataset.id = st.id;
      b.addEventListener('click', function () { pickPart(st); });
      st.button = b;
      trayEl.appendChild(b);
    });
  }

  function pickPart(st) {
    if (state.busy) return;
    if (st.done) { openInfo(st); return; }
    clearActive();
    state.active = st;
    st.group.visible = true;
    st.group.position.y = GHOST_LIFT;
    st.meshes.forEach(function (m) { m.castShadow = false; });
    setHighlight(st, true);
    st.button.classList.add('active');
    fitBtn.hidden = false;
    say('Now fit the ' + st.label.toLowerCase() + ' onto the stack.', '');
  }

  function clearActive() {
    if (!state.active) return;
    var st = state.active;
    setHighlight(st, false);
    if (!st.done) { st.group.position.y = 0; }
    if (st.button) st.button.classList.remove('active');
    state.active = null;
    fitBtn.hidden = true;
  }

  function setHighlight(st, on) {
    st.meshes.forEach(function (m) {
      if (!m.userData.baseEmissive) {
        m.userData.baseEmissive = m.material.emissive ? m.material.emissive.clone() : null;
      }
      if (!m.material) return;
      if (on) {
        if (!m.material.__cloned) { m.material = m.material.clone(); m.material.__cloned = true; }
        if (m.material.emissive) m.material.emissive.setHex(0x224a7a);
        m.material.transparent = true;
        m.material.opacity = 0.78;
      } else {
        if (m.material.emissive && m.userData.baseEmissive) m.material.emissive.copy(m.userData.baseEmissive);
        m.material.transparent = false;
        m.material.opacity = 1;
      }
    });
  }

  function fitActive() {
    var st = state.active;
    if (!st || state.busy) return;
    if (st.index !== state.next) {
      var need = STAGES[state.next];
      shake(st);
      say('Not yet: the ' + need.label.toLowerCase() + ' goes on first.', 'bad');
      return;
    }
    state.busy = true;
    fitBtn.hidden = true;
    setHighlight(st, false);
    st.meshes.forEach(function (m) { m.castShadow = true; });
    st.button.classList.remove('active');
    if (window.__guide) window.__guide.visible = false;
    tween(st.group.position, 'y', st.group.position.y, 0, 0.55, function () {
      st.done = true;
      st.button.classList.add('done');
      state.active = null;
      state.next++;
      state.busy = false;
      setStep(state.next);
      if (state.next === STAGES.length) {
        say('Tree assembled. All five stages are made up in order.', 'good');
      } else {
        say('Fitted: ' + st.label + '. Next part, please.', 'good');
      }
    });
  }

  function shake(st) {
    var base = st.group.position.x;
    var t0 = performance.now();
    var dur = 420;
    function step() {
      var k = (performance.now() - t0) / dur;
      if (k >= 1) { st.group.position.x = base; return; }
      st.group.position.x = base + Math.sin(k * Math.PI * 6) * 0.06 * (1 - k);
      requestAnimationFrame(step);
    }
    step();
  }

  function setStep(n) {
    stepEl.textContent = Math.min(n, STAGES.length) + ' of ' + STAGES.length + ' fitted';
  }

  function say(text, tone) {
    msgEl.textContent = text;
    msgEl.className = 'msg show' + (tone ? ' ' + tone : '');
    clearTimeout(say._t);
    say._t = setTimeout(function () { msgEl.className = 'msg'; }, 3600);
  }

  function openInfo(st) {
    infoTitle.textContent = st.label;
    infoManual.textContent = st.manual;
    infoSop.innerHTML = '';
    st.sop.forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      infoSop.appendChild(li);
    });
    infoEl.hidden = false;
  }

  function bindUI() {
    fitBtn.addEventListener('click', fitActive);
    document.getElementById('info-close').addEventListener('click', function () { infoEl.hidden = true; });
    document.getElementById('reset').addEventListener('click', reset);
    hintBtn.addEventListener('click', function () {
      var st = STAGES[state.next];
      if (!st) { say('Every part is fitted.', 'good'); return; }
      st.button.classList.remove('pulse');
      void st.button.offsetWidth;
      st.button.classList.add('pulse');
      say('Look at the bottom of the stack first.', '');
    });

    canvas.addEventListener('pointerdown', function (ev) {
      var r = canvas.getBoundingClientRect();
      pointer.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      var hits = raycaster.intersectObjects(scene.children, true);
      for (var i = 0; i < hits.length; i++) {
        var st = hits[i].object.userData.stage;
        if (st) {
          if (st === state.active) { fitActive(); }
          else if (st.done) { openInfo(st); }
          else { pickPart(st); }
          return;
        }
      }
    });
  }

  function reset() {
    tweens.length = 0;
    STAGES.forEach(function (st) {
      st.done = false;
      st.group.position.set(0, 0, 0);
      st.group.visible = false;
      st.button.classList.remove('done', 'active', 'pulse');
      setHighlight(st, false);
    });
    state.next = 0; state.active = null; state.busy = false;
    if (window.__guide) window.__guide.visible = true;
    fitBtn.hidden = true;
    infoEl.hidden = true;
    setStep(0);
    say('Reset. Start at the bottom again.', '');
  }

  function tween(obj, key, from, to, dur, done) {
    tweens.push({ obj: obj, key: key, from: from, to: to, dur: dur, t: 0, done: done });
  }

  function resize() {
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  var lastT = 0;
  function animate() {
    requestAnimationFrame(animate);
    var now = performance.now();
    var dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0.016;
    lastT = now;
    for (var i = tweens.length - 1; i >= 0; i--) {
      var tw = tweens[i];
      tw.t += dt / tw.dur;
      var k = Math.min(1, tw.t);
      var e = k < 0.5 ? 2 * k * k : -1 + (4 - 2 * k) * k;
      tw.obj[tw.key] = tw.from + (tw.to - tw.from) * e;
      if (k >= 1) {
        tweens.splice(i, 1);
        if (tw.done) tw.done();
      }
    }
    controls.update();
    renderer.render(scene, camera);
  }

  init();
})();
