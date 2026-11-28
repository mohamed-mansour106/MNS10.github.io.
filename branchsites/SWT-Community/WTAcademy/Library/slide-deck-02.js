// slide-deck for module mod-02 (own wording)
window.EXTRA_DECKS = window.EXTRA_DECKS || {};
window.EXTRA_DECKS["mod-02"] = [
  {
    num: 1,
    title: "Flowhead - Overview &amp; Purpose",
    tag: "SLIDE 01 // COVER",
    render: () => `<div style="display:flex; flex-direction:column; gap:1.25rem;"><div class="inner-box amber-border" style="padding:1.5rem;"><div class="font-mono text-amber" style="font-size:0.75rem; margin-bottom:0.35rem;">WELL TESTING ACADEMY // MODULE 02</div><h2 style="font-size:1.6rem; font-weight:800; color:#fff; margin-bottom:0.5rem;">Surface Test Tree (Flowhead)</h2><p class="text-muted" style="font-size:0.9rem;">The control point between the well and the surface test equipment. It lets the crew open, throttle, shut in and access the well.</p></div><div class="grid-3"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">01 // ROLE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Connect and control</div><p class="text-muted" style="font-size:0.78rem;">Joins the test string to the surface flow line and holds the well pressure.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">02 // VALVES</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">A few key valves</div><p class="text-muted" style="font-size:0.78rem;">Master, swab, flow and kill valves each have one clear job.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">03 // CONTROL</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Remote shut-in</div><p class="text-muted" style="font-size:0.78rem;">Hydraulic valves close from a safe distance when needed.</p></div></div></div>`
  },
  {
    num: 2,
    title: "Contents &amp; Objectives",
    tag: "SLIDE 02 // SYLLABUS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Contents &amp; Learning Objectives</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">WHAT WE COVER</div><div style="font-size:0.8rem; line-height:1.6;">&bull; What the tree does<br/>&bull; The main valves<br/>&bull; Swivel and lifting parts<br/>&bull; Remote control<br/>&bull; Care and safety</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BY THE END YOU CAN</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Name the main valves and their jobs<br/>&bull; Explain why the tree is remotely operated<br/>&bull; Describe basic care and testing</div></div></div></div>`
  },
  {
    num: 3,
    title: "What the Tree Does",
    tag: "SLIDE 03 // FUNCTION",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">What the Tree Does</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">01 // CONNECT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Link to the test string</div><p class="text-muted" style="font-size:0.78rem;">The tree sits on top of the string and passes well fluid to the surface line.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">02 // CONTAIN</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Hold the pressure</div><p class="text-muted" style="font-size:0.78rem;">It is a pressure-holding part of the barrier system.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">03 // CONTROL</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Open, throttle, shut</div><p class="text-muted" style="font-size:0.78rem;">Valves start, stop and isolate flow in a planned way.</p></div><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">04 // ACCESS</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Tools can go in</div><p class="text-muted" style="font-size:0.78rem;">Wireline or coiled tubing can pass through when the top valve is opened.</p></div></div></div>`
  },
  {
    num: 4,
    title: "The Main Valves",
    tag: "SLIDE 04 // VALVES",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">The Main Valves</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">MASTER</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Main shut-off</div><p class="text-muted" style="font-size:0.78rem;">Sits in line with the well. It is the main way to isolate the well from above.</p></div><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">SWAB</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Top access valve</div><p class="text-muted" style="font-size:0.78rem;">Opens so tools can enter the well from above and closes to seal the top.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">FLOW WING</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Outlet to the flow line</div><p class="text-muted" style="font-size:0.78rem;">Lets the well fluid leave toward the choke manifold. Usually remote operated.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">KILL WING</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Inlet for pumping</div><p class="text-muted" style="font-size:0.78rem;">Used to pump fluid into the well, for example to control it.</p></div></div></div>`
  },
  {
    num: 5,
    title: "Tree Layout (Simple Sketch)",
    tag: "SLIDE 05 // DIAGRAM",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Tree Layout (Simple Sketch)</h3><div class="inner-box" style="padding:0.5rem;"><svg viewBox="0 0 400 220" width="100%" style="max-width:520px; display:block; margin:0 auto;" xmlns="http://www.w3.org/2000/svg" font-family="monospace" font-size="11">
<rect x="170" y="14" width="60" height="26" fill="#0f172a" stroke="#f59e0b"/><text x="200" y="31" text-anchor="middle" fill="#f59e0b">SWAB</text>
<line x1="200" y1="40" x2="200" y2="200" stroke="#94a3b8" stroke-width="3"/>
<line x1="200" y1="72" x2="320" y2="72" stroke="#94a3b8" stroke-width="3"/>
<rect x="250" y="59" width="50" height="26" fill="#0f172a" stroke="#38bdf8"/><text x="275" y="76" text-anchor="middle" fill="#38bdf8">FLOW</text>
<text x="326" y="76" fill="#94a3b8">flowline</text>
<rect x="170" y="100" width="60" height="26" fill="#0f172a" stroke="#34d399"/><text x="200" y="117" text-anchor="middle" fill="#34d399">MASTER</text>
<line x1="80" y1="152" x2="200" y2="152" stroke="#94a3b8" stroke-width="3"/>
<rect x="110" y="139" width="50" height="26" fill="#0f172a" stroke="#f87171"/><text x="135" y="156" text-anchor="middle" fill="#f87171">KILL</text>
<text x="20" y="146" fill="#94a3b8">pump in</text>
<text x="212" y="196" fill="#94a3b8">to well</text>
</svg></div><p class="text-muted" style="font-size:0.78rem;">Simple teaching sketch. Real trees vary in design and valve count.</p></div>`
  },
  {
    num: 6,
    title: "Swivel, Lifting Sub &amp; Stiff Joint",
    tag: "SLIDE 06 // CONNECTIONS",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Connecting Parts</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">SWIVEL</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Allows turning</div><p class="text-muted" style="font-size:0.78rem;">Lets the string rotate or be positioned without twisting the surface lines.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">LIFTING SUB</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Carries the weight</div><p class="text-muted" style="font-size:0.78rem;">Gives a safe lifting point for the tree and the load.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">STIFF JOINT</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Rigid link</div><p class="text-muted" style="font-size:0.78rem;">A rigid piece that helps hold the line steady between the tree and the surface line.</p></div></div><p class="text-muted" style="font-size:0.78rem;">All connections must be correctly made up and checked before pressure is applied.</p></div>`
  },
  {
    num: 7,
    title: "Remote Control",
    tag: "SLIDE 07 // CONTROL",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Remote Control</h3><div class="grid-2"><div class="inner-box "><div class="font-mono text-amber" style="font-size:0.72rem; margin-bottom:0.3rem;">01 // HYDRAULIC</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Valves with actuators</div><p class="text-muted" style="font-size:0.78rem;">Hydraulic pressure holds the key valves open.</p></div><div class="inner-box "><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">02 // FAIL-SAFE</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Loss of pressure closes</div><p class="text-muted" style="font-size:0.78rem;">If control pressure is lost, the valve closes by itself.</p></div><div class="inner-box "><div class="font-mono text-sky" style="font-size:0.72rem; margin-bottom:0.3rem;">03 // PANEL</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Safe distance</div><p class="text-muted" style="font-size:0.78rem;">A control panel lets the crew operate the valves from away from the well.</p></div><div class="inner-box "><div class="font-mono text-emerald" style="font-size:0.72rem; margin-bottom:0.3rem;">04 // LINK</div><div style="font-weight:700; font-size:0.9rem; margin-bottom:0.3rem;">Part of the shutdown system</div><p class="text-muted" style="font-size:0.78rem;">Can be tied to the emergency shutdown logic.</p></div></div></div>`
  },
  {
    num: 8,
    title: "Ratings &amp; Materials",
    tag: "SLIDE 08 // SELECTION",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Ratings &amp; Materials</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">PRESSURE AND TEMPERATURE</div><div style="font-size:0.8rem; line-height:1.6;">&bull; The pressure rating must be <b>above the highest expected pressure</b><br/>&bull; The temperature rating must also fit<br/>&bull; Check the rating on the equipment plate</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">FLUID AND MATERIALS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Sour fluids (with H2S) need <b>suitable materials</b><br/>&bull; Check the fluid type before choosing the tree<br/>&bull; Never use equipment that is out of certification</div></div></div></div>`
  },
  {
    num: 9,
    title: "Testing &amp; Care",
    tag: "SLIDE 09 // MAINTENANCE",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Testing &amp; Care</h3><div class="grid-2"><div class="inner-box"><div class="font-mono text-amber" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">BEFORE THE JOB</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Function test each valve<br/>&bull; Pressure test as the plan states<br/>&bull; Record the results</div></div><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">DURING AND AFTER</div><div style="font-size:0.8rem; line-height:1.6;">&bull; Grease the valves as the procedure says<br/>&bull; Look for leaks and damage<br/>&bull; Report any fault before use</div></div></div></div>`
  },
  {
    num: 10,
    title: "Key Points &amp; Safety",
    tag: "SLIDE 10 // SUMMARY",
    render: () => `<div style="display:flex; flex-direction:column; gap:1rem;"><h3 style="font-size:1.2rem; font-weight:700;">Key Points to Remember</h3><div class="inner-box"><div class="font-mono text-emerald" style="font-size:0.72rem; font-weight:700; margin-bottom:0.3rem;">KEY POINTS</div><div style="font-size:0.8rem; line-height:1.6;">&bull; The tree connects, contains, controls and gives access<br/>&bull; Master, swab, flow and kill valves have different jobs<br/>&bull; Remote hydraulic control closes the well from a safe distance<br/>&bull; Ratings and materials must match the well<br/>&bull; Test and care for the tree before every job</div></div><div class="inner-box crimson-border"><div class="font-mono text-crimson" style="font-size:0.72rem; margin-bottom:0.3rem;">SAFETY</div><p class="text-muted" style="font-size:0.8rem;">Follow your company and site procedures. This is general learning material.</p></div></div>`
  }
];
