/* Use the same cited-search behavior and source index as the Academy home page. */
if (!document.getElementById('oa-search-launch') && typeof HTMLDialogElement.prototype.showModal === 'function') {
  const css=document.createElement('link'); css.rel='stylesheet';
  css.href=new URL('academy-search.css?v=1',import.meta.url);
  const styled=new Promise(resolve=>{css.onload=()=>resolve(true);css.onerror=()=>resolve(false);});
  document.head.append(css);
  if (await styled && !document.getElementById('oa-search-launch')) {
    const style=document.createElement('style');
    style.textContent="/* Keep the chat launcher above the OFU position badge (12px bottom, up to 45px high). */\n  #oa-search-launch:not([hidden]) {\n    position:fixed; left:max(6px, env(safe-area-inset-left, 0px));\n    bottom:calc(68px + env(safe-area-inset-bottom, 0px)); z-index:901;\n    display:grid; place-items:center; width:52px; height:52px;\n    min-height:0; max-width:none; box-sizing:border-box;\n    margin:0; padding:0; border-radius:50%; text-align:center;\n  }\n  #oa-search-launch svg { display:block; flex:none; }\n  #oa-search-launch:focus-visible { outline:3px solid #91ffe7; outline-offset:3px; }\n  @media print { #oa-search-launch { display:none !important; } }";
    document.head.append(style);
    const elements=document.createElement('template');
    elements.innerHTML="<button aria-controls=\"oa-search-dialog\" aria-haspopup=\"dialog\" aria-label=\"Ask the Academy / اسأل الأكاديمية\" class=\"oa-search-launch\" data-index-revision=\"ea420f5d466f19f8b957f8bdce8a17cb2790564a\" hidden=\"\" id=\"oa-search-launch\" title=\"Ask the Academy / اسأل الأكاديمية\" type=\"button\">\n<svg aria-hidden=\"true\" fill=\"none\" height=\"27\" viewbox=\"0 0 24 24\" width=\"27\"><path d=\"M20.5 11.3a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.2-.6l-4.8 1.3 1.3-4.5a8.5 8.5 0 1 1 15.2-4.7Z\" stroke=\"currentColor\" stroke-width=\"1.8\"></path><path d=\"M8 11.6h.1m3.9 0h.1m3.9 0h.1\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"2.2\"></path></svg>\n</button>\n<dialog aria-labelledby=\"oa-search-title\" class=\"oa-search-dialog\" id=\"oa-search-dialog\">\n<div class=\"oa-search-inner\">\n<header class=\"oa-search-header\"><div><h2 id=\"oa-search-title\">Ask the Academy</h2><p>Search public lessons and resources · <span lang=\"ar\">بحث بالمصادر</span></p></div><button aria-label=\"Close Academy search\" class=\"oa-search-close\" type=\"button\">×</button></header>\n<div aria-label=\"Search conversation\" aria-live=\"polite\" class=\"oa-search-log\" role=\"log\"><div class=\"oa-search-answer\">Ask about a lesson in English or Arabic. Results include links to the original sources.</div></div>\n<div aria-label=\"Example questions\" class=\"oa-search-suggestions\"><button type=\"button\">Pressure transmitter</button><button dir=\"rtl\" lang=\"ar\" type=\"button\">ما وظيفة حساس الضغط؟</button></div>\n<form autocomplete=\"off\" class=\"oa-search-form\"><label class=\"oa-search-sr\" for=\"oa-search-input\">Your search question</label><input dir=\"auto\" id=\"oa-search-input\" inputmode=\"search\" maxlength=\"200\" placeholder=\"Ask a question…\" spellcheck=\"false\" type=\"search\"/><button type=\"submit\">Search</button></form>\n<p class=\"oa-search-caption\" role=\"status\">Search runs on this device. Questions aren't sent or saved.</p>\n</div>\n</dialog>";
    document.body.append(elements.content);
    await import('./academy-search.js?v=1');
  }
}

/* Keep the launcher usable in the interactive simulator frame without covering its controls. */
const simPath = location.pathname.replace(/^\/MNS10\.github\.io\.\//, '/');
const simKind = /^\/branchsites\/SWT-Community\/simulator\/(?:index\.html)?$/.test(simPath) ? 'land'
  : /^\/branchsites\/SWT-Community\/offshore-simulator\/(?:index\.html)?$/.test(simPath) ? 'offshore'
  : simPath === '/branchsites/SWT-Community/daq.html' ? 'daq' : '';
if (simKind) {
  const trigger = document.getElementById('oa-search-launch');
  if (trigger && !trigger.hidden) {
    const blockers = simKind === 'land' ? '#dashboard,#cam-overlay,#separator-panel,#separator-hud,#ofuBadge'
      : simKind === 'offshore' ? '#operator-movement,#walk-interaction,#arrival-rigup,#rigup-legend,#compact-nav .nav-inner,#daq-inside,#daq-dock,#ofu-choke-assembly-screen header,#separator-panel,#separator-hud,#ofuBadge'
      : '.tabs,.pg.on button,.pg.on input,.pg.on select,.pg.on a';
    const controls = [...document.querySelectorAll(blockers)];
    const visible = el => el.getClientRects().length !== 0 && !el.closest('[hidden]') && getComputedStyle(el).visibility === 'visible';
    let frame = 0;
    trigger.style.zIndex = '100110';
    const draw = () => {
      frame = 0;
      const body = document.body;
      const rect = trigger.getBoundingClientRect();
      const height = document.documentElement.clientHeight;
      const horizontal = {left: rect.left-5, right: rect.right+5};
      const launchCss = getComputedStyle(trigger);
      const baseline = 68 + (Number.parseFloat(launchCss.getPropertyValue('--oa-sim-safe-bottom')) || 0);
      const candidates = [...new Set([...controls, ...document.querySelectorAll(blockers)])];
      const spans = candidates.filter(visible).map(el => el.getBoundingClientRect())
        .filter(r => r.width && r.height && r.right > horizontal.left && r.left < horizontal.right)
        .map(r => [r.top-6,r.bottom+6]);
      const y0 = height - baseline - 52;
      const options = [y0,...spans.map(([top])=>top-52)].filter(y=>y>=6 && y<=y0).sort((a,b)=>b-a);
      const minimum = Math.min(y0, Math.max(6, Math.round(height*.31)));
      let y = options.find(top=>spans.every(([a,b])=>top+52<=a || top>=b));
      // In crowded short viewports keep it in the lower half rather than covering the top toolbar.
      if (y === undefined || y < minimum) y = Math.max(minimum,y0);
      trigger.style.bottom = `${Math.max(baseline,height-y-52)}px`;
    };
    const update = () => { if (!frame) frame = requestAnimationFrame(draw); };
    if ('ResizeObserver' in window) { const rs=new ResizeObserver(update);controls.forEach(el=>rs.observe(el)); }
    const mo = new MutationObserver(update);
    mo.observe(document.body,{attributes:true,attributeFilter:['class']});
    [...controls, ...(simKind === 'daq' ? document.querySelectorAll('.pg') : [])].forEach(el=>mo.observe(el,{attributes:true,attributeFilter:['hidden','class','style']}));
    window.addEventListener('resize',update,{passive:true});
    window.addEventListener('orientationchange',update,{passive:true});
    if (simKind === 'daq') window.addEventListener('scroll',update,{passive:true});
    const measure=document.createElement('style');
    measure.textContent='#oa-search-launch { --oa-sim-safe-bottom:env(safe-area-inset-bottom, 0px); }';
    document.head.append(measure);
    update();
  }
}
