/* Offshore-only operator adapter for the existing Three.js deck scene. */
(function (THREE) {
    'use strict';
    const asset = 'offshore-operator-r03.glb';
    const scaleHeight = 1.78;
    const stanceSpeed = .36 / (1.2 * .58); // GLB model-space metres per second at 1x.
    function load(loader, ready, useLegacy) {
        let finished = false;
        const fallback = () => { if (!finished) { finished = true; useLegacy(); } };
        try {
            loader.load(asset, function (gltf) {
                if (finished) return;
                let built;
                try { built = prepare(gltf); }
                catch (err) { console.warn('Offshore operator could not be initialized:', err); fallback(); return; }
                finished = true;
                ready(built);
            }, undefined, fallback);
        } catch (err) { fallback(); }
    }
    function prepare(gltf) {
        const model = gltf.scene;
        const clips = gltf.animations || [];
        const idleClip = THREE.AnimationClip.findByName(clips, 'Idle');
        const walkClip = THREE.AnimationClip.findByName(clips, 'Walk');
        let skinnedMeshes = 0;
        model.traverse(o => { if (o.isSkinnedMesh) { skinnedMeshes++; o.frustumCulled = false; } });
        if (!skinnedMeshes || !idleClip || !walkClip) throw new Error('Missing operator rig or clips');
        const bounds = new THREE.Box3().setFromObject(model);
        const h = bounds.max.y - bounds.min.y;
        if (!Number.isFinite(h) || h <= .001) throw new Error('Invalid operator height');
        const scale = scaleHeight / h;
        model.scale.setScalar(scale);
        model.position.y -= bounds.min.y * scale;
        const mixer = new THREE.AnimationMixer(model);
        const idle = mixer.clipAction(idleClip);
        const walk = mixer.clipAction(walkClip);
        let active = idle, lastTime = null;
        idle.play();
        model.userData.operatorAsset = 'r03';
        function tick(now, velocity) {
            const dt = lastTime === null ? 0 : Math.min(.05, Math.max(0, (now - lastTime) / 1000));
            lastTime = now;
            const moving = Math.abs(velocity) > .03;
            const next = moving ? walk : idle;
            if (next !== active) {
                next.reset().setEffectiveWeight(1).play();
                if (moving && velocity < 0) next.time = walkClip.duration - .001;
                active.crossFadeTo(next, .16, false);
                active = next;
            }
            if (moving) {
                // Legacy deck travel is quicker than a human walk; cap the cycle rate.
                const rate = Math.min(2.15, Math.max(.35, Math.abs(velocity) / (stanceSpeed * scale)));
                walk.setEffectiveTimeScale(Math.sign(velocity) * rate);
            }
            mixer.update(dt);
        }
        return { model, tick };
    }
    window.OFUOffshoreOperatorR03 = { load };
})(window.THREE);
