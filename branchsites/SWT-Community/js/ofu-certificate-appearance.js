/* Presentation only. This file does not set results, issuance, or download handlers. */
(() => {
  'use strict';
  const loader = document.currentScript;
  const root = new URL('../', loader.src);
  const relativePath = decodeURIComponent(location.pathname).slice(decodeURIComponent(root.pathname).length);
  if (!location.href.startsWith(root.origin + root.pathname) || !/^Learn\/Courses\/[^/]+\/Quiz\/Quiz\.html$/.test(relativePath)) return;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('js/ofu-certificate-appearance.css', root);
  const mount = () => {
    const card = document.querySelector('#certificateSection #certificateCard');
    if (!card || card.hasAttribute('data-ofu-ornamental')) return;
    const children = [...card.children];
    const footer = children.pop();
    const name = card.querySelector('#certRecipient');
    if (children.length !== 6 || !name || !footer?.classList.contains('certificate-footer')) return;
    const lines = document.createElement('div');
    lines.className = 'certificate-lines';
    const title = name.parentElement;
    card.insertBefore(lines, children[0]);
    for (const child of children) lines.append(child);
    name.setAttribute('dir', 'auto');
    const fitName = () => title.toggleAttribute('data-long-name', [...name.textContent].length > 38);
    new MutationObserver(fitName).observe(name, { childList: true, characterData: true, subtree: true });
    fitName();
    card.setAttribute('data-ofu-ornamental', '');
  };
  stylesheet.addEventListener('load', () => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
    else mount();
  }, { once: true });
  document.head.append(stylesheet);
})();
