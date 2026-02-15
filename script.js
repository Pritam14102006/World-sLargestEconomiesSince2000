const GDP_DATA = {
  2000: [
    { rank: 1, country: 'U.S.', gdp: 10.3 },
    { rank: 2, country: 'Japan', gdp: 5.0 },
    { rank: 3, country: 'Germany', gdp: 2.0 },
    { rank: 4, country: 'UK', gdp: 1.7 },
    { rank: 5, country: 'France', gdp: 1.4 },
    { rank: 6, country: 'China', gdp: 1.2 },
    { rank: 7, country: 'Italy', gdp: 1.2 },
    { rank: 8, country: 'Canada', gdp: 0.7 },
    { rank: 9, country: 'Mexico', gdp: 0.7 },
    { rank: 10, country: 'Brazil', gdp: 0.7 },
    { rank: 11, country: 'Spain', gdp: 0.6 },
    { rank: 12, country: 'South Korea', gdp: 0.6 },
    { rank: 13, country: 'India', gdp: 0.5 },
    { rank: 14, country: 'Iran', gdp: 0.4 },
    { rank: 15, country: 'Netherlands', gdp: 0.4 },
    { rank: 16, country: 'Australia', gdp: 0.4 },
    { rank: 17, country: 'Taiwan', gdp: 0.3 },
    { rank: 18, country: 'Argentina', gdp: 0.3 },
    { rank: 19, country: 'Switzerland', gdp: 0.3 },
    { rank: 20, country: 'Russia', gdp: 0.3 }
  ],
  2025: [
    { rank: 1, country: 'U.S.', gdp: 30.6 },
    { rank: 2, country: 'China', gdp: 19.4 },
    { rank: 3, country: 'Germany', gdp: 5.0 },
    { rank: 4, country: 'Japan', gdp: 4.3 },
    { rank: 5, country: 'India', gdp: 4.1 },
    { rank: 6, country: 'UK', gdp: 4.0 },
    { rank: 7, country: 'France', gdp: 3.4 },
    { rank: 8, country: 'Italy', gdp: 2.5 },
    { rank: 9, country: 'Russia', gdp: 2.5 },
    { rank: 10, country: 'Canada', gdp: 2.3 },
    { rank: 11, country: 'Brazil', gdp: 2.3 },
    { rank: 12, country: 'Spain', gdp: 1.9 },
    { rank: 13, country: 'Mexico', gdp: 1.9 },
    { rank: 14, country: 'South Korea', gdp: 1.9 },
    { rank: 15, country: 'Australia', gdp: 1.8 },
    { rank: 16, country: 'Turkey', gdp: 1.6 },
    { rank: 17, country: 'Indonesia', gdp: 1.4 },
    { rank: 18, country: 'Netherlands', gdp: 1.3 },
    { rank: 19, country: 'Saudi Arabia', gdp: 1.3 },
    { rank: 20, country: 'Poland', gdp: 1.0 }
  ]
};

const KEY_TAKEAWAYS = [
  'The U.S. remained #1, rising from $10.3T in 2000 to $30.6T in 2025.',
  'China moved from #6 to #2 and expanded by nearly 17x in nominal GDP.',
  'India climbed from #13 to #5 and is projected to challenge for #4 next.',
  'Japan was #2 in 2000 but shifted to #4 by 2025 as China surged.',
  'The ranking reflects nominal GDP from IMF World Economic Outlook data.'
];

const state = {
  year: 2000,
  autoTimer: null
};

const els = {
  bars: document.getElementById('bars'),
  tableBody: document.getElementById('tableBody'),
  kpiGrid: document.getElementById('kpiGrid'),
  yearLabel: document.getElementById('yearLabel'),
  tableHint: document.getElementById('tableHint'),
  insightsList: document.getElementById('insightsList'),
  enteredChips: document.getElementById('enteredChips'),
  exitedChips: document.getElementById('exitedChips'),
  slopeChart: document.getElementById('slopeChart'),
  autoplay: document.getElementById('autoplay'),
  yearButtons: [...document.querySelectorAll('.year-btn')]
};

function byCountry(list) {
  return new Map(list.map((d) => [d.country, d]));
}

function renderKPIs() {
  const y2000 = GDP_DATA[2000];
  const y2025 = GDP_DATA[2025];
  const m2000 = byCountry(y2000);
  const m2025 = byCountry(y2025);

  const usGrowth = (m2025.get('U.S.').gdp / m2000.get('U.S.').gdp).toFixed(1);
  const chinaGrowth = (m2025.get('China').gdp / m2000.get('China').gdp).toFixed(1);
  const indiaShift = m2000.get('India').rank - m2025.get('India').rank;

  const top5Share2025 = (
    y2025
      .slice(0, 5)
      .reduce((sum, item) => sum + item.gdp, 0) /
    y2025.reduce((sum, item) => sum + item.gdp, 0)
  ) * 100;

  const cards = [
    { label: 'U.S. GDP Growth Factor', value: `${usGrowth}x (2000->2025)` },
    { label: 'China GDP Growth Factor', value: `${chinaGrowth}x (2000->2025)` },
    { label: 'India Rank Improvement', value: `+${indiaShift} places` },
    { label: 'Top 5 Share of Top 20 (2025)', value: `${top5Share2025.toFixed(1)}%` }
  ];

  els.kpiGrid.innerHTML = cards
    .map(
      (c) => `
      <article class="card kpi">
        <p>${c.label}</p>
        <strong>${c.value}</strong>
      </article>
    `
    )
    .join('');
}

function renderInsights() {
  els.insightsList.innerHTML = KEY_TAKEAWAYS.map((item) => `<li>${item}</li>`).join('');
}

function getRankShift(country) {
  const base = byCountry(GDP_DATA[2000]).get(country);
  const now = byCountry(GDP_DATA[2025]).get(country);

  if (!base || !now) return null;
  return base.rank - now.rank;
}

function shiftLabel(value) {
  if (value === null) return 'New/Out';
  if (value > 0) return `+${value}`;
  if (value < 0) return `${value}`;
  return '0';
}

function shiftClass(value) {
  if (value === null) return 'shift-flat';
  if (value > 0) return 'shift-up';
  if (value < 0) return 'shift-down';
  return 'shift-flat';
}

function renderYearButtons() {
  els.yearButtons.forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.year) === state.year);
  });
}

function renderBars() {
  const data = GDP_DATA[state.year];
  const max = Math.max(...data.map((d) => d.gdp));

  els.bars.innerHTML = data
    .map(
      (d) => `
      <div class="bar-row">
        <div class="rank">#${d.rank}</div>
        <div class="country">${d.country}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${(d.gdp / max) * 100}%"></div></div>
        <div class="bar-value">${d.gdp.toFixed(1)}T</div>
      </div>
    `
    )
    .join('');
}

function renderTable() {
  const data = GDP_DATA[state.year];

  els.tableBody.innerHTML = data
    .map((d) => {
      const shift = getRankShift(d.country);
      return `
      <tr>
        <td>#${d.rank}</td>
        <td>${d.country}</td>
        <td>${d.gdp.toFixed(1)}</td>
        <td class="${shiftClass(shift)}">${shiftLabel(shift)}</td>
      </tr>
    `;
    })
    .join('');
}

function renderYearMeta() {
  els.yearLabel.textContent = `Year: ${state.year}`;
  els.tableHint.textContent = `Sorted by rank for ${state.year}`;
}

function renderChurn() {
  const set2000 = new Set(GDP_DATA[2000].map((d) => d.country));
  const set2025 = new Set(GDP_DATA[2025].map((d) => d.country));

  const entered = [...set2025].filter((c) => !set2000.has(c));
  const exited = [...set2000].filter((c) => !set2025.has(c));

  els.enteredChips.innerHTML = entered.map((c) => `<span class="chip">${c}</span>`).join('');
  els.exitedChips.innerHTML = exited.map((c) => `<span class="chip">${c}</span>`).join('');
}

function renderSlopeChart() {
  const m2000 = byCountry(GDP_DATA[2000]);
  const m2025 = byCountry(GDP_DATA[2025]);
  const shared = [...m2000.keys()]
    .filter((c) => m2025.has(c))
    .map((country) => ({
      country,
      r2000: m2000.get(country).rank,
      r2025: m2025.get(country).rank
    }))
    .sort((a, b) => a.r2000 - b.r2000);

  const width = 940;
  const rowH = 24;
  const height = rowH * (shared.length + 2);
  const leftX = 220;
  const rightX = 720;

  const yForRank = (rank) => 18 + rank * rowH * 0.9;

  const lines = shared
    .map((d) => {
      const cls = d.r2025 < d.r2000 ? 'up' : d.r2025 > d.r2000 ? 'down' : 'flat';
      return `<line class="line ${cls}" x1="${leftX}" y1="${yForRank(d.r2000)}" x2="${rightX}" y2="${yForRank(d.r2025)}" />`;
    })
    .join('');

  const leftLabels = shared
    .map(
      (d) =>
        `<text x="22" y="${yForRank(d.r2000) + 4}">#${d.r2000} ${d.country}</text>`
    )
    .join('');

  const rightLabels = shared
    .map(
      (d) =>
        `<text x="${rightX + 12}" y="${yForRank(d.r2025) + 4}">#${d.r2025} ${d.country}</text>`
    )
    .join('');

  const svg = `
    <svg class="slope-svg" viewBox="0 0 ${width} ${height}" width="100%" height="${height}" role="img" aria-label="Slope chart from 2000 to 2025 rankings">
      <text x="22" y="16" font-weight="700">2000</text>
      <text x="${rightX + 12}" y="16" font-weight="700">2025</text>
      ${lines}
      ${leftLabels}
      ${rightLabels}
    </svg>
  `;

  els.slopeChart.innerHTML = svg;
}

function renderAll() {
  renderYearButtons();
  renderYearMeta();
  renderBars();
  renderTable();
}

function setYear(year) {
  state.year = year;
  renderAll();
}

function toggleAutoPlay(enabled) {
  if (state.autoTimer) {
    clearInterval(state.autoTimer);
    state.autoTimer = null;
  }

  if (!enabled) return;

  state.autoTimer = setInterval(() => {
    setYear(state.year === 2000 ? 2025 : 2000);
  }, 2200);
}

function bindEvents() {
  els.yearButtons.forEach((btn) => {
    btn.addEventListener('click', () => setYear(Number(btn.dataset.year)));
  });

  els.autoplay.addEventListener('change', (e) => {
    toggleAutoPlay(e.target.checked);
  });
}

function init() {
  renderKPIs();
  renderInsights();
  renderChurn();
  renderSlopeChart();
  bindEvents();
  renderAll();
}

init();
