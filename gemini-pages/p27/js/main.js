/* ============================================================
   p27 — 高标准农田数字化管理平台（PART.1 Cover）
   Pure Vanilla ES6 JavaScript · Zero dependencies
   ============================================================ */

(() => {
  'use strict';

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Read single deduplicated raster URIs from hidden pool
  const ASSETS = {
    sat: document.getElementById('imgSat').getAttribute('src'),
    corn: document.getElementById('imgCorn').getAttribute('src'),
    grape: document.getElementById('imgGrape').getAttribute('src'),
    wheat: document.getElementById('imgWheat').getAttribute('src'),
    tomato: document.getElementById('imgTomato').getAttribute('src')
  };

  document.querySelectorAll('img[data-asset="sat"]').forEach((img) => {
    img.src = ASSETS.sat;
  });

  const KPIS = [
    { val: '6',      num: 6,      dec: 0, suf: '',  lbl: '基地数量(个)',     ic: 'M2 11h10M3 11V4.5L7 2l4 2.5V11' },
    { val: '12',     num: 12,     dec: 0, suf: '',  lbl: '地块数量(个)',     ic: 'M2 3h10v8H2zM2 7h10M7 3v8' },
    { val: '258.9',  num: 258.9,  dec: 1, suf: '',  lbl: '当前种植面积(亩)', ic: 'M7 11V6M7 6C4.5 6 3 4.5 3 2.5c2 0 4 1.5 4 3.5zm0 1C9.5 7 11 5.5 11 3.5c-2 0-4 1.5-4 3.5z' },
    { val: '1879.3', num: 1879.3, dec: 1, suf: '',  lbl: '地块总面积(亩)',   ic: 'M2 10l3-5 3 3 2-3 2 5H2z' },
    { val: '56%',    num: 56,     dec: 0, suf: '%', lbl: '地块利用率',       ic: 'M7 2a5 5 0 1 0 5 5H7V2z' }
  ];

  const CHART_DATA = {
    week: {
      dates: ['2024-07-11', '2024-07-12', '2024-07-13', '2024-07-14', '2024-07-15', '2024-07-16', '2024-07-17'],
      vals: [10.5, 14.2, 9.8, 19, 14.8, 17.5, 8.6],
      defIdx: 3
    },
    month: {
      dates: ['2024-06-20', '2024-06-25', '2024-06-30', '2024-07-05', '2024-07-10', '2024-07-14', '2024-07-17'],
      vals: [12, 16, 14, 23, 18, 25, 21],
      defIdx: 5
    },
    year: {
      dates: ['2024-01', '2024-02', '2024-03', '2024-04', '2024-05', '2024-06', '2024-07'],
      vals: [8, 11, 18, 24, 21, 27, 23],
      defIdx: 5
    }
  };

  const CROPS = [
    { key: 'corn',   name: '玉米',   cultivar: '郑单958', note: '夏播生育期 98 天 · 2号基地当前长势优' },
    { key: 'grape',  name: '葡萄',   cultivar: '户太8号', note: '转色成熟期 · 滴灌水肥一体化监测中' },
    { key: 'wheat',  name: '小麦',   cultivar: '济麦22',  note: '高产抗倒伏 · 1号基地西-地块1 150亩' },
    { key: 'tomato', name: '西红柿', cultivar: '罗曼',    note: '温室智能温控 · 土壤墒情 64%' }
  ];

  const CAL_DAYS = [
    { d: 1,  l: '廿六', dots: [] }, { d: 2,  l: '廿七', dots: [] }, { d: 3,  l: '廿八', dots: [] }, { d: 4,  l: '廿九', dots: [] }, { d: 5,  l: '三十', dots: [] }, { d: 6,  l: '小暑', dots: ['#24c392', '#3b82f6', '#f59e0b'] }, { d: 7,  l: '初二', dots: [] },
    { d: 8,  l: '初三', dots: [] }, { d: 9,  l: '初四', dots: [] }, { d: 10, l: '初五', dots: [] }, { d: 11, l: '初六', dots: ['#24c392', '#3b82f6', '#f59e0b'] }, { d: 12, l: '初七', dots: [] }, { d: 13, l: '初八', dots: [] }, { d: 14, l: '初九', dots: ['#24c392'] },
    { d: 15, l: '初十', dots: [] }, { d: 16, l: '十一', dots: [] }, { d: 17, l: '十二', dots: [] }, { d: 18, l: '十三', dots: [] }, { d: 19, l: '十四', dots: [] }, { d: 20, l: '十五', dots: [] }, { d: 21, l: '十六', dots: [] },
    { d: 22, l: '大暑', dots: ['#f59e0b', '#24c392'] }, { d: 23, l: '十八', dots: [] }, { d: 24, l: '十九', dots: [] }, { d: 25, l: '二十', dots: [] }, { d: 26, l: '廿一', dots: [] }, { d: 27, l: '廿二', dots: [] }, { d: 28, l: '廿三', dots: [] },
    { d: 29, l: '廿四', dots: [] }, { d: 30, l: '廿五', dots: [] }, { d: 31, l: '廿六', dots: [] }, { d: 1,  l: '廿七', m: 1, dots: [] }, { d: 2,  l: '廿八', m: 1, dots: [] }, { d: 3,  l: '廿九', m: 1, dots: [] }, { d: 4,  l: '初一', m: 1, dots: [] }
  ];

  const DAY_TASKS = {
    11: { code: '小麦20240701', desc: '1号基地，西-地块1 种植小麦（济麦22）种植面积为150亩', active: '2号基地 玉米（郑单958）水肥滴灌作业中' },
    6:  { code: '小暑墒情巡检', desc: '3号基地，东-地块4 土壤湿度监测与防旱灌溉调度', active: '葡萄园区 智能遮阳网联动开启' },
    14: { code: '无人机植保飞防', desc: '2号基地 玉米田间病虫害预防喷施（19次农事作业）', active: '1号基地 气象站风速监测正常' },
    22: { code: '大暑降温灌溉', desc: '温室大棚 西红柿（罗曼）喷雾降温与养分补给', active: '全区 12 块高标准农田自动巡航中' }
  };

  const state = {
    period: 'week',
    chartIdx: 3,
    selectedDay: 11,
    activeNav: '首页',
    modalOpen: false
  };

  const root = document.documentElement;
  const slide = document.getElementById('slide');
  const inlineDashboard = document.getElementById('inlineDashboard');
  const modalDashboard = document.getElementById('modalDashboard');
  const fullModal = document.getElementById('fullModal');
  const fmBg = document.getElementById('fmBg');
  const fmClose = document.getElementById('fmClose');
  const btnExpand = document.getElementById('btnExpand');
  const accentDiamonds = document.getElementById('accentDiamonds');
  const mbLid = document.getElementById('mbLid');
  const btnReplay = document.getElementById('btnReplay');
  const btnTheme = document.getElementById('btnTheme');
  const hoverTip = document.getElementById('hoverTip');

  // ==================== Settle & KPI Count-Up ====================
  let settleTimer = null;
  let kpiRaf = null;

  function snapKpis() {
    if (kpiRaf) { cancelAnimationFrame(kpiRaf); kpiRaf = null; }
    document.querySelectorAll('[data-kpi-idx]').forEach((el) => {
      const k = KPIS[Number(el.dataset.kpiIdx)];
      if (k) el.textContent = k.val;
    });
  }

  function animateKpis(delayMs = 180) {
    if (reducedMotion) { snapKpis(); return; }
    if (kpiRaf) cancelAnimationFrame(kpiRaf);
    const els = Array.from(document.querySelectorAll('[data-kpi-idx]'));
    const dur = 520;
    const start = performance.now() + delayMs;
    const tick = (now) => {
      if (now < start) { kpiRaf = requestAnimationFrame(tick); return; }
      const p = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      els.forEach((el) => {
        const k = KPIS[Number(el.dataset.kpiIdx)];
        const v = k.dec ? (k.num * ease).toFixed(k.dec) : Math.round(k.num * ease);
        el.textContent = `${v}${k.suf}`;
      });
      if (p < 1) kpiRaf = requestAnimationFrame(tick);
      else { kpiRaf = null; snapKpis(); }
    };
    kpiRaf = requestAnimationFrame(tick);
  }

  function scheduleSettle() {
    clearTimeout(settleTimer);
    slide.classList.remove('is-settled');
    animateKpis(180);
    settleTimer = setTimeout(() => {
      slide.classList.add('is-settled');
      snapKpis();
    }, 920);
  }

  function settleNow() {
    clearTimeout(settleTimer);
    slide.classList.add('is-settled');
    snapKpis();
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
    const isLeft = el.getAttribute('data-tip-pos') === 'left';
    let left = isLeft ? rect.left - tw - pad : rect.left + (rect.width - tw) / 2;
    let top = isLeft ? rect.top + (rect.height - th) / 2 : rect.top - th - pad;
    left = Math.max(pad, Math.min(window.innerWidth - tw - pad, left));
    top = Math.max(pad, Math.min(window.innerHeight - th - pad, top));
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
    if (rel !== tipTarget) { if (rel) showTip(rel); else hideTip(); }
  });
  window.addEventListener('resize', () => { if (tipTarget) positionTip(tipTarget); });

  // ==================== Catmull-Rom Spline Helper ====================
  function splinePath(pts) {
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

  // ==================== Build Complete Dashboard HTML ====================
  const NAV_ITEMS = ['首页', '基地管理', '种植计划', '农事作业', '农资管理', '农产品管理', '农机具管理', '作物档案管理'];

  function buildChartInner() {
    const ds = CHART_DATA[state.period];
    const W = 430, H = 162;
    const padL = 26, padR = 14, padT = 14, baseY = 140;
    const plotW = W - padL - padR, plotH = baseY - padT;
    const maxV = 30;
    const ticks = [0, 10, 20, 30];

    const grid = ticks.map((tk) => {
      const y = baseY - (tk / maxV) * plotH;
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}"
          stroke="${tk === 0 ? '#dce4e8' : '#eef2f5'}" stroke-width="${tk === 0 ? '0.9' : '0.7'}" />
        <text x="${padL - 7}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="8.2" fill="#8b96a2">${tk}</text>
      `;
    }).join('');

    const pts = ds.vals.map((v, i) => ({
      x: padL + 16 + (i / (ds.vals.length - 1)) * (plotW - 32),
      y: baseY - (v / maxV) * plotH,
      v,
      date: ds.dates[i]
    }));

    const lineD = splinePath(pts);
    const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${baseY} L ${pts[0].x.toFixed(1)} ${baseY} Z`;
    const active = pts[Math.min(state.chartIdx, pts.length - 1)];

    const xLbls = pts.map((p) => `<text x="${p.x.toFixed(1)}" y="${baseY + 14}" text-anchor="middle" font-size="7.6" fill="#8b96a2">${p.date}</text>`).join('');

    return {
      svg: `
        ${grid}
        <path d="${areaD}" fill="url(#farmAreaG)" />
        <path d="${lineD}" fill="none" stroke="#22c493" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="${active.x.toFixed(1)}" cy="${active.y.toFixed(1)}" r="5" fill="#22c493" opacity="0.22" />
        <circle cx="${active.x.toFixed(1)}" cy="${active.y.toFixed(1)}" r="2.7" fill="#ffffff" stroke="#22c493" stroke-width="1.6" />
        ${xLbls}
      `,
      pts,
      active
    };
  }

  function renderDashboardInto(container) {
    const ch = buildChartInner();
    const task = DAY_TASKS[state.selectedDay] || {
      code: `巡田任务 202407${String(state.selectedDay).padStart(2, '0')}`,
      desc: `1号基地，西-地块1 例行墒情监测与长势记录（150亩）`,
      active: '全区物联网气象站与灌溉节点运行正常'
    };

    const tipLeft = Math.min(72, Math.max(12, (ch.active.x / 430) * 100 + 3));
    const tipTop = Math.max(8, Math.min(68, (ch.active.y / 162) * 100 - 12));

    container.innerHTML = `
      <div class="ag-app">
        <header class="ag-top">
          <span class="ag-brand">农业生产管理系统</span>
          <div class="ag-top-r">
            <span>2024-04-25 星期四</span>
            <i class="ag-ic" aria-hidden="true">
              <svg viewBox="0 0 14 14" fill="currentColor"><path d="M7 1.5a3.5 3.5 0 0 0-3.5 3.5v2.2L2.3 9v.8h9.4V9l-1.2-1.8V5A3.5 3.5 0 0 0 7 1.5zm0 11a1.4 1.4 0 0 0 1.3-1H5.7a1.4 1.4 0 0 0 1.3 1z"/></svg>
              <b class="ag-red"></b>
            </i>
            <i class="ag-ic" aria-hidden="true">
              <svg viewBox="0 0 14 14" fill="currentColor"><circle cx="7" cy="4.8" r="2.3"/><path d="M2.6 12c.4-2.3 2.1-3.6 4.4-3.6s4 1.3 4.4 3.6H2.6z"/></svg>
            </i>
          </div>
        </header>

        <div class="ag-body">
          <aside class="ag-side" aria-label="系统菜单">
            <nav class="ag-nav">
              ${NAV_ITEMS.map((n) => `
                <button type="button" class="ag-ni ${state.activeNav === n ? 'is-on' : ''}" data-nav="${n}">
                  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><rect x="2.2" y="2.2" width="9.6" height="9.6" rx="1.6"/><line x1="2.2" y1="6" x2="11.8" y2="6"/></svg>
                  <span>${n}</span>
                </button>
              `).join('')}
            </nav>
            <div class="ag-side-bot" aria-hidden="true">≡</div>
          </aside>

          <div class="ag-main">
            <div class="ag-kpis">
              ${KPIS.map((k, idx) => `
                <div class="ak-card">
                  <span class="ak-ic"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="${k.ic}"/></svg></span>
                  <div style="min-width:0;">
                    <strong class="ak-val" data-kpi-idx="${idx}">${k.val}</strong>
                    <span class="ak-lbl">${k.lbl}</span>
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="ag-cols">
              <div class="ag-left-col">
                <section class="ag-card ag-card-chart">
                  <div class="ac-head">
                    <span class="ac-title">农事作业统计</span>
                    <div class="ac-pills">
                      ${[['week','本周'],['month','本月'],['year','本年']].map(([k,l]) => `
                        <button type="button" class="ac-pill ${state.period === k ? 'is-on' : ''}" data-period="${k}">${l}</button>
                      `).join('')}
                    </div>
                  </div>
                  <div class="chart-host" data-chart-host data-tip="悬停或点击曲线查看农事作业次数">
                    <svg class="farm-svg" viewBox="0 0 430 162">${ch.svg}</svg>
                    <div class="farm-tip" style="left:${tipLeft.toFixed(1)}%;top:${tipTop.toFixed(1)}%;">
                      <i></i><span>农事作业 ${Math.round(ch.active.v)}次</span>
                    </div>
                  </div>
                </section>

                <section class="ag-card ag-card-crops">
                  <div class="ac-head">
                    <span class="ac-title">常见作物档案</span>
                    <span class="ac-more">更多&gt;&gt;&gt;</span>
                  </div>
                  <div class="crops-grid">
                    ${CROPS.map((c) => `
                      <button type="button" class="crop-tile" data-crop="${c.name}" data-crop-note="${c.note}" data-tip="点击查看「${c.name} · ${c.cultivar}」档案详情">
                        <img src="${ASSETS[c.key]}" alt="${c.name}" />
                        <span class="crop-meta">
                          <span class="crop-name">${c.name}</span>
                          <span class="crop-var">${c.cultivar}</span>
                        </span>
                      </button>
                    `).join('')}
                  </div>
                </section>
              </div>

              <aside class="ag-right-col">
                <div class="wx-card">
                  <div class="wx-top">
                    <div class="wx-now">
                      <span class="wx-sun" aria-hidden="true"></span>
                      <span class="wx-temp">32°</span>
                      <div class="wx-sub"><div>晴</div><div>27~34°</div></div>
                    </div>
                    <div class="wx-date"><div>六月初六</div><div>2024-07-11</div></div>
                  </div>
                  <div class="wx-days">
                    <div><strong>明天</strong>24~33°</div>
                    <div><strong>周五</strong>24~33°</div>
                    <div><strong>周六</strong>24~34°</div>
                    <div><strong>周天</strong>24~29°</div>
                    <div><strong>周一</strong>24~32°</div>
                    <div><strong>周二</strong>24~33°</div>
                  </div>
                </div>

                <div class="cal-box">
                  <div class="cal-head"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div>
                  <div class="cal-grid">
                    ${CAL_DAYS.map((cd) => {
                      const sel = !cd.m && state.selectedDay === cd.d;
                      const dots = cd.dots.map((col) => `<i style="background:${col}"></i>`).join('');
                      return `
                        <button type="button" class="cal-day ${cd.m ? 'is-muted' : ''} ${sel ? 'is-sel' : ''}" data-cal-day="${cd.m ? '' : cd.d}">
                          <span class="cd-num">${cd.d}<span class="cd-lunar">${cd.l}</span></span>
                          <span class="cd-dots">${dots}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>

                <div class="task-box">
                  <div class="tk-tag"><i></i>未开始</div>
                  <div class="tk-item">
                    <strong>${task.code}</strong>
                    <span>${task.desc}</span>
                  </div>
                  <div class="tk-tag is-green"><i></i>种植中</div>
                  <div class="tk-item">
                    <span>${task.active}</span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
        <div class="ag-toast" data-ag-toast></div>
      </div>
    `;

    // Bind chart hover scrubbing
    const host = container.querySelector('[data-chart-host]');
    if (host) {
      const scrub = (clientX) => {
        settleNow();
        const rect = host.getBoundingClientRect();
        const relX = ((clientX - rect.left) / rect.width) * 430;
        let best = 0, dist = Infinity;
        ch.pts.forEach((p, i) => {
          const d = Math.abs(p.x - relX);
          if (d < dist) { dist = d; best = i; }
        });
        if (best !== state.chartIdx) {
          state.chartIdx = best;
          renderAllDashboards();
        }
      };
      host.addEventListener('pointermove', (e) => scrub(e.clientX));
      host.addEventListener('pointerdown', (e) => scrub(e.clientX));
    }
  }

  let toastTimer = null;
  function showDashToast(msg) {
    document.querySelectorAll('[data-ag-toast]').forEach((el) => {
      el.textContent = msg;
      el.classList.add('is-show');
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      document.querySelectorAll('[data-ag-toast]').forEach((el) => el.classList.remove('is-show'));
    }, 1800);
  }

  function renderAllDashboards() {
    renderDashboardInto(inlineDashboard);
    if (state.modalOpen) renderDashboardInto(modalDashboard);
  }

  // Delegated dashboard clicks
  document.addEventListener('click', (e) => {
    const pBtn = e.target.closest('[data-period]');
    if (pBtn) {
      settleNow();
      state.period = pBtn.dataset.period;
      state.chartIdx = CHART_DATA[state.period].defIdx;
      renderAllDashboards();
      return;
    }

    const dBtn = e.target.closest('[data-cal-day]');
    if (dBtn && dBtn.dataset.calDay) {
      settleNow();
      state.selectedDay = Number(dBtn.dataset.calDay);
      renderAllDashboards();
      return;
    }

    const cBtn = e.target.closest('[data-crop]');
    if (cBtn) {
      settleNow();
      showDashToast(`${cBtn.dataset.crop}：${cBtn.dataset.cropNote}`);
      return;
    }

    const nBtn = e.target.closest('[data-nav]');
    if (nBtn) {
      settleNow();
      state.activeNav = nBtn.dataset.nav;
      renderAllDashboards();
      if (state.activeNav !== '首页') {
        showDashToast(`当前展示「首页」总览 · 已定位菜单：${state.activeNav}`);
      }
    }
  });

  // ==================== Fullscreen Modal ====================
  function openModal() {
    settleNow();
    hideTip();
    state.modalOpen = true;
    fullModal.hidden = false;
    renderDashboardInto(modalDashboard);
  }

  function closeModal() {
    hideTip();
    state.modalOpen = false;
    fullModal.hidden = true;
  }

  btnExpand.addEventListener('click', openModal);
  accentDiamonds.addEventListener('click', openModal);
  accentDiamonds.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); }
  });
  mbLid.addEventListener('dblclick', (e) => {
    if (e.target.closest('button')) return;
    openModal();
  });
  fmBg.addEventListener('click', closeModal);
  fmClose.addEventListener('click', closeModal);

  // ==================== Utility Controls (Replay R / Theme T) ====================
  function replayAnimations() {
    hideTip();
    closeModal();
    slide.classList.add('is-settled');
    void slide.offsetWidth;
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
    else if (k === 'f') { if (state.modalOpen) closeModal(); else openModal(); }
    else if (k === 'escape') { closeModal(); hideTip(); }
  });

  // ==================== Init ====================
  renderAllDashboards();
  scheduleSettle();
})();
