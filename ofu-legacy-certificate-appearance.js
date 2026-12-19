/* Presentation only: preserve the legacy award's wording, fields and generator. */
(() => {
  'use strict';
  const ownScript = document.currentScript;
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('ofu-legacy-certificate-appearance.css',ownScript.src);
  function mount() {
    const card = document.querySelector('#popupCertificate .certificate-container');
    const footer = card?.querySelector('.certificate-footer');
    if (!card || !footer || footer.parentElement !== card || card.hasAttribute('data-ofu-legacy-art')) return;
    const textLines = [...card.children].filter(node=>node!==footer && node.tagName!=='BR');
    if (textLines.length !== 6 || !textLines[0].classList.contains('certificate-header')) return;
    const lines = document.createElement('div');
    lines.className = 'ofu-legacy-certificate-lines';
    card.insertBefore(lines, textLines[0]);
    for (const node of textLines) lines.append(node);
    const holder = card.querySelector('.certificate-title');
    const sizeForName = () => {
      if (!holder) return;
      const name = holder.textContent.trim();
      holder.toggleAttribute('data-long-name', [...name].length > 35);
      holder.toggleAttribute('data-uppercase-name', getComputedStyle(holder).textTransform === 'uppercase' || (/[A-Z]/.test(name) && name === name.toUpperCase()));
    };
    if (holder) new MutationObserver(sizeForName).observe(holder,{ childList:true,characterData:true,subtree:true });
    sizeForName();
    card.setAttribute('data-ofu-legacy-art','');
  }
  style.addEventListener('load',() => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
    else mount();
  },{once:true});
  document.head.append(style);
})();
