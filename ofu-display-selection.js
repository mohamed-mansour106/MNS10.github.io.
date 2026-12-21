/* OFU prevents ordinary selection/copy of displayed web text. It is not DRM. */
(() => {
  'use strict';
  const deployed = '/MNS10.github.io./';
  const base = location.pathname.startsWith(deployed) ? deployed : '/';
  const route = location.pathname.slice(base.length);
  if (route !== 'branchsites/College/OFU.html' && !/^(branchsites\/SWT-Community\/|branchsites\/College\/OFU\/)/.test(route)) return;
  const html = document.documentElement;
  if (html.dataset.ofuDisplaySelection === 'off') return;
  html.dataset.ofuDisplaySelection = 'off';
  const editable = 'input:not([disabled]), textarea:not([disabled]), [contenteditable]:not([contenteditable="false"])';
  const style = document.createElement('style');
  style.id = 'ofu-display-selection-style';
  style.textContent = `
html[data-ofu-display-selection="off"] body,
html[data-ofu-display-selection="off"] body * {
  -webkit-user-select: none !important;
  user-select: none !important;
  -webkit-touch-callout: none;
}
html[data-ofu-display-selection="off"] body :is(${editable}),
html[data-ofu-display-selection="off"] body :is(${editable}) * {
  -webkit-user-select: text !important;
  user-select: text !important;
  -webkit-touch-callout: default;
}
html[data-ofu-display-selection="off"] body a[href] { -webkit-touch-callout: default; }
`;
  (document.head || html).appendChild(style);

  function formOrEditor(node) {
    const element = node?.nodeType === 1 ? node : node?.parentElement;
    if (!element) return false;
    if (element.isContentEditable) return true;
    return !!element.closest('input:not([disabled]), textarea:not([disabled])');
  }
  document.addEventListener('selectstart', event => {
    if (!formOrEditor(event.target)) event.preventDefault();
  }, true);
  function blockDisplayClipboard(event) {
    const selected = document.getSelection();
    if (selected && !selected.isCollapsed && !formOrEditor(selected.anchorNode) && !formOrEditor(selected.focusNode)) {
      event.preventDefault();
      return;
    }
    if (!formOrEditor(event.target) && !formOrEditor(document.activeElement)) event.preventDefault();
  }
  document.addEventListener('copy', blockDisplayClipboard, true);
  document.addEventListener('cut', blockDisplayClipboard, true);
})();

/* Shared Ask the Academy entry point; no effect outside the Academy allowlist. */
(() => {
  'use strict';
  const base = location.pathname.startsWith('/MNS10.github.io./') ? '/MNS10.github.io./' : '/';
  const prefix = base + 'branchsites/SWT-Community/';
  if (!location.pathname.startsWith(prefix) || window.top !== window) return;
  let path;
  try { path=decodeURIComponent(location.pathname.slice(prefix.length)); } catch { return; }
  if (!/^(?:WTAcademy|Learn)\//i.test(path) && !/^(?:Simulators\.html|daq\.html|simulator\/(?:index\.html)?|offshore-simulator\/(?:index\.html|choke-manifold-assembly\.html)?|simulator-guide\/(?:index\.html)?)$/i.test(path)) return;
  if (/(?:^|\/)(?:quiz\d*|exam\d*|final[-_]exam|assessment)(?:[\/. _-]|$)/i.test(path)) return;
  if (document.getElementById('ofu-academy-chat-entry')) return;
  const s = document.createElement('script');
  s.id='ofu-academy-chat-entry'; s.type='module';
  s.src=prefix+'WTAcademy/academy-chat-launcher.js?v=1';
  document.head.append(s);
})();
