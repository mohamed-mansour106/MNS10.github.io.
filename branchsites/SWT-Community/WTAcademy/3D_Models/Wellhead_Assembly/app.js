/* Wellhead & Christmas Tree - step-by-step assembly trainer
   Model: Sculta GLB (Y-up). 12 components, build and strip modes, 5-question self-test. */
(function () {
  'use strict';

  /* Where a finished self-test result would be posted. Left empty until the
     OFU quiz Apps Script endpoint and the dedicated address are confirmed. */
  var MAIL_ENDPOINT = '';

  var STAGES = [
    { id: 'casing-head', label: 'Casing head', match: /^(s0|b0|g3)/,
      manual: 'First flanged spool landed on the conductor casing. Carries the casing hanger bowl, gives access to the casing annulus through two side outlets, and provides the top flange the tubing head lands on.',
      sop: ['Clean the flange face and ring groove; fit a new ring gasket.',
            'Land the spool square and engage all studs by hand.',
            'Torque the studs in a star pattern in three passes.',
            'Pressure-test the connection before the next spool goes on.'],
      ar: 'الـcasing head هو أول قطعة على البئر.' },
    { id: 'tubing-head', label: 'Tubing head', match: /^(s1a|s1b|s1c|s1d|b1)/,
      manual: 'Lands on the casing head and carries the tubing hanger. Its side outlets give access to the tubing-casing annulus for pressure monitoring and bleed-off.',
      sop: ['Check the bowl and seal area are clean and undamaged.',
            'Fit a new gasket, land the spool, engage the studs by hand.',
            'Torque in a star pattern in three passes.',
            'Test the annulus outlet connections.'],
      ar: 'الـtubing head لازم ييجي بعد الـcasing head.' },
    { id: 'tubing-hanger', label: 'Tubing hanger', match: /^s1h/,
      manual: 'Sits in the bowl of the tubing head and suspends the tubing string. The seals between the hanger and the bowl are what keep the annulus separate from the tubing.',
      sop: ['Clean the bowl and the hanger seals; check the seal rings are new.',
            'Land the hanger slowly and confirm it seats in the bowl.',
            'Run the seal assembly and pressure-test the annulus.'],
      ar: 'الـtubing hanger بيتحط جوه الـtubing head، مش فوقه.' },
    { id: 'lower-master', label: 'Lower master valve', match: /^(s2|b2)/,
      manual: 'Isolates the well below the upper master. It stays open in normal production and is only closed to work on the upper master or the tree above it.',
      sop: ['Confirm the valve is fully open before make-up; a closed gate can trap pressure.',
            'New gasket, land square, hand-tighten the studs.',
            'Torque in a star pattern, then operate the valve through its full travel.'],
      ar: 'الـlower master بييجي بعد الـtubing head.' },
    { id: 'upper-master', label: 'Upper master valve', match: /^(s3|b3)/,
      manual: 'The primary barrier under the tree; the crew closes it first in an emergency. It sits directly under the flow tee.',
      sop: ['New gasket on the spool flange, land the valve square.',
            'Torque the studs in a star pattern in three passes.',
            'Function-test the valve and record the turns to close.'],
      ar: 'الـupper master بييجي فوق الـlower master.' },
    { id: 'flow-tee', label: 'Flow tee', match: /^(s4a|s4b|s4c|b4|g1)/,
      manual: 'Takes flow from the tubing and splits it to the two wings. The swab valve lands on its top flange and the pressure gauge reads line pressure.',
      sop: ['Make up the tee on the upper master with a new gasket.',
            'Torque the studs in a star pattern.',
            'Confirm both wing outlets are clear before the wings go on.'],
      ar: 'الـflow tee بييجي فوق الـupper master.' },
    { id: 'annulus-wing', label: 'Annulus wing valve', match: /^(s4e|s4i|s4j|s4k)/,
      manual: 'The wing valve on the annulus side. It gives a controlled way to bleed or monitor the annulus and isolates the wing outlet when it is not in use.',
      sop: ['New gasket, land the valve on its tee outlet, hand-tighten the studs.',
            'Torque in a star pattern.',
            'Operate the handwheel through its full travel before the outlet flange goes on.'],
      ar: 'الـwing valve بيركب على مخرج الـflow tee، مش على الأرض.' },
    { id: 'production-wing', label: 'Production wing valve', match: /^(s4d|s4f|s4g|s4h)/,
      manual: 'The wing valve on the production side; the choke goes downstream of it. Closing it isolates the production line from the tree.',
      sop: ['New gasket, land the valve, hand-tighten the studs.',
            'Torque in a star pattern.',
            'Function-test the handwheel and record the turns.'],
      ar: 'الـproduction wing valve بييجي بعد الـflow tee.' },
    { id: 'choke', label: 'Adjustable choke', match: /^(s4l|s4m|s4n|s4o)/,
      manual: 'Controls the flow rate downstream of the production wing valve. The stem position sets the restriction the well flows through.',
      sop: ['Make up the choke body on the wing outlet with a new gasket.',
            'Fit the bonnet and stem, and confirm the stem moves freely.',
            'Set the choke to its start position before the well is opened.'],
      ar: 'الـchoke بيركب على مخرج wing valve الإنتاج.' },
    { id: 'annulus-outlet', label: 'Annulus outlet flange', match: /^(s4p|g2)/,
      manual: 'Closes the annulus wing outlet when it is not in use. The gauge on it reads annulus pressure.',
      sop: ['New gasket, land the blind flange square.',
            'Torque the studs in a star pattern.',
            'Confirm the gauge reads zero before the masters are opened.'],
      ar: 'فلانجة مخرج الأنوليوس بتيجي بعد wing valve بتاعها.' },
    { id: 'swab-valve', label: 'Swab valve', match: /^(s5|b5)/,
      manual: 'The top valve on the tree, used for swabbing and for access to the tubing from above. It stays closed unless work is being done through it.',
      sop: ['New gasket on the tee top flange, land the valve square.',
            'Torque the studs in a star pattern.',
            'Function-test and confirm it holds before the adapter goes on.'],
      ar: 'الـswab valve بييجي فوق الـflow tee.' },
    { id: 'adapter-crown', label: 'Top adapter and crown valve', match: /^s6/,
      manual: 'The top connection of the tree: the adapter takes the crown valve, which is the last barrier and the tie-in point for whatever comes next.',
      sop: ['New gasket, land the adapter on the swab valve.',
            'Torque in a star pattern.',
            'Fit the crown valve and test the complete tree before handover.'],
      ar: 'الـadapter والـcrown هما آخر حاجة فوق.' }
  ];

  STAGES.forEach(function (s, i) { s.index = i; s.done = false; s.meshes = []; });

  var QUESTIONS = [
    { q: 'Which part lands first on the well?', a: ['Casing head', 'Tubing head', 'Flow tee'], correct: 0 },
    { q: 'Which part sits inside the tubing head?', a: ['Swab valve', 'Tubing hanger', 'Choke'], correct: 1 },
    { q: 'Which valve is the primary barrier under the tree?', a: ['Lower master valve', 'Upper master valve', 'Swab valve'], correct: 1 },
    { q: 'Which part carries the swab valve?', a: ['Flow tee', 'Production wing valve', 'Tubing head'], correct: 0 },
    { q: 'Which line carries the adjustable choke?', a: ['Annulus wing', 'Production wing', 'Crown valve'], correct: 1 }
  ];

  var canvas = document.getElementById('scene');
  var msgEl = document.getElementById('msg');
  var stepEl = document.getElementById('step');
  var trayEl = document.getElementById('tray');
  var fitBtn = document.getElementById('fit');
  var hintBtn = document.getElementById('hint');
  var modeBtn = document.getElementById('mode');
  var langBtn = document.getElementById('lang');
  var infoEl = document.getElementById('info');
  var infoTitle = document.getElementById('info-title');
  var infoManual = document.getElementById('info-manual');
  var infoSop = document.getElementById('info-sop');
  var testEl = document.getElementById('test');
  var testBody = document.getElementById('test-body');
  var testSubmit = document.getElementById('test-submit');
  var testResult = document.getElementById('test-result');

  var renderer, scene, camera, controls, raycaster, pointer;
  var state = { next: 0, active: null, busy: false, mode: 'build', lang: 'en', finished: false };
  var tweens = [];
  var GHOST_LIFT = 0.62;

  function t(en, ar) { return state.lang === 'ar' ? ar : en; }

  function init() {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
    else if ('outputEncoding' in renderer) renderer.outputEncoding = THREE.sRGBEncoding;

    scene = new THREE.Scene();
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

    scene.add(new THREE.HemisphereLight(0xdfe9ff, 0x1a2233, 0.75));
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

    var ground = new THREE.Mesh(new THREE.CircleGeometry(6, 64), new THREE.ShadowMaterial({ opacity: 0.35 }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.001;
    ground.receiveShadow = true;
    scene.add(ground);

    var guide = new THREE.Group();
    var ring = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.006, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0x3f6ea8, transparent: true, opacity: 0.55 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.003;
    guide.add(ring);
    var axis = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 2.5, 8),
      new THREE.MeshBasicMaterial({ color: 0x2c4c72, transparent: true, opacity: 0.45 }));
    axis.position.y = 1.25;
    guide.add(axis);
    scene.add(guide);
    window.__guide = guide;

    raycaster = new THREE.Raycaster();
    pointer = new THREE.Vector2();

    loadModel();
    bindUI();
    resize();
    window.addEventListener('resize', resize);
    animate();
  }

  function loadModel() {
    new THREE.GLTFLoader().load('tree.glb', function (gltf) {
      var root = gltf.scene;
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
        if (!st) { m.visible = false; return; }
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
          });
        }
        m.castShadow = true;
        m.receiveShadow = true;
        m.userData.stage = st;
        st.group.add(m);
        st.meshes.push(m);
        st.group.visible = false;
      });

      var empty = STAGES.filter(function (s) { return s.meshes.length === 0; });
      if (empty.length) console.warn('stages with no geometry:', empty.map(function (s) { return s.id; }));

      window.__pilot = { scene: scene, camera: camera, renderer: renderer, stages: STAGES, controls: controls, state: state };
      frameModel();
      buildTray();
      setStep(0);
      say(t('Pick a part from the tray to begin.', 'اختار قطعة من الشريط تحت عشان نبدأ.'), '');
    }, undefined, function (err) {
      console.error('GLB load failed', err);
      say('The model did not load.', 'bad');
    });
  }

  function refitCamera(smooth, pad) {
    pad = pad || 1.25;
    var box = new THREE.Box3();
    var any = false;
    STAGES.forEach(function (st) { if (st.group.visible) { box.expandByObject(st.group); any = true; } });
    if (!any) return;
    var size = box.getSize(new THREE.Vector3());
    var center = box.getCenter(new THREE.Vector3());
    var vFov = camera.fov * Math.PI / 180;
    var hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
    var distV = (size.y / 2) / Math.tan(vFov / 2);
    var distH = (Math.max(size.x, size.z) / 2) / Math.tan(hFov / 2);
    var dist = Math.max(distV, distH, 1.6) * pad;
    var dir = new THREE.Vector3(0.62, 0.40, 0.86).normalize();
    var targetPos = center.clone().addScaledVector(dir, dist);
    var targetLook = center.clone();
    if (!smooth) {
      camera.position.copy(targetPos);
      controls.target.copy(targetLook);
      controls.update();
      return;
    }
    var fromPos = camera.position.clone();
    var fromLook = controls.target.clone();
    var t0 = performance.now();
    var dur = 650;
    function step() {
      var k = Math.min(1, (performance.now() - t0) / dur);
      var e = k < 0.5 ? 2 * k * k : -1 + (4 - 2 * k) * k;
      camera.position.lerpVectors(fromPos, targetPos, e);
      controls.target.lerpVectors(fromLook, targetLook, e);
      if (k < 1) requestAnimationFrame(step);
    }
    step();
  }

  function frameModel() {
    var box = new THREE.Box3();
    STAGES.forEach(function (st) { box.expandByObject(st.group); });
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

  function shuffled(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function buildTray() {
    trayEl.innerHTML = '';
    shuffled(STAGES).forEach(function (st) {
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
    if (state.mode === 'strip') { stripPart(st); return; }
    if (st.done) { openInfo(st); return; }
    clearActive();
    state.active = st;
    st.group.visible = true;
    st.group.position.y = GHOST_LIFT;
    st.meshes.forEach(function (m) { m.castShadow = false; });
    setHighlight(st, true);
    st.button.classList.add('active');
    fitBtn.hidden = false;
    refitCamera(true, 1.75);
    say(t('Now fit the ' + st.label.toLowerCase() + ' onto the stack.',
          'دلوقتي ركّب ' + st.label + ' على البرج.'), '');
  }

  function clearActive() {
    if (!state.active) return;
    var st = state.active;
    setHighlight(st, false);
    if (!st.done) { st.group.position.y = 0; st.group.visible = false; }
    if (st.button) st.button.classList.remove('active');
    state.active = null;
    fitBtn.hidden = true;
  }

  function setHighlight(st, on) {
    st.meshes.forEach(function (m) {
      if (!m.material) return;
      if (!m.userData.baseEmissive) {
        m.userData.baseEmissive = m.material.emissive ? m.material.emissive.clone() : null;
      }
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
      say(t('Not yet: the ' + need.label.toLowerCase() + ' goes on first.',
            'لسه: ' + need.ar), 'bad');
      return;
    }
    state.busy = true;
    fitBtn.hidden = true;
    setHighlight(st, false);
    st.meshes.forEach(function (m) { m.castShadow = true; });
    st.button.classList.remove('active');
    tween(st.group.position, 'y', st.group.position.y, 0, 0.55, function () {
      st.done = true;
      st.button.classList.add('done');
      state.active = null;
      state.next++;
      state.busy = false;
      setStep(state.next);
      refitCamera(true);
      if (state.next === STAGES.length) {
        state.finished = true;
        say(t('Tree assembled. All twelve parts are made up in order.',
              'تمام، البرج اتجمع كامل بالترتيب.'), 'good');
        openTest();
      } else {
        say(t('Fitted: ' + st.label + '. Next part, please.',
              'اتركّب: ' + st.label + '.'), 'good');
      }
    });
  }

  function stripPart(st) {
    if (state.busy || state.mode !== 'strip') return;
    var top = STAGES[state.next - 1];
    if (!top) { say(t('Nothing left to remove.', 'مفيش حاجة تتشال.'), ''); return; }
    if (st !== top) {
      shake(st);
      say(t('Not yet: remove the ' + top.label.toLowerCase() + ' first.',
            'لسه: فكّ ' + top.ar), 'bad');
      return;
    }
    state.busy = true;
    tween(st.group.position, 'y', 0, GHOST_LIFT, 0.5, function () {
      st.group.visible = false;
      st.done = false;
      if (st.button) st.button.classList.remove('done');
      state.next--;
      state.busy = false;
      setStep(state.next);
      refitCamera(true);
      say(t('Removed: ' + st.label + '.', 'اتفكّت: ' + st.label + '.'), 'good');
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
    stepEl.textContent = Math.max(0, Math.min(n, STAGES.length)) + ' of ' + STAGES.length +
      (state.mode === 'strip' ? ' left' : ' fitted');
  }

  function say(text, tone) {
    msgEl.textContent = text;
    msgEl.className = 'msg show' + (tone ? ' ' + tone : '');
    clearTimeout(say._t);
    say._t = setTimeout(function () { msgEl.className = 'msg'; }, 4000);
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

  function openTest() {
    testEl.hidden = false;
    testBody.innerHTML = '';
    testResult.textContent = '';
    QUESTIONS.forEach(function (q, qi) {
      var wrap = document.createElement('div');
      wrap.className = 'q';
      var h = document.createElement('p');
      h.className = 'q-title';
      h.textContent = (qi + 1) + '. ' + q.q;
      wrap.appendChild(h);
      q.a.forEach(function (opt, oi) {
        var lab = document.createElement('label');
        lab.className = 'opt';
        var input = document.createElement('input');
        input.type = 'radio';
        input.name = 'q' + qi;
        input.value = String(oi);
        lab.appendChild(input);
        lab.appendChild(document.createTextNode(' ' + opt));
        wrap.appendChild(lab);
      });
      testBody.appendChild(wrap);
    });
  }

  function scoreTest() {
    var score = 0;
    var missing = 0;
    QUESTIONS.forEach(function (q, qi) {
      var sel = testBody.querySelector('input[name="q' + qi + '"]:checked');
      if (!sel) { missing++; return; }
      if (Number(sel.value) === q.correct) score++;
    });
    if (missing) {
      testResult.textContent = 'Answer all five questions (' + missing + ' left).';
      return;
    }
    testResult.textContent = 'Score: ' + score + ' / ' + QUESTIONS.length;
    var btn = document.getElementById('test-mail');
    btn.hidden = false;
    btn.disabled = !MAIL_ENDPOINT;
    btn.title = MAIL_ENDPOINT ? '' : 'Email route not connected yet';
    btn.onclick = function () {
      if (!MAIL_ENDPOINT) return;
      try {
        fetch(MAIL_ENDPOINT, {
          method: 'POST', mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ name: '', course: 'Wellhead and Christmas Tree - Assembly Trainer', score: score, total: QUESTIONS.length })
        });
        testResult.textContent = 'Score: ' + score + ' / ' + QUESTIONS.length + ' - sent.';
      } catch (e) { testResult.textContent = 'Could not send the result.'; }
    };
  }

  function setMode(mode) {
    state.mode = mode;
    reset(true);
    modeBtn.textContent = mode === 'build' ? 'Assemble' : 'Disassemble';
    say(mode === 'build'
      ? t('Assemble mode: fit the parts from the bottom up.', 'وضع التركيب: ركّب من تحت لفوق.')
      : t('Disassemble mode: tap the top part to remove it, in reverse order.', 'وضع الفك: دوس على القطعة اللي فوق عشان تفكها.'), '');
  }

  function reset(keepMode) {
    tweens.length = 0;
    STAGES.forEach(function (st) {
      st.done = false;
      st.group.position.set(0, 0, 0);
      setHighlight(st, false);
      if (st.button) st.button.classList.remove('done', 'active', 'pulse');
    });
    state.active = null;
    state.busy = false;
    state.finished = false;
    fitBtn.hidden = true;
    infoEl.hidden = true;
    testEl.hidden = true;
    if (window.__guide) window.__guide.visible = true;
    if (state.mode === 'build') {
      state.next = 0;
      STAGES.forEach(function (st) { st.group.visible = false; });
      buildTray();
      setStep(0);
      if (!keepMode) say(t('Reset. Start at the bottom again.', 'من الأول تاني.'), '');
    } else {
      state.next = STAGES.length;
      STAGES.forEach(function (st) { st.group.visible = true; st.done = true; if (st.button) st.button.classList.add('done'); });
      if (window.__guide) window.__guide.visible = false;
      setStep(state.next);
    }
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
      if (k >= 1) { tweens.splice(i, 1); if (tw.done) tw.done(); }
    }
    controls.update();
    renderer.render(scene, camera);
  }

  function bindUI() {
    fitBtn.addEventListener('click', fitActive);
    document.getElementById('info-close').addEventListener('click', function () { infoEl.hidden = true; });
    document.getElementById('reset').addEventListener('click', function () { reset(false); });
    document.getElementById('test-close').addEventListener('click', function () { testEl.hidden = true; });
    testSubmit.addEventListener('click', scoreTest);
    modeBtn.addEventListener('click', function () { setMode(state.mode === 'build' ? 'strip' : 'build'); });
    langBtn.addEventListener('click', function () {
      state.lang = state.lang === 'en' ? 'ar' : 'en';
      langBtn.textContent = state.lang === 'en' ? 'EN' : 'ع';
    });
    hintBtn.addEventListener('click', function () {
      if (state.mode === 'strip') {
        var top = STAGES[state.next - 1];
        if (top) say(t('Take off the ' + top.label.toLowerCase() + '.', 'فكّ ' + top.ar), '');
        return;
      }
      var st = STAGES[state.next];
      if (!st) { say(t('Every part is fitted.', 'كل القطع مركبة.'), 'good'); return; }
      if (st.button) {
        st.button.classList.remove('pulse');
        void st.button.offsetWidth;
        st.button.classList.add('pulse');
      }
      say(t('Look at the bottom of the stack first.', 'بص على قاعدة البرج الأول.'), '');
    });

    canvas.addEventListener('pointerdown', function (ev) {
      var r = canvas.getBoundingClientRect();
      pointer.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      var hits = raycaster.intersectObjects(scene.children, true);
      for (var i = 0; i < hits.length; i++) {
        var st = hits[i].object.userData.stage;
        if (!st) continue;
        if (state.mode === 'strip') { stripPart(st); return; }
        if (st === state.active) { fitActive(); }
        else if (st.done) { openInfo(st); }
        else { pickPart(st); }
        return;
      }
    });
  }

  init();
})();
