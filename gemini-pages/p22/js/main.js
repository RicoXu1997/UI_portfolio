/* ============================================================
   p22 — 页面分析（商户工作台 · 渔资采购系统商户平台）
   Pure Vanilla ES6 JavaScript · Zero dependencies
   Dynamic Orthogonal Leader Lines + Live Charts & Cross-Filter
   ============================================================ */

(() => {
  'use strict';

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const KPI_DATASETS = {
    week: {
      total: 3652,
      todaySales: 3652,
      monthSales: 10258,
      todayOrders: 3652,
      pendingShip: 10258,
      pendingPick: 3652,
      afterSale: 10258
    },
    month: {
      total: 4820,
      todaySales: 4190,
      monthSales: 28640,
      todayOrders: 412,
      pendingShip: 1280,
      pendingPick: 536,
      afterSale: 94
    },
    custom: {
      total: 5316,
      todaySales: 5088,
      monthSales: 34120,
      todayOrders: 486,
      pendingShip: 960,
      pendingPick: 418,
      afterSale: 62
    }
  };

  const TREND_DATASETS = {
    week: {
      dates: ['2024-12-30', '2024-12-31', '2025-01-01', '2025-01-02', '2025-01-03', '2025-01-04', '2025-01-05'],
      values: [228, 318, 336, 224, 206, 162, 256],
      max: 400,
      ticks: [0, 100, 200, 300, 400]
    },
    month: {
      dates: ['2024-12-06', '2024-12-11', '2024-12-16', '2024-12-21', '2024-12-26', '2024-12-31', '2025-01-05'],
      values: [165, 240, 290, 260, 355, 318, 378],
      max: 400,
      ticks: [0, 100, 200, 300, 400]
    },
    custom: {
      dates: ['2024-11-01', '2024-11-11', '2024-11-21', '2024-12-01', '2024-12-15', '2024-12-25', '2025-01-05'],
      values: [190, 368, 285, 248, 312, 276, 342],
      max: 400,
      ticks: [0, 100, 200, 300, 400]
    }
  };

  const CATEGORIES = [
    { name: '生鲜水产', color: '#3B94F6', share: 24, count: 4, orders: 379, oPct: '35%', amount: '10000.00', aPct: '20%' },
    { name: '养殖器械', color: '#F58B00', share: 16, count: 4, orders: 379, oPct: '35%', amount: '10000.00', aPct: '20%' },
    { name: '渔需百货', color: '#4F5AF6', share: 15, count: 4, orders: 379, oPct: '35%', amount: '10000.00', aPct: '20%' },
    { name: '饲料动保', color: '#F4728D', share: 13, count: 4, orders: 379, oPct: '35%', amount: '10000.00', aPct: '20%' },
    { name: '零食糕点', color: '#26A69A', share: 11, count: 4, orders: 379, oPct: '35%', amount: '10000.00', aPct: '20%' },
    { name: '健康食品', color: '#F0CA33', share: 8,  count: 4, orders: 379, oPct: '35%', amount: '10000.00', aPct: '20%' },
    { name: '家居百货', color: '#7EB326', share: 7,  count: 4, orders: 379, oPct: '35%', amount: '10000.00', aPct: '20%' },
    { name: '船舶汽修', color: '#A462F5', share: 6,  count: 4, orders: 379, oPct: '35%', amount: '10000.00', aPct: '20%' }
  ];

  const PERIOD_MULT = { week: 1, month: 3.4, quarter: 9.2, custom: 2.1 };

  const state = {
    trendPeriod: 'week',
    catPeriod: 'week',
    focusModule: null, // 'kpi' | 'trend' | 'donut' | null
    hotCategory: null, // index 0..7 | null
    trendHoverIdx: null
  };

  // Cached DOM
  const root = document.documentElement;
  const slide = document.getElementById('slide');
  const leaderSvg = document.getElementById('leaderSvg');
  const boardStage = document.getElementById('boardStage');
  const adminFrame = document.getElementById('adminFrame');

  const popKpi = document.getElementById('popKpi');
  const popTrend = document.getElementById('popTrend');
  const popDonut = document.getElementById('popDonut');

  const anchorKpi = document.getElementById('anchorKpi');
  const anchorTrend = document.getElementById('anchorTrend');
  const anchorDonut = document.getElementById('anchorDonut');

  const trendChartWrap = document.getElementById('trendChartWrap');
  const trendSvg = document.getElementById('trendSvg');
  const trendFloatTip = document.getElementById('trendFloatTip');
  const tftDate = document.getElementById('tftDate');
  const tftVal = document.getElementById('tftVal');

  const donutSvg = document.getElementById('donutSvg');
  const miniDonutSvg = document.getElementById('miniDonutSvg');
  const donutLegend = document.getElementById('donutLegend');
  const dcLbl = document.getElementById('dcLbl');
  const dcVal = document.getElementById('dcVal');
  const catTableBody = document.getElementById('catTableBody');

  const btnReplay = document.getElementById('btnReplay');
  const btnTheme = document.getElementById('btnTheme');
  const hoverTip = document.getElementById('hoverTip');

  // ==================== Settle Timer ====================
  let settleTimer = null;
  let kpiRaf = null;

  function snapKpis(period = state.trendPeriod) {
    if (kpiRaf) { cancelAnimationFrame(kpiRaf); kpiRaf = null; }
    const data = KPI_DATASETS[period] || KPI_DATASETS.week;
    document.querySelectorAll('[data-kpi-field]').forEach((el) => {
      const k = el.dataset.kpiField;
      if (data[k] !== undefined) el.textContent = String(data[k]);
    });
  }

  function animateKpis(period = state.trendPeriod, delayMs = 0) {
    const data = KPI_DATASETS[period] || KPI_DATASETS.week;
    if (reducedMotion) { snapKpis(period); return; }
    if (kpiRaf) cancelAnimationFrame(kpiRaf);
    const nodes = Array.from(document.querySelectorAll('[data-kpi-field]')).map((el) => ({
      el,
      target: data[el.dataset.kpiField] || 0
    }));
    const dur = 480;
    const start = performance.now() + delayMs;
    const tick = (now) => {
      if (now < start) { kpiRaf = requestAnimationFrame(tick); return; }
      const p = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      nodes.forEach(({ el, target }) => {
        el.textContent = String(Math.round(target * ease));
      });
      if (p < 1) kpiRaf = requestAnimationFrame(tick);
      else { kpiRaf = null; snapKpis(period); }
    };
    kpiRaf = requestAnimationFrame(tick);
  }

  function scheduleSettle() {
    clearTimeout(settleTimer);
    slide.classList.remove('is-settled');
    animateKpis(state.trendPeriod, 140);
    settleTimer = setTimeout(() => {
      slide.classList.add('is-settled');
      snapKpis(state.trendPeriod);
      drawLeaderLines();
    }, 860);
  }

  function settleNow() {
    clearTimeout(settleTimer);
    slide.classList.add('is-settled');
    snapKpis(state.trendPeriod);
  }

  // ==================== Hover Tooltip (Strictly ABOVE) ====================
  let tipTarget = null;
  function showTip(el) {
    const text = el.getAttribute('data-tip');
    if (!text) return;
    tipTarget = el;
    hoverTip.textContent = text;
    hoverTip.setAttribute('aria-hidden', 'false');
    hoverTip.classList.add('is-show');
    positionTip(el);
  }

  function positionTip(el) {
    const rect = el.getBoundingClientRect();
    const tw = hoverTip.offsetWidth;
    const th = hoverTip.offsetHeight;
    const pad = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isLeft = el.getAttribute('data-tip-pos') === 'left';

    let left = isLeft ? rect.left - tw - pad : rect.left + (rect.width - tw) / 2;
    let top = isLeft ? rect.top + (rect.height - th) / 2 : rect.top - th - pad;
    left = Math.max(pad, Math.min(vw - tw - pad, left));
    top = Math.max(pad, Math.min(vh - th - pad, top));
    hoverTip.style.left = `${Math.round(left)}px`;
    hoverTip.style.top = `${Math.round(top)}px`;
  }

  function hideTip() {
    tipTarget = null;
    hoverTip.classList.remove('is-show');
    hoverTip.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-tip]');
    if (t && t !== tipTarget) showTip(t);
  });

  document.addEventListener('pointerout', (e) => {
    if (!tipTarget) return;
    const rel = e.relatedTarget ? e.relatedTarget.closest('[data-tip]') : null;
    if (rel !== tipTarget) {
      if (rel) showTip(rel);
      else hideTip();
    }
  });

  // ==================== Catmull-Rom Smooth Spline Trend Chart ====================
  function catmullRom(pts) {
    if (pts.length < 2) return '';
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  }

  let trendCoords = [];

  function renderTrendChart() {
    const ds = TREND_DATASETS[state.trendPeriod] || TREND_DATASETS.week;
    const W = 460;
    const padL = 34;
    const padR = 16;
    const padT = 18;
    const baseY = 132;
    const plotW = W - padL - padR;
    const plotH = baseY - padT;

    const gridSvg = ds.ticks
      .map((tk) => {
        const y = baseY - (tk / ds.max) * plotH;
        const isZero = tk === 0;
        return `
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}"
            stroke="${isZero ? '#d8e0ec' : '#eef2f7'}" stroke-width="${isZero ? '1' : '0.8'}" />
          <text x="${padL - 8}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="8.6" fill="#7d8899">${tk}</text>
        `;
      })
      .join('');

    const mapped = ds.values.map((v, i) => {
      const x = padL + 22 + (i / (ds.values.length - 1)) * (plotW - 44);
      const y = baseY - (v / ds.max) * plotH;
      return { x, y, v, date: ds.dates[i] };
    });
    trendCoords = mapped;

    const lineD = catmullRom(mapped);
    const areaD = `${lineD} L ${mapped[mapped.length - 1].x.toFixed(1)} ${baseY} L ${mapped[0].x.toFixed(1)} ${baseY} Z`;

    const xSvg = mapped
      .map(
        (p) => `<text x="${p.x.toFixed(1)}" y="${baseY + 16}" text-anchor="middle" font-size="8.2" fill="#7d8899">${p.date}</text>`
      )
      .join('');

    trendSvg.innerHTML = `
      <text x="${padL - 8}" y="${padT - 8}" text-anchor="end" font-size="8.4" fill="#7d8899">元</text>
      ${gridSvg}
      <path d="${areaD}" fill="url(#trendAreaG)" />
      <path d="${lineD}" fill="none" stroke="#2373f5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <line id="tGuide" x1="0" y1="${padT}" x2="0" y2="${baseY}" stroke="#2373f5" stroke-width="0.9" stroke-dasharray="3 3" opacity="0" />
      <circle id="tHalo" cx="0" cy="0" r="6" fill="#2373f5" opacity="0" />
      <circle id="tDot" cx="0" cy="0" r="3.2" fill="#2373f5" stroke="#ffffff" stroke-width="1.5" opacity="0" />
      ${xSvg}
    `;
  }

  function updateTrendHover(clientX) {
    if (!trendCoords.length) return;
    const rect = trendSvg.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * 460;
    let best = 0;
    let dist = Infinity;
    trendCoords.forEach((p, i) => {
      const d = Math.abs(p.x - relX);
      if (d < dist) { dist = d; best = i; }
    });
    const pt = trendCoords[best];
    const g = document.getElementById('tGuide');
    const h = document.getElementById('tHalo');
    const d = document.getElementById('tDot');
    if (g && h && d) {
      g.setAttribute('x1', pt.x.toFixed(1));
      g.setAttribute('x2', pt.x.toFixed(1));
      g.setAttribute('opacity', '0.55');
      h.setAttribute('cx', pt.x.toFixed(1));
      h.setAttribute('cy', pt.y.toFixed(1));
      h.setAttribute('opacity', '0.22');
      d.setAttribute('cx', pt.x.toFixed(1));
      d.setAttribute('cy', pt.y.toFixed(1));
      d.setAttribute('opacity', '1');
    }
    tftDate.textContent = pt.date;
    tftVal.textContent = `¥${pt.v}`;
    trendFloatTip.hidden = false;
    trendFloatTip.style.left = `${(pt.x / 460) * 100}%`;
    trendFloatTip.style.top = `${(pt.y / 156) * 100}%`;
  }

  function clearTrendHover() {
    trendFloatTip.hidden = true;
    ['tGuide', 'tHalo', 'tDot'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute('opacity', '0');
    });
  }

  trendChartWrap.addEventListener('pointermove', (e) => {
    settleNow();
    updateTrendHover(e.clientX);
  });
  trendChartWrap.addEventListener('pointerleave', clearTrendHover);

  // ==================== 8-Segment Donut Chart + Callout Labels ====================
  function arcPath(cx, cy, rOuter, rInner, startDeg, endDeg) {
    const gap = 1.6;
    const s = ((startDeg + gap / 2 - 90) * Math.PI) / 180;
    const e = ((endDeg - gap / 2 - 90) * Math.PI) / 180;
    const large = endDeg - startDeg - gap > 180 ? 1 : 0;
    const ox1 = cx + rOuter * Math.cos(s);
    const oy1 = cy + rOuter * Math.sin(s);
    const ox2 = cx + rOuter * Math.cos(e);
    const oy2 = cy + rOuter * Math.sin(e);
    const ix2 = cx + rInner * Math.cos(e);
    const iy2 = cy + rInner * Math.sin(e);
    const ix1 = cx + rInner * Math.cos(s);
    const iy1 = cy + rInner * Math.sin(s);
    return `M ${ox1.toFixed(2)} ${oy1.toFixed(2)} A ${rOuter} ${rOuter} 0 ${large} 1 ${ox2.toFixed(2)} ${oy2.toFixed(2)} L ${ix2.toFixed(2)} ${iy2.toFixed(2)} A ${rInner} ${rInner} 0 ${large} 0 ${ix1.toFixed(2)} ${iy1.toFixed(2)} Z`;
  }

  function renderDonuts() {
    const mult = PERIOD_MULT[state.catPeriod] || 1;
    const total = CATEGORIES.reduce((acc, c) => acc + c.share, 0);
    let angle = 0;

    let mainSlices = '';
    let mainLabels = '';
    let miniSlices = '';

    CATEGORIES.forEach((cat, idx) => {
      const span = (cat.share / total) * 360;
      const midDeg = angle + span / 2;
      const midRad = ((midDeg - 90) * Math.PI) / 180;

      const isHot = state.hotCategory === idx;
      const isDim = state.hotCategory !== null && !isHot;
      const cls = `donut-slice ${isHot ? 'is-hot' : ''} ${isDim ? 'is-dim' : ''}`;

      const dMain = arcPath(140, 88, 44, 29, angle, angle + span);
      mainSlices += `<path class="${cls}" data-cat-idx="${idx}" d="${dMain}" fill="${cat.color}" />`;

      // Callout polyline + label
      const p1x = 140 + 44 * Math.cos(midRad);
      const p1y = 88 + 44 * Math.sin(midRad);
      const isTopViolet = idx === 7;
      const p2x = isTopViolet ? 156 : 140 + 55 * Math.cos(midRad);
      const p2y = isTopViolet ? 24 : 88 + 55 * Math.sin(midRad);
      const rightSide = isTopViolet ? true : Math.cos(midRad) >= 0;
      const elbow = rightSide ? 18 : -18;
      const p3x = Math.max(48, Math.min(232, p2x + elbow));
      const anchor = rightSide ? 'start' : 'end';
      const tx = rightSide ? p3x + 4 : p3x - 4;
      const valDisplay = state.catPeriod === 'week' ? cat.count : Math.round(cat.count * mult);

      mainLabels += `
        <g style="opacity:${isDim ? 0.32 : 1};transition:opacity 0.2s ease;">
          <polyline points="${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)} ${p3x.toFixed(1)},${p2y.toFixed(1)}"
            fill="none" stroke="${cat.color}" stroke-width="0.9" opacity="0.85" />
          <text x="${tx.toFixed(1)}" y="${(p2y - 1).toFixed(1)}" text-anchor="${anchor}" font-size="8.4" fill="#475569" font-weight="${isHot ? 700 : 500}">${cat.name}</text>
          <text x="${tx.toFixed(1)}" y="${(p2y + 9.5).toFixed(1)}" text-anchor="${anchor}" font-size="8.2" fill="${cat.color}" font-weight="700">${valDisplay}</text>
        </g>
      `;

      // Mini base-layer donut
      miniSlices += `<path d="${arcPath(78, 56, 26, 17, angle, angle + span)}" fill="${cat.color}" />`;

      angle += span;
    });

    donutSvg.innerHTML = mainLabels + mainSlices;
    miniDonutSvg.innerHTML = miniSlices;

    if (state.hotCategory !== null) {
      const hc = CATEGORIES[state.hotCategory];
      dcLbl.textContent = hc.name;
      dcVal.textContent = `${hc.share}%`;
      dcVal.style.color = hc.color;
    } else {
      dcLbl.textContent = '';
      dcVal.textContent = '';
    }

    donutLegend.innerHTML = CATEGORIES.map((c, idx) => {
      const hot = state.hotCategory === idx ? 'is-hot' : '';
      return `
        <button type="button" class="leg-btn ${hot}" data-cat-idx="${idx}" role="listitem">
          <i class="leg-dot" style="background:${c.color}"></i>
          <span>${c.name}</span>
        </button>
      `;
    }).join('');
  }

  function renderCategoryTable() {
    const mult = PERIOD_MULT[state.catPeriod] || 1;
    catTableBody.innerHTML = CATEGORIES.map((c, idx) => {
      const orders = state.catPeriod === 'week' ? c.orders : Math.round(c.orders * mult);
      const amount = state.catPeriod === 'week' ? c.amount : (10000 * mult).toFixed(2);
      const hot = state.hotCategory === idx ? 'is-hot' : '';
      return `
        <tr class="${hot}" data-cat-idx="${idx}">
          <td>${c.name}</td>
          <td>${orders}</td>
          <td>${c.oPct}</td>
          <td>${amount}</td>
          <td>${c.aPct}</td>
        </tr>
      `;
    }).join('');
  }

  function setHotCategory(idx) {
    if (state.hotCategory === idx) return;
    state.hotCategory = idx;
    renderDonuts();
    renderCategoryTable();
  }

  // Hover & click cross-highlight between donut slices, legend pills, and base table rows
  [donutSvg, donutLegend, catTableBody].forEach((container) => {
    container.addEventListener('pointerover', (e) => {
      const t = e.target.closest('[data-cat-idx]');
      if (!t) return;
      settleNow();
      setHotCategory(Number(t.dataset.catIdx));
    });
    container.addEventListener('pointerleave', () => {
      setHotCategory(null);
    });
  });

  // ==================== Period Switchers ====================
  document.querySelectorAll('[data-trend-period]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      settleNow();
      state.trendPeriod = btn.dataset.trendPeriod;
      document.querySelectorAll('[data-trend-period]').forEach((b) => b.classList.toggle('is-on', b === btn));
      renderTrendChart();
      animateKpis(state.trendPeriod, 0);
    });
  });

  document.querySelectorAll('[data-cat-period]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      settleNow();
      state.catPeriod = btn.dataset.catPeriod;
      document.querySelectorAll('[data-cat-period]').forEach((b) => b.classList.toggle('is-on', b === btn));
      renderDonuts();
      renderCategoryTable();
    });
  });

  // ==================== Focus Spotlight ====================
  function setFocus(mod) {
    settleNow();
    state.focusModule = state.focusModule === mod ? null : mod;
    const active = state.focusModule;

    boardStage.classList.toggle('has-focus', Boolean(active));
    popKpi.classList.toggle('is-focused', active === 'kpi');
    popTrend.classList.toggle('is-focused', active === 'trend');
    popDonut.classList.toggle('is-focused', active === 'donut');

    document.querySelectorAll('.note-item').forEach((n) => {
      const on = n.dataset.focus === active;
      n.classList.toggle('is-active', on);
      n.classList.toggle('is-dim', Boolean(active) && !on);
      n.setAttribute('aria-pressed', String(on));
    });

    document.querySelectorAll('.bp-cell[data-focus]').forEach((c) => {
      c.classList.toggle('is-hot', c.dataset.focus === active);
    });

    drawLeaderLines();
  }

  document.querySelectorAll('[data-focus]').forEach((el) => {
    el.addEventListener('click', () => setFocus(el.dataset.focus));
  });

  popKpi.querySelector('.kpi-hero-banner').addEventListener('click', () => setFocus('kpi'));

  // ==================== Dynamic Orthogonal Dashed Neon-Mint Leader Lines ====================
  function drawLeaderLines() {
    if (window.innerWidth <= 1020) {
      leaderSvg.innerHTML = '';
      return;
    }
    const sr = slide.getBoundingClientRect();
    const fr = adminFrame.getBoundingClientRect();
    const rk = popKpi.getBoundingClientRect();
    const rt = popTrend.getBoundingClientRect();
    const rd = popDonut.getBoundingClientRect();
    const ak = anchorKpi.getBoundingClientRect();
    const at = anchorTrend.getBoundingClientRect();
    const ad = anchorDonut.getBoundingClientRect();

    const rel = (x, y) => [x - sr.left, y - sr.top];

    // 1. 数据展示: top-center of popKpi -> UP above adminFrame -> RIGHT across split -> DOWN -> RIGHT to anchorKpi
    const [k1x, k1y] = rel(rk.left + rk.width * 0.48, rk.top);
    const kTopY = Math.max(18, fr.top - sr.top - 22);
    const [k2x, k2y] = rel(ak.left + ak.width / 2, ak.top + ak.height / 2);
    const kTurnX = k2x - Math.max(38, sr.width * 0.062);
    const dKpi = `M ${k1x.toFixed(1)} ${k1y.toFixed(1)} L ${k1x.toFixed(1)} ${kTopY.toFixed(1)} L ${kTurnX.toFixed(1)} ${kTopY.toFixed(1)} L ${kTurnX.toFixed(1)} ${k2y.toFixed(1)} L ${k2x.toFixed(1)} ${k2y.toFixed(1)}`;

    // 2. 销售金额趋势: bottom-right of popTrend -> DOWN -> RIGHT straight to anchorTrend
    const [t1x, t1y] = rel(rt.right - rt.width * 0.08, rt.bottom);
    const [t2x, t2y] = rel(at.left + at.width / 2, at.top + at.height / 2);
    const dTrend = `M ${t1x.toFixed(1)} ${t1y.toFixed(1)} L ${t1x.toFixed(1)} ${t2y.toFixed(1)} L ${t2x.toFixed(1)} ${t2y.toFixed(1)}`;

    // 3. 可视化数据分析: right edge of popDonut (aligned at anchorDonut.y) -> horizontal RIGHT to anchorDonut
    const [d2x, d2y] = rel(ad.left + ad.width / 2, ad.top + ad.height / 2);
    const d1x = rd.right - sr.left;
    const d1y = Math.max(rd.top - sr.top + 16, Math.min(rd.bottom - sr.top - 16, d2y));
    const dDonut =
      Math.abs(d1y - d2y) < 3
        ? `M ${d1x.toFixed(1)} ${d2y.toFixed(1)} L ${d2x.toFixed(1)} ${d2y.toFixed(1)}`
        : `M ${d1x.toFixed(1)} ${d1y.toFixed(1)} L ${(d1x + 28).toFixed(1)} ${d1y.toFixed(1)} L ${(d1x + 28).toFixed(1)} ${d2y.toFixed(1)} L ${d2x.toFixed(1)} ${d2y.toFixed(1)}`;

    const clsFor = (name) => {
      if (!state.focusModule) return 'leader-group';
      return state.focusModule === name ? 'leader-group is-hot' : 'leader-group is-dim';
    };

    leaderSvg.innerHTML = `
      <g class="${clsFor('kpi')}">
        <path class="leader-path" d="${dKpi}" />
        <circle class="leader-dot" cx="${k1x.toFixed(1)}" cy="${k1y.toFixed(1)}" r="3.6" />
      </g>
      <g class="${clsFor('trend')}">
        <path class="leader-path" d="${dTrend}" />
        <circle class="leader-dot" cx="${t1x.toFixed(1)}" cy="${t1y.toFixed(1)}" r="3.6" />
      </g>
      <g class="${clsFor('donut')}">
        <path class="leader-path" d="${dDonut}" />
        <circle class="leader-dot" cx="${d1x.toFixed(1)}" cy="${d1y.toFixed(1)}" r="3.6" />
      </g>
    `;
  }

  const ro = new ResizeObserver(() => {
    requestAnimationFrame(drawLeaderLines);
  });
  ro.observe(slide);
  window.addEventListener('resize', () => {
    drawLeaderLines();
    if (tipTarget) positionTip(tipTarget);
  });

  // ==================== Utility Controls (Replay R / Theme T) ====================
  function replayAnimations() {
    hideTip();
    state.focusModule = null;
    boardStage.classList.remove('has-focus');
    [popKpi, popTrend, popDonut].forEach((c) => c.classList.remove('is-focused'));
    document.querySelectorAll('.note-item').forEach((n) => {
      n.classList.remove('is-active', 'is-dim');
      n.setAttribute('aria-pressed', 'false');
    });
    document.querySelectorAll('.bp-cell').forEach((c) => c.classList.remove('is-hot'));
    slide.classList.add('is-settled');
    void slide.offsetWidth;
    drawLeaderLines();
    scheduleSettle();
  }

  function toggleTheme() {
    settleNow();
    const isDark = root.getAttribute('data-surface') === 'dark';
    if (isDark) {
      root.removeAttribute('data-surface');
      btnTheme.setAttribute('aria-pressed', 'false');
      btnTheme.setAttribute('data-tip', '切换全局深色主题 (T)');
    } else {
      root.setAttribute('data-surface', 'dark');
      btnTheme.setAttribute('aria-pressed', 'true');
      btnTheme.setAttribute('data-tip', '恢复原稿分栏主题 (T)');
    }
    if (tipTarget === btnTheme) showTip(btnTheme);
  }

  btnReplay.addEventListener('click', replayAnimations);
  btnTheme.addEventListener('click', toggleTheme);

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'r') replayAnimations();
    else if (k === 't') toggleTheme();
    else if (k === 'escape') {
      if (state.focusModule) setFocus(state.focusModule);
      setHotCategory(null);
      hideTip();
    }
  });

  // ==================== Init ====================
  renderTrendChart();
  renderDonuts();
  renderCategoryTable();
  requestAnimationFrame(drawLeaderLines);
  scheduleSettle();
})();
