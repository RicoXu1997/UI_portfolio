/* ============================================================
   p19 — 页面分析（专家问答 · 掌上丰收小程序）
   Pure Vanilla ES6 JavaScript · Zero dependencies
   ============================================================ */

(() => {
  'use strict';

  // Read deduplicated asset URIs from the single hidden image pool
  const ASSETS = {
    wang: document.getElementById('imgWangCy').getAttribute('src'),
    zheng: document.getElementById('imgZheng').getAttribute('src')
  };

  // Populate static img[data-asset] placeholders
  document.querySelectorAll('img[data-asset]').forEach((img) => {
    const key = img.dataset.asset;
    if (ASSETS[key]) img.src = ASSETS[key];
  });

  // Domain Data (preserving slide fidelity + quietly fixing typo 同样→土壤)
  const EXPERTS = [
    {
      id: 'exp-1',
      name: '王朝阳',
      role: '高级农艺师',
      org: '河南省郑州市二七区郑州市蔬菜研究所',
      field: '作物种植',
      bio: '从业经验8年。毕业于河南科技学院(本科)和河南农业大学(研究生)的园艺专业，目前在郑州市蔬菜研究所工作，擅长马铃薯和其他根茎类作物的种植技术管理。在全国各类期刊杂志发表栽培管理技术文章50余篇，编写技术书籍2本!',
      consults: 403,
      replies: 397,
      rate: 99,
      avatar: 'wang'
    },
    {
      id: 'exp-2',
      name: '王朝阳',
      role: '高级农艺师',
      org: '河南省郑州市二七区郑州市蔬菜研究所',
      field: '作物种植',
      bio: '从业经验8年。毕业于河南科技学院(本科)和河南农业大学(研究生)的园艺专业，目前在郑州市蔬菜研究所工作，擅长马铃薯和其他根茎类作物的种植技术管理。在全国各类期刊杂志发表栽培管理技术文章50余篇，编写技术书籍2本!',
      consults: 403,
      replies: 397,
      rate: 99,
      avatar: 'wang'
    },
    {
      id: 'exp-3',
      name: '王朝阳',
      role: '高级农艺师',
      org: '河南省郑州市二七区郑州市蔬菜研究所',
      field: '作物种植',
      bio: '从业经验8年。毕业于河南科技学院(本科)和河南农业大学(研究生)的园艺专业，目前在郑州市蔬菜研究所工作，擅长马铃薯和其他根茎类作物的种植技术管理。在全国各类期刊杂志发表栽培管理技术文章50余篇，编写技术书籍2本!',
      consults: 403,
      replies: 397,
      rate: 99,
      avatar: 'wang'
    }
  ];

  const DEFAULT_QA = {
    q: '以前用滑石粉拌土豆种植，请教老师白云石粉可以拌土豆种植吗?',
    a: '种土豆时使用滑石粉，主要是为了稀释杀菌剂原药的浓度，同时补充钙离子!白云石粉主要是为了补充土壤中的镁元素，将少量的白云石粉直...',
    count: 3,
    date: '2024-12-15'
  };

  const state = {
    focusMode: null, // 'value' | 'hot' | null
    searchQuery: '',
    sortIdx: 0,
    catIdx: 0,
    modalRoute: null, // 'detail' | 'experts' | 'mine' | 'chat' | 'ask' | null
    askCrop: '马铃薯',
    askHasPhoto: false,
    qaThreads: [
      { ...DEFAULT_QA, id: 'qa-1' },
      { ...DEFAULT_QA, id: 'qa-2' },
      { ...DEFAULT_QA, id: 'qa-3' },
      {
        id: 'qa-4',
        q: '马铃薯切块拌种后多久下地播种比较合适？需要晾干吗？',
        a: '切块后建议立即拌种，随后在阴凉通风处摊晾 6–12 小时待切面形成愈伤木栓层后再播种，可明显降低田间烂薯率...',
        count: 4,
        date: '2024-12-12'
      }
    ],
    myThreads: [
      { ...DEFAULT_QA, id: 'my-1' },
      { ...DEFAULT_QA, id: 'my-2' }
    ],
    chatMessages: [
      {
        role: 'expert',
        sender: '郑俊伟',
        avatar: 'zheng',
        time: '2024-12-15 12:30:00',
        paragraphs: [
          '虽然滑石粉具有很多优良的特性，但在使用的过程中也需要注意一些事项。首先，滑石粉的使用量不能过多，一般不宜超过土豆重量的5%。过多的滑石粉会对土豆的生长产生负面影响。',
          '另外，滑石粉的选择也需要谨慎。要选择无污染、无害的滑石粉，以免对土豆产生伤害。同时，使用滑石粉的每一步骤也需要非常细心，以确保滑石粉能够均匀地分布在土豆表面，不会对土豆生长造成抑制。'
        ]
      }
    ]
  };

  const SORT_MODES = ['综合排序', '回复率优先', '咨询量优先'];
  const CAT_MODES = ['领域分类', '作物种植', '根茎蔬菜'];

  // Cached DOM
  const slide = document.getElementById('slide');
  const masonryStage = document.getElementById('masonryStage');
  const masonryDetailQa = document.getElementById('masonryDetailQa');
  const masonryMineList = document.getElementById('masonryMineList');
  const masonryExpertsList = document.getElementById('masonryExpertsList');
  const masonryChatScroll = document.getElementById('masonryChatScroll');

  const inlineSearchInput = document.getElementById('inlineSearchInput');
  const inlineSearchBtn = document.getElementById('inlineSearchBtn');
  const inlineSortBtn = document.getElementById('inlineSortBtn');
  const inlineSortLabel = document.getElementById('inlineSortLabel');
  const inlineCatBtn = document.getElementById('inlineCatBtn');
  const inlineCatLabel = document.getElementById('inlineCatLabel');
  const inlineChatForm = document.getElementById('inlineChatForm');
  const inlineChatInput = document.getElementById('inlineChatInput');

  const blockValue = document.getElementById('blockValue');
  const blockHot = document.getElementById('blockHot');

  const btnReplay = document.getElementById('btnReplay');
  const btnTheme = document.getElementById('btnTheme');
  const hoverTip = document.getElementById('hoverTip');

  const phoneModal = document.getElementById('phoneModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalScreen = document.getElementById('modalScreen');
  const modalPills = Array.from(document.querySelectorAll('[data-modal-route]'));

  let settleTimer = null;
  let countRaf = null;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function snapStatNumbers() {
    if (countRaf) {
      cancelAnimationFrame(countRaf);
      countRaf = null;
    }
    document.querySelectorAll('.slide .stat-num').forEach((el) => {
      if (el.dataset.targetText) el.textContent = el.dataset.targetText;
    });
  }

  function animateStatNumbers() {
    const els = Array.from(document.querySelectorAll('.slide .stat-num'));
    els.forEach((el) => {
      if (!el.dataset.targetText) el.dataset.targetText = el.textContent.trim();
    });
    if (reducedMotion) {
      snapStatNumbers();
      return;
    }
    if (countRaf) cancelAnimationFrame(countRaf);
    const items = els.map((el) => {
      const raw = el.dataset.targetText;
      const suffix = raw.endsWith('%') ? '%' : '';
      const target = parseInt(raw, 10) || 0;
      return { el, target, suffix };
    });
    const dur = 560;
    const start = performance.now() + 140;
    const step = (now) => {
      if (now < start) {
        items.forEach(({ el, suffix }) => { el.textContent = `0${suffix}`; });
        countRaf = requestAnimationFrame(step);
        return;
      }
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      items.forEach(({ el, target, suffix }) => {
        el.textContent = `${Math.round(target * eased)}${suffix}`;
      });
      if (p < 1) countRaf = requestAnimationFrame(step);
      else {
        countRaf = null;
        snapStatNumbers();
      }
    };
    countRaf = requestAnimationFrame(step);
  }

  function scheduleSettle() {
    clearTimeout(settleTimer);
    slide.classList.remove('is-settled');
    animateStatNumbers();
    settleTimer = setTimeout(() => {
      slide.classList.add('is-settled');
      snapStatNumbers();
    }, 900);
  }

  function settleNow() {
    clearTimeout(settleTimer);
    slide.classList.add('is-settled');
    snapStatNumbers();
  }

  // ==================== Tooltip (Strictly ABOVE; left for edge tools) ====================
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
    const isLeftEdge = el.getAttribute('data-tip-pos') === 'left';

    let left;
    let top;
    if (isLeftEdge) {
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

  window.addEventListener('scroll', hideTip, true);
  window.addEventListener('resize', () => {
    if (tipTarget) positionTip(tipTarget);
  });

  // ==================== HTML Escaping ====================
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== Render Masonry Lists ====================
  function qaCardHtml(item, clickableTip = '点击查看问答详情') {
    return `
      <button type="button" class="qa-card" data-open-modal="chat" data-tip="${clickableTip}">
        <div class="qa-line qa-q">
          <span class="qa-tag is-q" aria-hidden="true">问</span>
          <span class="qa-q-text">${esc(item.q)}</span>
        </div>
        <div class="qa-line qa-a">
          <span class="qa-tag is-a" aria-hidden="true">答</span>
          <span class="qa-a-text">${esc(item.a)}</span>
        </div>
        <div class="qa-foot">
          <span>全部${item.count}条信息</span>
          <span>更新于${esc(item.date)}</span>
        </div>
      </button>
    `;
  }

  function getFilteredExperts() {
    const q = state.searchQuery.trim().toLowerCase();
    const list = EXPERTS.filter((e) => {
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.role.toLowerCase().includes(q) ||
        e.field.toLowerCase().includes(q) ||
        e.bio.toLowerCase().includes(q)
      );
    });
    return list;
  }

  function expertRowHtml(exp) {
    return `
      <div class="exp-row-card" role="button" tabindex="0" data-open-modal="detail" data-tip="点击查看 ${esc(exp.name)} 详情">
        <div class="erc-main">
          <div>
            <div class="erc-head">
              <span class="exp-name">${esc(exp.name)}</span>
              <span class="role-badge">${esc(exp.role)}</span>
              <span class="erc-chevron" aria-hidden="true">&gt;</span>
            </div>
            <div class="erc-meta">
              <span class="erc-meta-k">擅长领域</span>
              <span>${esc(exp.field)}</span>
            </div>
            <div class="erc-meta">
              <span class="erc-meta-k">专家简介</span>
              <span class="erc-clamp">${esc(exp.bio)}</span>
            </div>
          </div>
          <div class="erc-av">
            <img src="${ASSETS[exp.avatar]}" alt="${esc(exp.name)}头像" />
          </div>
        </div>
        <div class="erc-foot">
          <div class="erc-stats">
            <span>咨询量<strong>${exp.consults}</strong></span>
            <span>回复量<strong>${exp.replies}</strong></span>
            <span>回复率<strong>${exp.rate}%</strong></span>
          </div>
          <button type="button" class="ask-pill-btn" data-open-modal="ask" data-tip="向 ${esc(exp.name)} 发起提问">问专家</button>
        </div>
      </div>
    `;
  }

  function chatMessagesHtml() {
    return state.chatMessages
      .map((m) => {
        if (m.role === 'user') {
          return `
            <div class="chat-msg is-user">
              <div class="chat-bubble">${m.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
            </div>
          `;
        }
        return `
          ${m.time ? `<div class="chat-time">${esc(m.time)}</div>` : ''}
          <div class="chat-msg">
            <div class="chat-av"><img src="${ASSETS[m.avatar]}" alt="${esc(m.sender)}头像" /></div>
            <div class="chat-body">
              <div class="chat-sender">${esc(m.sender)}</div>
              <div class="chat-bubble">${m.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderMasonry() {
    masonryDetailQa.innerHTML = state.qaThreads.map((t) => qaCardHtml(t)).join('');
    masonryMineList.innerHTML = state.myThreads.map((t) => qaCardHtml(t)).join('');

    const filtered = getFilteredExperts();
    masonryExpertsList.innerHTML = filtered.length
      ? filtered.map(expertRowHtml).join('')
      : '<div class="empty-state">未找到匹配专家，试试清空关键词</div>';

    masonryChatScroll.innerHTML = chatMessagesHtml();
    masonryChatScroll.scrollTop = masonryChatScroll.scrollHeight;
    requestAnimationFrame(bindAllScrolls);
  }

  // ==================== Focus Spotlight (价值关联 / 热门问答) ====================
  function setFocusMode(mode) {
    settleNow();
    state.focusMode = state.focusMode === mode ? null : mode;

    blockValue.classList.toggle('is-active', state.focusMode === 'value');
    blockHot.classList.toggle('is-active', state.focusMode === 'hot');

    blockValue.querySelector('.callout-head').setAttribute('aria-pressed', String(state.focusMode === 'value'));
    blockHot.querySelector('.callout-head').setAttribute('aria-pressed', String(state.focusMode === 'hot'));

    masonryStage.classList.toggle('focus-value', state.focusMode === 'value');
    masonryStage.classList.toggle('focus-hot', state.focusMode === 'hot');
  }

  document.querySelectorAll('[data-focus]').forEach((el) => {
    el.addEventListener('click', () => setFocusMode(el.dataset.focus));
    el.addEventListener('dblclick', () => {
      openModal(el.dataset.focus === 'value' ? 'detail' : 'chat');
    });
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setFocusMode(el.dataset.focus);
        }
      });
    }
  });

  // ==================== Inline Search / Sort / Chat ====================
  inlineSearchBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    settleNow();
    state.searchQuery = inlineSearchInput.value;
    renderMasonry();
  });

  inlineSearchInput.addEventListener('input', () => {
    settleNow();
    state.searchQuery = inlineSearchInput.value;
    renderMasonry();
  });

  inlineSortBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    settleNow();
    state.sortIdx = (state.sortIdx + 1) % SORT_MODES.length;
    inlineSortLabel.textContent = SORT_MODES[state.sortIdx];
  });

  inlineCatBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    settleNow();
    state.catIdx = (state.catIdx + 1) % CAT_MODES.length;
    inlineCatLabel.textContent = CAT_MODES[state.catIdx];
  });

  function pushFollowUp(text) {
    const clean = text.trim();
    if (!clean) return;
    state.chatMessages.push({
      role: 'user',
      paragraphs: [clean]
    });
    state.qaThreads[0].count += 1;
    state.myThreads[0].count += 1;
    renderMasonry();
    if (state.modalRoute === 'chat') renderModal();
  }

  inlineChatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    e.stopPropagation();
    settleNow();
    pushFollowUp(inlineChatInput.value);
    inlineChatInput.value = '';
  });

  // ==================== Interactive 1:2.04 iPhone Modal ====================
  function mpHeaderHtml(title, backRoute) {
    return `
      <div class="mp-head-mint">
        <div class="ios-status">
          <span class="ios-time">9:27</span>
          <span class="ios-icons" aria-hidden="true">
            <svg class="ic-sig" viewBox="0 0 18 12" fill="currentColor"><rect x="0.5" y="8" width="2.8" height="3.5" rx="0.7"/><rect x="4.7" y="5.8" width="2.8" height="5.7" rx="0.7"/><rect x="8.9" y="3.3" width="2.8" height="8.2" rx="0.7"/><rect x="13.1" y="0.8" width="2.8" height="10.7" rx="0.7"/></svg>
            <svg class="ic-wifi" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M1.5 4.2A9.2 9.2 0 0 1 14.5 4.2"/><path d="M4.2 7A5.4 5.4 0 0 1 11.8 7"/><circle cx="8" cy="10.1" r="1.2" fill="currentColor" stroke="none"/></svg>
            <svg class="ic-bat" viewBox="0 0 24 12" fill="none"><rect x="0.8" y="1.4" width="19.4" height="9.2" rx="2.4" stroke="currentColor" stroke-width="1.3" opacity="0.45"/><rect x="2.6" y="3.1" width="15.8" height="5.8" rx="1.2" fill="currentColor"/><path d="M21.4 4.1v3.8a1.2 1.2 0 0 0 0-3.8z" fill="currentColor" opacity="0.5"/></svg>
          </span>
        </div>
        <div class="mp-nav">
          <button type="button" class="mp-back" style="border:none;background:transparent;cursor:pointer;" data-modal-go="${backRoute}" aria-label="返回">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 3.2L5.5 8l5 4.8"/></svg>
          </button>
          <span class="mp-title">${esc(title)}</span>
          <span class="mp-capsule" aria-hidden="true"><span class="cap-dots"><i></i><i class="big"></i><i></i></span><span class="cap-line"></span><span class="cap-eye"><i></i></span></span>
        </div>
      </div>
    `;
  }

  function showModalToast(msg) {
    const prev = modalScreen.querySelector('.m-toast');
    if (prev) prev.remove();
    const div = document.createElement('div');
    div.className = 'm-toast';
    div.textContent = msg;
    modalScreen.appendChild(div);
    setTimeout(() => div.remove(), 1600);
  }

  function renderModal() {
    const r = state.modalRoute;
    modalPills.forEach((p) => {
      const on = p.dataset.modalRoute === r;
      p.classList.toggle('is-active', on);
      p.setAttribute('aria-selected', String(on));
    });

    if (r === 'detail') {
      const e = EXPERTS[0];
      modalScreen.innerHTML = `
        ${mpHeaderHtml('专家详情', 'experts')}
        <div class="scroll-host">
        <div class="detail-scroll js-drag-scroll" id="modalDetailScroll" style="padding-top:0;">
          <div class="detail-hero">
            <div class="dh-top">
              <div class="dh-info">
                <div class="dh-title-row">
                  <span class="exp-name">${e.name}</span>
                  <span class="role-badge">${e.role}</span>
                </div>
                <div class="exp-org">${e.org}</div>
              </div>
              <div class="dh-av"><img src="${ASSETS.wang}" alt="${e.name}头像" /></div>
            </div>
            <div class="exp-stats">
              <div class="stat-col"><span class="stat-num">${e.consults}</span><span class="stat-lbl">咨询量</span></div>
              <div class="stat-col"><span class="stat-num">${e.replies}</span><span class="stat-lbl">回复量</span></div>
              <div class="stat-col"><span class="stat-num">${e.rate}%</span><span class="stat-lbl">回复率</span></div>
            </div>
            <p class="exp-bio"><span class="bio-tag">专家简介</span>${e.bio}</p>
          </div>
          <div class="detail-qa-list">
            ${state.qaThreads.map((t) => qaCardHtml(t, '打开问答详情')).join('')}
          </div>
        </div>
        <div class="ios-scroll-track" aria-hidden="true"><span class="ios-scroll-thumb"></span></div>
        </div>
        <div class="detail-cta-bar">
          <button type="button" class="mint-cta-btn" data-modal-go="ask">我要提问</button>
        </div>
        <div class="ios-bar" aria-hidden="true"><span></span></div>
      `;
    } else if (r === 'experts') {
      const list = getFilteredExperts();
      modalScreen.innerHTML = `
        ${mpHeaderHtml('专家问答', 'detail')}
        <div class="exp-search-wrap">
          <div class="search-pill">
            <svg class="search-ic" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="6.2" cy="6.2" r="4.4"/><line x1="9.6" y1="9.6" x2="12.5" y2="12.5"/></svg>
            <input type="text" id="mSearchInput" class="search-input" value="${esc(state.searchQuery)}" placeholder="请输入关键词" />
            <button type="button" id="mSearchBtn" class="search-btn">搜索</button>
          </div>
          <div class="sort-row">
            <button type="button" class="sort-btn" id="mSortBtn">${SORT_MODES[state.sortIdx]} <span class="caret">▾</span></button>
            <button type="button" class="sort-btn" id="mCatBtn">${CAT_MODES[state.catIdx]} <span class="caret">▾</span></button>
          </div>
        </div>
        <div class="experts-scroll">
          ${list.length ? list.map(expertRowHtml).join('') : '<div class="empty-state">未找到匹配专家</div>'}
        </div>
        <button type="button" class="fab-mine" data-modal-go="mine"><span class="fab-q">?</span><span>我的问答</span></button>
        <div class="ios-bar" aria-hidden="true"><span></span></div>
      `;
      const mIn = document.getElementById('mSearchInput');
      const mBtn = document.getElementById('mSearchBtn');
      const doSearch = () => {
        state.searchQuery = mIn.value;
        inlineSearchInput.value = mIn.value;
        renderMasonry();
        renderModal();
      };
      mBtn.addEventListener('click', doSearch);
      mIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });
      document.getElementById('mSortBtn').addEventListener('click', () => {
        state.sortIdx = (state.sortIdx + 1) % SORT_MODES.length;
        inlineSortLabel.textContent = SORT_MODES[state.sortIdx];
        renderModal();
      });
      document.getElementById('mCatBtn').addEventListener('click', () => {
        state.catIdx = (state.catIdx + 1) % CAT_MODES.length;
        inlineCatLabel.textContent = CAT_MODES[state.catIdx];
        renderModal();
      });
    } else if (r === 'mine') {
      modalScreen.innerHTML = `
        ${mpHeaderHtml('我的问答', 'experts')}
        <div class="mine-scroll" style="padding-bottom:calc(52 * var(--cu));">
          ${state.myThreads.map((t) => qaCardHtml(t, '打开问答详情')).join('')}
        </div>
        <div class="detail-cta-bar">
          <button type="button" class="mint-cta-btn" data-modal-go="ask">我要提问</button>
        </div>
        <div class="ios-bar" aria-hidden="true"><span></span></div>
      `;
    } else if (r === 'chat') {
      modalScreen.innerHTML = `
        ${mpHeaderHtml('问答详情', 'detail')}
        <div class="chat-scroll" id="mChatScroll" style="cursor:default;">
          ${chatMessagesHtml()}
        </div>
        <form class="chat-input-bar" id="mChatForm">
          <div class="chat-field">
            <svg class="cam-ic" viewBox="0 0 16 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"><path d="M1.5 4.2A1.4 1.4 0 0 1 2.9 2.8h1.8l1-1.4h4.6l1 1.4h1.8a1.4 1.4 0 0 1 1.4 1.4v6.6a1.4 1.4 0 0 1-1.4 1.4H2.9a1.4 1.4 0 0 1-1.4-1.4V4.2Z"/><circle cx="8" cy="7.4" r="2.2"/></svg>
            <input type="text" id="mChatInput" placeholder="描述您的问题继续提问" />
          </div>
          <button type="submit" class="chat-send-btn">发送</button>
        </form>
        <div class="ios-bar" aria-hidden="true"><span></span></div>
      `;
      const sc = document.getElementById('mChatScroll');
      sc.scrollTop = sc.scrollHeight;
      document.getElementById('mChatForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('mChatInput');
        if (!inp.value.trim()) return;
        pushFollowUp(inp.value);
      });
    } else if (r === 'ask') {
      const crops = ['马铃薯', '小麦', '玉米', '红薯', '设施蔬菜'];
      modalScreen.innerHTML = `
        ${mpHeaderHtml('我要提问', 'detail')}
        <form class="m-ask-form" id="mAskForm">
          <div class="m-ask-card">
            <textarea id="mAskText" class="m-ask-textarea" placeholder="请清楚描述您的问题，补充品种、地域等信息。上传图片，便于专家回答更准确"></textarea>
            <div class="m-ask-tags">
              ${crops.map((c) => `<button type="button" class="m-crop-tag ${state.askCrop === c ? 'is-on' : ''}" data-crop="${c}">${c}</button>`).join('')}
            </div>
            <div class="m-upload-row">
              <button type="button" class="m-upload-btn" id="mUploadToggle">
                <svg viewBox="0 0 24 20" fill="currentColor"><path d="M9 1.5L7.1 4H3.5A2.5 2.5 0 0 0 1 6.5v10A2.5 2.5 0 0 0 3.5 19h17a2.5 2.5 0 0 0 2.5-2.5v-10A2.5 2.5 0 0 0 20.5 4h-3.6L15 1.5H9zm3 13.5a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/></svg>
                <span>上传图片</span>
              </button>
              ${state.askHasPhoto ? '<div class="m-photo-chip"><span>已附加</span><span>田间实拍</span></div>' : ''}
            </div>
          </div>
          <div class="m-ask-foot">
            <button type="submit" class="mint-cta-btn">提交问题</button>
          </div>
        </form>
        <div class="ios-bar" aria-hidden="true"><span></span></div>
      `;
      modalScreen.querySelectorAll('[data-crop]').forEach((b) => {
        b.addEventListener('click', () => {
          state.askCrop = b.dataset.crop;
          renderModal();
        });
      });
      document.getElementById('mUploadToggle').addEventListener('click', () => {
        state.askHasPhoto = !state.askHasPhoto;
        renderModal();
      });
      document.getElementById('mAskForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const txt = document.getElementById('mAskText').value.trim();
        if (!txt) {
          showModalToast('请先输入您想咨询的问题');
          return;
        }
        const entry = {
          id: `user-${Date.now()}`,
          q: `【${state.askCrop}】${txt}`,
          a: '问题已提交给王朝阳（高级农艺师），预计 30 分钟内为您回复...',
          count: 1,
          date: '2024-12-15'
        };
        state.myThreads.unshift(entry);
        state.qaThreads.unshift(entry);
        state.askHasPhoto = false;
        renderMasonry();
        state.modalRoute = 'mine';
        renderModal();
        showModalToast('提问已提交，已同步至「我的问答」');
      });
    }
    requestAnimationFrame(bindAllScrolls);
  }

  function openModal(route) {
    settleNow();
    hideTip();
    state.modalRoute = route;
    phoneModal.hidden = false;
    renderModal();
  }

  function closeModal() {
    hideTip();
    phoneModal.hidden = true;
    state.modalRoute = null;
  }


  // ==================== Smooth Drag-to-Swipe Scroll + iOS Hairline Indicator ====================
  let suppressClickUntil = 0;

  function syncScrollThumb(scrollEl) {
    const host = scrollEl.closest('.scroll-host');
    if (!host) return;
    const track = host.querySelector('.ios-scroll-track');
    const thumb = host.querySelector('.ios-scroll-thumb');
    if (!track || !thumb) return;
    const sh = scrollEl.scrollHeight;
    const ch = scrollEl.clientHeight;
    if (sh <= ch + 2) {
      track.style.display = 'none';
      return;
    }
    track.style.display = 'block';
    const trackH = track.clientHeight || 1;
    const thumbH = Math.max(22, (ch / sh) * trackH);
    const ratio = scrollEl.scrollTop / Math.max(1, sh - ch);
    const maxY = Math.max(0, trackH - thumbH);
    thumb.style.height = `${thumbH.toFixed(1)}px`;
    thumb.style.transform = `translateY(${(ratio * maxY).toFixed(1)}px)`;
  }

  function bindDragScroll(scrollEl) {
    if (!scrollEl || scrollEl.dataset.dragBound) return;
    scrollEl.dataset.dragBound = '1';
    let down = false;
    let startY = 0;
    let startTop = 0;
    let moved = false;
    let hideTimer = null;

    scrollEl.addEventListener('scroll', () => {
      syncScrollThumb(scrollEl);
      const host = scrollEl.closest('.scroll-host');
      if (host) {
        host.classList.add('is-scrolling');
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => host.classList.remove('is-scrolling'), 450);
      }
    }, { passive: true });

    scrollEl.addEventListener('pointerdown', (e) => {
      settleNow();
      if (e.button !== 0 || e.target.closest('input, textarea')) return;
      down = true;
      moved = false;
      startY = e.clientY;
      startTop = scrollEl.scrollTop;
      scrollEl.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dy = e.clientY - startY;
      if (Math.abs(dy) > 5) moved = true;
      if (moved) {
        scrollEl.scrollTop = startTop - dy;
        hideTip();
      }
    });

    const endDrag = () => {
      if (!down) return;
      down = false;
      scrollEl.classList.remove('is-dragging');
      if (moved) suppressClickUntil = Date.now() + 180;
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    requestAnimationFrame(() => syncScrollThumb(scrollEl));
  }

  function bindAllScrolls() {
    document.querySelectorAll('.js-drag-scroll').forEach((el) => {
      bindDragScroll(el);
      syncScrollThumb(el);
    });
  }

  window.addEventListener('resize', () => {
    document.querySelectorAll('.js-drag-scroll').forEach(syncScrollThumb);
  });

  // Global delegated modal open triggers
  document.addEventListener('click', (e) => {
    if (Date.now() < suppressClickUntil) { e.preventDefault(); e.stopPropagation(); return; }
    const innerGo = e.target.closest('[data-modal-go]');
    if (innerGo) {
      e.stopPropagation();
      state.modalRoute = innerGo.dataset.modalGo;
      renderModal();
      return;
    }

    const trigger = e.target.closest('[data-open-modal]');
    if (!trigger) return;
    if (e.target.closest('input') || e.target.closest('form.chat-input-bar')) return;
    e.stopPropagation();
    openModal(trigger.dataset.openModal);
  });

  modalPills.forEach((p) => {
    p.addEventListener('click', () => {
      state.modalRoute = p.dataset.modalRoute;
      renderModal();
    });
  });

  modalBackdrop.addEventListener('click', closeModal);
  modalClose.addEventListener('click', closeModal);

  // ==================== Utility Controls (Replay R / Theme T) ====================
  function replayAnimations() {
    hideTip();
    closeModal();
    state.focusMode = null;
    blockValue.classList.remove('is-active');
    blockHot.classList.remove('is-active');
    masonryStage.classList.remove('focus-value', 'focus-hot');
    slide.classList.add('is-settled');
    void slide.offsetWidth;
    scheduleSettle();
  }

  function toggleTheme() {
    settleNow();
    const html = document.documentElement;
    const isLight = html.getAttribute('data-surface') === 'light';
    if (isLight) {
      html.setAttribute('data-surface', 'dark');
      btnTheme.setAttribute('aria-pressed', 'false');
      btnTheme.setAttribute('data-tip', '切换全页浅色画布 (T)');
    } else {
      html.setAttribute('data-surface', 'light');
      btnTheme.setAttribute('aria-pressed', 'true');
      btnTheme.setAttribute('data-tip', '切换全页深色画布 (T)');
    }
    if (tipTarget === btnTheme) showTip(btnTheme);
  }

  btnReplay.addEventListener('click', replayAnimations);
  btnTheme.addEventListener('click', toggleTheme);

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      if (e.key === 'Escape') {
        document.activeElement.blur();
        closeModal();
      }
      return;
    }
    const k = e.key.toLowerCase();
    if (k === 'r') replayAnimations();
    else if (k === 't') toggleTheme();
    else if (k === 'escape') {
      if (!phoneModal.hidden) closeModal();
      else if (state.focusMode) setFocusMode(state.focusMode);
      hideTip();
    }
  });

  masonryStage.addEventListener('wheel', settleNow, { passive: true });

  // ==================== Init ====================
  renderMasonry();
  scheduleSettle();
})();
