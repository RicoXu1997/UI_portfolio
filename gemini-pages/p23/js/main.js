/* ============================================================
   p23 — 布局优化（订单列表 · 渔资采购系统商户平台）
   Pure Vanilla ES6 JavaScript · Zero dependencies
   ============================================================ */

(() => {
  'use strict';

  const INITIAL_ORDERS = [
    {
      id: 'ord-1',
      orderNo: 'SH22324324324324324',
      time: '2017-07-19 14:48:38',
      buyer: '一只会飞的鱼',
      title: '水产多维鱼虾蟹蛙海参电解多维水产多种微量元素诱食促长提高免疫',
      spec: '水产多维 - 500g/包',
      price: '20.00',
      qty: 1,
      paid: '20.00',
      status: '待支付',
      shipMode: '配送邮寄',
      receiver: '李先生',
      phone: '15096391526',
      address: '山东省济南市历城区新希望小区菜鸟驿站'
    },
    {
      id: 'ord-2',
      orderNo: 'SH22324324324324324',
      time: '2017-07-19 14:48:38',
      buyer: '一只会飞的鱼',
      title: '水产多维鱼虾蟹蛙海参电解多维水产多种微量元素诱食促长提高免疫',
      spec: '水产多维 - 500g/包',
      price: '20.00',
      qty: 1,
      paid: '20.00',
      status: '待发货',
      shipMode: '快递发货',
      receiver: '李先生',
      phone: '15096391526',
      address: '山东省济南市历城区新希望小区菜鸟驿站'
    },
    {
      id: 'ord-3',
      orderNo: 'SH22324324324324324',
      time: '2017-07-19 14:48:38',
      buyer: '一只会飞的鱼',
      title: '水产多维鱼虾蟹蛙海参电解多维水产多种微量元素诱食促长提高免疫',
      spec: '水产多维 - 500g/包',
      price: '20.00',
      qty: 1,
      paid: '20.00',
      status: '待收货',
      shipMode: '配送邮寄',
      receiver: '李先生',
      phone: '15096391526',
      address: '山东省济南市历城区新希望小区菜鸟驿站'
    },
    {
      id: 'ord-4',
      orderNo: 'SH22324324324324324',
      time: '2017-07-19 14:48:38',
      buyer: '一只会飞的鱼',
      title: '水产多维鱼虾蟹蛙海参电解多维水产多种微量元素诱食促长提高免疫',
      spec: '水产多维 - 500g/包',
      price: '20.00',
      qty: 1,
      paid: '20.00',
      status: '交易关闭',
      shipMode: '快递发货',
      receiver: '李先生',
      phone: '15096391526',
      address: '山东省济南市历城区新希望小区菜鸟驿站'
    },
    {
      id: 'ord-5',
      orderNo: 'SH22324324324324325',
      time: '2017-07-19 14:12:05',
      buyer: '岚山养殖合作社',
      title: '水产多维鱼虾蟹蛙海参电解多维水产多种微量元素诱食促长提高免疫',
      spec: '水产多维 - 500g/包',
      price: '20.00',
      qty: 5,
      paid: '100.00',
      status: '已完成',
      shipMode: '快递发货',
      receiver: '王先生',
      phone: '13853328019',
      address: '山东省日照市岚山区渔港路 18 号冷链仓'
    }
  ];

  const STATUS_CLASS = {
    '待支付': 'st-pay',
    '待发货': 'st-ship',
    '待收货': 'st-recv',
    '交易关闭': 'st-close',
    '已完成': 'st-done'
  };

  const state = {
    orders: INITIAL_ORDERS.map((o) => ({ ...o })),
    focusMode: null, // 'product' | 'visual' | null
    filters: { status: '', buyer: '', time: '', ship: '', receiver: '', orderNo: '' },
    drawerOrderId: null
  };

  // DOM refs
  const root = document.documentElement;
  const slide = document.getElementById('slide');
  const adminScreen = document.getElementById('adminScreen');
  const admBody = document.getElementById('admBody');
  const ordersList = document.getElementById('ordersList');
  const filterForm = document.getElementById('filterForm');
  const btnFilterFold = document.getElementById('btnFilterFold');
  const foldText = document.getElementById('foldText');
  const foldArrow = document.getElementById('foldArrow');
  const btnFilterReset = document.getElementById('btnFilterReset');
  const btnSidebarToggle = document.getElementById('btnSidebarToggle');
  const admToast = document.getElementById('admToast');

  const ordDrawerWrap = document.getElementById('ordDrawerWrap');
  const ordDrawerBg = document.getElementById('ordDrawerBg');
  const odClose = document.getElementById('odClose');
  const odBody = document.getElementById('odBody');

  const beforeShot = document.getElementById('beforeShot');
  const btnBeforeFocus = document.getElementById('btnBeforeFocus');
  const beforeModal = document.getElementById('beforeModal');
  const bmBg = document.getElementById('bmBg');
  const bmClose = document.getElementById('bmClose');
  const bmContent = document.getElementById('bmContent');

  const btnReplay = document.getElementById('btnReplay');
  const btnTheme = document.getElementById('btnTheme');
  const hoverTip = document.getElementById('hoverTip');

  // ==================== Settle Timer ====================
  let settleTimer = null;
  function scheduleSettle() {
    clearTimeout(settleTimer);
    slide.classList.remove('is-settled');
    settleTimer = setTimeout(() => {
      slide.classList.add('is-settled');
    }, 920);
  }

  function settleNow() {
    clearTimeout(settleTimer);
    slide.classList.add('is-settled');
  }

  // ==================== Toast ====================
  let toastTimer = null;
  function showToast(msg) {
    admToast.textContent = msg;
    admToast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => admToast.classList.remove('is-show'), 1700);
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

  window.addEventListener('resize', () => {
    if (tipTarget) positionTip(tipTarget);
  });

  // ==================== Render Orders ====================
  const IC_EYE = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M1.2 7s2.3-3.6 5.8-3.6S12.8 7 12.8 7s-2.3 3.6-5.8 3.6S1.2 7 1.2 7Z"/><circle cx="7" cy="7" r="1.5"/></svg>`;
  const IC_CLOSE = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25"><circle cx="7" cy="7" r="5"/><line x1="4.8" y1="4.8" x2="9.2" y2="9.2"/></svg>`;
  const IC_SHIP = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="2" y="3" width="10" height="8" rx="1.2"/><line x1="2" y1="6" x2="12" y2="6"/></svg>`;
  const IC_CHAT = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="M2 3.2A1.2 1.2 0 0 1 3.2 2h7.6A1.2 1.2 0 0 1 12 3.2v5.4a1.2 1.2 0 0 1-1.2 1.2H5.6L3 12V9.8h-.8A1.2 1.2 0 0 1 2 8.6V3.2Z"/></svg>`;
  const IC_COPY = `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.1"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><path d="M8.5 3.5V2.5a1 1 0 0 0-1-1h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h1"/></svg>`;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function getFiltered() {
    const f = state.filters;
    return state.orders.filter((o) => {
      if (f.status && o.status !== f.status) return false;
      if (f.ship && o.shipMode !== f.ship) return false;
      if (f.buyer && !o.buyer.includes(f.buyer)) return false;
      if (f.receiver && !o.receiver.includes(f.receiver) && !o.phone.includes(f.receiver)) return false;
      if (f.orderNo && !o.orderNo.toLowerCase().includes(f.orderNo.toLowerCase())) return false;
      if (f.time && !o.time.includes(f.time)) return false;
      return true;
    });
  }

  function renderOrders() {
    const list = getFiltered();
    if (!list.length) {
      ordersList.innerHTML = '<div class="ord-empty">暂无符合条件的订单，可点击「重置」恢复</div>';
      return;
    }

    ordersList.innerHTML = list
      .map((o) => {
        const badgeCls = STATUS_CLASS[o.status] || 'st-recv';
        let extraAct = '';
        if (o.status === '待支付') {
          extraAct = `<button type="button" class="act-link" data-act="close" data-id="${o.id}" data-tip="演示关闭待支付订单">${IC_CLOSE}关闭订单</button>`;
        } else if (o.status === '待发货') {
          extraAct = `<button type="button" class="act-link" data-act="ship" data-id="${o.id}" data-tip="演示一键订单发货">${IC_SHIP}订单发货</button>`;
        }
        return `
          <article class="ord-group">
            <div class="ord-bar">
              <span>订单编号：${esc(o.orderNo)}</span>
              <span>提交时间：${esc(o.time)}</span>
              <button type="button" class="ord-buyer-btn" data-act="chat" data-id="${o.id}" data-tip="联系买家 ${esc(o.buyer)}">
                买家昵称：${esc(o.buyer)} ${IC_CHAT}
              </button>
            </div>
            <div class="ord-row">
              <div class="sku-cell">
                <div class="sku-thumb"><svg viewBox="0 0 48 48"><use href="#sku-pouch"/></svg></div>
                <div style="min-width:0;">
                  <div class="sku-title">${esc(o.title)}</div>
                  <div class="sku-spec">${esc(o.spec)}</div>
                </div>
              </div>
              <div class="price-cell">¥${esc(o.price)}<span class="price-qty">x${o.qty}</span></div>
              <div class="paid-cell">¥${esc(o.paid)}</div>
              <div class="status-cell"><span class="st-badge ${badgeCls}">${esc(o.status)}</span></div>
              <div class="addr-cell">
                <div class="addr-mode">${esc(o.shipMode)}</div>
                <div>${esc(o.receiver)} ${esc(o.phone)}</div>
                <div class="addr-line">
                  <span class="addr-txt">${esc(o.address)}</span>
                  <button type="button" class="copy-btn" data-act="copy" data-id="${o.id}" data-tip="复制收货地址" aria-label="复制收货地址">${IC_COPY}</button>
                </div>
              </div>
              <div class="act-cell">
                <button type="button" class="act-link" data-act="view" data-id="${o.id}" data-tip="查看订单详情">${IC_EYE}查看订单</button>
                ${extraAct}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // ==================== Order Detail Drawer ====================
  function openDrawer(id) {
    const o = state.orders.find((x) => x.id === id);
    if (!o) return;
    state.drawerOrderId = id;
    const badgeCls = STATUS_CLASS[o.status] || 'st-recv';
    const actionBtn =
      o.status === '待支付'
        ? `<button type="button" class="od-btn" data-d-act="close" data-id="${o.id}">关闭订单</button>`
        : o.status === '待发货'
        ? `<button type="button" class="od-btn is-primary" data-d-act="ship" data-id="${o.id}">确认发货</button>`
        : '';

    odBody.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span class="st-badge ${badgeCls}" style="font-size:11px;padding:3px 9px;">${esc(o.status)}</span>
        <span style="font-size:10.5px;color:#8a95a6;">${esc(o.time)}</span>
      </div>
      <div style="display:flex;gap:10px;background:#f7f9fc;padding:10px;border-radius:6px;align-items:center;">
        <svg viewBox="0 0 48 48" style="width:42px;height:42px;flex-shrink:0;"><use href="#sku-pouch"/></svg>
        <div style="min-width:0;">
          <div style="font-weight:600;color:#1f2733;line-height:1.4;">${esc(o.title)}</div>
          <div style="font-size:10.5px;color:#7d8899;margin-top:2px;">${esc(o.spec)} × ${o.qty}</div>
        </div>
      </div>
      <div class="od-kv"><span>订单编号</span><strong>${esc(o.orderNo)}</strong></div>
      <div class="od-kv"><span>买家昵称</span><strong>${esc(o.buyer)}</strong></div>
      <div class="od-kv"><span>实际付款</span><strong style="color:#2373f5;">¥${esc(o.paid)}</strong></div>
      <div class="od-kv"><span>配送方式</span><strong>${esc(o.shipMode)}</strong></div>
      <div class="od-kv"><span>收货人</span><strong>${esc(o.receiver)} ${esc(o.phone)}</strong></div>
      <div class="od-kv"><span>收货地址</span><strong>${esc(o.address)}</strong></div>
      <div class="od-actions">
        ${actionBtn}
        <button type="button" class="od-btn" data-d-act="copy" data-id="${o.id}">复制地址</button>
      </div>
    `;
    ordDrawerWrap.hidden = false;
  }

  function closeDrawer() {
    ordDrawerWrap.hidden = true;
    state.drawerOrderId = null;
  }

  function copyAddress(o) {
    const full = `${o.receiver} ${o.phone} ${o.address}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full).catch(() => {});
    }
    showToast(`已复制：${o.receiver} 收货地址`);
  }

  ordersList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    settleNow();
    const id = btn.dataset.id;
    const act = btn.dataset.act;
    const o = state.orders.find((x) => x.id === id);
    if (!o) return;

    if (act === 'view') {
      openDrawer(id);
    } else if (act === 'close') {
      o.status = '交易关闭';
      renderOrders();
      showToast('订单状态已更新为「交易关闭」');
    } else if (act === 'ship') {
      o.status = '待收货';
      renderOrders();
      showToast('发货成功，状态已更新为「待收货」');
    } else if (act === 'copy') {
      copyAddress(o);
    } else if (act === 'chat') {
      showToast(`已打开与买家「${o.buyer}」的快捷会话`);
    }
  });

  odBody.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-d-act]');
    if (!btn) return;
    const o = state.orders.find((x) => x.id === btn.dataset.id);
    if (!o) return;
    const act = btn.dataset.dAct;
    if (act === 'close') {
      o.status = '交易关闭';
      renderOrders();
      openDrawer(o.id);
      showToast('已关闭该订单');
    } else if (act === 'ship') {
      o.status = '待收货';
      renderOrders();
      openDrawer(o.id);
      showToast('已确认发货');
    } else if (act === 'copy') {
      copyAddress(o);
    }
  });

  ordDrawerBg.addEventListener('click', closeDrawer);
  odClose.addEventListener('click', closeDrawer);

  // ==================== Filter Controls & Tabs ====================
  function syncFiltersFromInputs() {
    state.filters.status = document.getElementById('fStatus').value;
    state.filters.buyer = document.getElementById('fBuyer').value.trim();
    state.filters.time = document.getElementById('fTime').value.trim();
    state.filters.ship = document.getElementById('fShip').value;
    state.filters.receiver = document.getElementById('fReceiver').value.trim();
    state.filters.orderNo = document.getElementById('fOrderNo').value.trim();
    renderOrders();
  }

  filterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    settleNow();
    syncFiltersFromInputs();
  });

  document.getElementById('fStatus').addEventListener('change', () => { settleNow(); syncFiltersFromInputs(); });
  document.getElementById('fShip').addEventListener('change', () => { settleNow(); syncFiltersFromInputs(); });

  btnFilterReset.addEventListener('click', () => {
    settleNow();
    filterForm.reset();
    state.orders = INITIAL_ORDERS.map((o) => ({ ...o }));
    syncFiltersFromInputs();
    closeDrawer();
    showToast('已重置筛选条件与订单演示状态');
  });

  btnFilterFold.addEventListener('click', () => {
    settleNow();
    const folded = filterForm.classList.toggle('is-folded');
    foldText.textContent = folded ? '展开' : '收起';
    foldArrow.textContent = folded ? '∨' : '∧';
  });

  btnSidebarToggle.addEventListener('click', () => {
    settleNow();
    admBody.classList.toggle('is-collapsed');
  });

  document.querySelectorAll('.a-tab').forEach((t) => {
    t.addEventListener('click', () => {
      settleNow();
      document.querySelectorAll('.a-tab').forEach((x) => {
        x.classList.toggle('is-on', x === t);
        x.setAttribute('aria-selected', String(x === t));
      });
    });
  });

  // ==================== AFTER Focus Modes & BEFORE Lightbox ====================
  function setFocusMode(mode) {
    settleNow();
    state.focusMode = state.focusMode === mode ? null : mode;
    adminScreen.classList.toggle('focus-product', state.focusMode === 'product');
    adminScreen.classList.toggle('focus-visual', state.focusMode === 'visual');

    document.querySelectorAll('.after-block').forEach((b) => {
      const on = b.dataset.focus === state.focusMode;
      b.classList.toggle('is-active', on);
      b.classList.toggle('is-dim', Boolean(state.focusMode) && !on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  document.querySelectorAll('[data-focus]').forEach((b) => {
    b.addEventListener('click', () => setFocusMode(b.dataset.focus));
  });

  function openBeforeModal() {
    settleNow();
    hideTip();
    bmContent.innerHTML = '';
    const clone = beforeShot.cloneNode(true);
    clone.removeAttribute('id');
    clone.removeAttribute('data-tip');
    clone.removeAttribute('tabindex');
    bmContent.appendChild(clone);
    beforeModal.hidden = false;
  }

  function closeBeforeModal() {
    beforeModal.hidden = true;
  }

  beforeShot.addEventListener('click', openBeforeModal);
  btnBeforeFocus.addEventListener('click', openBeforeModal);
  beforeShot.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBeforeModal(); }
  });
  bmBg.addEventListener('click', closeBeforeModal);
  bmClose.addEventListener('click', closeBeforeModal);

  // ==================== Utility Controls (Replay R / Theme T) ====================
  function replayAnimations() {
    hideTip();
    closeDrawer();
    closeBeforeModal();
    state.focusMode = null;
    adminScreen.classList.remove('focus-product', 'focus-visual');
    document.querySelectorAll('.after-block').forEach((b) => {
      b.classList.remove('is-active', 'is-dim');
      b.setAttribute('aria-pressed', 'false');
    });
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
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT') {
      if (e.key === 'Escape') document.activeElement.blur();
      return;
    }
    const k = e.key.toLowerCase();
    if (k === 'r') replayAnimations();
    else if (k === 't') toggleTheme();
    else if (k === 'escape') {
      closeBeforeModal();
      closeDrawer();
      if (state.focusMode) setFocusMode(state.focusMode);
      hideTip();
    }
  });

  // ==================== Init ====================
  renderOrders();
  scheduleSettle();
})();
