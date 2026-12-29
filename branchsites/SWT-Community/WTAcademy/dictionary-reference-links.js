/* OFU Well Testing Dictionary: reference-page links + mobile table fix.
   Loaded by Dictionary.html. Additive only: no card text is changed, nothing is removed. */
(function () {
  'use strict';

  var PAGES = {
    'wellhead.html': [
      'Wellhead'
    ],
    'christmas-tree.html': [
      'Christmas tree (production tree)',
      'Production tree configurations',
      'Swab valve access'
    ],
    'choke-manifold.html': [
      'Choke manifold components',
      'Choke manifold features',
      'Choke manifold functions',
      'Choke manifold configurations',
      'Fixed and adjustable choke paths',
      'Fixed choke bean',
      'Pressure drop across a choke',
      'Where is the adjustable choke located?'
    ],
    'three-phase-separator.html': [
      'Two-phase and three-phase separators',
      'Common separator internals',
      'Pressure and level control valves',
      'Liquid carryover',
      'Separator draining and flushing',
      'Liquid-level indicators',
      'What is the pressure setting for the relief valve on separator and surge tank?'
    ],
    'strainer.html': [
      'Well-test strainer',
      'Why strainers are used',
      'Strainer and bypass paths',
      'Screen condition and differential pressure',
      'Simplex versus duplex strainers'
    ],
    'rock-catcher.html': [
      'Rock catcher',
      'Rock catcher in a test spread',
      'What a rock catcher protects',
      'Interpreting collected solids',
      'Coarse debris capture versus sand filtration'
    ],
    'water-filter-unit.html': [
      'Water filtration in well testing',
      'What water filtration protects',
      'Types of water filters',
      'Staged filtration',
      'A micron size needs an efficiency basis'
    ]
  };

  var TITLES = {};
  Object.keys(PAGES).forEach(function (slug) {
    PAGES[slug].forEach(function (t) { TITLES[t.trim()] = slug; });
  });

  var CSS = [
    /* keep wide card tables inside the card instead of pushing the page sideways */
    '.card-content{min-width:0}',
    '.card-text{max-width:100%}',
    '@media (max-width:700px){',
    '  .card-content table.card-text{display:block;width:100%;max-width:100%;',
    '    table-layout:fixed;border-collapse:collapse}',
    '  .card-content table.card-text tbody{display:block;width:100%}',
    '  .card-content table.card-text tr{display:block;width:100%}',
    '  .card-content table.card-text th,',
    '  .card-content table.card-text td{display:block;width:100%;',
    '    padding:6px 0;border-bottom:1px solid rgba(255,255,255,.12);',
    '    overflow-wrap:anywhere;word-break:break-word;white-space:normal}',
    '  .card-content table.card-text th{color:#f5a000;font-size:13px;',
    '    letter-spacing:.03em;text-transform:uppercase;background:none}',
    '}',
    '.ref-link{margin:10px 0 0;font-size:14px}',
    '.ref-link a{display:inline-block;border:1px solid #f5a000;border-radius:999px;',
    '  padding:5px 12px;color:#f5a000;text-decoration:none;font-weight:600}',
    '.ref-link a:hover{background:rgba(245,160,0,.12)}'
  ].join('\n');

  function addStyle() {
    if (document.getElementById('ofu-ref-style')) return;
    var s = document.createElement('style');
    s.id = 'ofu-ref-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function label(slug) {
    var base = slug.replace('.html', '').replace(/-/g, ' ');
    return base.replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  function linkCards() {
    var cards = document.querySelectorAll('article.card');
    var linked = 0;
    Array.prototype.forEach.call(cards, function (card) {
      var h = card.querySelector('h3');
      if (!h) return;
      var title = (h.textContent || '').replace(/\s+/g, ' ').trim();
      var slug = TITLES[title];
      if (!slug) return;
      var content = card.querySelector('.card-content') || card;
      if (content.querySelector('.ref-link')) return;
      var p = document.createElement('p');
      p.className = 'ref-link';
      var a = document.createElement('a');
      a.href = 'reference/' + slug;
      a.textContent = 'Full reference page: ' + label(slug) + ' \u2192';
      p.appendChild(a);
      content.appendChild(p);
      linked++;
    });
    return linked;
  }

  function start() {
    addStyle();
    linkCards();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
