// charts.js — draws every chart on the site as inline SVG. No libraries,
// no network: pure string building from the numbers in data.js.
const NS = 'http://www.w3.org/2000/svg';

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="${NS}">`;
}

function niceTicks(min, max, count) {
  // Snap the step to a round 1/2/5 × 10^n value so axis labels read cleanly.
  const raw = (max - min) / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10) * mag;
  const start = Math.ceil(min / step) * step;
  const out = [];
  for (let v = start; v <= max; v += step) out.push(Math.round(v * 100) / 100);
  return out;
}

// Line chart: points is [{x: label, y: number}], yLabel shown on the axis.
export function lineChart(points, opts) {
  const w = 640, h = 300, padL = 46, padR = 14, padT = 18, padB = 34;
  const ys = points.map((p) => p.y);
  let min = Math.min(...ys), max = Math.max(...ys);
  const span = max - min || 1;
  min -= span * 0.15; max += span * 0.15;
  const xAt = (i) => padL + (i * (w - padL - padR)) / (points.length - 1);
  const yAt = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min);
  const ticks = niceTicks(min, max, 4);
  let s = svgOpen(w, h, opts.label || 'Line chart');
  for (const t of ticks) {
    if (t < min || t > max) continue;
    s += `<line x1="${padL}" y1="${yAt(t)}" x2="${w - padR}" y2="${yAt(t)}" stroke="#e3e6ee" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${yAt(t) + 4}" text-anchor="end" font-size="11" fill="#5b6472">${t}</text>`;
  }
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
  s += `<path d="${line} L${xAt(points.length - 1).toFixed(1)},${h - padB} L${xAt(0).toFixed(1)},${h - padB} Z" fill="#c8102e" fill-opacity="0.07"/>`;
  s += `<path d="${line}" fill="none" stroke="#c8102e" stroke-width="2.5" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    s += `<circle cx="${xAt(i)}" cy="${yAt(p.y)}" r="3.5" fill="#fff" stroke="#c8102e" stroke-width="2"/>`;
    if (i % 2 === 0 || i === points.length - 1) {
      s += `<text x="${xAt(i)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="#5b6472">${p.x}</text>`;
      s += `<text x="${xAt(i)}" y="${yAt(p.y) - 9}" text-anchor="middle" font-size="11" font-weight="600" fill="#1b2a4a">${p.y}</text>`;
    }
  });
  s += `<text x="${padL}" y="${h - 12}" font-size="11" fill="#5b6472"></text></svg>`;
  return s;
}

// Vertical bar chart: items is [{label, value}], valueLabel is the unit text.
export function barChart(items, opts) {
  const w = 640, h = 300, padL = 46, padR = 10, padT = 22, padB = 36;
  const max = Math.max(...items.map((d) => d.value)) * 1.12;
  const slot = (w - padL - padR) / items.length;
  const barW = Math.min(44, slot * 0.62);
  const yAt = (v) => padT + ((max - v) * (h - padT - padB)) / max;
  let s = svgOpen(w, h, opts.label || 'Bar chart');
  for (let g = 0; g <= 4; g++) {
    const v = (max / 4) * g;
    s += `<line x1="${padL}" y1="${yAt(v)}" x2="${w - padR}" y2="${yAt(v)}" stroke="#e3e6ee" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${yAt(v) + 4}" text-anchor="end" font-size="11" fill="#5b6472">${Math.round(v)}</text>`;
  }
  items.forEach((d, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const y = yAt(d.value);
    const fill = opts.highlight === i ? '#c8102e' : '#2b4a7f';
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${(h - padB - y).toFixed(1)}" rx="3" fill="${fill}"/>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#1b2a4a">${d.value}</text>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="#5b6472">${d.label}</text>`;
  });
  if (opts.unit) s += `<text x="${padL}" y="12" font-size="11" fill="#5b6472">${opts.unit}</text>`;
  return s + '</svg>';
}

// Horizontal share bars: items is [{label, value}] where value is a percent.
export function shareBars(items, opts) {
  const rowH = 34, padL = 8, w = 640;
  const h = items.length * rowH + 16;
  const max = Math.max(...items.map((d) => d.value));
  let s = svgOpen(w, h, opts.label || 'Share bars');
  items.forEach((d, i) => {
    const y = 8 + i * rowH;
    const barW = (d.value / max) * 300;
    s += `<text x="${padL}" y="${y + 15}" font-size="12" fill="#1b2a4a">${d.label}</text>`;
    s += `<rect x="250" y="${y + 2}" width="${barW.toFixed(1)}" height="16" rx="3" fill="${opts.color || '#2b4a7f'}"/>`;
    s += `<text x="${(258 + barW).toFixed(1)}" y="${y + 15}" font-size="12" font-weight="600" fill="#1b2a4a">${d.value}%</text>`;
  });
  return s + '</svg>';
}

// Donut chart for age structure: items is [{label, value}] in percent.
export function donutChart(items, opts) {
  const size = 260, cx = 130, cy = 130, r = 88, inner = 58;
  const colors = ['#c8102e', '#2b4a7f', '#e8a33d'];
  const total = items.reduce((a, d) => a + d.value, 0);
  let s = svgOpen(size, size, opts.label || 'Donut chart');
  let angle = -Math.PI / 2;
  items.forEach((d, i) => {
    const frac = d.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    s += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
  });
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="700" fill="#1b2a4a">${items[items.length - 1].value}%</text>`;
  s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#5b6472">aged 65+</text>`;
  return s + '</svg>';
}
