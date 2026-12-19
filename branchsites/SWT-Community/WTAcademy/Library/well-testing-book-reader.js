(() => {
  'use strict';
  const id = (name) => document.getElementById('book-' + name);
  const [prev, next, zoomOut, zoomIn, indicator, status, stage, download] =
    ['prev','next','out','in','page-count','status','stage','download'].map(id);
  let doc;
  let pageNo = 1;
  let zoom = 1;
  let sequence = 0;
  let resizeTimer;
  let currentRender;

  function controls() {
    prev.disabled = !doc || pageNo <= 1;
    next.disabled = !doc || pageNo >= doc.numPages;
    zoomOut.disabled = !doc || zoom <= 1;
    zoomIn.disabled = !doc || zoom >= 2.5;
  }

  function warning() {
    stage.replaceChildren();
    status.classList.add('warning');
    status.textContent = 'The page could not be displayed here. Use Download PDF or the EPA source above.';
  }

  async function render(resetScroll) {
    if (!doc) return;
    const token = ++sequence;
    if (currentRender) currentRender.cancel();
    const number = pageNo;
    controls();
    status.classList.remove('warning');
    status.textContent = '';
    indicator.textContent = `Page ${number} of ${doc.numPages}`;
    try {
      const page = await doc.getPage(number);
      if (token !== sequence) return;
      const natural = page.getViewport({scale:1});
      const width = Math.min(Math.max(stage.clientWidth - 4, 100), 880) * zoom;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const viewport = page.getViewport({scale:width / natural.width * dpr});
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.style.width = `${width}px`;
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', `Rendered document page ${number} of ${doc.numPages}`);
      currentRender = page.render({canvasContext:canvas.getContext('2d'), viewport});
      await currentRender.promise;
      if (token !== sequence) return;
      currentRender = null;
      stage.replaceChildren(canvas);
      if (resetScroll) stage.scrollTo(0, 0);
    } catch (error) {
      if (token === sequence && error.name !== 'RenderingCancelledException') warning();
    }
  }

  prev.addEventListener('click', () => { if (doc && pageNo > 1) { pageNo--; render(true); } });
  next.addEventListener('click', () => { if (doc && pageNo < doc.numPages) { pageNo++; render(true); } });
  zoomOut.addEventListener('click', () => { if (doc) { zoom = Math.max(1, zoom - .25); render(false); } });
  zoomIn.addEventListener('click', () => { if (doc) { zoom = Math.min(2.5, zoom + .25); render(false); } });
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => render(false), 120); });

  (async () => {
    try {
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdf.worker.min.js';
      doc = await pdfjsLib.getDocument({url:download.href, isEvalSupported:false}).promise;
      await render(true);
    } catch (_) {
      indicator.textContent = 'PDF unavailable';
      warning();
    }
  })();
})();
