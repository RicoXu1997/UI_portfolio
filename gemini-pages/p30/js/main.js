/* ==========================================================================
   p30 — 多端适配 (物联网设备中台 · 1920*1080 & 1440*900)
   Synchronized Dual-Viewport App, Dynamic Dimension Guides, 4px Grid Toggle
   ========================================================================== */

(() => {
  'use strict';

  const STATIONS = [
    { id: 1, name: '曹县来华专业合作社', listName: '曹县砖庙镇李庙村', code: '3717211149', serial: '321451244541', type: '气象站', status: '正常', region: '砖庙镇李庙村', addr: '李庙村交叉路口', x1920: 47, y1920: 45, x1440: 19, y1440: 34, moisture: '34.2%', wind: '2.8 m/s', online: '99.4%' },
    { id: 2, name: '曹县广志专业合作社', listName: '曹县广志专业合作社', code: '3717211149', serial: '321451244542', type: '墒情站', status: '正常', region: '砖庙镇广志村', addr: '广志大道北侧200米', x1920: 17, y1920: 21, x1440: 42, y1440: 56, moisture: '31.8%', wind: '2.1 m/s', online: '98.8%' },
    { id: 3, name: '博兴宏创监测点',     listName: '曹县砖庙镇李庙村', code: '3717211149', serial: '321451244543', type: '气象站', status: '正常', region: '博兴东立交西侧', addr: '宏创园区南入口', x1920: 66, y1920: 11, x1440: 66, y1440: 91, moisture: '29.5%', wind: '3.4 m/s', online: '100%' },
    { id: 4, name: '小清河桥水文站',     listName: '曹县广志专业合作社', code: '3717211149', serial: '321451244544', type: '水文站', status: '正常', region: '小清河桥北岸', addr: '小清河干渠3号闸', x1920: 36, y1920: 76, x1440: 14, y1440: 92, moisture: '41.0%', wind: '1.9 m/s', online: '99.1%' },
    { id: 5, name: '博兴西渠农田站',     listName: '曹县砖庙镇李庙村', code: '3717211149', serial: '321451244545', type: '墒情站', status: '正常', region: '砖庙镇西李村', addr: '西渠灌溉主道旁', x1920: 7,  y1920: 76, x1440: 74, y1440: 24, moisture: '36.4%', wind: '2.4 m/s', online: '97.9%' },
    { id: 6, name: '博兴南立交气象站',   listName: '曹县广志专业合作社', code: '3717211149', serial: '321451244546', type: '气象站', status: '正常', region: '博兴南立交东侧', addr: '南环路监测塔06', x1920: 84, y1920: 93, x1440: 54, y1440: 78, moisture: '32.7%', wind: '3.1 m/s', online: '99.6%' },
    { id: 7, name: '李庙村东区示范点',   listName: '曹县砖庙镇李庙村', code: '3717211149', serial: '321451244547', type: '墒情站', status: '正常', region: '砖庙镇李庙村', addr: '示范田东区07号', x1920: 47, y1920: 45, x1440: 19, y1440: 34, moisture: '33.5%', wind: '2.6 m/s', online: '99.0%' },
    { id: 8, name: '广志合作社南站',     listName: '曹县广志专业合作社', code: '3717211149', serial: '321451244548', type: '水文站', status: '正常', region: '砖庙镇广志村', addr: '合作社南泵站', x1920: 17, y1920: 21, x1440: 42, y1440: 56, moisture: '38.2%', wind: '2.0 m/s', online: '98.5%' },
    { id: 9, name: '李庙村北区监测点',   listName: '曹县砖庙镇李庙村', code: '3717211149', serial: '321451244549', type: '气象站', status: '正常', region: '砖庙镇李庙村', addr: '李庙北路4号棚', x1920: 66, y1920: 11, x1440: 66, y1440: 91, moisture: '30.9%', wind: '2.9 m/s', online: '99.2%' },
    { id: 10, name: '广志核心农田站',    listName: '曹县广志专业合作社', code: '3717211149', serial: '321451244550', type: '墒情站', status: '正常', region: '砖庙镇广志村', addr: '核心示范区10号', x1920: 36, y1920: 76, x1440: 14, y1440: 92, moisture: '35.1%', wind: '2.3 m/s', online: '99.8%' }
  ];

  const NAV_ITEMS = [
    { key: 'overview', label: '运行概览', icon: '<circle cx="10" cy="10" r="6.5"/><path d="M10 10l3.2-2.6"/>' },
    { key: 'stations', label: '站点管理', icon: '<circle cx="10" cy="7.5" r="1.6"/><path d="M10 9.1V16M6.8 10.5a4.5 4.5 0 0 1 0-6M13.2 4.5a4.5 4.5 0 0 1 0 6M4.6 12.6a7.5 7.5 0 0 1 0-10.2M15.4 2.4a7.5 7.5 0 0 1 0 10.2"/>' },
    { key: 'devices',  label: '设备管理', icon: '<rect x="3.5" y="4" width="13" height="9" rx="1.5"/><path d="M7 16h6M10 13v3"/>' },
    { key: 'sim',      label: '流量卡管理', icon: '<rect x="4" y="3" width="12" height="14" rx="1.6"/><path d="M7.5 7h5v4h-5zM7.5 14h5"/>' },
    { key: 'maint',    label: '维保记录', icon: '<path d="M12.8 5.2a3.4 3.4 0 0 0-4.4 4.4l-4.2 4.2 1.8 1.8 4.2-4.2a3.4 3.4 0 0 0 4.4-4.4l-1.9 1.9-1.8-1.8z"/>' },
    { key: 'api',      label: '接口服务', icon: '<path d="M7 6L3.5 10 7 14M13 6l3.5 4-3.5 4M11 4.5l-2 11"/>' },
    { key: 'msg',      label: '消息管理', icon: '<path d="M10 3.5a4.5 4.5 0 0 1 4.5 4.5v3.2l1.2 1.8H4.3l1.2-1.8V8A4.5 4.5 0 0 1 10 3.5z"/><path d="M8.4 15.2a1.8 1.8 0 0 0 3.2 0"/>' }
  ];

  const state = {
    stations: STATIONS.map(s => ({ ...s })),
    activeId: 1,
    popupVisible: true,
    filterName: '',
    filterCode: '',
    filterType: '',
    frontRes: '1440',
    toastTimer: null
  };

  /* ==================== Crisp Vector Map SVG ==================== */
  function buildMapSVG(res) {
    const isWide = res === '1920';
    return `
      <svg class="map-svg" viewBox="0 0 ${isWide ? 480 : 300} 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="100%" height="100%" fill="#eceff2"/>
        <!-- Subtle green/water geographic patches -->
        <polygon points="${isWide ? '120,76 175,68 198,118 148,136' : '50,40 105,36 120,80 72,96'}" fill="#dce3e6" opacity="0.8"/>
        <polygon points="${isWide ? '300,190 365,175 390,235 320,250' : '150,180 220,165 245,220 175,240'}" fill="#e1e6ea" opacity="0.75"/>
        <!-- Secondary grid roads -->
        <g stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round">
          <path d="M-20,62 L490,24"/>
          <path d="M-20,148 L490,112"/>
          <path d="M-20,224 L490,188"/>
          <path d="M-20,295 L490,256"/>
          <path d="M84,-10 L122,370"/>
          <path d="M210,-10 L248,370"/>
          <path d="M342,-10 L380,370"/>
        </g>
        <!-- Primary arterial highways -->
        <g stroke="#d5dce3" stroke-width="6.5" fill="none" stroke-linecap="round">
          <path d="M-10,280 C120,210 250,150 490,72"/>
          <path d="M168,-10 C205,120 260,215 395,370"/>
        </g>
        <g stroke="#ffffff" stroke-width="4.2" fill="none" stroke-linecap="round">
          <path d="M-10,280 C120,210 250,150 490,72"/>
          <path d="M168,-10 C205,120 260,215 395,370"/>
        </g>
        <!-- Xiaoqing River diagonal ribbon -->
        <path d="M-10,235 C95,205 180,192 295,148 C370,120 435,98 495,88" stroke="#d4e7ef" stroke-width="5" fill="none"/>
        <!-- Geographic labels matching p30.jpg -->
        <g fill="#8c96a4" font-size="7.5" font-family="PingFang SC, Microsoft YaHei, sans-serif">
          <text x="${isWide ? 98 : 118}" y="${isWide ? 56 : 50}">山东宏创铝业</text>
          <text x="${isWide ? 96 : 114}" y="${isWide ? 66 : 60}">控股股份有限公司</text>
          <text x="${isWide ? 216 : 210}" y="${isWide ? 114 : 114}">博兴东立交</text>
          <text x="${isWide ? 286 : 152}" y="${isWide ? 124 : 210}">会计工厂</text>
          <text x="${isWide ? 116 : 62}" y="${isWide ? 236 : 265}">小清河桥</text>
          <text x="${isWide ? 198 : 126}" y="${isWide ? 344 : 334}">博兴南立交</text>
        </g>
      </svg>
    `;
  }

  function buildShellHTML(res) {
    const navHtml = NAV_ITEMS.map(item => `
      <button class="nav-item${item.key === 'stations' ? ' is-active' : ''}" type="button" data-nav="${item.key}">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${item.icon}</svg>
        <span>${item.label}</span>
      </button>
    `).join('');

    return `
      <header class="app-topbar">
        <div class="app-brand">物联网设备中台</div>
        <div class="app-top-right">
          <span class="app-date">2024-04-25 星期四</span>
          <span class="top-ico has-dot" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 2.5a3.5 3.5 0 0 1 3.5 3.5v2.6l1 1.4H3.5l1-1.4V6A3.5 3.5 0 0 1 8 2.5z"/><path d="M6.8 12a1.4 1.4 0 0 0 2.4 0"/></svg>
          </span>
          <span class="top-ico" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="5.6" r="2.3"/><path d="M3.8 12.8a4.2 4.2 0 0 1 8.4 0"/></svg>
          </span>
          <span class="top-ico" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M8 2.8v4.2M5.2 4.5a4.4 4.4 0 1 0 5.6 0"/></svg>
          </span>
        </div>
      </header>
      <div class="app-body">
        <aside class="app-sidebar">${navHtml}</aside>
        <div class="app-main">
          <div class="flt-card" data-flt-card>
            <div class="flt-row">
              <label class="flt-field"><span>站点名称</span><input type="text" data-flt="name" placeholder="请输入站点名称" /></label>
              <label class="flt-field"><span>站点编码</span><input type="text" data-flt="code" placeholder="请输入站点编码" /></label>
              <label class="flt-field"><span>站点类型</span>
                <select data-flt="type">
                  <option value="">请选择站点类型</option>
                  <option value="气象站">气象站</option>
                  <option value="墒情站">墒情站</option>
                  <option value="水文站">水文站</option>
                </select>
              </label>
              <div class="flt-acts">
                <button class="flt-exp" type="button" data-action="expand">展开 ∨</button>
                <button class="flt-btn" type="button" data-action="reset">重置</button>
                <button class="flt-btn is-mint" type="button" data-action="query">查询</button>
              </div>
            </div>
            <div class="flt-row is-extra">
              <label class="flt-field"><span>行政区域</span><input type="text" placeholder="砖庙镇 / 博兴县" /></label>
              <label class="flt-field"><span>在线状态</span>
                <select><option value="">全部状态</option><option value="正常">正常在线</option></select>
              </label>
              <label class="flt-field"><span>负责人</span><input type="text" placeholder="请输入负责人" /></label>
              <div class="flt-acts"></div>
            </div>
          </div>

          <div class="work-split">
            <div class="map-pane" data-map-pane>
              ${buildMapSVG(res)}
              <div class="pins-layer" data-pins-layer></div>
              <div class="map-popup" data-map-popup></div>
            </div>

            <div class="list-pane">
              <div class="lp-head">
                <div class="lp-title">站点列表</div>
                <button class="lp-add" type="button" data-action="add">+ 添加</button>
              </div>
              <div class="lp-table-wrap">
                <table class="st-table">
                  <thead>
                    <tr>
                      <th>序号</th>
                      <th>站点名称</th>
                      <th>站点编码</th>
                      <th>操作</th>
                    </tr>
                  </thead>
                  <tbody data-tbody></tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ==================== Populate Grid Overlays & Shells ==================== */
  document.querySelectorAll('.grid-overlay').forEach(el => {
    el.innerHTML = Array.from({ length: 12 }, () => '<i></i>').join('');
  });

  document.querySelectorAll('.app-shell').forEach(shell => {
    const res = shell.dataset.shell;
    shell.innerHTML = buildShellHTML(res);
  });

  /* ==================== Synchronized Render Across Both Viewports ==================== */
  function getFilteredStations() {
    const nq = state.filterName.trim().toLowerCase();
    const cq = state.filterCode.trim().toLowerCase();
    const tq = state.filterType;
    return state.stations.filter(s => {
      if (nq && !s.listName.toLowerCase().includes(nq) && !s.name.toLowerCase().includes(nq)) return false;
      if (cq && !s.code.toLowerCase().includes(cq) && !s.serial.toLowerCase().includes(cq)) return false;
      if (tq && s.type !== tq) return false;
      return true;
    });
  }

  const PIN_SVG = `<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="9" cy="7" r="1.5" fill="currentColor"/><path d="M9 8.5v6M6 9.6a4.2 4.2 0 0 1 0-5.2M12 4.4a4.2 4.2 0 0 1 0 5.2M3.8 11.4a7 7 0 0 1 0-8.8M14.2 2.6a7 7 0 0 1 0 8.8"/></svg>`;
  const ICO_EDIT = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M8.8 2.6l2.6 2.6L4.8 11.8H2.2V9.2z"/></svg>`;
  const ICO_EYE  = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M1.5 7s2.2-3.5 5.5-3.5S12.5 7 12.5 7s-2.2 3.5-5.5 3.5S1.5 7 1.5 7z"/><circle cx="7" cy="7" r="1.4"/></svg>`;
  const ICO_DEL  = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M2.5 4h9M5.2 4V2.6h3.6V4M4.2 4l.5 7.4h4.6L9.8 4"/></svg>`;
  const ICO_LOC  = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M7 12.2s3.8-3.3 3.8-6.4a3.8 3.8 0 1 0-7.6 0c0 3.1 3.8 6.4 3.8 6.4z"/><circle cx="7" cy="5.8" r="1.3"/></svg>`;

  function renderAll() {
    const rows = getFilteredStations();
    const active = state.stations.find(s => s.id === state.activeId) || state.stations[0];

    document.querySelectorAll('.app-shell').forEach(shell => {
      const res = shell.dataset.shell;
      // Sync filter inputs
      const nameIn = shell.querySelector('[data-flt="name"]');
      const codeIn = shell.querySelector('[data-flt="code"]');
      const typeIn = shell.querySelector('[data-flt="type"]');
      if (nameIn && nameIn.value !== state.filterName) nameIn.value = state.filterName;
      if (codeIn && codeIn.value !== state.filterCode) codeIn.value = state.filterCode;
      if (typeIn && typeIn.value !== state.filterType) typeIn.value = state.filterType;

      // Render unique 6 map pins
      const pinsLayer = shell.querySelector('[data-pins-layer]');
      const pinStations = state.stations.slice(0, 6);
      pinsLayer.innerHTML = pinStations.map(s => {
        const px = res === '1920' ? s.x1920 : s.x1440;
        const py = res === '1920' ? s.y1920 : s.y1440;
        const isAct = active && (active.id === s.id || (active.id > 6 && ((active.id - 1) % 6) + 1 === s.id));
        return `<button class="map-pin${isAct ? ' is-active' : ''}" type="button" style="left:${px}%;top:${py}%" data-pin-id="${s.id}" data-tip="${s.name} · ${s.type}" aria-label="${s.name}">${PIN_SVG}</button>`;
      }).join('');

      // Render map info popup
      const popup = shell.querySelector('[data-map-popup]');
      if (!state.popupVisible || !active) {
        popup.hidden = true;
      } else {
        popup.hidden = false;
        popup.innerHTML = `
          <div class="mp-head">
            <span>${active.name}</span>
            <button class="mp-close" type="button" data-action="close-popup" aria-label="关闭信息卡">×</button>
          </div>
          <div class="mp-body">
            <div class="mp-kv"><span>站点编号：</span><b>${active.serial}</b></div>
            <div class="mp-kv"><span>站点状态：</span><span class="mp-tag">${active.status}</span></div>
            <div class="mp-kv"><span>行政区域：</span><b>${active.region}</b></div>
            <div class="mp-kv"><span>地理位置：</span><b>${active.addr}</b></div>
            <button class="mp-cta" type="button" data-action="detail" data-id="${active.id}">监测点详情</button>
          </div>
        `;
      }

      // Render table rows
      const tbody = shell.querySelector('[data-tbody]');
      if (!rows.length) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:#8c96a4;padding:18px 0">暂无匹配站点</td></tr>`;
      } else {
        tbody.innerHTML = rows.map((s, idx) => `
          <tr class="${active && s.id === active.id ? 'is-selected' : ''}" data-row-id="${s.id}">
            <td>${idx + 1}</td>
            <td>${s.listName}</td>
            <td>${s.code}</td>
            <td>
              <div class="op-group">
                <button class="op-link" type="button" data-op="edit" data-id="${s.id}">${ICO_EDIT}编辑</button>
                <button class="op-link" type="button" data-op="view" data-id="${s.id}">${ICO_EYE}查看</button>
                <button class="op-link" type="button" data-op="del" data-id="${s.id}">${ICO_DEL}删除</button>
                <button class="op-link" type="button" data-op="loc" data-id="${s.id}">${ICO_LOC}定位</button>
              </div>
            </td>
          </tr>
        `).join('');
      }
    });
  }

  /* ==================== Dynamic SVG Dimension Guides ==================== */
  const stageWrap = document.getElementById('stageWrap');
  const dimOverlay = document.getElementById('dimOverlay');
  const mon1920 = document.getElementById('mon1920');
  const mon1440 = document.getElementById('mon1440');
  const badge1920 = document.getElementById('badge1920');
  const badge1440 = document.getElementById('badge1440');

  function drawDimensionGuides() {
    if (window.innerWidth <= 1024) return;
    const sr = stageWrap.getBoundingClientRect();
    const r1 = mon1920.getBoundingClientRect();
    const r2 = mon1440.getBoundingClientRect();
    if (!sr.width || !r1.width || !r2.width) return;

    const x1L = r1.left - sr.left;
    const x1R = r1.right - sr.left;
    const y1Top = r1.top - sr.top;

    const x2L = r2.left - sr.left;
    const x2R = r2.right - sr.left;
    const y2Top = r2.top - sr.top;

    // Dimension line Y coordinates cleanly above each monitor
    const yLine1 = Math.max(14, y1Top * 0.36);
    const yLine2 = Math.max(yLine1 + 26, y1Top * 0.78);
    const yGuideTop = Math.max(2, yLine1 - 12);

    // Position badges directly centered on their dimension lines
    const b1X = (x1L + x1R) / 2;
    const b2X = (x2L + x2R) / 2;
    badge1920.style.left = `${b1X}px`;
    badge1920.style.top = `${yLine1}px`;
    badge1440.style.left = `${b2X}px`;
    badge1440.style.top = `${yLine2}px`;

    const arrow = (x, y, dir) => {
      const s = 4.5;
      return dir === 'left'
        ? `<polygon class="dim-arrow-head" points="${x},${y} ${x + s},${y - 2.6} ${x + s},${y + 2.6}"/>`
        : `<polygon class="dim-arrow-head" points="${x},${y} ${x - s},${y - 2.6} ${x - s},${y + 2.6}"/>`;
    };

    dimOverlay.setAttribute('viewBox', `0 0 ${sr.width} ${sr.height}`);
    dimOverlay.innerHTML = `
      <!-- 1920*1080 Vertical Guides -->
      <line class="dim-line-stroke" x1="${x1L}" y1="${yGuideTop}" x2="${x1L}" y2="${y1Top + 14}"/>
      <line class="dim-line-stroke" x1="${x1R}" y1="${yGuideTop}" x2="${x1R}" y2="${y1Top + 14}"/>
      <!-- 1920*1080 Horizontal Dimension Line -->
      <line class="dim-line-stroke" x1="${x1L + 2}" y1="${yLine1}" x2="${x1R - 2}" y2="${yLine1}"/>
      ${arrow(x1L, yLine1, 'left')}
      ${arrow(x1R, yLine1, 'right')}

      <!-- 1440*900 Vertical Guides (Extending down cleanly to front frame top) -->
      <line class="dim-line-stroke" x1="${x2L}" y1="${yLine2 - 12}" x2="${x2L}" y2="${y2Top + 12}"/>
      <line class="dim-line-stroke" x1="${x2R}" y1="${yLine2 - 12}" x2="${x2R}" y2="${y2Top + 12}"/>
      <!-- 1440*900 Horizontal Dimension Line -->
      <line class="dim-line-stroke" x1="${x2L + 2}" y1="${yLine2}" x2="${x2R - 2}" y2="${yLine2}"/>
      ${arrow(x2L, yLine2, 'left')}
      ${arrow(x2R, yLine2, 'right')}
    `;
  }

  /* ==================== Focus Front Monitor & 4px Grid Toggle ==================== */
  function setFrontMonitor(res) {
    state.frontRes = res;
    mon1920.classList.toggle('is-front', res === '1920');
    mon1440.classList.toggle('is-front', res === '1440');
  }

  function toggleGrid(res) {
    const mon = res === '1920' ? mon1920 : mon1440;
    const badge = res === '1920' ? badge1920 : badge1440;
    const on = mon.classList.toggle('show-grid');
    badge.classList.toggle('is-grid-on', on);
    showToast(`${res === '1920' ? '1920×1080' : '1440×900'} ${on ? '已开启' : '已关闭'} 4px 栅格参考线`);
  }

  [badge1920, badge1440].forEach(btn => {
    btn.addEventListener('click', () => {
      const res = btn.dataset.target;
      setFrontMonitor(res);
      showToast(`已切换前置视图：${res === '1920' ? '1920×1080' : '1440×900'}`);
    });
    btn.addEventListener('dblclick', () => toggleGrid(btn.dataset.target));
  });

  [mon1920, mon1440].forEach(mon => {
    mon.addEventListener('mousedown', () => setFrontMonitor(mon.dataset.res));
  });

  /* ==================== Event Delegation for Dual Synchronized Apps ==================== */
  stageWrap.addEventListener('click', e => {
    const pin = e.target.closest('[data-pin-id]');
    if (pin) {
      state.activeId = Number(pin.dataset.pinId);
      state.popupVisible = true;
      renderAll();
      return;
    }

    const opBtn = e.target.closest('[data-op]');
    if (opBtn) {
      const id = Number(opBtn.dataset.id);
      const op = opBtn.dataset.op;
      const st = state.stations.find(s => s.id === id);
      if (!st) return;
      if (op === 'loc') {
        state.activeId = id;
        state.popupVisible = true;
        renderAll();
        showToast(`已双端同步定位：${st.name}`);
      } else if (op === 'view') {
        openDetailModal(st);
      } else if (op === 'edit') {
        showToast(`编辑站点：${st.listName} (${st.code})`);
      } else if (op === 'del') {
        if (state.stations.length <= 2) {
          showToast('至少保留 2 条站点记录');
          return;
        }
        state.stations = state.stations.filter(s => s.id !== id);
        if (state.activeId === id) state.activeId = state.stations[0].id;
        renderAll();
        showToast(`已移除站点：${st.listName}`);
      }
      return;
    }

    const actBtn = e.target.closest('[data-action]');
    if (actBtn) {
      const act = actBtn.dataset.action;
      if (act === 'close-popup') {
        state.popupVisible = false;
        renderAll();
      } else if (act === 'detail') {
        const st = state.stations.find(s => s.id === Number(actBtn.dataset.id));
        if (st) openDetailModal(st);
      } else if (act === 'expand') {
        const card = actBtn.closest('[data-flt-card]');
        const open = card.classList.toggle('is-expanded');
        actBtn.textContent = open ? '收起 ∧' : '展开 ∨';
      } else if (act === 'reset') {
        state.filterName = '';
        state.filterCode = '';
        state.filterType = '';
        renderAll();
        showToast('已重置双端筛选条件');
      } else if (act === 'query') {
        const card = actBtn.closest('[data-flt-card]');
        state.filterName = card.querySelector('[data-flt="name"]').value;
        state.filterCode = card.querySelector('[data-flt="code"]').value;
        state.filterType = card.querySelector('[data-flt="type"]').value;
        renderAll();
        showToast(`双端同步查询：共 ${getFilteredStations().length} 条结果`);
      } else if (act === 'add') {
        const nextId = Math.max(...state.stations.map(s => s.id)) + 1;
        state.stations.unshift({
          id: nextId,
          name: `曹县新建监测点#${nextId}`,
          listName: '曹县砖庙镇新示范站',
          code: '3717211158',
          serial: `3214512445${50 + nextId}`,
          type: '气象站',
          status: '正常',
          region: '砖庙镇示范区',
          addr: `示范田东干渠 ${nextId} 号口`,
          x1920: 47, y1920: 45, x1440: 19, y1440: 34,
          moisture: '35.0%', wind: '2.2 m/s', online: '100%'
        });
        state.activeId = nextId;
        state.popupVisible = true;
        renderAll();
        showToast('已新增监测站点并同步双端列表');
      }
      return;
    }

    const navBtn = e.target.closest('[data-nav]');
    if (navBtn && navBtn.dataset.nav !== 'stations') {
      showToast(`当前展示模块：站点管理（多端栅格适配视图）`);
    }
  });

  stageWrap.addEventListener('input', e => {
    const inp = e.target.closest('[data-flt]');
    if (!inp) return;
    if (inp.dataset.flt === 'name') state.filterName = inp.value;
    if (inp.dataset.flt === 'code') state.filterCode = inp.value;
    if (inp.dataset.flt === 'type') state.filterType = inp.value;
    renderAll();
  });

  /* ==================== Modal & Toast ==================== */
  const detailModal = document.getElementById('detailModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const pageToast = document.getElementById('pageToast');

  function openDetailModal(st) {
    modalTitle.textContent = `${st.name} · 监测点详情`;
    modalBody.innerHTML = `
      <div class="m-grid">
        <div class="m-kpi"><span>土壤墒情</span><strong>${st.moisture}</strong></div>
        <div class="m-kpi"><span>实时风速</span><strong>${st.wind}</strong></div>
        <div class="m-kpi"><span>设备在线率</span><strong>${st.online}</strong></div>
        <div class="m-kpi"><span>栅格基准单位</span><strong>4px 倍数</strong></div>
      </div>
      <div class="m-meta">
        <div>站点编号：${st.serial}</div>
        <div>站点类型：${st.type} · 状态：${st.status}</div>
        <div>行政区域：${st.region}</div>
        <div>地理位置：${st.addr}</div>
      </div>
    `;
    detailModal.hidden = false;
  }

  function closeDetailModal() {
    detailModal.hidden = true;
  }

  modalClose.addEventListener('click', closeDetailModal);
  detailModal.addEventListener('click', e => {
    if (e.target === detailModal) closeDetailModal();
  });

  function showToast(msg) {
    pageToast.textContent = msg;
    pageToast.classList.add('is-show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => pageToast.classList.remove('is-show'), 2200);
  }

  /* ==================== Hover Tooltip (Strictly Above Elements) ==================== */
  const hoverTip = document.getElementById('hoverTip');
  document.addEventListener('pointerover', e => {
    const target = e.target.closest('[data-tip]');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    hoverTip.textContent = target.dataset.tip;
    if (target.closest('.util-bar')) {
      hoverTip.style.left = `${rect.left - 10}px`;
      hoverTip.style.top = `${rect.top + rect.height / 2}px`;
      hoverTip.style.transform = 'translate(-100%, -50%)';
    } else {
      hoverTip.style.left = `${rect.left + rect.width / 2}px`;
      hoverTip.style.top = `${Math.max(8, rect.top - 8)}px`;
      hoverTip.style.transform = 'translate(-50%, -100%)';
    }
    hoverTip.classList.add('is-show');
  });

  document.addEventListener('pointerout', e => {
    if (e.target.closest('[data-tip]')) {
      hoverTip.classList.remove('is-show');
    }
  });

  /* ==================== Replay (R) & Full-Page Theme Toggle (T) ==================== */
  function replayEntrance() {
    document.body.classList.remove('is-ready');
    void document.body.offsetWidth;
    document.body.classList.add('is-ready');
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-surface');
    document.documentElement.setAttribute('data-surface', cur === 'dark' ? 'light' : 'dark');
  }

  document.getElementById('btnReplay').addEventListener('click', replayEntrance);
  document.getElementById('btnTheme').addEventListener('click', toggleTheme);

  document.addEventListener('keydown', e => {
    if (e.target.matches('input, select, textarea')) return;
    if (e.key === 'Escape' && !detailModal.hidden) closeDetailModal();
    if (e.key === 'r' || e.key === 'R') replayEntrance();
    if (e.key === 't' || e.key === 'T') toggleTheme();
  });

  /* ==================== Boot ==================== */
  renderAll();
  requestAnimationFrame(() => {
    drawDimensionGuides();
    document.body.classList.add('is-ready');
  });

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => drawDimensionGuides());
    ro.observe(stageWrap);
    ro.observe(mon1920);
    ro.observe(mon1440);
  }
  window.addEventListener('resize', drawDimensionGuides);
})();
