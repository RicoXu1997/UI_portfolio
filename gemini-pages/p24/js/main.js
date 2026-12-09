/* ============================================================
   p24 — 页面分析（订单与售后全流程 · 渔资采购系统商户平台）
   Pure Vanilla ES6 JavaScript · Zero dependencies
   ============================================================ */

(() => {
  'use strict';

  const FLOW_META = {
    placed:  { label: '已下单',   cls: 'blue',  step: 0, prog: '0%',   paySub: '待生成支付单', spot: 'order'  },
    pending: { label: '待支付',   cls: 'amber', step: 1, prog: '24%',  paySub: '未支付',       spot: null     },
    toship:  { label: '待发货',   cls: 'amber', step: 2, prog: '48%',  paySub: '已支付',       spot: 'order'  },
    torecv:  { label: '待收货',   cls: 'blue',  step: 3, prog: '72%',  paySub: '已支付',       spot: 'order'  },
    done:    { label: '交易完成', cls: 'mint',  step: 4, prog: '72%',  paySub: '已支付',       spot: 'order'  },
    closed:  { label: '交易关闭', cls: 'red',   step: -1, prog: '24%', paySub: '已取消/售后',  spot: 'return' }
  };

  const state = {
    flowState: 'pending',
    flowHighlighted: false,
    returnStatus: '退货中',
    auditStatus: '待处理',
    refundShip: false, // false -> 200, true -> 210
    auditRemark: '',
    zoomWin: null // 'order' | 'return' | 'audit' | null
  };

  const root = document.documentElement;
  const slide = document.getElementById('slide');
  const screensRow = document.getElementById('screensRow');
  const winOrderInner = document.getElementById('winOrderInner');
  const winReturnInner = document.getElementById('winReturnInner');
  const winAuditInner = document.getElementById('winAuditInner');
  const winOrder = document.getElementById('winOrder');
  const winReturn = document.getElementById('winReturn');
  const winAudit = document.getElementById('winAudit');

  const zoomModal = document.getElementById('zoomModal');
  const zmBg = document.getElementById('zmBg');
  const zmClose = document.getElementById('zmClose');
  const zmViewport = document.getElementById('zmViewport');
  const zmTabs = Array.from(document.querySelectorAll('[data-zm]'));

  const pageToast = document.getElementById('pageToast');
  const btnReplay = document.getElementById('btnReplay');
  const btnTheme = document.getElementById('btnTheme');
  const hoverTip = document.getElementById('hoverTip');

  // ==================== Settle & Toast ====================
  let settleTimer = null;
  function scheduleSettle() {
    clearTimeout(settleTimer);
    slide.classList.remove('is-settled');
    settleTimer = setTimeout(() => slide.classList.add('is-settled'), 860);
  }
  function settleNow() {
    clearTimeout(settleTimer);
    slide.classList.add('is-settled');
  }

  let toastTimer = null;
  function showToast(msg) {
    pageToast.textContent = msg;
    pageToast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => pageToast.classList.remove('is-show'), 1750);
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
    if (rel !== tipTarget) {
      if (rel) showTip(rel);
      else hideTip();
    }
  });
  window.addEventListener('resize', () => { if (tipTarget) positionTip(tipTarget); });

  // ==================== Shared Chrome Templates ====================
  function topBarHtml(winKey, inModal) {
    const tip = inModal ? '' : 'data-tip="点击放大查看该详情页"';
    const act = inModal ? '' : `data-open-zoom="${winKey}"`;
    return `
      <header class="adm-bar" ${act} ${tip}>
        <span class="ab-brand">渔资采购系统商户平台 <span style="font-size:0.75em;color:#6b7688;">▾</span></span>
        <span class="ab-right">
          <span>2024-04-25 星期四</span>
          <i class="ab-ic" aria-hidden="true"><svg viewBox="0 0 14 14" fill="currentColor"><path d="M7 1.5a3.5 3.5 0 0 0-3.5 3.5v2.2L2.3 9v.8h9.4V9l-1.2-1.8V5A3.5 3.5 0 0 0 7 1.5zm0 11a1.4 1.4 0 0 0 1.3-1H5.7a1.4 1.4 0 0 0 1.3 1z"/></svg><b class="ab-dot"></b></i>
          <i class="ab-ic" aria-hidden="true"><svg viewBox="0 0 14 14" fill="currentColor"><circle cx="7" cy="4.8" r="2.3"/><path d="M2.6 12c.4-2.3 2.1-3.6 4.4-3.6s4 1.3 4.4 3.6H2.6z"/></svg></i>
          <i class="ab-ic" aria-hidden="true"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"><path d="M7 2v4"/><path d="M4.2 3.8a4.5 4.5 0 1 0 5.6 0"/></svg></i>
        </span>
      </header>
    `;
  }

  function sidebarHtml(activeSub) {
    return `
      <aside class="adm-side" aria-hidden="true">
        <div class="as-row">工作台</div>
        <div class="as-row is-p">订单管理</div>
        <div class="as-sub ${activeSub === 'order' ? 'is-on' : ''}">订单列表</div>
        <div class="as-sub ${activeSub === 'after' ? 'is-on' : ''}">售后订单</div>
        <div class="as-row is-p">商品管理</div>
        <div class="as-sub">商品列表</div>
        <div class="as-sub">商品类型</div>
        <div class="as-row">评价管理</div>
        <div class="as-row">促销活动</div>
        <div class="as-row is-p">配送设置</div>
        <div class="as-sub">运费模板</div>
        <div class="as-sub">自提设置</div>
        <div class="as-sub">退货地址</div>
        <div class="as-row">用户管理</div>
        <div class="as-row">消息通知</div>
      </aside>
    `;
  }

  function skuTableHtml() {
    const row = `
      <div class="st-r">
        <div class="st-sku">
          <svg viewBox="0 0 48 48"><use href="#sku-pouch"/></svg>
          <div style="min-width:0;">
            <div class="st-name">水产多维鱼虾蟹蛙海参电解多维水产多种微量元素诱食促长提高免疫</div>
            <div class="st-sub">水产多维 - 500g/包<br/>商品ID: 865776541651361</div>
          </div>
        </div>
        <div class="t-right">¥100.00<br/><span style="color:#8f9aa8;">x1</span></div>
        <div class="t-right" style="font-weight:700;">¥100.00</div>
      </div>
    `;
    return `
      <div class="sku-table">
        <div class="st-h"><span>商品信息</span><span class="t-right">单价/数量</span><span class="t-right">小计</span></div>
        ${row}${row}
      </div>
      <div class="totals-box">
        <div>商品总价：¥200.00</div>
        <div>运费：¥10.00</div>
        <div class="pay-sum">实付金额：<strong>¥210.00</strong></div>
      </div>
    `;
  }

  function logiBlockHtml() {
    return `
      <div class="logi-grid">
        <div class="logi-meta">
          <div><span style="color:#8f9aa8;">快递公司：</span>申通快递</div>
          <div><span style="color:#8f9aa8;">物流单号：</span>STO02125454545<button type="button" class="copy-mini" data-copy="STO02125454545" data-tip="复制物流单号" aria-label="复制物流单号">❐</button></div>
        </div>
        <div class="logi-tl">
          <div class="lt-node is-cur"><div>2024-12-31 11:10:33</div><div>订单已签收，期待再次为您服务</div></div>
          <div class="lt-node"><div>2024-12-31 11:10:33</div><div>到达目的地网点广东深圳公司，快件将很快进行派送</div></div>
          <div class="lt-node"><div>2024-12-31 11:10:33</div><div>在广东深圳公司进行发出扫描</div></div>
        </div>
      </div>
    `;
  }

  // ==================== Screen 1: 订单详情 ====================
  function buildOrderHtml(inModal = false) {
    const fm = FLOW_META[state.flowState];
    const steps = [
      { key: 'placed',  num: '1', lbl: '提交订单',     sub: '2024-12-16 15:00:00' },
      { key: 'pending', num: '2', lbl: '买家支付',     sub: fm.paySub },
      { key: 'toship',  num: '3', lbl: '平台发货',     sub: fm.step >= 3 ? '2024-12-17 09:20:00' : '' },
      { key: 'done',    num: '4', lbl: '买家确认收货', sub: fm.step >= 4 ? '2024-12-31 11:10:33' : '' }
    ];
    const stepHtml = steps
      .map((s, idx) => {
        let cls = '';
        let icon = s.num;
        if (state.flowState === 'closed' && idx === 1) {
          cls = 'is-closed';
          icon = '×';
        } else if (fm.step > idx) {
          cls = 'is-done';
          icon = '✓';
        } else if (fm.step === idx) {
          cls = 'is-cur';
        }
        return `
          <button type="button" class="step-node ${cls}" data-set-flow="${s.key}" data-tip="切换至「${s.lbl}」状态">
            <span class="sn-dot">${icon}</span>
            <span class="sn-lbl">${s.lbl}</span>
            <span class="sn-sub">${s.sub || '&nbsp;'}</span>
          </button>
        `;
      })
      .join('');

    return `
      ${topBarHtml('order', inModal)}
      <div class="adm-grid">
        ${sidebarHtml('order')}
        <div class="adm-pane">
          <div class="adm-tabs" aria-hidden="true">
            <span class="on">选中标签 ×</span><span>标签栏一</span><span>标签栏二</span><span>标签栏三</span><span>标签栏四</span>
          </div>
          <div class="adm-scroll">
            <div class="crumb"><span>订单列表 / <strong>查看订单</strong></span><span>↩</span></div>

            <div class="stepper">
              <div class="step-prog" style="width:${fm.prog};"></div>
              ${stepHtml}
            </div>

            <div class="info-strip">
              <div class="is-left">
                <span>订单编号：SH22324324324324324</span>
                <span>订单状态：<em class="is-status ${fm.cls}" style="font-style:normal;">${fm.label}</em></span>
              </div>
              <div class="is-links">
                <button type="button" data-toast="已打开收货信息编辑（演示）">修改收货信息</button>
                <button type="button" data-toast="已打开费用调整面板（演示）">修改费用信息</button>
                <button type="button" data-set-flow="closed">关闭订单</button>
              </div>
            </div>

            <div>
              <div class="sec-h"><span class="sec-h-l"><i></i>包裹信息</span></div>
              ${logiBlockHtml()}
            </div>

            <div>
              <div class="sec-h"><span class="sec-h-l"><i></i>商品信息</span></div>
              ${skuTableHtml()}
            </div>

            <div>
              <div class="sec-h"><span class="sec-h-l"><i></i>订单信息</span></div>
              <div class="ord-info-3">
                <div class="oi-col">
                  <h4>收货人信息</h4>
                  <div><span>买家信息：</span>一只会飞的鱼</div>
                  <div><span>收货信息：</span>李先生 15096391526<br/>山东省济南市历城区新希望小区三号楼菜鸟驿站</div>
                </div>
                <div class="oi-col">
                  <h4>配送信息</h4>
                  <div><span>配送方式：</span>配送邮寄</div>
                  <div><span>物流公司：</span>顺丰快递</div>
                  <div><span>运费金额：</span>¥10.00</div>
                  <div><span>发货时间：</span>2024-12-12 11:00:23</div>
                </div>
                <div class="oi-col">
                  <h4>付款信息</h4>
                  <div><span>支付方式：</span>微信支付</div>
                  <div><span>提交时间：</span>2024-12-12 11:00:23</div>
                  <div><span>支付时间：</span>2024-12-12 11:00:59</div>
                  <div><span>实付金额：</span>¥210.00</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== Screen 2: 售后订单 · 退货中 ====================
  function buildReturnHtml(inModal = false) {
    return `
      ${topBarHtml('return', inModal)}
      <div class="adm-grid">
        ${sidebarHtml('after')}
        <div class="adm-pane">
          <div class="adm-tabs" aria-hidden="true">
            <span class="on">选中标签 ×</span><span>标签栏一</span><span>标签栏二</span><span>标签栏三</span><span>标签栏四</span>
          </div>
          <div class="adm-scroll">
            <div class="crumb"><span>售后订单 / <strong>查看详情</strong></span><span>↩</span></div>

            <div>
              <div class="sec-h">
                <span class="sec-h-l"><i></i>退货物流</span>
                <div style="display:inline-flex;gap:5px;">
                  <button type="button" class="btn-pill red" data-ret-act="reject" data-tip="演示拒收退货包裹">拒收</button>
                  <button type="button" class="btn-pill blue" data-ret-act="confirm" data-tip="演示确认收货并退款">确认收货</button>
                </div>
              </div>
              ${logiBlockHtml()}
            </div>

            <div>
              <div class="sec-h"><span class="sec-h-l"><i></i>退货商品</span></div>
              ${skuTableHtml()}
            </div>

            <div>
              <div class="sec-h"><span class="sec-h-l"><i></i>服务单信息</span></div>
              <table class="kv-table">
                <tr><td class="k">售后单号</td><td>313860326</td><td class="k">申请状态</td><td style="font-weight:700;color:${state.returnStatus === '已收货退款' ? '#12a876' : state.returnStatus === '已拒收' ? '#e85349' : '#2373f5'};">${state.returnStatus}</td></tr>
                <tr><td class="k">订单编号</td><td class="link">201707196398345</td><td class="k">申请时间</td><td>2024-07-19 14:48:38</td></tr>
                <tr><td class="k">联系人</td><td>大梨</td><td class="k">联系电话</td><td>15501203520</td></tr>
                <tr><td class="k">退货原因</td><td>质量问题</td><td class="k">问题描述</td><td>快递暴力运输导致其中一包外包装破损，产品损坏...</td></tr>
                <tr><td class="k">凭证照片</td><td colspan="3"><div class="ev-row"><svg viewBox="0 0 40 40"><use href="#ev-photo"/></svg><svg viewBox="0 0 40 40"><use href="#ev-photo"/></svg><svg viewBox="0 0 40 40"><use href="#ev-photo"/></svg></div></td></tr>
                <tr><td class="k">订单金额</td><td>¥200.00</td><td class="k">退运费</td><td>退运费</td></tr>
                <tr><td class="k">申请退款金额</td><td>¥200.00</td><td class="k">收货人姓名</td><td>大梨</td></tr>
                <tr><td class="k">收货地址</td><td>广东省深圳市南山区科兴科学园</td><td class="k">联系电话</td><td>18000000000</td></tr>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== Screen 3: 售后订单 · 待处理审核 ====================
  function buildAuditHtml(inModal = false) {
    const rName = inModal ? 'shipModal' : 'shipInline';
    const refundAmt = state.refundShip ? '210' : '200';
    return `
      ${topBarHtml('audit', inModal)}
      <div class="adm-grid">
        ${sidebarHtml('after')}
        <div class="adm-pane">
          <div class="adm-tabs" aria-hidden="true">
            <span class="on">选中标签 ×</span><span>标签栏一</span><span>标签栏二</span><span>标签栏三</span><span>标签栏四</span>
          </div>
          <div class="adm-scroll">
            <div class="crumb"><span>售后订单 / <strong>查看详情</strong></span><span>↩</span></div>

            <div>
              <div class="sec-h"><span class="sec-h-l"><i></i>退货商品</span></div>
              ${skuTableHtml()}
            </div>

            <div>
              <div class="sec-h"><span class="sec-h-l"><i></i>售后单信息</span></div>
              <table class="kv-table">
                <tr><td class="k">售后单号</td><td>313860326</td><td class="k">申请状态</td><td style="font-weight:700;color:${state.auditStatus === '已同意退货' ? '#12a876' : state.auditStatus === '已拒绝' ? '#e85349' : '#e69b24'};">${state.auditStatus}</td></tr>
                <tr><td class="k">订单编号</td><td class="link">201707196398345</td><td class="k">申请时间</td><td>2024-07-19 14:48:38</td></tr>
                <tr><td class="k">联系人</td><td>大梨</td><td class="k">联系电话</td><td>15501203520</td></tr>
                <tr><td class="k">退货原因</td><td>质量问题</td><td class="k">问题描述</td><td>快递暴力运输导致其中一包外包装破损，产品损坏...</td></tr>
                <tr><td class="k">凭证照片</td><td colspan="3"><div class="ev-row"><svg viewBox="0 0 40 40"><use href="#ev-photo"/></svg><svg viewBox="0 0 40 40"><use href="#ev-photo"/></svg><svg viewBox="0 0 40 40"><use href="#ev-photo"/></svg></div></td></tr>
              </table>
            </div>

            <div>
              <div class="sec-h"><span class="sec-h-l"><i></i>审核处理</span></div>
              <div class="audit-form">
                <div class="af-field">
                  <label class="lbl">订单金额(元)</label>
                  <input class="af-input" type="text" value="200" readonly />
                </div>
                <div class="af-field">
                  <label class="lbl">退运费</label>
                  <div class="af-radios">
                    <label><input type="radio" name="${rName}" value="no" ${!state.refundShip ? 'checked' : ''} data-ship-opt="no" />不退运费</label>
                    <label><input type="radio" name="${rName}" value="yes" ${state.refundShip ? 'checked' : ''} data-ship-opt="yes" />退运费</label>
                  </div>
                </div>
                <div class="af-field">
                  <label class="lbl">确认退款金额(元)</label>
                  <input class="af-input" type="text" value="${refundAmt}" readonly />
                </div>
                <div class="af-field">
                  <label class="lbl">选择收货点</label>
                  <select class="af-input" aria-label="选择收货点">
                    <option>默认选择第一个</option>
                    <option>济南历城渔资售后仓</option>
                    <option>深圳南山退换货中心</option>
                  </select>
                </div>
                <div class="af-field">
                  <label class="lbl">处理备注</label>
                  <input class="af-input" type="text" placeholder="请输入处理备注" value="${state.auditRemark.replace(/"/g, '&quot;')}" data-remark-input />
                </div>
                <div class="af-btns">
                  <button type="button" class="btn-pill blue" data-audit-act="approve">同意退货</button>
                  <button type="button" class="btn-pill red" data-audit-act="deny">拒绝申请</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderAllScreens() {
    winOrderInner.innerHTML = buildOrderHtml(false);
    winReturnInner.innerHTML = buildReturnHtml(false);
    winAuditInner.innerHTML = buildAuditHtml(false);
    if (state.zoomWin) renderZoom();
  }

  // ==================== Sync Bottom State Machine ====================
  function syncFlowUI() {
    const hl = state.flowHighlighted;
    const active = state.flowState;
    document.querySelectorAll('.s-node').forEach((n) => {
      n.classList.toggle('is-active', hl && n.dataset.state === active);
    });

    document.querySelectorAll('.edge-grp').forEach((g) => {
      const list = g.dataset.edges.split(' ');
      const connected = hl && list.includes(active);
      g.classList.toggle('is-hot', connected);
      g.classList.toggle('is-dim', hl && !connected);
      const path = g.querySelector('.f-line');
      if (path && path.hasAttribute('marker-end')) {
        path.setAttribute('marker-end', connected ? 'url(#flowArrowHot)' : 'url(#flowArrow)');
      }
    });

    const spot = hl ? FLOW_META[active].spot : null;
    screensRow.classList.toggle('has-spot', Boolean(spot));
    winOrder.classList.toggle('is-spot', spot === 'order');
    winReturn.classList.toggle('is-spot', spot === 'return');
    winAudit.classList.toggle('is-spot', spot === 'return');
  }

  function setFlowState(next, toggleOff = false) {
    settleNow();
    if (!FLOW_META[next]) return;
    if (toggleOff && state.flowHighlighted && state.flowState === next) {
      state.flowHighlighted = false;
      state.flowState = 'pending';
    } else {
      state.flowHighlighted = true;
      state.flowState = next;
    }
    renderAllScreens();
    syncFlowUI();
  }

  document.querySelectorAll('.s-node').forEach((node) => {
    node.addEventListener('click', () => setFlowState(node.dataset.state, true));
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setFlowState(node.dataset.state);
      }
    });
  });

  // ==================== Zoom Modal ====================
  function renderZoom() {
    const k = state.zoomWin;
    zmTabs.forEach((t) => t.classList.toggle('is-on', t.dataset.zm === k));
    const html =
      k === 'order' ? buildOrderHtml(true) : k === 'return' ? buildReturnHtml(true) : buildAuditHtml(true);
    zmViewport.innerHTML = `<div class="win-inner">${html}</div>`;
  }

  function openZoom(k) {
    settleNow();
    hideTip();
    state.zoomWin = k;
    zoomModal.hidden = false;
    renderZoom();
  }

  function closeZoom() {
    state.zoomWin = null;
    zoomModal.hidden = true;
  }

  zmTabs.forEach((t) => {
    t.addEventListener('click', () => {
      state.zoomWin = t.dataset.zm;
      renderZoom();
    });
  });
  zmBg.addEventListener('click', closeZoom);
  zmClose.addEventListener('click', closeZoom);

  // ==================== Delegated Inline Interactions ====================
  document.addEventListener('click', (e) => {
    const zoomBtn = e.target.closest('[data-open-zoom]');
    if (zoomBtn) {
      openZoom(zoomBtn.dataset.openZoom);
      return;
    }

    const flowBtn = e.target.closest('[data-set-flow]');
    if (flowBtn) {
      setFlowState(flowBtn.dataset.setFlow);
      showToast(`订单状态已切换为「${FLOW_META[flowBtn.dataset.setFlow].label}」`);
      return;
    }

    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      const val = copyBtn.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).catch(() => {});
      }
      showToast(`已复制物流单号：${val}`);
      return;
    }

    const toastBtn = e.target.closest('[data-toast]');
    if (toastBtn) {
      showToast(toastBtn.dataset.toast);
      return;
    }

    const retBtn = e.target.closest('[data-ret-act]');
    if (retBtn) {
      settleNow();
      if (retBtn.dataset.retAct === 'confirm') {
        state.returnStatus = '已收货退款';
        state.flowState = 'closed';
        showToast('已确认收货，退款 ¥200.00 将原路退回');
      } else {
        state.returnStatus = '已拒收';
        showToast('已标记拒收该退货包裹');
      }
      renderAllScreens();
      syncFlowUI();
      return;
    }

    const audBtn = e.target.closest('[data-audit-act]');
    if (audBtn) {
      settleNow();
      const amt = state.refundShip ? '210' : '200';
      if (audBtn.dataset.auditAct === 'approve') {
        state.auditStatus = '已同意退货';
        showToast(`审核通过，待退款金额 ¥${amt}.00`);
      } else {
        state.auditStatus = '已拒绝';
        showToast('已拒绝该售后申请');
      }
      renderAllScreens();
    }
  });

  document.addEventListener('change', (e) => {
    const radio = e.target.closest('[data-ship-opt]');
    if (radio) {
      settleNow();
      state.refundShip = radio.dataset.shipOpt === 'yes';
      renderAllScreens();
    }
  });

  document.addEventListener('input', (e) => {
    const inp = e.target.closest('[data-remark-input]');
    if (inp) state.auditRemark = inp.value;
  });

  // ==================== Utility Controls (Replay R / Theme T) ====================
  function replayAnimations() {
    hideTip();
    closeZoom();
    state.flowState = 'pending';
    state.flowHighlighted = false;
    state.returnStatus = '退货中';
    state.auditStatus = '待处理';
    state.refundShip = false;
    state.auditRemark = '';
    renderAllScreens();
    syncFlowUI();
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
      closeZoom();
      if (state.flowHighlighted) { state.flowHighlighted = false; state.flowState = 'pending'; renderAllScreens(); syncFlowUI(); }
      hideTip();
    }
  });

  // ==================== Init ====================
  renderAllScreens();
  syncFlowUI();
  scheduleSettle();
})();
