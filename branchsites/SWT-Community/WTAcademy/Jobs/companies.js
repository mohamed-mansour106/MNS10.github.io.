(function () {
  'use strict';
  const byId = id => document.getElementById(id);
  const tabs = ['jobs-tab', 'companies-tab'].map(byId);
  const panels = ['jobs-panel', 'companies-panel'].map(byId);
  const typeNames = { provider: 'Well testing companies', agency: 'Recruitment agencies' };
  const query = byId('dir-query'), types = byId('dir-types'), country = byId('dir-country');
  const countryQuery = byId('dir-country-query'), countryOptions = byId('dir-country-options');
  const countryCurrent = byId('dir-country-current'), countryEmpty = byId('dir-country-empty');
  let selectedType = '', selectedCountry = '', countries = [];
  const summary = byId('dir-summary'), list = byId('dir-list');
  let phase = 'idle', companies = [], checked = '';
  const el = (tag, text, className) => {
    const n = document.createElement(tag);
    if (text != null) n.textContent = text;
    if (className) n.className = className;
    return n;
  };
  function webLink(text, href) {
    if (typeof href !== 'string') return null;
    try {
      const url = new URL(href);
      if (url.protocol !== 'https:' || url.username || url.password) return null;
      const a = el('a', text); a.href = url.href; a.target = '_blank';
      a.rel = 'noopener noreferrer nofollow'; return a;
    } catch { return null; }
  }
  function mailLink(address) {
    if (typeof address !== 'string' || !/^[a-z0-9._+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/i.test(address)) return null;
    const a = el('a', address); a.href = 'mailto:' + address; return a;
  }
  function choose(i) {
    tabs.forEach((tab, index) => {
      tab.setAttribute('aria-selected', String(index === i));
      tab.tabIndex = i === index ? 0 : -1;
      panels[index].hidden = i !== index;
    });
    if (i === 1 && phase !== 'done' && phase !== 'loading') load();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => choose(i));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') next = (i + 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault(); choose(next); tabs[next].focus();
    });
  });
  function dateText(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(value)) return '';
    const date = new Date(value + 'T12:00:00Z');
    return Number.isNaN(+date) ? '' : new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
  }
  function evidence(label, url, date) {
    const parts = [];
    const source = webLink(label, url);
    if (source) parts.push(source);
    if (dateText(date)) parts.push(' · ' + dateText(date));
    return parts;
  }
  function row(facts, label, value, text, citations = []) {
    const r = el('div'), dd = el('dd');
    r.append(el('dt', label), dd);
    dd.append(value || text);
    if (citations.length) { const s = el('small'); s.append(...citations); dd.append(el('br'), s); }
    facts.append(r);
  }
  function card(c) {
    const d = el('details', null, 'dir-card');
    const sum = el('summary');
    const initials = c.name.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
    const mark = el('span', initials, 'dir-mark'); mark.setAttribute('aria-hidden', 'true');
    const title = el('span'); title.append(el('span', c.name, 'dir-name'), el('span', c.specialty, 'dir-short'));
    const arrow = el('span', '›', 'dir-arrow'); arrow.setAttribute('aria-hidden', 'true');
    sum.append(mark, title, arrow); d.append(sum);
    const body = el('div', null, 'dir-details');
    const dl = el('dl', null, 'dir-facts');
    row(dl, c.geoLabel || (c.type === 'agency' ? 'Recruiting presence' : 'Country presence'), null, c.countries.join(', ') || 'Not verified', evidence('Coverage source', c.geography));
    row(dl, 'Company email', mailLink(c.email), 'No public email verified');
    row(dl, 'HR / recruitment', mailLink(c.hr) || webLink(c.type === 'agency' ? 'Recruitment page' : 'Official careers page', c.careers), 'No public hiring contact verified');
    if (c.rating) row(dl, 'Employee rating', null, c.rating.score.toFixed(1) + '/5' + (c.rating.reviews ? ' · ' + c.rating.reviews.toLocaleString('en-GB') + ' reviews' : ''), evidence(c.rating.source, c.rating.url, c.rating.checked));
    else row(dl, 'Employee rating', null, 'No public rating verified');
    if (c.pay) row(dl, 'Posted operator pay', null, c.pay.label, evidence(c.pay.source, c.pay.url, c.pay.posted));
    const links = el('div', null, 'dir-links');
    const website = webLink('Website ↗', c.website), contact = webLink('Contact ↗', c.contact), linkedin = webLink('LinkedIn ↗', c.linkedin);
    [website, contact, linkedin].filter(Boolean).forEach(link => links.append(link));
    if (c.hr && c.careers) { const careers = webLink('Careers ↗', c.careers); if (careers) links.append(careers); }
    const sources = el('p', null, 'dir-sources');
    const verification = webLink(c.type === 'agency' ? 'Recruitment source' : 'Service source', c.evidence);
    if (verification) sources.append(verification);
    if (checked) sources.append('Profile checked ' + dateText(checked));
    body.append(el('p', c.description, 'dir-blurb'), dl);
    if (links.childElementCount) body.append(links);
    body.append(sources); d.append(body);
    return d;
  }
  function render() {
    if (phase !== 'done') return;
    const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const found = companies.filter(c => (!selectedType || c.type === selectedType) && (!selectedCountry || c.countries.includes(selectedCountry)) && terms.every(term => [c.name, c.specialty, c.description, ...(c.aliases || []), ...c.countries].join(' ').toLowerCase().includes(term)));
    summary.textContent = `${found.length} ${found.length === 1 ? 'company' : 'companies'}`;
    list.replaceChildren();
    if (!found.length) { list.append(el('p', 'No companies match these filters.', 'empty')); return; }
    Object.keys(typeNames).forEach(key => {
      const rows = found.filter(c => c.type === key);
      if (!rows.length) return;
      const h = el('h3', typeNames[key], 'dir-count'); h.append(el('small', '(' + rows.length + ')'));
      const g = el('div', null, 'dir-grid'); rows.forEach(c => g.append(card(c))); list.append(h, g);
    });
  }
  async function load() {
    phase = 'loading'; summary.textContent = 'Loading companies…'; list.replaceChildren();
    try {
      const result = await fetch('companies.json', { cache: 'no-cache' });
      if (!result.ok) throw new Error('Directory not available');
      const data = await result.json();
      if (!Array.isArray(data.companies)) throw new Error('Missing directory');
      checked = data.checked;
      companies = data.companies.filter(c => c && typeof c.name === 'string' && Object.hasOwn(typeNames, c.type) && Array.isArray(c.countries)).sort((a, b) => a.name.localeCompare(b.name));
      countries = [...new Set(companies.flatMap(c => c.countries))].sort((a, b) => a.localeCompare(b));
      countryPicker();
      phase = 'done'; render();
    } catch {
      phase = 'failed'; summary.textContent = 'The directory could not be loaded.';
      const retry = el('button', 'Try again', 'btn'); retry.type = 'button'; retry.addEventListener('click', load); list.append(retry);
    }
  }
  function countryPicker() {
    const q = countryQuery.value.trim().toLowerCase();
    const filtered = countries.filter(name => name.toLowerCase().includes(q));
    countryOptions.replaceChildren();
    countryEmpty.hidden = !q || filtered.length > 0;
    const names = q ? filtered : ['', ...filtered];
    if (!q && selectedCountry) {
      const selectedIndex = names.indexOf(selectedCountry);
      if (selectedIndex > 0) names.splice(1, 0, names.splice(selectedIndex, 1)[0]);
    }
    names.forEach(name => {
      const btn = el('button', name || 'All countries');
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(selectedCountry === name));
      btn.addEventListener('click', () => {
        selectedCountry = name;
        countryCurrent.textContent = name || 'All countries';
        country.open = false;
        countryQuery.value = '';
        countryPicker();
        render();
        country.querySelector('summary').focus({ preventScroll: true });
      });
      countryOptions.append(btn);
    });
  }
  types.addEventListener('click', event => {
    const btn = event.target.closest('button[data-type]');
    if (!btn || !types.contains(btn)) return;
    selectedType = btn.dataset.type;
    for (const choice of types.querySelectorAll('button')) choice.setAttribute('aria-pressed', String(choice === btn));
    render();
  });
  country.addEventListener('keydown', event => {
    if (country.open && event.key === 'Escape') {
      event.preventDefault();
      country.open = false;
      country.querySelector('summary').focus();
    }
  });
  query.addEventListener('input', render);
  countryQuery.addEventListener('input', countryPicker);
  window.addEventListener('hashchange', () => { if (location.hash === '#companies') choose(1); });
  if (location.hash === '#companies') choose(1);
})();
