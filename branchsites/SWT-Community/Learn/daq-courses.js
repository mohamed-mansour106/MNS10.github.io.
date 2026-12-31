/* Add the three reviewed DAQ courses without rewriting existing cards or links. */
document.addEventListener('DOMContentLoaded', () => {
 const filters = document.querySelector('#library-filters');
 const level1 = document.querySelector('.library-card a[href="Courses/DAS_Course_Level1/DAS_Course_Level1.html"]')?.closest('.library-card');
 const equipment = filters?.querySelector('[data-filter="Equipment"]');
 if (!equipment || !level1 || filters.querySelector('[data-filter="DAQ"]')) return;
 level1.insertAdjacentHTML('afterend', "<div class=\"library-card\" data-author=\"Mohamed Mansour\" data-title=\"DAQ: FieldNotes Pro from CSV to Report\" data-type=\"DAQ\">\n<div class=\"text-div\"><span>DAQ</span><h4>DAQ: FieldNotes Pro from CSV to Report</h4><p>Mohamed Mansour</p><p>Practice reviewing well test readings, checking the import, identifying buildup, and saving a report.</p><div class=\"course-badges\"><span class=\"cb cb-v\">Video</span></div></div>\n<div class=\"cat-item position-relative overflow-hidden rounded mb-2\"><a class=\"cat-overlay text-white text-decoration-none\" href=\"Courses/DAQ_FieldNotes_Pro/DAQ_FieldNotes_Pro.html\"><img alt=\"DAQ: FieldNotes Pro from CSV to Report\" class=\"img-fluid\" loading=\"lazy\" src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0ODAgMjc0IiBmb250LWZhbWlseT0ic3lzdGVtLXVpLHNhbnMtc2VyaWYiPjxyZWN0IHdpZHRoPSI0ODAiIGhlaWdodD0iMjc0IiBmaWxsPSIjMTIyZTQ5Ii8+PHBhdGggZD0iTTAgMjIxSDEwOWwxOC0xOCAxMiAzNCAxOS00OSAyMCAzNGgzMDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY4YjFiNiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHRleHQgeD0iMzgiIHk9IjYyIiBmb250LXNpemU9IjE1IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjYmNlMmUyIiBsZXR0ZXItc3BhY2luZz0iMiI+T0lMRklFTEQgVU5JVkVSU0lUWTwvdGV4dD48dGV4dCB4PSIzOCIgeT0iMTI1IiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNiIgZm9udC13ZWlnaHQ9IjcwMCI+REFROiBGaWVsZE5vdGVzIFBybyBmcm9tPC90ZXh0Pjx0ZXh0IHg9IjM4IiB5PSIxNjAiIGZpbGw9IndoaXRlIiBmb250LXNpemU9IjI2IiBmb250LXdlaWdodD0iNzAwIj5DU1YgdG8gUmVwb3J0PC90ZXh0Pjwvc3ZnPg==\"/></a></div>\n</div>\n<div class=\"library-card\" data-author=\"Mohamed Mansour\" data-title=\"DAQ: Live Trends and CSV Handover\" data-type=\"DAQ\">\n<div class=\"text-div\"><span>DAQ</span><h4>DAQ: Live Trends and CSV Handover</h4><p>Mohamed Mansour</p><p>Use the DAQ simulator to track an event, read the alarm log, and hand over a CSV.</p><div class=\"course-badges\"><span class=\"cb cb-v\">Video</span></div></div>\n<div class=\"cat-item position-relative overflow-hidden rounded mb-2\"><a class=\"cat-overlay text-white text-decoration-none\" href=\"Courses/DAQ_Live_Trends/DAQ_Live_Trends.html\"><img alt=\"DAQ: Live Trends and CSV Handover\" class=\"img-fluid\" loading=\"lazy\" src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0ODAgMjc0IiBmb250LWZhbWlseT0ic3lzdGVtLXVpLHNhbnMtc2VyaWYiPjxyZWN0IHdpZHRoPSI0ODAiIGhlaWdodD0iMjc0IiBmaWxsPSIjMTIyZTQ5Ii8+PHBhdGggZD0iTTAgMjIxSDEwOWwxOC0xOCAxMiAzNCAxOS00OSAyMCAzNGgzMDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY4YjFiNiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHRleHQgeD0iMzgiIHk9IjYyIiBmb250LXNpemU9IjE1IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjYmNlMmUyIiBsZXR0ZXItc3BhY2luZz0iMiI+T0lMRklFTEQgVU5JVkVSU0lUWTwvdGV4dD48dGV4dCB4PSIzOCIgeT0iMTI1IiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNiIgZm9udC13ZWlnaHQ9IjcwMCI+REFROiBMaXZlIFRyZW5kcyBhbmQgQ1NWPC90ZXh0Pjx0ZXh0IHg9IjM4IiB5PSIxNjAiIGZpbGw9IndoaXRlIiBmb250LXNpemU9IjI2IiBmb250LXdlaWdodD0iNzAwIj5IYW5kb3ZlcjwvdGV4dD48L3N2Zz4=\"/></a></div>\n</div>\n<div class=\"library-card\" data-author=\"Mohamed Mansour\" data-title=\"DAS Level 2: Channel Mapping and Signal Quality\" data-type=\"DAQ\">\n<div class=\"text-div\"><span>DAQ</span><h4>DAS Level 2: Channel Mapping and Signal Quality</h4><p>Mohamed Mansour</p><p>Map tags to signals and flag unit, timestamp, and data gaps without altering the original export.</p><div class=\"course-badges\"><span class=\"cb cb-v\">Video</span></div></div>\n<div class=\"cat-item position-relative overflow-hidden rounded mb-2\"><a class=\"cat-overlay text-white text-decoration-none\" href=\"Courses/DAS_Channel_Quality/DAS_Channel_Quality.html\"><img alt=\"DAS Level 2: Channel Mapping and Signal Quality\" class=\"img-fluid\" loading=\"lazy\" src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0ODAgMjc0IiBmb250LWZhbWlseT0ic3lzdGVtLXVpLHNhbnMtc2VyaWYiPjxyZWN0IHdpZHRoPSI0ODAiIGhlaWdodD0iMjc0IiBmaWxsPSIjMTIyZTQ5Ii8+PHBhdGggZD0iTTAgMjIxSDEwOWwxOC0xOCAxMiAzNCAxOS00OSAyMCAzNGgzMDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY4YjFiNiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHRleHQgeD0iMzgiIHk9IjYyIiBmb250LXNpemU9IjE1IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjYmNlMmUyIiBsZXR0ZXItc3BhY2luZz0iMiI+T0lMRklFTEQgVU5JVkVSU0lUWTwvdGV4dD48dGV4dCB4PSIzOCIgeT0iMTI1IiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNiIgZm9udC13ZWlnaHQ9IjcwMCI+REFTIExldmVsIDI6IENoYW5uZWw8L3RleHQ+PHRleHQgeD0iMzgiIHk9IjE2MCIgZmlsbD0id2hpdGUiIGZvbnQtc2l6ZT0iMjYiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hcHBpbmcgYW5kIFNpZ25hbCBRdWFsaXR5PC90ZXh0Pjwvc3ZnPg==\"/></a></div>\n</div>");
 document.querySelector('.library-card a[href="Courses/DAQ_Live_Trends/DAQ_Live_Trends.html"]')?.closest('.library-card')?.insertAdjacentHTML('afterend', `<article id="daq-reports-csv" class="library-card" data-type="DAQ" data-title="Reports vs. CSV: Check for Missing Readings" data-author="Mohamed Mansour">
 <div class="text-div"><span>DAQ</span><h4><a href="Courses/DAQ_Reports_CSV/DAQ_Reports_CSV.html">Reports vs. CSV: Check for Missing Readings</a></h4><p>Mohamed Mansour</p><p>Compare the simulator’s latest 20 rows with the full CSV, then check timestamp intervals in a working copy.</p><div class="course-badges"><span class="cb cb-v">1 English video lesson</span></div><p>Open course →</p></div></article>`);
 document.getElementById('daq-reports-csv')?.insertAdjacentHTML('afterend', `<article id="daq-which-pressure" class="library-card" data-type="DAQ" data-title="Which Pressure Is in the CSV?" data-author="Mohamed Mansour">
 <div class="text-div"><span>DAQ</span><h4><a href="Courses/DAQ_Which_Pressure/DAQ_Which_Pressure.html">Which Pressure Is in the CSV?</a></h4><p>Mohamed Mansour</p><p>Follow the wellhead pressure signal from Process to Trends and verify what the CSV actually exports.</p><div class="course-badges"><span class="cb cb-v">1 English video lesson</span></div><p>Open course →</p></div></article>`);
 document.getElementById('daq-which-pressure')?.insertAdjacentHTML('afterend', `<article id="daq-two-runs" class="library-card" data-type="DAQ" data-title="Keep Two DAQ Runs Separate" data-author="Mohamed Mansour">
 <div class="text-div"><span>DAQ</span><h4><a href="Courses/DAQ_Two_Runs/DAQ_Two_Runs.html">Keep Two DAQ Runs Separate</a></h4><p>Mohamed Mansour</p><p>Save each run under its own CSV name and check what resets between runs.</p><div class="course-badges"><span class="cb cb-v">1 English video lesson</span></div><p>Open course →</p></div></article>`);
 document.querySelector('.library-card a[href="Courses/DAS_Channel_Quality/DAS_Channel_Quality.html"]')?.closest('.library-card')?.insertAdjacentHTML('afterend', `<article id="das-level3-time-alignment" class="library-card" data-type="DAQ" data-title="DAS Level 3: Time Alignment" data-author="Mohamed Mansour"><div class="text-div"><span>DAQ</span><h4><a href="Courses/DAS_Level3_Time_Alignment/DAS_Level3_Time_Alignment.html">DAS Level 3: Time Alignment</a></h4><p>Use two shared events to compare logger and reference timestamps without changing the originals.</p><div class="course-badges"><span class="cb cb-v">1 English video lesson</span></div><p>Open course →</p></div></article>`);
 const daq = document.createElement('button');
 daq.type = 'button'; daq.className = 'pill'; daq.dataset.filter = 'DAQ'; daq.textContent = 'DAQ';
 equipment.after(daq);
 daq.addEventListener('click', () => {
  filters.querySelectorAll('.pill').forEach(p => p.classList.toggle('active',p === daq));
  currentFilter = 'DAQ'; filterLibrary();
 });
 filters.querySelectorAll('.pill:not([data-filter="DAQ"])').forEach(p => p.addEventListener('click', () => daq.classList.remove('active')));
 document.querySelectorAll('.library-card[data-type="DAQ"]').forEach(card => {
  const a = card.querySelector('a[href]');
  card.style.cursor = 'pointer';
  card.addEventListener('click', e => {
   if (e.target.closest('a,button,input,select,textarea,label')) return;
   if (e.metaKey || e.ctrlKey) window.open(a.href, '_blank'); else window.location.href = a.href;
  });
 });
 filterLibrary();
});

/* Software lessons occupy their own filter, separate from DAQ. */
document.addEventListener('DOMContentLoaded', () => {
 const filters = document.querySelector('#library-filters');
 const list = document.querySelector('#library-list');
 if (!filters || !list || document.getElementById('saphir-data-preparation')) return;
 const pill = document.createElement('button');
 pill.type = 'button'; pill.className = 'pill'; pill.dataset.filter = 'Software'; pill.textContent = 'Software';
 filters.append(pill);
 list.insertAdjacentHTML('afterbegin', `<article id="saphir-data-preparation" class="library-card" data-type="Software" data-title="KAPPA Saphir: Buildup Analysis" data-author="OilField University">
 <div class="text-div"><span>Software</span><h4><a href="Courses/KAPPA_Saphir_Buildup/KAPPA_Saphir_Buildup.html">KAPPA Saphir: Buildup Analysis</a></h4>
 <p>Prepare the pressure and rate records, then follow the simulated Saphir v5.60 workflow.</p>
 <div class="course-badges"><span class="cb cb-v">2 English video lessons</span></div>
 <p>Open course →</p>
 </div></article>`);
 const card = document.getElementById('saphir-data-preparation');
 card.insertAdjacentHTML('afterend', `<article id="fekete-fieldnotes" class="library-card" data-type="Software" data-title="Fekete F.A.S.T. FieldNotes" data-author="Mohamed Mansour">
 <div class="text-div"><span>Software</span><h4><a href="Courses/Fekete_FAST_FieldNotes/Fekete_FAST_FieldNotes.html">Fekete F.A.S.T. FieldNotes</a></h4>
 <p>Learn how FieldNotes collects readings, how to read a report, and how the archived IHS WellTest FLD handoff was documented. Fictional examples only.</p>
 <div class="course-badges"><span class="cb cb-v">3 English video lessons</span></div>
 <p>Open course →</p></div></article>`);
 const scadaAfter = document.getElementById('fekete-fieldnotes');
 scadaAfter.insertAdjacentHTML('afterend', `<article id="scada-ofu-simulator" class="library-card" data-type="Software" data-title="SCADA: OFU Simulator Basics" data-author="Mohamed Mansour">
 <div class="text-div"><span>Software</span><h4><a href="Courses/SCADA_OFU_Simulator/SCADA_OFU_Simulator.html">SCADA: OFU Simulator Basics</a></h4><p>Read the simulated process display and distinguish active, acknowledged and cleared alarms.</p>
 <div class="course-badges"><span class="cb cb-v">2 English video lessons</span></div><p>Open course →</p></div></article>`);
 const scadaCard = document.getElementById('scada-ofu-simulator');
 scadaCard.insertAdjacentHTML('afterend', `<article id="slb-welltest-drawdown-prep" class="library-card" data-type="Software" data-title="SLB WellTest: Drawdown Prep" data-author="Mohamed Mansour"><div class="text-div"><span>Software</span><h4><a href="Courses/SLB_WellTest_Drawdown_Prep/SLB_WellTest_Drawdown_Prep.html">SLB WellTest: Drawdown Prep</a></h4><p>Prepare pressure, rate and event data for drawdown analysis using a fictional example. No live software walkthrough.</p><div class="course-badges"><span class="cb cb-v">1 English video lesson</span></div><p>Open course →</p></div></article>`);
 const diagnosticAfter = document.getElementById('slb-welltest-drawdown-prep');
 diagnosticAfter.insertAdjacentHTML('afterend', `<article id="welltest-first-diagnostic" class="library-card" data-type="Software" data-title="WellTest: From Drawdown Prep to the First Diagnostic" data-author="Mohamed Mansour"><div class="text-div"><span>Software</span><h4><a href="Courses/WellTest_First_Diagnostic/WellTest_First_Diagnostic.html">WellTest: From Drawdown Prep to the First Diagnostic</a></h4><p>Follow a version-labeled, recreated WellTest workflow and practice deciding whether a separate data package is ready for analysis.</p><div class="course-badges"><span class="cb cb-v">2 English video lessons</span><span class="cb cb-d">Practice PDF</span></div><p>Open course →</p></div></article>`);
 const restoreAfter = document.getElementById('welltest-first-diagnostic');
 restoreAfter.insertAdjacentHTML('afterend', `<article id="ofu-fieldnotes-project-restore" class="library-card" data-type="Software" data-title="OFU FieldNotes Pro: Save, Reopen and Check a Project" data-author="Mohamed Mansour"><div class="text-div"><span>Software</span><h4><a href="Courses/OFU_FieldNotes_Project_Restore/OFU_FieldNotes_Project_Restore.html">OFU FieldNotes Pro: Save, Reopen and Check a Project</a></h4><p>Save an editable project, reopen it in a fresh session and verify the restored demo records.</p><div class="course-badges"><span class="cb cb-v">1 English video lesson</span></div><p>Open course →</p></div></article>`);
 scadaCard.insertAdjacentHTML('afterend', `<article id="ofu-scada-pause-trend" class="library-card" data-type="Software" data-title="SCADA: Pause the Trend, Not the Test" data-author="Mohamed Mansour"><div class="text-div"><span>Software</span><h4><a href="Courses/OFU_SCADA_Pause_Trend/OFU_SCADA_Pause_Trend.html">SCADA: Pause the Trend, Not the Test</a></h4><p>Follow a real simulator walkthrough to see why pausing a pressure chart is different from stopping the simulated run.</p><div class="course-badges"><span class="cb cb-v">1 English video lesson</span></div><p>Open course →</p></div></article>`);
 const scadaLink = scadaCard.querySelector('a[href]');
 scadaCard.style.cursor = 'pointer';
 scadaCard.addEventListener('click', e => {
  if (e.target.closest('a,button,input,select,textarea,label')) return;
  if (e.metaKey || e.ctrlKey) window.open(scadaLink.href, '_blank', 'noopener'); else window.location.href = scadaLink.href;
 });
 const fekete = document.getElementById('fekete-fieldnotes');
 const feketeLink = fekete.querySelector('a[href]');
 fekete.style.cursor = 'pointer';
 fekete.addEventListener('click', e => {
  if (e.target.closest('a,button,input,select,textarea,label')) return;
  if (e.metaKey || e.ctrlKey) window.open(feketeLink.href, '_blank', 'noopener'); else window.location.href = feketeLink.href;
 });
 const link = card.querySelector('a[href]');
 card.style.cursor = 'pointer';
 card.addEventListener('click', e => {
  if (e.target.closest('a,button,input,select,textarea,label')) return;
  if (e.metaKey || e.ctrlKey) window.open(link.href, '_blank', 'noopener'); else window.location.href = link.href;
 });
 pill.addEventListener('click', () => {
  filters.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p === pill));
  currentFilter = 'Software'; filterLibrary();
 });
 filters.querySelectorAll('.pill:not([data-filter="Software"])').forEach(p => p.addEventListener('click', () => pill.classList.remove('active')));
 if (['#saphir-data-preparation', '#fekete-fieldnotes', '#scada-ofu-simulator', '#welltest-first-diagnostic', '#ofu-fieldnotes-project-restore', '#ofu-scada-pause-trend'].includes(location.hash)) {
  pill.click();
  document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'center'});
 } else filterLibrary();
});

/* Two approved software courses: KAPPA Saphir interpretation, SLB WellTest design and reporting.
   Additive only: no existing card, link or filter is changed. */
document.addEventListener('DOMContentLoaded', () => {
  const holder = document.querySelector('#library-list');
  if (!holder) return;
  if (holder.querySelector('a[href="Courses/KAPPA_Saphir_Diagnostic_to_Result/KAPPA_Saphir_Diagnostic_to_Result.html"]')) return;
  const anchor = holder.querySelector('.library-card a[href="Courses/KAPPA_Saphir_Buildup/KAPPA_Saphir_Buildup.html"]')?.closest('.library-card')
    || holder.querySelector('.library-card a[href="Courses/DAQ_Live_Trends/DAQ_Live_Trends.html"]')?.closest('.library-card');
  if (!anchor) return;
  anchor.insertAdjacentHTML('afterend', '<div class="library-card" data-author="Mohamed Mansour" data-title="KAPPA Saphir: From Diagnostic to a Defended Result" data-type="Software">\n<div class="text-div"><span>Software</span><h4>KAPPA Saphir: From Diagnostic to a Defended Result</h4><p>Mohamed Mansour</p><p>Read the log-log diagnostic, pick the window, calculate kh and skin, and report the limits. No licence needed.</p><div class="course-badges"><span class="cb cb-v">Video</span></div></div>\n<div class="cat-item position-relative overflow-hidden rounded mb-2"><a class="cat-overlay text-white text-decoration-none" href="Courses/KAPPA_Saphir_Diagnostic_to_Result/KAPPA_Saphir_Diagnostic_to_Result.html"><img alt="KAPPA Saphir: From Diagnostic to a Defended Result" class="img-fluid" loading="lazy" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0ODAgMjc0IiBmb250LWZhbWlseT0ic3lzdGVtLXVpLHNhbnMtc2VyaWYiPjxyZWN0IHdpZHRoPSI0ODAiIGhlaWdodD0iMjc0IiBmaWxsPSIjMTIyZTQ5Ii8+PHBhdGggZD0iTTAgMjIxSDEwOWwxOC0xOCAxMiAzNCAxOS00OSAyMCAzNGgzMDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY4YjFiNiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHRleHQgeD0iMzgiIHk9IjYyIiBmb250LXNpemU9IjE1IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjYmNlMmUyIiBsZXR0ZXItc3BhY2luZz0iMiI+T0lMRklFTEQgVU5JVkVSU0lUWTwvdGV4dD48dGV4dCB4PSIzOCIgeT0iMTI1IiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNiIgZm9udC13ZWlnaHQ9IjcwMCI+S0FQUEEgU2FwaGlyOjwvdGV4dD48dGV4dCB4PSIzOCIgeT0iMTYwIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNiIgZm9udC13ZWlnaHQ9IjcwMCI+RGlhZ25vc3RpYyB0byBSZXN1bHQ8L3RleHQ+PC9zdmc+"/></a></div>\n</div>\n<div class="library-card" data-author="Mohamed Mansour" data-title="SLB WellTest: Design the Test and Report the Result" data-type="Software">\n<div class="text-div"><span>Software</span><h4>SLB WellTest: Design the Test and Report the Result</h4><p>Mohamed Mansour</p><p>Design a test that answers a real question, check the data, and report the result with its uncertainty. No licence needed.</p><div class="course-badges"><span class="cb cb-v">Video</span></div></div>\n<div class="cat-item position-relative overflow-hidden rounded mb-2"><a class="cat-overlay text-white text-decoration-none" href="Courses/SLB_WellTest_Design_to_Report/SLB_WellTest_Design_to_Report.html"><img alt="SLB WellTest: Design the Test and Report the Result" class="img-fluid" loading="lazy" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0ODAgMjc0IiBmb250LWZhbWlseT0ic3lzdGVtLXVpLHNhbnMtc2VyaWYiPjxyZWN0IHdpZHRoPSI0ODAiIGhlaWdodD0iMjc0IiBmaWxsPSIjMTIyZTQ5Ii8+PHBhdGggZD0iTTAgMjIxSDEwOWwxOC0xOCAxMiAzNCAxOS00OSAyMCAzNGgzMDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY4YjFiNiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHRleHQgeD0iMzgiIHk9IjYyIiBmb250LXNpemU9IjE1IiBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjYmNlMmUyIiBsZXR0ZXItc3BhY2luZz0iMiI+T0lMRklFTEQgVU5JVkVSU0lUWTwvdGV4dD48dGV4dCB4PSIzOCIgeT0iMTI1IiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNiIgZm9udC13ZWlnaHQ9IjcwMCI+U0xCIFdlbGxUZXN0OjwvdGV4dD48dGV4dCB4PSIzOCIgeT0iMTYwIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNiIgZm9udC13ZWlnaHQ9IjcwMCI+RGVzaWduIHRvIFJlcG9ydDwvdGV4dD48L3N2Zz4="/></a></div>\n</div>\n');
});

/* Talk English section: adds the Professional English course card, the
   "Talk English" filter pill and the matching catalogue topic button.
   Additive only: no existing card, pill or link is changed. */
document.addEventListener('DOMContentLoaded', () => {
  const HREF = 'Courses/Professional_English_Petroleum_Engineers/Professional_English_Petroleum_Engineers.html';
  const holder = document.querySelector('#library-list');
  if (!holder) return;
  if (holder.querySelector('a[href="' + HREF + '"]')) return;

  const poster = 'data:image/svg+xml;base64,' + btoa(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 274" font-family="system-ui,sans-serif">' +
    '<rect width="480" height="274" fill="#122e49"/>' +
    '<path d="M0 221H109l18-18 12 34 19-49 20 34h300" fill="none" stroke="#68b1b6" stroke-width="3"/>' +
    '<text x="38" y="62" font-size="15" font-weight="700" fill="#bce2e2" letter-spacing="2">OILFIELD UNIVERSITY</text>' +
    '<text x="38" y="125" fill="white" font-size="26" font-weight="700">Professional English</text>' +
    '<text x="38" y="160" fill="white" font-size="26" font-weight="700">for Petroleum Engineers</text>' +
    '</svg>');

  const CARD = '<div class="library-card" data-author="Mohamed Mansour" data-title="Professional English for Petroleum Engineers" data-type="Talk English">\n' +
    '<div class="text-div"><span>Talk English</span><h4>Professional English for Petroleum Engineers</h4><p>Mohamed Mansour</p>' +
    '<p>Twelve lessons in two tracks: the English of the wellsite, and the English of the CV, the interview and the meeting. Phrases, drills and a knowledge check.</p>' +
    '<div class="course-badges"><span class="cb cb-v">Video</span><span class="cb cb-q">Quiz</span></div></div>\n' +
    '<div class="cat-item position-relative overflow-hidden rounded mb-2"><a class="cat-overlay text-white text-decoration-none" href="' + HREF + '">' +
    '<img alt="Professional English for Petroleum Engineers" class="img-fluid" loading="lazy" src="' + poster + '"/></a></div>\n' +
    '</div>\n';

  /* 1. the card, placed at the top of the list so it is easy to find */
  holder.insertAdjacentHTML('afterbegin', CARD);

  /* 2. the filter pill beside the existing ones */
  const filters = document.querySelector('#library-filters');
  if (filters && !filters.querySelector('[data-filter="Talk English"]')) {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'pill';
    pill.dataset.filter = 'Talk English';
    pill.textContent = 'Talk English';
    filters.append(pill);
    pill.addEventListener('click', () => {
      filters.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p === pill));
      document.querySelectorAll('#library-list .library-card').forEach(c => {
        c.style.display = (c.dataset.type === 'Talk English') ? '' : 'none';
      });
      const list = document.querySelector('#library-list');
      if (list) list.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    filters.querySelectorAll('.pill:not([data-filter="Talk English"])').forEach(p => p.addEventListener('click', () => {
      pill.classList.remove('active');
      document.querySelectorAll('#library-list .library-card').forEach(c => { c.style.display = ''; });
    }));
  }

  /* 3. the catalogue topic button, cloned from an existing one */
  const grid = document.querySelector('#wt-topics .wt-topic-grid');
  if (grid && !grid.querySelector('[data-wt-section="Talk English"]')) {
    const src = grid.querySelector('[data-wt-section]');
    if (src) {
      const btn = src.cloneNode(true);
      btn.dataset.wtSection = 'Talk English';
      const label = btn.querySelector('strong');
      if (label) label.textContent = 'Talk English';
      const small = btn.querySelector('small');
      if (small) small.textContent = '1 course';
      grid.append(btn);
    }
  }
});

/* Standing-Katz chart card in Learn, under the Equations section.
   Additive only: no existing card, pill or link is changed. */
document.addEventListener('DOMContentLoaded', () => {
  const HREF = '../WTAcademy/Charts/Standing_Katz/Standing_Katz.html';
  const holder = document.querySelector('#library-list');
  if (!holder) return;
  if (holder.querySelector('a[href="' + HREF + '"]')) return;

  const poster = 'data:image/svg+xml;base64,' + btoa(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 274" font-family="system-ui,sans-serif">' +
    '<rect width="480" height="274" fill="#122e49"/>' +
    '<path d="M40 210C90 120 130 90 170 150S250 210 300 120 380 60 440 90" fill="none" stroke="#68b1b6" stroke-width="3"/>' +
    '<text x="38" y="62" font-size="15" font-weight="700" fill="#bce2e2" letter-spacing="2">OILFIELD UNIVERSITY</text>' +
    '<text x="38" y="125" fill="white" font-size="26" font-weight="700">Standing-Katz</text>' +
    '<text x="38" y="160" fill="white" font-size="26" font-weight="700">z-factor chart</text>' +
    '</svg>');

  const CARD = '<div class="library-card" data-author="Mohamed Mansour" data-title="Standing-Katz z-factor chart and calculator" data-type="Equations">\n' +
    '<div class="text-div"><span>Equations</span><h4>Standing-Katz z-factor chart and calculator</h4><p>Mohamed Mansour</p>' +
    '<p>Read z from the digitized chart, with a sweet gas tab and a sour gas tab that applies the Wichert-Aziz correction for H2S and CO2 first.</p>' +
    '<div class="course-badges"><span class="cb cb-d">Diagram</span></div></div>\n' +
    '<div class="cat-item position-relative overflow-hidden rounded mb-2"><a class="cat-overlay text-white text-decoration-none" href="' + HREF + '">' +
    '<img alt="Standing-Katz z-factor chart" class="img-fluid" loading="lazy" src="' + poster + '"/></a></div>\n' +
    '</div>\n';

  holder.insertAdjacentHTML('afterbegin', CARD);
});
