/* library-exam.js - placement check (10 questions, one per book).
   TO ADD A NEW BOOK: add one object to QUESTIONS with m = the module id from library-data.js. It is picked up automatically. */
/* 10-question placement check for the Digital Library. No score is shown, nothing is saved or sent. */
(function(){
  var QUESTIONS = [{"m": "mod-01", "q": "Why is a surface safety valve (SSV) called fail-safe?", "o": ["It stays open when its control pressure is lost", "It closes by itself when its control pressure is lost", "It can only be operated by hand", "It opens faster when the well pressure rises"], "c": 1}, {"m": "mod-02", "q": "What is the kill wing valve on a flowhead used for?", "o": ["Sending the flow to the separator", "Taking gas samples", "Pumping kill fluid into the well", "Reading the tubing pressure"], "c": 2}, {"m": "mod-03", "q": "What is the main job of the choke in a well test?", "o": ["To control the flow rate and set the pressure drop", "To separate gas from liquid", "To heat the well fluid", "To store the oil"], "c": 0}, {"m": "mod-04", "q": "Why is the well fluid often heated before the choke or separator?", "o": ["To raise the oil price", "To make the gauges read faster", "To lower the gas rate", "To help prevent hydrates and keep the fluid flowing"], "c": 3}, {"m": "mod-05", "q": "How does a three-phase test separator split the fluids?", "o": ["By filtering them through paper", "By gravity, because gas, oil and water have different densities", "By boiling the water off", "By using magnets"], "c": 1}, {"m": "mod-06", "q": "What does the shrinkage factor describe?", "o": ["The tank getting smaller when it is hot", "Wear on the pipe wall", "The drop in oil volume when dissolved gas leaves the oil on the way to stock-tank conditions", "The error of a pressure gauge"], "c": 2}, {"m": "mod-07", "q": "Why should the flow be stable before a fluid sample is taken?", "o": ["So the sample shows what the well is really producing", "Because stable flow is quieter", "Because the bottle only fits then", "To finish the job faster"], "c": 0}, {"m": "mod-08", "q": "Which valve lets flow pass in one direction only?", "o": ["Ball valve", "Gate valve", "Needle valve", "Check valve"], "c": 3}, {"m": "mod-09", "q": "How is the gas-oil ratio (GOR) found?", "o": ["Oil rate times gas rate", "Gas rate divided by oil rate", "Water rate divided by oil rate", "Pressure divided by temperature"], "c": 1}, {"m": "mod-10", "q": "Why is the oil broken into fine droplets (atomized) in a burner?", "o": ["To make it heavier", "To cool the flame", "So it mixes with air and burns more completely", "To measure it"], "c": 2}, {"m": "mod-11", "q": "How does matrix acidizing differ from hydraulic fracturing?", "o": ["Acid is pumped below fracture pressure to dissolve blocking material, while fracturing pumps above the rock's breaking pressure to open a crack", "Acidizing props the crack with sand, while fracturing only dissolves scale", "Fracturing is done below fracture pressure, while acidizing breaks the rock open", "They are two names for the same treatment"], "c": 0}, {"m": "mod-12", "q": "What is drawdown?", "o": ["The pressure drop across the choke", "Static reservoir pressure minus the flowing pressure at the well", "The pressure rise after the well is shut in", "Separator pressure minus atmospheric pressure"], "c": 1}, {"m": "mod-13", "q": "What is the blowout preventer (BOP) for?", "o": ["Turning the drill string from the top", "Removing cuttings from the mud", "Closing and sealing the well to keep it under control", "Lifting and lowering the pipe"], "c": 2}, {"m": "mod-14", "q": "A refractometer reads 2 percent on a percent NaCl scale. What is that in ppm?", "o": ["200 ppm", "2,000 ppm", "2 ppm", "20,000 ppm"], "c": 3}, {"m": "mod-15", "q": "Where does NORM mostly collect around well testing equipment?", "o": ["As sludge and scale in quiet spots like separator bottoms, chokes, valves and tanks", "Only inside the flare flame", "On the outside of new clean pipe", "In the crew cabin air"], "c": 0}, {"m": "mod-16", "q": "In critical flow through a choke, what happens when the downstream pressure drops further?", "o": ["The rate falls", "The rate rises without limit", "The rate stays steady, set by the choke size and the upstream pressure", "The choke plugs at once"], "c": 2}, {"m": "mod-17", "q": "A hydrometer reads 26.5 API at 90 F. Using the rough field correction, what is the gravity at 60 F?", "o": ["28.3 API", "24.7 API", "26.5 API", "23.0 API"], "c": 1}, {"m": "mod-18", "q": "Upstream pressure drops, downstream pressure rises and the rate climbs. What is happening at the choke?", "o": ["The choke is plugging", "The separator level is rising", "The well is dying", "The choke is washing out"], "c": 3}, {"m": "mod-19", "q": "At the same flowing pressure, a 32/64 inch bean is changed to 64/64 inch. About what happens to the rate?", "o": ["It doubles", "It becomes about four times", "It stays the same", "It drops to half"], "c": 1}, {"m": "mod-20", "q": "When is a surge tank used instead of an atmospheric gauge tank?", "o": ["When the oil rate is very low", "When the weather is hot", "When H2S is present, because the surge tank is a closed pressure vessel", "When the tank table is missing"], "c": 2}, {"m": "mod-21", "q": "Why can you not trust your nose to detect H2S?", "o": ["H2S has no smell at all", "High levels dull the sense of smell while the gas gets stronger", "The smell appears only at night", "The gas is lighter than air so it never reaches the nose"], "c": 1}];
  var PRIORITY = ["mod-01", "mod-02", "mod-08", "mod-03", "mod-05", "mod-04", "mod-06", "mod-07", "mod-09", "mod-10"];
  var FALLBACK = 'mod-09';
  var EXAM_SIZE = 10;
  var st = {i:0, weak:{}, picked:null, qs:[]};
  var root = null;

  function css(){
    if (document.getElementById('lx-style')) return;
    var s = document.createElement('style'); s.id = 'lx-style';
    s.textContent = [
      '.lx-ov{position:fixed;inset:0;background:rgba(5,8,14,.86);z-index:99999;display:none;align-items:flex-start;justify-content:center;overflow-y:auto;padding:16px 12px}',
      '.lx-ov.open{display:flex}',
      '.lx-box{background:#111827;border:1px solid #1e293b;border-radius:14px;width:100%;max-width:560px;padding:18px 16px;color:#f1f5f9;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;margin:auto 0}',
      '.lx-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}',
      '.lx-step{font:600 12px ui-monospace,Menlo,Consolas,monospace;color:#94a3b8;letter-spacing:.04em}',
      '.lx-x{background:none;border:1px solid #334155;color:#cbd5e1;border-radius:8px;padding:6px 10px;font-size:12px;cursor:pointer}',
      '.lx-bar{height:5px;background:#1e293b;border-radius:99px;overflow:hidden;margin-bottom:14px}',
      '.lx-bar i{display:block;height:100%;background:#f59e0b;width:0}',
      '.lx-q{font-size:17px;font-weight:700;line-height:1.4;margin:0 0 12px}',
      '.lx-opt{display:block;width:100%;text-align:left;background:#161f33;border:1px solid #1e293b;color:#f1f5f9;border-radius:10px;padding:12px 12px;margin:0 0 8px;font-size:14px;line-height:1.35;cursor:pointer}',
      '.lx-opt.sel{border-color:#f59e0b;background:#2a2412}',
      '.lx-opt.dk{color:#94a3b8}',
      '.lx-row{display:flex;gap:8px;justify-content:flex-end;margin-top:12px;flex-wrap:wrap}',
      '.lx-btn{border:0;border-radius:10px;padding:11px 16px;font-size:14px;font-weight:700;cursor:pointer;background:#f59e0b;color:#111}',
      '.lx-btn[disabled]{opacity:.4;cursor:not-allowed}',
      '.lx-btn.alt{background:#1e293b;color:#e2e8f0;border:1px solid #334155}',
      '.lx-h{font-size:20px;font-weight:800;margin:4px 0 6px}',
      '.lx-p{color:#94a3b8;font-size:14px;line-height:1.5;margin:0 0 10px}',
      '.lx-rec{background:#161f33;border:1px solid #334155;border-radius:12px;padding:14px;margin:10px 0}',
      '.lx-rec b{display:block;font-size:16px;margin:2px 0 6px}',
      '.lx-code{font:700 11px ui-monospace,Menlo,Consolas,monospace;color:#fbbf24;letter-spacing:.06em}'
    ].join('');
    document.head.appendChild(s);
  }
  function mod(id){ for (var k=0;k<ACADEMY_MODULES.length;k++) if (ACADEMY_MODULES[k].id===id) return ACADEMY_MODULES[k]; return null; }
  function esc(t){ var d=document.createElement('div'); d.textContent=t; return d.innerHTML; }
  function build(){
    if (root) return;
    css();
    root = document.createElement('div'); root.className='lx-ov'; root.id='lx-overlay';
    root.setAttribute('role','dialog'); root.setAttribute('aria-modal','true'); root.setAttribute('aria-label','Library placement check');
    root.innerHTML = '<div class="lx-box" id="lx-box"></div>';
    document.body.appendChild(root);
    root.addEventListener('click', function(e){ if (e.target===root) close(); });
    document.addEventListener('keydown', function(e){ if (e.key==='Escape' && root.classList.contains('open')) close(); });
  }
  function box(){ return document.getElementById('lx-box'); }
  function close(){ if (root) root.classList.remove('open'); document.body.style.overflow=''; }
  function draw(){
    /* One question per book. Only books that exist in ACADEMY_MODULES are used. If there are more than EXAM_SIZE books, a random EXAM_SIZE of them are asked. */
    var have = {}; ACADEMY_MODULES.forEach(function(m){ have[m.id]=true; });
    var pool = QUESTIONS.filter(function(q){ return have[q.m]; });
    for (var a=pool.length-1;a>0;a--){ var b=Math.floor(Math.random()*(a+1)); var t=pool[a]; pool[a]=pool[b]; pool[b]=t; }
    pool = pool.slice(0, EXAM_SIZE);
    pool.sort(function(x,y){ return QUESTIONS.indexOf(x)-QUESTIONS.indexOf(y); });
    return pool;
  }
  function start(){ st = {i:0, weak:{}, picked:null, qs:draw()}; intro(); }
  function intro(){
    box().innerHTML =
      '<div class="lx-top"><span class="lx-step">LIBRARY CHECK</span><button class="lx-x" id="lx-close">Close</button></div>'
     +'<div class="lx-h">Which book should you read first?</div>'
     +'<p class="lx-p">Answer '+st.qs.length+' short multiple-choice questions, each on a different topic from the library. You will not see a score. At the end we suggest one book to start with. Nothing is saved or sent.</p>'
     +'<div class="lx-row"><button class="lx-btn" id="lx-go">Start</button></div>';
    document.getElementById('lx-close').onclick = close;
    document.getElementById('lx-go').onclick = question;
  }
  function question(){
    var q = st.qs[st.i]; st.picked = null;
    var opts = q.o.map(function(t,k){ return '<button class="lx-opt" data-k="'+k+'">'+esc(t)+'</button>'; }).join('')
      + '<button class="lx-opt dk" data-k="-1">I am not sure</button>';
    box().innerHTML =
      '<div class="lx-top"><span class="lx-step">QUESTION '+(st.i+1)+' OF '+st.qs.length+'</span><button class="lx-x" id="lx-close">Close</button></div>'
     +'<div class="lx-bar"><i style="width:'+Math.round(100*st.i/st.qs.length)+'%"></i></div>'
     +'<p class="lx-q">'+esc(q.q)+'</p>'+opts
     +'<div class="lx-row"><button class="lx-btn" id="lx-next" disabled>'+(st.i===st.qs.length-1?'Finish':'Next')+'</button></div>';
    document.getElementById('lx-close').onclick = close;
    var btns = box().querySelectorAll('.lx-opt');
    btns.forEach(function(b){ b.onclick = function(){
      btns.forEach(function(x){ x.classList.remove('sel'); }); b.classList.add('sel');
      st.picked = parseInt(b.getAttribute('data-k'),10); document.getElementById('lx-next').disabled=false; }; });
    document.getElementById('lx-next').onclick = function(){
      if (st.picked===null) return;
      if (st.picked !== q.c) st.weak[q.m] = true;
      st.i++; if (st.i>=st.qs.length) result(); else question();
    };
    root.scrollTop = 0;
  }
  function pick(){
    var order = PRIORITY.slice();
    ACADEMY_MODULES.forEach(function(m){ if (order.indexOf(m.id)<0) order.push(m.id); });
    for (var k=0;k<order.length;k++) if (st.weak[order[k]]) return {id:order[k], weak:true};
    return {id:FALLBACK, weak:false};
  }
  function result(){
    var r = pick(), m = mod(r.id);
    var lead = r.weak
      ? 'Based on your answers, start with this book:'
      : 'Your answers look solid across all the topics. A good next step is this book:';
    box().innerHTML =
      '<div class="lx-top"><span class="lx-step">YOUR SUGGESTED BOOK</span><button class="lx-x" id="lx-close">Close</button></div>'
     +'<p class="lx-p">'+lead+'</p>'
     +'<div class="lx-rec"><span class="lx-code">'+esc(m.code)+'</span><b>'+esc(m.title)+'</b><p class="lx-p" style="margin:0">'+esc(m.summary)+'</p></div>'
     +'<div class="lx-row"><button class="lx-btn alt" id="lx-again">Retake</button><button class="lx-btn" id="lx-open">Open this book</button></div>';
    document.getElementById('lx-close').onclick = close;
    document.getElementById('lx-again').onclick = start;
    document.getElementById('lx-open').onclick = function(){ close(); if (typeof openModuleModal==='function') openModuleModal(r.id,0); };
    root.scrollTop = 0;
  }
  window.openLibraryExam = function(){ build(); root.classList.add('open'); document.body.style.overflow='hidden'; start(); };
  window.__libraryExamDebug = { pick:function(w){ st.weak=w; return pick(); } };
})();
