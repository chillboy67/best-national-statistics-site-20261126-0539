// main.js — wires up the Japan by Numbers site: hash routing, charts,
// the prefecture explorer, the yen converter and the prefecture comparer.
import { POPULATION, ECONOMY, HEALTH, EDUCATION, PREFECTURES, FACTS } from './data.js';
import { lineChart, barChart, shareBars, donutChart } from './charts.js';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const SECTIONS = ['overview', 'population', 'economy', 'health', 'education', 'regions', 'tools'];

function showSection(id) {
  const target = SECTIONS.includes(id) ? id : 'overview';
  $$('.page-section').forEach((sec) => {
    sec.hidden = sec.id !== 'page-' + target;
  });
  $$('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.dataset.section === target);
    if (a.dataset.section === target) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  const title = $('#page-' + target + ' h2');
  if (title) document.title = title.textContent + ' — Japan by Numbers';
  window.scrollTo({ top: 0 });
}

window.addEventListener('hashchange', () => {
  showSection(location.hash.replace('#', '') || 'overview');
});

// ---- Overview: key-facts grid -------------------------------------------
function renderFacts() {
  $('#fact-grid').innerHTML = FACTS.map((f) => `
    <article class="fact-card">
      <div class="fact-label">${f.label}</div>
      <div class="fact-value">${f.value}</div>
      <div class="fact-meta">${f.year} · ${f.source}</div>
    </article>`).join('');
}

// ---- Population ----------------------------------------------------------
let popRange = 'all';
function renderPopChart() {
  const trend = POPULATION.trend.filter((d) => {
    if (popRange === 'recent') return d.year >= 2000;
    if (popRange === 'postwar') return d.year <= 1990;
    return true;
  });
  $('#pop-chart').innerHTML = lineChart(
    trend.map((d) => ({ x: String(d.year), y: d.pop })),
    { label: 'Japan population 1950 to 2024, millions' },
  );
  $$('#pop-range button').forEach((b) => b.classList.toggle('on', b.dataset.range === popRange));
}

let ageYear = '2024';
function renderAge() {
  const data = ageYear === '2024' ? POPULATION.age2024 : POPULATION.age2000;
  $('#age-donut').innerHTML = donutChart(
    data.map((d) => ({ label: d.group, value: d.share })),
    { label: 'Age structure ' + ageYear },
  );
  $('#age-legend').innerHTML = data.map((d, i) => `
    <li><span class="swatch" style="background:${['#c8102e', '#2b4a7f', '#e8a33d'][i]}"></span>
    Age ${d.group}: <strong>${d.share}%</strong></li>`).join('');
  $$('#age-toggle button').forEach((b) => b.classList.toggle('on', b.dataset.year === ageYear));
}

// ---- Economy -------------------------------------------------------------
function renderEconomy() {
  $('#gdp-chart').innerHTML = barChart(
    ECONOMY.gdpByYear.map((d) => ({ label: String(d.year).slice(2), value: d.gdp })),
    { label: 'Nominal GDP 2015 to 2024, trillion yen', unit: '¥ trillion, nominal', highlight: 9 },
  );
  $('#sector-chart').innerHTML = shareBars(
    ECONOMY.sectors.map((d) => ({ label: d.name, value: d.share })),
    { label: 'Share of gross value added by sector' },
  );
  $('#export-chart').innerHTML = shareBars(
    ECONOMY.topExports.map((d) => ({ label: d.item, value: d.share })),
    { label: 'Top export goods, share of exports', color: '#c8102e' },
  );
}

// ---- Health & education --------------------------------------------------
function renderHealthEdu() {
  $('#cause-chart').innerHTML = shareBars(
    HEALTH.causes.map((d) => ({ label: d.cause, value: d.share })),
    { label: 'Leading causes of death, share of all deaths', color: '#2b4a7f' },
  );
  $('#enrol-chart').innerHTML = shareBars(
    EDUCATION.enrolment.map((d) => ({ label: d.level, value: d.rate })),
    { label: 'Enrolment rate by level', color: '#2b4a7f' },
  );
  $('#pisa').innerHTML = `
    <p class="big-number">${EDUCATION.pisa2022.maths}</p>
    <p>Mathematics score, PISA 2022 (OECD average: 472)</p>
    <p>Reading <strong>${EDUCATION.pisa2022.reading}</strong> · Science <strong>${EDUCATION.pisa2022.science}</strong></p>`;
}

// ---- Regions: searchable, sortable prefecture table ----------------------
let sortKey = 'pop';
let sortDir = -1;
let regionFilter = 'all';
let query = '';

function filteredPrefectures() {
  return PREFECTURES.filter((p) => {
    const okRegion = regionFilter === 'all' || p.region === regionFilter;
    const okQuery = !query || (p.name + ' ' + p.capital).toLowerCase().includes(query);
    return okRegion && okQuery;
  }).sort((a, b) => (a[sortKey] > b[sortKey] ? sortDir : -sortDir));
}

function renderTable() {
  const rows = filteredPrefectures();
  $('#pref-rows').innerHTML = rows.map((p) => `
    <tr><td>${p.name}</td><td>${p.region}</td><td>${p.capital}</td>
    <td class="num">${p.pop.toFixed(2)}</td><td class="num">${p.area.toLocaleString('en-US')}</td>
    <td class="num">${p.density.toLocaleString('en-US')}</td></tr>`).join('')
    || '<tr><td colspan="6">No prefecture matches that search.</td></tr>';
  $('#pref-count').textContent = rows.length + ' of ' + PREFECTURES.length + ' prefectures shown';
  $$('#pref-table th[data-sort]').forEach((th) => {
    th.textContent = th.textContent.replace(/ [▲▼]$/, '');
    if (th.dataset.sort === sortKey) th.textContent += sortDir === -1 ? ' ▼' : ' ▲';
  });
}

// ---- Tools: yen converter + prefecture comparer --------------------------
function convertYen() {
  const amount = parseFloat($('#yen-amount').value);
  const rate = parseFloat($('#yen-rate').value);
  const out = $('#yen-result');
  if (!Number.isFinite(amount) || amount <= 0) { out.textContent = 'Enter an amount in yen above.'; return; }
  if (!Number.isFinite(rate) || rate <= 0) { out.textContent = 'Enter a valid yen-per-dollar rate.'; return; }
  const usd = amount / rate;
  const share = ((amount / 1e12 / ECONOMY.gdpNominal.value) * 100);
  const perCapita = amount / (POPULATION.latest.value * 1e6);
  out.innerHTML = `¥${amount.toLocaleString('en-US')} ≈ <strong>$${usd.toLocaleString('en-US', { maximumFractionDigits: 2 })}</strong>
    at ¥${rate} per dollar.<br>That is <strong>${share.toFixed(4)}%</strong> of Japan's 2024 GDP
    (¥${ECONOMY.gdpNominal.value} trillion) and <strong>¥${perCapita.toLocaleString('en-US', { maximumFractionDigits: 0 })}</strong> per person.`;
}

function comparePrefectures() {
  const a = PREFECTURES.find((p) => p.name === $('#cmp-a').value);
  const b = PREFECTURES.find((p) => p.name === $('#cmp-b').value);
  if (!a || !b) return;
  const bigger = a.pop >= b.pop ? a : b;
  const ratio = (Math.max(a.pop, b.pop) / Math.min(a.pop, b.pop)).toFixed(1);
  const denser = a.density >= b.density ? a : b;
  $('#cmp-result').innerHTML = `
    <table class="cmp-table"><thead><tr><th></th><th>${a.name}</th><th>${b.name}</th></tr></thead>
    <tbody>
    <tr><td>Population (m)</td><td>${a.pop.toFixed(2)}</td><td>${b.pop.toFixed(2)}</td></tr>
    <tr><td>Area (km²)</td><td>${a.area.toLocaleString('en-US')}</td><td>${b.area.toLocaleString('en-US')}</td></tr>
    <tr><td>Density (per km²)</td><td>${a.density.toLocaleString('en-US')}</td><td>${b.density.toLocaleString('en-US')}</td></tr>
    <tr><td>Capital</td><td>${a.capital}</td><td>${b.capital}</td></tr>
    </tbody></table>
    <p><strong>${bigger.name}</strong> has ${ratio}× the population of ${bigger === a ? b.name : a.name},
    and <strong>${denser.name}</strong> is the more densely settled of the two.</p>`;
}

function fillCompareSelects() {
  const opts = PREFECTURES.map((p) => `<option value="${p.name}">${p.name}</option>`).join('');
  $('#cmp-a').innerHTML = opts;
  $('#cmp-b').innerHTML = opts;
  $('#cmp-a').value = 'Tokyo';
  $('#cmp-b').value = 'Osaka';
}

function init() {
  renderFacts();
  renderPopChart();
  renderAge();
  renderEconomy();
  renderHealthEdu();
  renderTable();
  fillCompareSelects();
  comparePrefectures();

  $$('#pop-range button').forEach((b) => b.addEventListener('click', () => {
    popRange = b.dataset.range; renderPopChart();
  }));
  $$('#age-toggle button').forEach((b) => b.addEventListener('click', () => {
    ageYear = b.dataset.year; renderAge();
  }));
  $$('#pref-table th[data-sort]').forEach((th) => th.addEventListener('click', () => {
    const key = th.dataset.sort;
    if (key === sortKey) sortDir = -sortDir;
    else { sortKey = key; sortDir = key === 'name' || key === 'region' || key === 'capital' ? 1 : -1; }
    renderTable();
  }));
  $('#pref-search').addEventListener('input', (e) => { query = e.target.value.trim().toLowerCase(); renderTable(); });
  $('#pref-region').addEventListener('change', (e) => { regionFilter = e.target.value; renderTable(); });
  $('#yen-convert').addEventListener('click', convertYen);
  $('#yen-amount').addEventListener('keydown', (e) => { if (e.key === 'Enter') convertYen(); });
  $('#cmp-a').addEventListener('change', comparePrefectures);
  $('#cmp-b').addEventListener('change', comparePrefectures);
  $('#cmp-swap').addEventListener('click', () => {
    const tmp = $('#cmp-a').value;
    $('#cmp-a').value = $('#cmp-b').value;
    $('#cmp-b').value = tmp;
    comparePrefectures();
  });

  showSection(location.hash.replace('#', '') || 'overview');
}

document.addEventListener('DOMContentLoaded', init);
