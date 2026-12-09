/* ============================================================
   p18 — 优化交互体验（气象监测 · 掌上丰收小程序）
   Pure Vanilla ES6 JavaScript · Zero dependencies
   ============================================================ */

(() => {
  'use strict';

  const STATIONS = [
    {
      name: '阎厨村指挥部监测点',
      device: '气象设备202403080935',
      histDevice: '气象设备0527',
      time: '2024-12-08 14:00:25',
      kpis: [
        { key: 'temp',  label: '空气温度(℃)',   val: '-2',     tone: 'danger' },
        { key: 'hum',   label: '空气湿度(%)',    val: '32.5',   tone: 'normal' },
        { key: 'rain',  label: '降雨(mm)',       val: '0',      tone: 'normal' },
        { key: 'wind',  label: '风速(m/s)',      val: '4.02',   tone: 'normal' },
        { key: 'dir',   label: '风向',           val: '东北风', tone: 'normal' },
        { key: 'press', label: '大气压(kPa)',    val: '1009',   tone: 'warn'   },
        { key: 'rad',   label: '太阳辐射(W/m²)', val: '325.27', tone: 'normal' }
      ]
    },
    {
      name: '杨柳镇示范田监测点',
      device: '气象设备202403081108',
      histDevice: '气象设备0614',
      time: '2024-12-08 14:00:18',
      kpis: [
        { key: 'temp',  label: '空气温度(℃)',   val: '4.6',    tone: 'normal' },
        { key: 'hum',   label: '空气湿度(%)',    val: '48.2',   tone: 'normal' },
        { key: 'rain',  label: '降雨(mm)',       val: '0.4',    tone: 'normal' },
        { key: 'wind',  label: '风速(m/s)',      val: '2.85',   tone: 'normal' },
        { key: 'dir',   label: '风向',           val: '偏东风', tone: 'normal' },
        { key: 'press', label: '大气压(kPa)',    val: '1014',   tone: 'normal' },
        { key: 'rad',   label: '太阳辐射(W/m²)', val: '412.80', tone: 'normal' }
      ]
    },
    {
      name: '中册镇高标农田站',
      device: '气象设备202403081422',
      histDevice: '气象设备0709',
      time: '2024-12-08 14:00:05',
      kpis: [
        { key: 'temp',  label: '空气温度(℃)',   val: '-0.8',   tone: 'danger' },
        { key: 'hum',   label: '空气湿度(%)',    val: '39.6',   tone: 'normal' },
        { key: 'rain',  label: '降雨(mm)',       val: '0',      tone: 'normal' },
        { key: 'wind',  label: '风速(m/s)',      val: '5.18',   tone: 'warn'   },
        { key: 'dir',   label: '风向',           val: '西北风', tone: 'normal' },
        { key: 'press', label: '大气压(kPa)',    val: '1018',   tone: 'normal' },
        { key: 'rad',   label: '太阳辐射(W/m²)', val: '298.45', tone: 'normal' }
      ]
    }
  ];

  const DATE_RANGES = [
    { start: '2024-06-16', end: '2024-06-22', baseDate: '2024-06-16', offset: 0 },
    { start: '2024-06-09', end: '2024-06-15', baseDate: '2024-06-12', offset: -2.2 },
    { start: '2024-06-01', end: '2024-06-07', baseDate: '2024-06-05', offset: 1.8 }
  ];

  const TREND_SERIES = {
    temp: {
      label: '空气温度(℃)',
      unit: '℃',
      ticks: [0, 10, 20, 30, 40],
      max: 40,
      points: [
        { t: '07:45:00', v: 22 },
        { t: '08:00:00', v: 27 },
        { t: '08:15:00', v: 32 },
        { t: '08:35:00', v: 25 },
        { t: '09:00:00', v: 13 },
        { t: '09:20:00', v: 7 },
        { t: '09:40:00', v: 10 },
        { t: '10:00:00', v: 20 },
        { t: '10:12:00', v: 27 }
      ],
      defaultIdx: 1
    },
    hum: {
      label: '空气湿度(%)',
      unit: '%',
      ticks: [0, 20, 40, 60, 80],
      max: 80,
      points: [
        { t: '07:45:00', v: 58 },
        { t: '08:00:00', v: 52 },
        { t: '08:15:00', v: 46 },
        { t: '08:35:00', v: 41 },
        { t: '09:00:00', v: 38 },
        { t: '09:20:00', v: 36 },
        { t: '09:40:00', v: 35 },
        { t: '10:00:00', v: 34 },
        { t: '10:12:00', v: 33 }
      ],
      defaultIdx: 1
    },
    wind: {
      label: '风速(m/s)',
      unit: 'm/s',
      ticks: [0, 2, 4, 6, 8],
      max: 8,
      points: [
        { t: '07:45:00', v: 2.6 },
        { t: '08:00:00', v: 3.4 },
        { t: '08:15:00', v: 4.1 },
        { t: '08:35:00', v: 3.7 },
        { t: '09:00:00', v: 4.8 },
        { t: '09:20:00', v: 5.2 },
        { t: '09:40:00', v: 5.5 },
        { t: '10:00:00', v: 5.7 },
        { t: '10:12:00', v: 5.1 }
      ],
      defaultIdx: 4
    },
    rain: {
      label: '降雨量(mm)',
      unit: 'mm',
      ticks: [0, 1, 2, 3, 4],
      max: 4,
      points: [
        { t: '07:45:00', v: 0.2 },
        { t: '08:00:00', v: 0.6 },
        { t: '08:15:00', v: 1.8 },
        { t: '08:35:00', v: 2.4 },
        { t: '09:00:00', v: 1.9 },
        { t: '09:20:00', v: 1.2 },
        { t: '09:40:00', v: 1.4 },
        { t: '10:00:00', v: 1.5 },
        { t: '10:12:00', v: 0.8 }
      ],
      defaultIdx: 3
    },
    press: {
      label: '大气压(hPa)',
      unit: 'hPa',
      ticks: [990, 1005, 1020, 1035, 1050],
      min: 990,
      max: 1050,
      points: [
        { t: '07:45:00', v: 1016 },
        { t: '08:00:00', v: 1019 },
        { t: '08:15:00', v: 1022 },
        { t: '08:35:00', v: 1025 },
        { t: '09:00:00', v: 1029 },
        { t: '09:20:00', v: 1033 },
        { t: '09:40:00', v: 1036 },
        { t: '10:00:00', v: 1038 },
        { t: '10:12:00', v: 1037 }
      ],
      defaultIdx: 7
    },
    rad: {
      label: '太阳辐射(W/m²)',
      unit: 'W/m²',
      ticks: [0, 400, 800, 1200, 1600],
      max: 1600,
      points: [
        { t: '07:45:00', v: 420 },
        { t: '08:00:00', v: 640 },
        { t: '08:15:00', v: 830 },
        { t: '08:35:00', v: 980 },
        { t: '09:00:00', v: 1120 },
        { t: '09:20:00', v: 1210 },
        { t: '09:40:00', v: 1265 },
        { t: '10:00:00', v: 1301 },
        { t: '10:12:00', v: 1280 }
      ],
      defaultIdx: 7
    }
  };

  const METRIC_ORDER = ['temp', 'hum', 'wind', 'rain', 'press', 'rad'];

  const HISTORY_LOGS = [
    {
      time: '10:00:00',
      latest: true,
      rows: [
        { key: 'temp',  k: '温度',     v: '-5℃',         s: '正常', cls: 'ok'   },
        { key: 'hum',   k: '湿度',     v: '34.09%',      s: '正常', cls: 'ok'   },
        { key: 'wind',  k: '风速',     v: '5.70m/s',     s: '正常', cls: 'ok'   },
        { key: 'dir',   k: '风向',     v: '东北风',      s: '正常', cls: 'ok'   },
        { key: 'rain',  k: '降雨量',   v: '1.50mm',      s: '偏低', cls: 'low'  },
        { key: 'rad',   k: '太阳辐射', v: '1300.7W/m²',  s: '正常', cls: 'ok'   },
        { key: 'press', k: '大气压',   v: '1038.09hPa',  s: '偏高', cls: 'high' }
      ]
    },
    {
      time: '09:00:00',
      latest: false,
      rows: [
        { key: 'temp',  k: '温度',     v: '5℃',          s: '正常', cls: 'ok'   },
        { key: 'hum',   k: '湿度',     v: '38.40%',      s: '正常', cls: 'ok'   },
        { key: 'wind',  k: '风速',     v: '4.80m/s',     s: '正常', cls: 'ok'   },
        { key: 'dir',   k: '风向',     v: '东北风',      s: '正常', cls: 'ok'   },
        { key: 'rain',  k: '降雨量',   v: '1.90mm',      s: '正常', cls: 'ok'   },
        { key: 'rad',   k: '太阳辐射', v: '1120.4W/m²',  s: '正常', cls: 'ok'   },
        { key: 'press', k: '大气压',   v: '1029.15hPa',  s: '正常', cls: 'ok'   }
      ]
    },
    {
      time: '08:00:00',
      latest: false,
      rows: [
        { key: 'temp',  k: '温度',     v: '27℃',         s: '正常', cls: 'ok'   },
        { key: 'hum',   k: '湿度',     v: '52.10%',      s: '正常', cls: 'ok'   },
        { key: 'wind',  k: '风速',     v: '3.40m/s',     s: '正常', cls: 'ok'   },
        { key: 'dir',   k: '风向',     v: '偏东风',      s: '正常', cls: 'ok'   },
        { key: 'rain',  k: '降雨量',   v: '0.60mm',      s: '偏低', cls: 'low'  },
        { key: 'rad',   k: '太阳辐射', v: '640.2W/m²',   s: '正常', cls: 'ok'   },
        { key: 'press', k: '大气压',   v: '1019.40hPa',  s: '正常', cls: 'ok'   }
      ]
    }
  ];

  // Crisp pure-SVG metric icons
  const KPI_ICONS = {
    temp: `<svg class="kpi-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"><path d="M9.8 9.2V3.6a1.8 1.8 0 1 0-3.6 0v5.6a3 3 0 1 0 3.6 0Z" fill="#2dc693" fill-opacity="0.18"/><circle cx="8" cy="11.4" r="1.2" fill="currentColor" stroke="none"/><line x1="8" y1="6.4" x2="8" y2="10.8"/></svg>`,
    hum: `<svg class="kpi-ic" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.8C8 1.8 3.2 7.1 3.2 10.3a4.8 4.8 0 0 0 9.6 0C12.8 7.1 8 1.8 8 1.8Z" opacity="0.9"/><path d="M6.1 10.7a2.1 2.1 0 0 0 1.8 1.8" stroke="#ffffff" stroke-width="1.15" stroke-linecap="round" fill="none" opacity="0.8"/></svg>`,
    rain: `<svg class="kpi-ic" viewBox="0 0 16 16" fill="currentColor"><path d="M4.6 10.5h6.9a2.4 2.4 0 0 0 .3-4.78A3.6 3.6 0 0 0 5 4.8a2.7 2.7 0 0 0-.4 5.7Z" opacity="0.92"/><g stroke="currentColor" stroke-width="1.15" stroke-linecap="round"><line x1="5.4" y1="12.2" x2="4.8" y2="14"/><line x1="8.2" y1="12.2" x2="7.6" y2="14"/><line x1="11" y1="12.2" x2="10.4" y2="14"/></g></svg>`,
    wind: `<svg class="kpi-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"><path d="M2 6.2h7.6a1.7 1.7 0 1 0-1.6-2.2"/><path d="M2 9.2h10.2a1.7 1.7 0 1 1-1.6 2.3"/><path d="M2 12h4.6"/></svg>`,
    dir: `<svg class="kpi-ic" viewBox="0 0 16 16" fill="currentColor"><path d="M13.5 2.5L2.4 7.1l4.8 1.7 1.7 4.8 4.6-11.1Z" opacity="0.9"/></svg>`,
    press: `<svg class="kpi-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"><path d="M3 11.4a5.6 5.6 0 1 1 10 0" fill="#2dc693" fill-opacity="0.16"/><path d="M8 9.2l2.6-2.9"/><circle cx="8" cy="9.5" r="1.2" fill="currentColor" stroke="none"/></svg>`,
    rad: `<svg class="kpi-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"><circle cx="8" cy="8" r="2.7" fill="currentColor"/><line x1="8" y1="1.8" x2="8" y2="3.3"/><line x1="8" y1="12.7" x2="8" y2="14.2"/><line x1="1.8" y1="8" x2="3.3" y2="8"/><line x1="12.7" y1="8" x2="14.2" y2="8"/><line x1="3.6" y1="3.6" x2="4.7" y2="4.7"/><line x1="11.3" y1="11.3" x2="12.4" y2="12.4"/><line x1="12.4" y1="3.6" x2="11.3" y2="4.7"/><line x1="4.7" y1="11.3" x2="3.6" y2="12.4"/></svg>`
  };

  // Application state
  const state = {
    stationIdx: 0,
    dateIdx: 0,
    metricKey: 'temp',
    activePointIdx: 1,
    linkedMetric: null,
    storyMode: null, // 'tabs' | 'hierarchy' | null
    frontPhone: null // 'left' | 'right' | null
  };

  // Cached DOM references
  const slide = document.getElementById('slide');
  const btnReplay = document.getElementById('btnReplay');
  const btnTheme = document.getElementById('btnTheme');
  const hoverTip = document.getElementById('hoverTip');
  const rightPanel = document.getElementById('rightPanel');

  const phoneLeft = document.getElementById('phoneLeft');
  const phoneRight = document.getElementById('phoneRight');
  const screenLeft = document.getElementById('screenLeft');
  const screenRight = document.getElementById('screenRight');

  const kpiGrid = document.getElementById('kpiGrid');
  const rightMiniKpis = document.getElementById('rightMiniKpis');
  const leftMiniHistory = document.getElementById('leftMiniHistory');
  const historyTimeline = document.getElementById('historyTimeline');

  const stationSwitchBtn = document.getElementById('stationSwitchBtn');
  const stationNameText = document.getElementById('stationNameText');
  const wfStationText = document.getElementById('wfStationText');
  const liveTimestamp = document.getElementById('liveTimestamp');
  const liveDeviceCode = document.getElementById('liveDeviceCode');
  const histDeviceCode = document.getElementById('histDeviceCode');

  const dateRangeBtn = document.getElementById('dateRangeBtn');
  const dateStartText = document.getElementById('dateStartText');
  const dateEndText = document.getElementById('dateEndText');

  const metricSelectBtn = document.getElementById('metricSelectBtn');
  const metricSelectLabel = document.getElementById('metricSelectLabel');
  const chartBox = document.getElementById('chartBox');
  const trendSvg = document.getElementById('trendSvg');
  const chartTooltip = document.getElementById('chartTooltip');
  const ctTime = document.getElementById('ctTime');
  const ctVal = document.getElementById('ctVal');

  const wfMoreBtn = document.getElementById('wfMoreBtn');
  const btnDerivation = document.getElementById('btnDerivation');
  const storyButtons = Array.from(document.querySelectorAll('.story-point'));
  const wfTileButtons = Array.from(document.querySelectorAll('.wf-tile'));

  let settleTimer = null;
  function scheduleSettle() {
    clearTimeout(settleTimer);
    slide.classList.remove('is-settled');
    settleTimer = setTimeout(() => {
      slide.classList.add('is-settled');
    }, 315);
  }

  function settleNow() {
    clearTimeout(settleTimer);
    slide.classList.add('is-settled');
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
    const preferLeft = el.getAttribute('data-tip-pos') === 'left' || rect.top < th + pad + 10;

    let left;
    let top;
    if (preferLeft && el.getAttribute('data-tip-pos') === 'left') {
      left = rect.left - tw - pad;
      top = rect.top + (rect.height - th) / 2;
    } else {
      left = rect.left + (rect.width - tw) / 2;
      top = rect.top - th - pad;
    }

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
    if (t && t !== tipTarget) {
      showTip(t);
    }
  });

  document.addEventListener('pointerout', (e) => {
    if (!tipTarget) return;
    const rel = e.relatedTarget ? e.relatedTarget.closest('[data-tip]') : null;
    if (rel !== tipTarget) {
      if (rel) showTip(rel);
      else hideTip();
    }
  });

  window.addEventListener('scroll', hideTip, true);
  window.addEventListener('resize', () => {
    if (tipTarget) positionTip(tipTarget);
  });

  // ==================== Render Live KPIs ====================
  function renderKpis(container, station) {
    container.innerHTML = station.kpis
      .map((item) => {
        const toneCls =
          item.tone === 'danger' ? 'is-danger' : item.tone === 'warn' ? 'is-warn' : '';
        const selCls = state.linkedMetric === item.key ? 'is-selected' : '';
        const hasChart = Boolean(TREND_SERIES[item.key]);
        const tip = hasChart
          ? `点击同步右侧「${item.label}」趋势曲线`
          : `点击高亮对照「${item.label}」记录`;
        return `
          <button type="button" class="kpi-card ${selCls}" data-kpi="${item.key}" data-tip="${tip}">
            <div class="kpi-top">
              <span class="kpi-label">${item.label}</span>
              ${KPI_ICONS[item.key] || ''}
            </div>
            <span class="kpi-val ${toneCls}">${item.val}</span>
          </button>
        `;
      })
      .join('');
  }

  function syncStationUI() {
    const st = STATIONS[state.stationIdx];
    stationNameText.textContent = st.name;
    wfStationText.textContent = st.name;
    liveTimestamp.textContent = st.time;
    liveDeviceCode.textContent = st.device;
    histDeviceCode.textContent = st.histDevice;
    renderKpis(kpiGrid, st);
    renderKpis(rightMiniKpis, st);
  }

  // ==================== Render History Timeline ====================
  function renderTimeline(container, compact = false) {
    const dr = DATE_RANGES[state.dateIdx];
    const logs = compact ? HISTORY_LOGS.slice(0, 2) : HISTORY_LOGS;
    container.innerHTML = logs
      .map((entry) => {
        const rowsHtml = entry.rows
          .map((r) => {
            const linked = state.linkedMetric === r.key ? 'is-linked' : '';
            return `
              <div class="tl-row ${linked}" data-log-metric="${r.key}">
                <span class="tl-k">${r.k}</span>
                <span class="tl-v">${r.v}</span>
                <span class="tl-s ${r.cls}">${r.s}</span>
              </div>
            `;
          })
          .join('');
        return `
          <article class="tl-item">
            <div class="tl-head">
              <span class="tl-stamp">
                <span class="tl-clock" aria-hidden="true">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                    <path d="M6 3.1V6l2.1 1.3" />
                  </svg>
                </span>
                ${dr.baseDate} ${entry.time}
              </span>
              ${entry.latest ? '<span class="tl-latest">最新</span>' : ''}
            </div>
            <div class="tl-table">${rowsHtml}</div>
          </article>
        `;
      })
      .join('');
  }

  // ==================== Smooth Catmull-Rom SVG Trend Chart ====================
  function catmullRomPath(pts) {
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

  let currentChartCoords = [];

  function renderChart() {
    const series = TREND_SERIES[state.metricKey];
    const dr = DATE_RANGES[state.dateIdx];
    metricSelectLabel.textContent = series.label;

    const W = 264;
    const padL = 28;
    const padR = 10;
    const padT = 10;
    const baseY = 104;
    const plotW = W - padL - padR;
    const plotH = baseY - padT;
    const minV = series.min ?? 0;
    const maxV = series.max;

    const mapped = series.points.map((pt, idx) => {
      const raw =
        state.metricKey === 'temp'
          ? Math.max(minV + 2, Math.min(maxV - 2, +(pt.v + dr.offset).toFixed(1)))
          : pt.v;
      const x = padL + 10 + (idx / (series.points.length - 1)) * (plotW - 20);
      const y = baseY - ((raw - minV) / (maxV - minV)) * plotH;
      return { x, y, t: pt.t, v: raw };
    });
    currentChartCoords = mapped;

    const gridSvg = series.ticks
      .map((tk) => {
        const y = baseY - ((tk - minV) / (maxV - minV)) * plotH;
        const isBase = tk === minV;
        return `
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}"
            stroke="${isBase ? '#3b454b' : '#e6ecee'}"
            stroke-width="${isBase ? '0.9' : '0.7'}"
            ${isBase ? '' : 'stroke-dasharray="2.5 2.5"'} />
          <text x="${padL - 6}" y="${(y + 2.8).toFixed(1)}" text-anchor="end"
            font-size="7.6" fill="#6f7a80" font-family="inherit">${tk}</text>
        `;
      })
      .join('');

    const lineD = catmullRomPath(mapped);
    const first = mapped[0];
    const last = mapped[mapped.length - 1];
    const areaD = `${lineD} L ${last.x.toFixed(1)} ${baseY} L ${first.x.toFixed(1)} ${baseY} Z`;

    const xTicks = [
      { x: mapped[1].x, label: '08:00:00' },
      { x: mapped[4].x, label: '09:00:00' },
      { x: mapped[7].x, label: '10:00:00' }
    ];
    const xAxisSvg = xTicks
      .map(
        (xt) => `
        <text x="${xt.x.toFixed(1)}" y="${baseY + 13}" text-anchor="middle" font-size="6.9" fill="#5e696f">${dr.baseDate}</text>
        <text x="${xt.x.toFixed(1)}" y="${baseY + 23}" text-anchor="middle" font-size="6.9" fill="#5e696f">${xt.label}</text>
      `
      )
      .join('');

    const active = mapped[Math.min(state.activePointIdx, mapped.length - 1)];

    trendSvg.innerHTML = `
      ${gridSvg}
      <path d="${areaD}" fill="url(#chartAreaGrad)" />
      <line id="chartGuide" x1="${active.x.toFixed(1)}" y1="${padT}" x2="${active.x.toFixed(1)}" y2="${baseY}"
        stroke="#bcc8cc" stroke-width="0.9" stroke-dasharray="2.5 2.5" />
      <path d="${lineD}" fill="none" stroke="#22ba87" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" />
      <circle id="chartHalo" cx="${active.x.toFixed(1)}" cy="${active.y.toFixed(1)}" r="5" fill="#22ba87" opacity="0.22" />
      <circle id="chartDot" cx="${active.x.toFixed(1)}" cy="${active.y.toFixed(1)}" r="2.6" fill="#22ba87" stroke="#ffffff" stroke-width="1.2" />
      ${xAxisSvg}
    `;

    updateChartTooltip(active, series, dr);
  }

  function updateChartTooltip(pt, series, dr) {
    const valStr = Number.isInteger(pt.v) ? `${pt.v}` : `${pt.v}`;
    ctTime.textContent = `${dr.baseDate} ${pt.t}`;
    ctVal.textContent = `${valStr}${series.unit}`;

    const pctX = (pt.x / 264) * 100;
    const placeLeft = pctX > 56;
    const boxLeft = placeLeft ? Math.max(12, pctX - 42) : Math.min(54, pctX + 3.5);
    const pctY = Math.max(8, Math.min(46, (pt.y / 134) * 100 - 16));
    chartTooltip.style.left = `${boxLeft.toFixed(1)}%`;
    chartTooltip.style.top = `${pctY.toFixed(1)}%`;
  }

  function scrubChart(clientX) {
    if (!currentChartCoords.length) return;
    const rect = trendSvg.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * 264;
    let bestIdx = 0;
    let bestDist = Infinity;
    currentChartCoords.forEach((p, idx) => {
      const d = Math.abs(p.x - relX);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
      }
    });
    if (bestIdx === state.activePointIdx) return;
    state.activePointIdx = bestIdx;
    const pt = currentChartCoords[bestIdx];
    const guide = document.getElementById('chartGuide');
    const halo = document.getElementById('chartHalo');
    const dot = document.getElementById('chartDot');
    if (guide && halo && dot) {
      guide.setAttribute('x1', pt.x.toFixed(1));
      guide.setAttribute('x2', pt.x.toFixed(1));
      halo.setAttribute('cx', pt.x.toFixed(1));
      halo.setAttribute('cy', pt.y.toFixed(1));
      dot.setAttribute('cx', pt.x.toFixed(1));
      dot.setAttribute('cy', pt.y.toFixed(1));
    }
    updateChartTooltip(pt, TREND_SERIES[state.metricKey], DATE_RANGES[state.dateIdx]);
  }

  chartBox.addEventListener('pointermove', (e) => {
    settleNow();
    scrubChart(e.clientX);
  });

  chartBox.addEventListener('pointerdown', (e) => {
    settleNow();
    scrubChart(e.clientX);
  });

  // ==================== Linked Metric Highlight ====================
  function selectMetric(key) {
    settleNow();
    state.linkedMetric = state.linkedMetric === key ? null : key;

    wfTileButtons.forEach((btn) => {
      btn.classList.toggle('is-linked', btn.dataset.metric === state.linkedMetric);
    });

    if (state.linkedMetric && TREND_SERIES[state.linkedMetric]) {
      state.metricKey = state.linkedMetric;
      state.activePointIdx = TREND_SERIES[state.metricKey].defaultIdx;
      renderChart();
    }

    syncStationUI();
    renderTimeline(historyTimeline, false);
    renderTimeline(leftMiniHistory, true);
  }

  // ==================== Story Derivation Modes ====================
  function applyStoryMode(mode) {
    settleNow();
    state.storyMode = state.storyMode === mode ? null : mode;

    storyButtons.forEach((btn) => {
      const active = btn.dataset.story === state.storyMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    screenLeft.classList.toggle('focus-tabs', state.storyMode === 'tabs');
    screenRight.classList.toggle('focus-tabs', state.storyMode === 'tabs');
    screenLeft.classList.toggle('focus-hierarchy', state.storyMode === 'hierarchy');
    screenRight.classList.toggle('focus-hierarchy', state.storyMode === 'hierarchy');
    wfMoreBtn.classList.toggle('is-hot', state.storyMode === 'tabs');
    btnDerivation.classList.toggle('is-cycling', Boolean(state.storyMode));
  }

  storyButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyStoryMode(btn.dataset.story));
  });

  btnDerivation.addEventListener('click', () => {
    if (state.storyMode === null) applyStoryMode('tabs');
    else if (state.storyMode === 'tabs') applyStoryMode('hierarchy');
    else applyStoryMode('hierarchy');
  });

  wfMoreBtn.addEventListener('click', () => {
    applyStoryMode('tabs');
    if (state.storyMode === 'tabs') setFrontPhone('right');
  });

  wfTileButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectMetric(btn.dataset.metric));
  });

  // Delegate KPI clicks inside both phones
  [kpiGrid, rightMiniKpis].forEach((grid) => {
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.kpi-card');
      if (!card) return;
      e.stopPropagation();
      selectMetric(card.dataset.kpi);
    });
  });

  // ==================== Station / Date / Metric Cyclers ====================
  stationSwitchBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    settleNow();
    state.stationIdx = (state.stationIdx + 1) % STATIONS.length;
    syncStationUI();
  });

  dateRangeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    settleNow();
    state.dateIdx = (state.dateIdx + 1) % DATE_RANGES.length;
    const dr = DATE_RANGES[state.dateIdx];
    dateStartText.textContent = dr.start;
    dateEndText.textContent = dr.end;
    renderChart();
    renderTimeline(historyTimeline, false);
    renderTimeline(leftMiniHistory, true);
  });

  metricSelectBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    settleNow();
    const cur = METRIC_ORDER.indexOf(state.metricKey);
    state.metricKey = METRIC_ORDER[(cur + 1) % METRIC_ORDER.length];
    state.activePointIdx = TREND_SERIES[state.metricKey].defaultIdx;
    state.linkedMetric = state.metricKey;
    wfTileButtons.forEach((btn) => {
      btn.classList.toggle('is-linked', btn.dataset.metric === state.linkedMetric);
    });
    renderChart();
    syncStationUI();
    renderTimeline(historyTimeline, false);
    renderTimeline(leftMiniHistory, true);
  });

  // ==================== In-Phone Tab Switching ====================
  document.querySelectorAll('[data-phone-tab]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      settleNow();
      const [which, view] = tabBtn.dataset.phoneTab.split(':');
      const scope = which === 'left' ? screenLeft : screenRight;
      scope.querySelectorAll('.mp-tab').forEach((b) => {
        const active = b === tabBtn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      if (which === 'left') {
        document.getElementById('leftLiveView').hidden = view !== 'live';
        document.getElementById('leftHistoryView').hidden = view !== 'history';
      } else {
        document.getElementById('rightHistoryView').hidden = view !== 'history';
        document.getElementById('rightLiveView').hidden = view !== 'live';
      }
    });
  });

  // ==================== Subtle 3D Phone Layer Focus ====================
  function setFrontPhone(target) {
    settleNow();
    state.frontPhone = target;
    phoneLeft.classList.toggle('is-front', target === 'left');
    phoneRight.classList.toggle('is-front', target === 'right');
    phoneRight.classList.toggle('is-receded', target === 'left');
  }

  phoneLeft.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    setFrontPhone(state.frontPhone === 'left' ? null : 'left');
  });

  phoneRight.addEventListener('click', (e) => {
    if (e.target.closest('button') || e.target.closest('.chart-box')) return;
    if (state.frontPhone === 'left') setFrontPhone(null);
  });

  rightPanel.addEventListener('click', (e) => {
    if (!e.target.closest('.phone-wrap')) {
      setFrontPhone(null);
    }
  });

  document.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const act = btn.dataset.action;
      if (act === 'bring-front') {
        const tgt = btn.dataset.target;
        setFrontPhone(state.frontPhone === tgt ? null : tgt);
      } else if (act === 'focus-right') {
        setFrontPhone('right');
      } else if (act === 'focus-left') {
        setFrontPhone('left');
      }
    });
  });

  // ==================== Utility Controls (Replay R / Theme T) ====================
  function replayAnimations() {
    hideTip();
    setFrontPhone(null);
    state.storyMode = null;
    storyButtons.forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-pressed', 'false');
    });
    screenLeft.classList.remove('focus-tabs', 'focus-hierarchy');
    screenRight.classList.remove('focus-tabs', 'focus-hierarchy');
    wfMoreBtn.classList.remove('is-hot');
    btnDerivation.classList.remove('is-cycling');

    slide.classList.add('is-settled');
    void slide.offsetWidth;
    scheduleSettle();
  }

  function toggleTheme() {
    settleNow();
    const html = document.documentElement;
    const isDark = html.getAttribute('data-surface') === 'dark';
    if (isDark) {
      html.removeAttribute('data-surface');
      btnTheme.setAttribute('aria-pressed', 'false');
      btnTheme.setAttribute('data-tip', '切换全局深色主题 (T)');
    } else {
      html.setAttribute('data-surface', 'dark');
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
      setFrontPhone(null);
      if (state.storyMode) applyStoryMode(state.storyMode);
      if (state.linkedMetric) selectMetric(state.linkedMetric);
      hideTip();
    }
  });

  // ==================== Init ====================
  syncStationUI();
  renderTimeline(historyTimeline, false);
  renderTimeline(leftMiniHistory, true);
  renderChart();
  scheduleSettle();
})();
