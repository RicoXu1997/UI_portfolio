/* ==========================================================================
   p31 — 验收机制 & 云效设计走查表
   Interactive Stage Timeline, Tool Chain & Live Yunxiao Defect Workbench
   ========================================================================== */

(() => {
  'use strict';

  const DEFECTS_BATCH_1 = [
    { id: 101, title: '【设计一轮走查】将所有按钮中的“新增”改为“添加”', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 0 },
    { id: 102, title: '【设计一轮走查】所有tab切换左侧蓝色线条未铺满问题修改', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 0 },
    { id: 103, title: '【设计一轮走查】所有弹窗顶部标题栏内文字及关闭按钮对齐', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 0 },
    { id: 104, title: '【设计一轮走查】所有左侧导航图标大小应为18', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 0 },
    { id: 105, title: '【设计一轮走查】所有列表基础悬浮颜色修改', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 0 },
    { id: 106, title: '【设计一轮走查】「大田种植监测」气象数据页面顶部卡片间距', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 0 },
    { id: 107, title: '【设计一轮走查】「大田种植监测」墒情分布页面内容排版', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 0 },
    { id: 108, title: '【设计一轮走查】「物联网设备中台」站点管理页面弹窗样式', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 0 },
    { id: 109, title: '【设计一轮走查】「物联网设备中台」编辑页面按钮层级修正', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 0 },
    { id: 110, title: '【设计一轮走查】「物联网设备中台」运行概览页面图表配色', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 0 },
    { id: 111, title: '【设计一轮走查】「农业投入品监管」全部筛选模块对齐优化', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 0 }
  ];

  const DEFECTS_BATCH_2 = [
    { id: 201, title: '【设计一轮走查】「农业投入品监管」消息管理页面状态标签', status: '已关闭', owner: '王多鹏', date: '2024-07-10', batch: 1 },
    { id: 202, title: '【设计一轮走查】「农业园区管理」园区概览页面的指标卡片', status: '已关闭', owner: '王多鹏', date: '2024-07-10', batch: 1 },
    { id: 203, title: '【设计一轮走查】「农业园区管理」图例对齐方式不一致', status: '已关闭', owner: '王多鹏', date: '2024-07-10', batch: 1 },
    { id: 204, title: '【设计一轮走查】「指挥调度中心」区域趋势分布情况图表', status: '已关闭', owner: '王多鹏', date: '2024-07-10', batch: 1 },
    { id: 205, title: '【设计一轮走查】「指挥调度中心」年度气象灾害总览数字对齐', status: '已关闭', owner: '王多鹏', date: '2024-07-10', batch: 1 },
    { id: 206, title: '【设计一轮走查】「指挥调度中心」下拉框样式错误', status: '已关闭', owner: '王多鹏', date: '2024-07-10', batch: 1 },
    { id: 207, title: '【设计一轮走查】「指挥调度中心」年度病虫害灾总计样式', status: '已关闭', owner: '王多鹏', date: '2024-07-10', batch: 1 },
    { id: 208, title: '【设计一轮走查】「指挥调度中心」地图内部四角角标偏移', status: '已关闭', owner: '王多鹏', date: '2024-07-10', batch: 1 },
    { id: 209, title: '【设计一轮走查】「指挥调度中心」全屏地图边界错误', status: '已关闭', owner: '王多鹏', date: '2024-07-10', batch: 1 },
    { id: 210, title: '【设计一轮走查】「指挥调度中心」部分内容间距过窄', status: '已关闭', owner: '王多鹏', date: '2024-07-10', batch: 1 },
    { id: 211, title: '【设计一轮走查】「指挥调度中心」筛选标题颜色错误', status: '待修复', owner: '王多鹏', date: '2024-07-10', batch: 1 }
  ];

  const DEFECTS_BATCH_3 = [
    { id: 301, title: '【设计二轮复核】将所有按钮中的“新增”改为“添加”复验', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 2 },
    { id: 302, title: '【设计二轮复核】所有tab切换左侧蓝色线条未铺满复验', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 2 },
    { id: 303, title: '【设计二轮复核】所有弹窗顶部标题栏内文字及关闭按钮', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 2 },
    { id: 304, title: '【设计二轮复核】所有左侧导航图标大小应为18', status: '待修复', owner: '王多鹏', date: '2024-07-11', batch: 2 },
    { id: 305, title: '【设计二轮复核】所有列表基础悬浮颜色修改', status: '已关闭', owner: '王多鹏', date: '2024-07-11', batch: 2 }
  ];

  const state = {
    allDefects: [...DEFECTS_BATCH_1, ...DEFECTS_BATCH_2, ...DEFECTS_BATCH_3],
    modalFilter: 'mine', // mine | all | open
    modalQuery: '',
    toastTimer: null
  };

  /* ==================== Render Miniature Yunxiao Cards ==================== */
  function buildYunxiaoMiniHTML(batchIndex) {
    const rows = state.allDefects.filter(d => d.batch === batchIndex);
    const openCount = state.allDefects.filter(d => d.status === '待修复').length;

    const rowsHtml = rows.map(d => `
      <tr>
        <td class="td-title"><span class="yx-bug"></span>${d.title}</td>
        <td><span class="yx-st${d.status === '待修复' ? ' is-open' : ''}">${d.status}</span></td>
        <td><span class="yx-av">王</span>${d.owner}</td>
        <td>${d.date}</td>
      </tr>
    `).join('');

    return `
      <div class="yx-top">
        <div class="yx-crumb">
          <span class="yx-logo"><i></i><i></i><i></i><i></i></span>
          <span>首页 &gt; 博兴智慧农业大数据</span>
        </div>
        <div class="yx-top-r">
          <span class="yx-ds">云效+DeepSeek</span>
          <span class="yx-search-pill">在项目协作中搜索 Ctrl K</span>
        </div>
      </div>
      <div class="yx-body">
        <div class="yx-rail">
          <div class="yx-rail-it"><span class="yx-rail-dot"></span>概览</div>
          <div class="yx-rail-it"><span class="yx-rail-dot"></span>需求</div>
          <div class="yx-rail-it"><span class="yx-rail-dot"></span>任务</div>
          <div class="yx-rail-it is-on"><span class="yx-rail-dot"></span>缺陷</div>
          <div class="yx-rail-it"><span class="yx-rail-dot"></span>迭代</div>
          <div class="yx-rail-it"><span class="yx-rail-dot"></span>工时</div>
        </div>
        <div class="yx-side">
          <div class="yx-side-h">缺陷</div>
          <div class="yx-side-grp">▾ 个人</div>
          <div class="yx-side-r is-on"><span>我创建的</span><em>24</em></div>
          <div class="yx-side-r"><span>我负责的</span><em>0</em></div>
          <div class="yx-side-r"><span>待我验证</span><em>0</em></div>
          <div class="yx-side-grp">▾ 公共</div>
          <div class="yx-side-r"><span>全部缺陷</span><em>654</em></div>
          <div class="yx-side-r"><span>共享到本项目</span><em>0</em></div>
          <div class="yx-side-r"><span>已归档</span><em>0</em></div>
          <div class="yx-side-r"><span>待修复</span><em>${openCount}</em></div>
        </div>
        <div class="yx-main">
          <div class="yx-main-top">
            <div class="yx-main-title">我创建的</div>
            <div class="yx-main-acts">
              <span>批量操作</span>
              <span>列表</span>
              <span class="yx-new-btn">+ 新建</span>
            </div>
          </div>
          <div class="yx-chip">创建者 包含 “王多鹏” ×</div>
          <table class="yx-tbl">
            <thead>
              <tr><th>标题</th><th>状态</th><th>创建者</th><th>创建时间</th></tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
          <div class="yx-foot"><span>共 24 条</span><span>1 / 1</span><span>25条/页</span></div>
        </div>
      </div>
    `;
  }

  function renderMiniSheets() {
    document.querySelectorAll('[data-yx]').forEach(el => {
      el.innerHTML = buildYunxiaoMiniHTML(Number(el.dataset.yx));
    });
  }

  /* ==================== Interactive Stage Timeline & Tool Chain ==================== */
  const STAGE_NOTES = {
    early: '项目初期 · 评审「信息架构图」，对齐业务流程与功能边界',
    mid:   '项目中期 · 评审「高保真视觉稿」，把控组件规范与视觉一致性',
    late:  '项目后期 · 走查「测试环境的界面」，缺陷入云效库闭环追踪'
  };

  const TOOL_NOTES = {
    figma:   'Figma · 组件规范、Token 与标注基准源',
    doc:     '云文档 · 评审纪要与走查问题归档沉淀',
    yunxiao: '云效 · 缺陷统一入库、指派研发与验证闭环'
  };

  document.querySelectorAll('.stage-col').forEach(col => {
    col.addEventListener('click', () => {
      document.querySelectorAll('.stage-col').forEach(c => c.classList.remove('is-active'));
      col.classList.add('is-active');
      showToast(STAGE_NOTES[col.dataset.stage]);
    });
  });

  document.querySelectorAll('.tool-node').forEach(node => {
    node.addEventListener('click', () => {
      const tool = node.dataset.tool;
      document.querySelectorAll('.tool-node').forEach(n => n.classList.remove('is-primary'));
      node.classList.add('is-primary');
      if (tool === 'yunxiao') {
        openModal('mine');
      } else {
        showToast(TOOL_NOTES[tool]);
      }
    });
  });

  /* ==================== Full-Size Interactive Yunxiao Modal ==================== */
  const yxModal = document.getElementById('yxModal');
  const modalBody = document.getElementById('modalBody');
  const modalSearch = document.getElementById('modalSearch');
  const modalClose = document.getElementById('modalClose');

  function renderModal() {
    const q = state.modalQuery.trim().toLowerCase();
    const openCount = state.allDefects.filter(d => d.status === '待修复').length;
    const filtered = state.allDefects.filter(d => {
      if (state.modalFilter === 'open' && d.status !== '待修复') return false;
      if (q && !d.title.toLowerCase().includes(q)) return false;
      return true;
    });

    modalBody.innerHTML = `
      <aside class="mod-side">
        <button class="mod-tab${state.modalFilter === 'mine' ? ' is-on' : ''}" type="button" data-mfilter="mine">
          <span>我创建的</span><span>${state.allDefects.length}</span>
        </button>
        <button class="mod-tab${state.modalFilter === 'all' ? ' is-on' : ''}" type="button" data-mfilter="all">
          <span>全部缺陷</span><span>654</span>
        </button>
        <button class="mod-tab${state.modalFilter === 'open' ? ' is-on' : ''}" type="button" data-mfilter="open">
          <span>待修复</span><span>${openCount}</span>
        </button>
      </aside>
      <div class="mod-main">
        <table class="mod-table">
          <thead>
            <tr>
              <th>缺陷标题</th>
              <th>状态（点击切换）</th>
              <th>创建者</th>
              <th>创建时间</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length ? filtered.map(d => `
              <tr>
                <td>${d.title}</td>
                <td>
                  <button class="mod-st-btn${d.status === '待修复' ? ' is-open' : ''}" type="button" data-toggle-id="${d.id}">
                    ${d.status}
                  </button>
                </td>
                <td>${d.owner}</td>
                <td>${d.date}</td>
              </tr>
            `).join('') : `<tr><td colspan="4" style="text-align:center;color:#8c96a4;padding:28px 0">暂无匹配走查记录</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
  }

  function openModal(filterMode = 'mine') {
    state.modalFilter = filterMode;
    renderModal();
    yxModal.hidden = false;
  }

  function closeModal() {
    yxModal.hidden = true;
  }

  document.querySelectorAll('.yx-card').forEach(card => {
    const trigger = () => openModal(card.dataset.sheet === '2' ? 'open' : 'mine');
    card.addEventListener('click', trigger);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  modalBody.addEventListener('click', e => {
    const tab = e.target.closest('[data-mfilter]');
    if (tab) {
      state.modalFilter = tab.dataset.mfilter;
      renderModal();
      return;
    }
    const stBtn = e.target.closest('[data-toggle-id]');
    if (stBtn) {
      const item = state.allDefects.find(d => d.id === Number(stBtn.dataset.toggleId));
      if (item) {
        item.status = item.status === '已关闭' ? '待修复' : '已关闭';
        renderModal();
        renderMiniSheets();
        showToast(`已更新状态为「${item.status}」`);
      }
    }
  });

  modalSearch.addEventListener('input', e => {
    state.modalQuery = e.target.value;
    renderModal();
  });

  modalClose.addEventListener('click', closeModal);
  yxModal.addEventListener('click', e => {
    if (e.target === yxModal) closeModal();
  });

  /* ==================== Toast & Hover Tooltip ==================== */
  const pageToast = document.getElementById('pageToast');
  const hoverTip = document.getElementById('hoverTip');

  function showToast(msg) {
    pageToast.textContent = msg;
    pageToast.classList.add('is-show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => pageToast.classList.remove('is-show'), 2400);
  }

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
    if (e.target.matches('input, textarea')) return;
    if (e.key === 'Escape' && !yxModal.hidden) closeModal();
    if (e.key === 'r' || e.key === 'R') replayEntrance();
    if (e.key === 't' || e.key === 'T') toggleTheme();
  });

  /* ==================== Boot ==================== */
  renderMiniSheets();
  requestAnimationFrame(() => document.body.classList.add('is-ready'));
})();
