(() => {
  'use strict';

  /* ========================================================================
     1. 高清素材路径（单文件版构建时会自动内联为 base64 Data URI）
     ======================================================================== */
  const ASSETS = {
    bannerFarm: "assets/hd_banner_farm.jpg",
    iconTractor: "assets/hd_icon_tractor.webp",
    iconSupplies: "assets/hd_icon_supplies.webp",
    iconExpert: "assets/hd_icon_expert.webp"
  };

  /* ========================================================================
     2. 小程序组件数据（严格对应原稿 p04.jpg 界面文案与图标配色）
     ======================================================================== */
  const COMMON_APPS = [
    {
      id: 'market', name: '市场行情', sub: '常用应用 · 农产品价格动态', bg: '#e9f8f3',
      icon: '<svg viewBox="0 0 24 24"><path d="M4 18h16" stroke="#28b087" stroke-width="2" stroke-linecap="round"/><path d="M5 14l4.5-4 3.5 2.8 6-6.3" fill="none" stroke="#28b087" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.2 6.5H19v3.8" fill="none" stroke="#28b087" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 17v-3l4.5-4 3.5 2.8 6-6.3V17z" fill="#28b087" opacity="0.20"/></svg>'
    },
    {
      id: 'quality', name: '质量检测', sub: '常用应用 · 品质检测服务', bg: '#feefea',
      icon: '<svg viewBox="0 0 24 24"><rect x="5" y="4.5" width="14" height="16" rx="2.6" fill="#f05c38"/><rect x="8.5" y="2.8" width="7" height="3.2" rx="1.4" fill="#ffb099"/><path d="M7.8 13h2.2l1.4-3.2 1.8 5.2 1.3-2h1.8" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    },
    {
      id: 'trace', name: '产品追溯', sub: '常用应用 · 全链路溯源查询', bg: '#e8f4fd',
      icon: '<svg viewBox="0 0 24 24"><rect x="4.5" y="4.5" width="6" height="6" rx="1.1" fill="none" stroke="#1e8be0" stroke-width="2"/><rect x="6.5" y="6.5" width="2" height="2" fill="#1e8be0"/><rect x="13.5" y="4.5" width="6" height="6" rx="1.1" fill="none" stroke="#1e8be0" stroke-width="2"/><rect x="15.5" y="6.5" width="2" height="2" fill="#1e8be0"/><rect x="4.5" y="13.5" width="6" height="6" rx="1.1" fill="none" stroke="#1e8be0" stroke-width="2"/><rect x="6.5" y="15.5" width="2" height="2" fill="#1e8be0"/><path d="M14 14h2.2v2.2H14zm3.4 0h2.1v2.1h-2.1zm-3.4 3.4h2.1v2.1H14zm3.4 0h2.1v2.1h-2.1z" fill="#1e8be0"/></svg>'
    },
    {
      id: 'supplies', name: '农资管理', sub: '常用应用 · 农资台账管理', bg: '#fbf8df',
      icon: '<svg viewBox="0 0 24 24"><path d="M12 16V7.5" stroke="#c8b016" stroke-width="1.8" stroke-linecap="round"/><path d="M12 10.5c-2.6-.3-3.6-2-3.2-4 2.1-.2 3.3 1.2 3.2 4z" fill="#d9c321"/><path d="M12 12c2.6-.3 3.6-2 3.2-4-2.1-.2-3.3 1.2-3.2 4z" fill="#c2aa12"/><path d="M4.5 14.5c.8 3.2 3.2 5 6.2 5.2-1.8-1.5-2.6-3.3-2.9-5.8-1.1-.4-2.3-.2-3.3.6z" fill="#d3bc1d"/><path d="M19.5 14.5c-.8 3.2-3.2 5-6.2 5.2 1.8-1.5 2.6-3.3 2.9-5.8 1.1-.4 2.3-.2 3.3.6z" fill="#d3bc1d"/></svg>'
    },
    {
      id: 'qa', name: '专家问答', sub: '常用应用 · 农技专家在线答疑', bg: '#ebf2f6',
      icon: '<svg viewBox="0 0 24 24"><path d="M12 4.2L4.2 8l7.8 3.6L19.8 8 12 4.2z" fill="#2d6d82"/><path d="M7.5 10.2v2.8c0 1.6 2 2.9 4.5 2.9s4.5-1.3 4.5-2.9v-2.8L12 12.4l-4.5-2.2z" fill="#468da3"/><path d="M6.5 19.6c.8-2.4 2.9-3.6 5.5-3.6s4.7 1.2 5.5 3.6" fill="#2d6d82"/><path d="M18.6 8.8v3.6" stroke="#2d6d82" stroke-width="1.6" stroke-linecap="round"/></svg>'
    },
    {
      id: 'course', name: '农技课堂', sub: '常用应用 · 农业专业知识学习', bg: '#fef4e6',
      icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="7.2" r="2.7" fill="#f3941c"/><path d="M7.6 14.2c.4-2.4 2.1-3.6 4.4-3.6s4 1.2 4.4 3.6" fill="#f7ab3e"/><rect x="4.6" y="14.2" width="14.8" height="2.4" rx="1.2" fill="#eb840e"/><path d="M7 16.6h10l-.8 3.4H7.8z" fill="#f3941c" opacity="0.88"/></svg>'
    },
    {
      id: 'machinery', name: '农机服务', sub: '常用应用 · 农机作业调度服务', bg: '#eef8e6',
      icon: '<svg viewBox="0 0 24 24"><path d="M6 13.5V9.5h4.2l1.2-3.2h4.6v4.6l2.8.8v2.6" fill="#59bc2b"/><rect x="11.8" y="7.5" width="3" height="2.6" rx="0.5" fill="#e6f7dc"/><circle cx="15.8" cy="15.6" r="3.6" fill="#48a61e"/><circle cx="15.8" cy="15.6" r="1.4" fill="#eef8e6"/><circle cx="7.4" cy="16.8" r="2.4" fill="#48a61e"/><circle cx="7.4" cy="16.8" r="0.9" fill="#eef8e6"/><path d="M7.4 9.5V6.6" stroke="#3c9116" stroke-width="1.6" stroke-linecap="round"/></svg>'
    },
    {
      id: 'weather', name: '气象监测', sub: '常用应用 · 农田气象预警监测', bg: '#e6f6fc',
      icon: '<svg viewBox="0 0 24 24"><circle cx="15.5" cy="9.2" r="3.1" fill="#ffc42e"/><path d="M15.5 4.2v1.2M19.8 6.4l-.9.8M20.4 10.6h-1.2M11.6 6.2l.8.8" stroke="#ffc42e" stroke-width="1.5" stroke-linecap="round"/><path d="M7.8 18.2h8.6a3.2 3.2 0 0 0 .3-6.4 4.5 4.5 0 0 0-8.6-1 3.6 3.6 0 0 0-.3 7.4z" fill="#2aaee0"/></svg>'
    }
  ];

  const CORE_SERVICES = [
    { id: 'find-machinery', title: '找农机', sub: '合作社/经销商', img: ASSETS.iconTractor },
    { id: 'find-supplies', title: '找农资', sub: '农药/种子/化肥', img: ASSETS.iconSupplies },
    { id: 'find-expert', title: '找专家', sub: '农业专家问答', img: ASSETS.iconExpert }
  ];

  const BANNER_SLIDES = [
    { label: '博兴县高标准农田航拍', filter: 'none', pos: '50% 50%' },
    { label: '智慧灌溉示范区巡田', filter: 'saturate(1.16) brightness(1.03)', pos: '20% 62%' },
    { label: '绿色生态稻田监测区', filter: 'hue-rotate(-8deg) contrast(1.06)', pos: '80% 42%' }
  ];

  const HZN_MINI_LOGO_SVG = (uid) => `
    <svg class="mp-login-logo" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <clipPath id="clip_${uid}"><rect width="100" height="100" rx="18"/></clipPath>
      </defs>
      <g clip-path="url(#clip_${uid})">
        <rect width="100" height="100" fill="#ffffff"/>
        <path fill="#f8c888" d="M -4 -4 L 62 -4 Q 26 8, -4 30 Z"/>
        <path fill="#f7a944" d="M -4 39 Q 31 12, 82 -4 L 87 -2 Q 37 22, -4 66 Z"/>
        <path fill="#f28918" d="M -4 78 Q 38 28, 95 2 L 97 5 Q 50 42, 22 104 L -4 104 Z"/>
        <path fill="#99c930" d="M 30 104 Q 56 45, 99 8 L 101 11 Q 67 52, 54 104 Z"/>
        <path fill="#4f9730" d="M 63 104 Q 74 56, 102 16 L 104 19 Q 86 60, 84 104 Z"/>
        <path fill="#266a2a" d="M 92 104 Q 93 64, 104 28 L 104 104 Z"/>
      </g>
    </svg>`;

  const SPROUT_SVG = (uid) => `
    <svg class="mp-sprout-svg" viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="spStem_${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8fe032"/>
          <stop offset="100%" stop-color="#4e9e1d"/>
        </linearGradient>
        <linearGradient id="spLeafL_${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e3f754"/>
          <stop offset="55%" stop-color="#b5e62c"/>
          <stop offset="100%" stop-color="#76be1f"/>
        </linearGradient>
        <linearGradient id="spLeafR_${uid}" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#78bf22"/>
          <stop offset="55%" stop-color="#bae82f"/>
          <stop offset="100%" stop-color="#e4f959"/>
        </linearGradient>
        <linearGradient id="spSoil_${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#b67247"/>
          <stop offset="100%" stop-color="#864d2b"/>
        </linearGradient>
      </defs>
      <!-- 嫩绿右叶 -->
      <path d="M 103 74 C 110 50, 146 34, 169 44 C 173 46, 173 53, 166 57 C 147 68, 122 72, 103 74 Z" fill="url(#spLeafR_${uid})"/>
      <path d="M 104 73 C 122 62, 145 52, 164 49" fill="none" stroke="#6aa91c" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
      <!-- 嫩绿左大叶 -->
      <path d="M 101 74 C 82 40, 38 14, 12 24 C 3 28, 3 41, 14 51 C 36 72, 74 75, 101 74 Z" fill="url(#spLeafL_${uid})"/>
      <path d="M 100 72 C 74 56, 44 39, 17 32" fill="none" stroke="#68a71b" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>
      <path d="M 24 27 C 46 25, 70 37, 88 56" fill="none" stroke="#f7ffaa" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>
      <!-- 茎干 -->
      <path d="M 97 71 C 102 88, 108 112, 111 131 L 122 131 C 118 109, 110 86, 105 70 Z" fill="url(#spStem_${uid})"/>
      <!-- 温暖泥土小丘 -->
      <path d="M 74 140 C 80 124, 98 117, 117 117 C 136 117, 152 124, 159 140 Z" fill="url(#spSoil_${uid})"/>
      <ellipse cx="109" cy="123" rx="14" ry="3.5" fill="#d08b5f" opacity="0.45"/>
    </svg>`;

  function renderStatusBar(tone) {
    const cls = tone === 'light' ? 'is-light' : 'is-dark';
    const fg = tone === 'light' ? '#ffffff' : '#14161a';
    return `
      <div class="mp-statusbar ${cls}">
        <span>9:27</span>
        <div class="mp-island" aria-hidden="true"><span class="mp-island-lens"></span></div>
        <div class="mp-sys-icons" aria-hidden="true">
          <svg viewBox="0 0 18 12"><rect x="0.5" y="7.5" width="2.6" height="4" rx="0.8" fill="${fg}"/><rect x="4.6" y="5.2" width="2.6" height="6.3" rx="0.8" fill="${fg}"/><rect x="8.7" y="2.8" width="2.6" height="8.7" rx="0.8" fill="${fg}"/><rect x="12.8" y="0.5" width="2.6" height="11" rx="0.8" fill="${fg}"/></svg>
          <svg viewBox="0 0 15 11"><path d="M1.2 3.4a9.2 9.2 0 0 1 12.6 0M3.6 6a5.8 5.8 0 0 1 7.8 0M6 8.6a2.3 2.3 0 0 1 3 0" fill="none" stroke="${fg}" stroke-width="1.5" stroke-linecap="round"/><circle cx="7.5" cy="10.2" r="0.9" fill="${fg}"/></svg>
          <svg viewBox="0 0 24 12"><rect x="0.7" y="1.2" width="19.5" height="9.6" rx="2.4" fill="none" stroke="${fg}" stroke-width="1.2" opacity="0.55"/><rect x="2.4" y="2.9" width="15.8" height="6.2" rx="1.2" fill="${fg}"/><path d="M21.4 4.2v3.6a1.4 1.4 0 0 0 0-3.6z" fill="${fg}" opacity="0.55"/></svg>
        </div>
      </div>`;
  }

  function renderCapsule(variant) {
    const cls = variant === 'green' ? 'is-green-bg' : 'is-light-bg';
    return `
      <div class="mp-capsule ${cls}" aria-hidden="true">
        <svg width="16" height="6" viewBox="0 0 16 6"><circle cx="2.5" cy="3" r="1.4" fill="currentColor"/><circle cx="8" cy="3" r="2.1" fill="currentColor"/><circle cx="13.5" cy="3" r="1.4" fill="currentColor"/></svg>
        <span class="mp-capsule-sep"></span>
        <svg width="13" height="13" viewBox="0 0 14 14"><circle cx="7" cy="7" r="5.3" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="7" cy="7" r="2" fill="currentColor"/></svg>
      </div>`;
  }

  function renderTabIcon(id, active) {
    if (id === 'home') {
      return active
        ? '<svg viewBox="0 0 24 24"><path d="M4.2 10.6L12 4.2l7.8 6.4v8.2a1.8 1.8 0 0 1-1.8 1.8H6a1.8 1.8 0 0 1-1.8-1.8z" fill="#36bc98"/><rect x="9.8" y="13.6" width="4.4" height="2" rx="1" fill="#ffffff"/></svg>'
        : '<svg viewBox="0 0 24 24"><path d="M4.5 10.8L12 4.6l7.5 6.2v7.8a1.6 1.6 0 0 1-1.6 1.6H6.1a1.6 1.6 0 0 1-1.6-1.6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><line x1="9.8" y1="15" x2="14.2" y2="15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
    }
    if (id === 'apps') {
      return `<svg viewBox="0 0 24 24"><polygon points="12,3.6 19.3,7.8 19.3,16.2 12,20.4 4.7,16.2 4.7,7.8" fill="${active ? 'rgba(54,188,152,0.16)' : 'none'}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 12l4.5-2.6M12 12L7.5 9.4M12 12v5.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
    }
    if (id === 'msg') {
      return `<svg viewBox="0 0 24 24"><path d="M12 4.2c4.8 0 8.5 3.1 8.5 7 0 3.9-3.7 7-8.5 7-1.1 0-2.1-.2-3.1-.5L5 19.6l1.1-3.1A6.5 6.5 0 0 1 3.5 11.2c0-3.9 3.7-7 8.5-7z" fill="${active ? 'rgba(54,188,152,0.16)' : 'none'}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="8.8" cy="11.2" r="1.05" fill="currentColor"/><circle cx="12" cy="11.2" r="1.05" fill="currentColor"/><circle cx="15.2" cy="11.2" r="1.05" fill="currentColor"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2" fill="${active ? 'rgba(54,188,152,0.16)' : 'none'}" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="9.6" r="2.7" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7.2 17.8c1-2.4 2.8-3.6 4.8-3.6s3.8 1.2 4.8 3.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  }

  /* ========================================================================
     3. 纯代码构建：登录页组件 & 首页组件
     ======================================================================== */
  function buildLoginMarkup(uid, interactive) {
    const ro = interactive ? '' : 'tabindex="-1" readonly';
    const btnTab = interactive ? '' : 'tabindex="-1"';
    const accId = interactive ? 'id="accountInput"' : '';
    const pwdId = interactive ? 'id="pwdInput"' : '';
    const eyeBtnId = interactive ? 'id="pwdEyeBtn"' : '';
    const eyeSvgId = interactive ? 'id="eyeIcon"' : '';
    const chkId = interactive ? 'id="rememberChk"' : '';
    const forgotId = interactive ? 'id="forgotBtn"' : '';
    const submitId = interactive ? 'id="loginSubmitBtn"' : '';
    const regId = interactive ? 'id="registerBtn"' : '';

    return `
      <div class="mp-page mp-login">
        <div class="mp-login-hero">
          ${renderStatusBar('dark')}
          <div class="mp-login-nav">${renderCapsule('light')}</div>
          <div class="mp-login-greet">
            ${HZN_MINI_LOGO_SVG(uid)}
            <div class="mp-login-sub">您好，欢迎使用</div>
            <div class="mp-login-title">汇智农小程序~</div>
          </div>
          ${SPROUT_SVG(uid)}
        </div>

        <div class="mp-login-form">
          <div class="mp-field">
            <label class="mp-field-label" ${interactive ? 'for="accountInput"' : ''}>账号</label>
            <div class="mp-input-row">
              <input type="text" class="mp-input" ${accId} placeholder="请输入您的账号" autocomplete="off" ${ro} />
            </div>
          </div>

          <div class="mp-field">
            <label class="mp-field-label" ${interactive ? 'for="pwdInput"' : ''}>密码</label>
            <div class="mp-input-row">
              <input type="password" class="mp-input" ${pwdId} placeholder="请输入您的密码" autocomplete="off" ${ro} />
              <button type="button" class="mp-eye-btn" ${eyeBtnId} ${btnTab} aria-label="显示或隐藏密码">
                <svg ${eyeSvgId} viewBox="0 0 24 24"><path d="M3 10.5c2.2 3.2 5.4 4.8 9 4.8s6.8-1.6 9-4.8"/><path d="M6.2 13.6L4.5 16M10 15.1l-.5 2.7M14 15.1l.5 2.7M17.8 13.6l1.7 2.4"/></svg>
              </button>
            </div>
          </div>

          <div class="mp-options-row">
            <label class="mp-checkbox-wrap">
              <input type="checkbox" ${chkId} ${interactive ? 'checked' : 'tabindex="-1"'} />
              <span>记住密码</span>
            </label>
            <button type="button" class="mp-link-btn" ${forgotId} ${btnTab}>忘记密码</button>
          </div>

          <button type="button" class="mp-submit-btn" ${submitId} ${btnTab}>登录</button>

          <div class="mp-reg-row">
            <button type="button" class="mp-link-btn" ${regId} ${btnTab}>手机号注册</button>
          </div>
        </div>

        <div class="mp-home-bar" aria-hidden="true"></div>
      </div>`;
  }

  function buildAppsGridHTML(interactive) {
    const t = interactive ? '' : 'tabindex="-1"';
    return COMMON_APPS.map((app) => `
      <button type="button" class="mp-app-tile" data-mod="${app.name}" data-sub="${app.sub}" ${t}>
        <span class="mp-app-circle" style="background:${app.bg};">${app.icon}</span>
        <span class="mp-app-name">${app.name}</span>
      </button>`).join('');
  }

  function buildServicesHTML(interactive) {
    const t = interactive ? '' : 'tabindex="-1"';
    return CORE_SERVICES.map((svc) => `
      <button type="button" class="mp-svc-item" data-mod="${svc.title}" data-sub="核心服务 · ${svc.sub}" ${t}>
        <span class="mp-svc-img-wrap">
          <img src="${svc.img}" alt="${svc.title}" draggable="false" />
        </span>
        <span class="mp-svc-title">${svc.title}</span>
        <span class="mp-svc-sub">${svc.sub}</span>
      </button>`).join('');
  }

  function buildHomeMarkup(interactive) {
    const t = interactive ? '' : 'tabindex="-1"';
    const seq1 = '整合农业产业链'.split('').map((c) => `<span>${c}</span>`).join('');
    const seq2 = '助力农业发展'.split('').map((c) => `<span>${c}</span>`).join('');

    return `
      <div class="mp-page mp-home" ${interactive ? 'id="mpHomeRoot"' : ''}>
        <!-- 首页主内容 -->
        <div class="mp-home-scroll" data-tab-view="home">
          <div class="mp-home-header">
            <svg class="mp-header-waves" viewBox="0 0 360 190" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-10 155 Q 90 95, 195 135 T 380 110 L 380 195 L -10 195 Z" fill="#ffffff" opacity="0.28"/>
              <path d="M-10 120 Q 110 60, 230 115 T 380 85" fill="none" stroke="#ffffff" stroke-width="1.4" opacity="0.5"/>
              <path d="M-10 140 Q 120 82, 240 130 T 380 102" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.4"/>
              <circle cx="52" cy="70" r="64" fill="#ffffff" opacity="0.14"/>
            </svg>
            ${renderStatusBar('light')}
            <div class="mp-home-nav">
              <span class="mp-home-nav-title">汇智农</span>
              ${renderCapsule('green')}
            </div>
            <div class="mp-loc-row">
              <button type="button" class="mp-loc-btn" data-mod="博兴县" data-sub="当前定位地区 · 山东省滨州市" ${t}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/></svg>
                <span>博兴县</span>
              </button>
              <button type="button" class="mp-loc-btn" data-mod="晴 22~30°C" data-sub="博兴县气象监测信息" ${t}>
                <svg width="13" height="13" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.8" fill="#ffd43b"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7" stroke="#ffd43b" stroke-width="2" stroke-linecap="round"/></svg>
                <span>晴 22~30°C</span>
              </button>
            </div>
          </div>

          <!-- 高清航拍农田轮播卡片（含左右微露副卡） -->
          <div class="mp-carousel-wrap">
            <div class="mp-carousel-peek is-left" aria-hidden="true">
              <img src="${ASSETS.bannerFarm}" alt="" />
            </div>
            <div class="mp-carousel-card" ${interactive ? 'id="mpBannerCard" title="点击切换航拍视野"' : ''}>
              <img class="mp-carousel-img" ${interactive ? 'id="mpBannerImg"' : ''} src="${ASSETS.bannerFarm}" alt="智慧农业高清航拍农田" draggable="false" />
              <div class="mp-carousel-dots" aria-hidden="true">
                <span class="mp-cdot is-active" data-dot="0"></span>
                <span class="mp-cdot" data-dot="1"></span>
                <span class="mp-cdot" data-dot="2"></span>
              </div>
            </div>
            <div class="mp-carousel-peek is-right" aria-hidden="true">
              <img src="${ASSETS.bannerFarm}" alt="" />
            </div>
          </div>

          <!-- 常用应用 8 宫格 -->
          <div class="mp-apps-card">
            <div class="mp-apps-head">
              <span class="mp-apps-title">常用应用<span class="mp-title-dash" aria-hidden="true"></span></span>
              <button type="button" class="mp-more-tab" data-goto-tab="apps" ${t}>查看更多 &gt;</button>
            </div>
            <div class="mp-apps-grid">
              ${buildAppsGridHTML(interactive)}
            </div>
          </div>

          <!-- 中部「智慧农业 助力农业高质量发展」纯矢量插画横幅 -->
          <button type="button" class="mp-promo-banner" data-mod="智慧农业 · 高质量发展" data-sub="整合农业产业链，助力农业数字化转型" ${t}>
            <svg class="mp-promo-art" viewBox="0 0 340 86" preserveAspectRatio="none" aria-hidden="true">
              <!-- 云朵 -->
              <circle cx="52" cy="18" r="22" fill="#ffffff" opacity="0.65"/>
              <circle cx="78" cy="14" r="18" fill="#ffffff" opacity="0.6"/>
              <circle cx="230" cy="14" r="24" fill="#ffffff" opacity="0.6"/>
              <circle cx="268" cy="20" r="20" fill="#ffffff" opacity="0.55"/>
              <!-- 远山 -->
              <path d="M0 86 L0 64 Q 55 42, 118 66 T 238 56 T 340 48 L340 86 Z" fill="#bde9dc" opacity="0.72"/>
              <!-- 左侧松树与灌木 -->
              <polygon points="24,10 10,44 38,44" fill="#46a84c"/>
              <polygon points="24,24 6,62 42,62" fill="#32903d"/>
              <polygon points="24,40 2,86 46,86" fill="#237a31"/>
              <circle cx="50" cy="78" r="14" fill="#3ea155"/>
              <circle cx="6" cy="78" r="12" fill="#1e6c2b"/>
              <!-- 右侧圆润绿丘与树冠 -->
              <circle cx="318" cy="54" r="22" fill="#52b667"/>
              <circle cx="334" cy="70" r="20" fill="#2e8f48"/>
              <circle cx="296" cy="76" r="18" fill="#1f7b3e"/>
              <circle cx="276" cy="84" r="12" fill="#3da259"/>
            </svg>
            <div class="mp-promo-t1">智慧农业</div>
            <div class="mp-promo-t2">助力农业高质量发展</div>
            <div class="mp-promo-badges">
              <span class="mp-badge-seq">${seq1}</span>
              <span class="mp-badge-seq">${seq2}</span>
            </div>
          </button>

          <!-- 底部 3 张核心服务卡（高清 3D 透明图标） -->
          <div class="mp-services-card">
            ${buildServicesHTML(interactive)}
          </div>
        </div>

        ${interactive ? `
        <!-- 子页面：全部应用 -->
        <div class="mp-subview" data-tab-view="apps">
          <div class="mp-subview-hdr">
            ${renderStatusBar('light')}
            <div class="mp-home-nav">
              <span class="mp-home-nav-title">全部应用</span>
              ${renderCapsule('green')}
            </div>
          </div>
          <div class="mp-subview-body">
            <div class="mp-card-box">
              <div class="mp-card-heading">常用应用<span class="mp-title-dash" aria-hidden="true"></span></div>
              <div class="mp-apps-grid">${buildAppsGridHTML(true)}</div>
            </div>
            <div class="mp-card-box">
              <div class="mp-card-heading">核心服务<span class="mp-title-dash" aria-hidden="true"></span></div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">${buildServicesHTML(true)}</div>
            </div>
          </div>
        </div>

        <!-- 子页面：消息中心 -->
        <div class="mp-subview" data-tab-view="msg">
          <div class="mp-subview-hdr">
            ${renderStatusBar('light')}
            <div class="mp-home-nav">
              <span class="mp-home-nav-title">消息</span>
              ${renderCapsule('green')}
            </div>
          </div>
          <div class="mp-subview-body">
            <div class="mp-card-box">
              <div class="mp-msg-item">
                <div class="mp-msg-dot">农</div>
                <div>
                  <div style="font-size:12.5px;font-weight:600;color:#1f2429;">汇智农小程序 v1.0</div>
                  <div style="font-size:11px;color:#6c737f;margin-top:3px;line-height:1.5;">欢迎使用全链条智慧农业数字化服务平台，支持市场行情、质量检测、产品追溯与专家问答。</div>
                </div>
              </div>
              <div class="mp-msg-item">
                <div class="mp-msg-dot" style="background:#e8f4fd;color:#1e8be0;">气</div>
                <div>
                  <div style="font-size:12.5px;font-weight:600;color:#1f2429;">博兴县气象提示</div>
                  <div style="font-size:11px;color:#6c737f;margin-top:3px;">当前天气：晴 22~30°C，适宜农田日常管护与巡查。</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 子页面：我的 -->
        <div class="mp-subview" data-tab-view="mine">
          <div class="mp-subview-hdr">
            ${renderStatusBar('light')}
            <div class="mp-home-nav">
              <span class="mp-home-nav-title">我的</span>
              ${renderCapsule('green')}
            </div>
          </div>
          <div class="mp-subview-body">
            <div class="mp-profile-card">
              <div class="mp-profile-avatar">
                <img src="${ASSETS.iconExpert}" alt="用户头像" />
              </div>
              <div>
                <div style="font-size:15px;font-weight:700;color:#1f2429;" id="mpUserName">演示用户</div>
                <div style="font-size:11.5px;color:#7a828f;margin-top:3px;">博兴县 · 汇智农小程序 v1.0</div>
              </div>
            </div>
            <button type="button" class="mp-logout-btn" id="mpLogoutBtn">退出并返回登录页</button>
          </div>
        </div>

        <!-- 机内底部滑出详情卡 -->
        <div class="mini-sheet" id="miniSheet" aria-live="polite">
          <div>
            <div class="mini-sheet-title" id="miniSheetTitle">市场行情</div>
            <div class="mini-sheet-sub" id="miniSheetSub">常用应用入口</div>
          </div>
          <span class="mini-sheet-tag">v1.0 组件</span>
        </div>
        ` : ''}

        <!-- 底部 Tabbar -->
        <nav class="mp-tabbar" aria-label="小程序底部导航">
          <button type="button" class="mp-tab-btn is-active" data-mp-tab="home" ${t}>
            ${renderTabIcon('home', true)}
            <span>首页</span>
          </button>
          <button type="button" class="mp-tab-btn" data-mp-tab="apps" ${t}>
            ${renderTabIcon('apps', false)}
            <span>应用</span>
          </button>
          <button type="button" class="mp-tab-btn" data-mp-tab="msg" ${t}>
            ${renderTabIcon('msg', false)}
            <span>消息</span>
          </button>
          <button type="button" class="mp-tab-btn" data-mp-tab="mine" ${t}>
            ${renderTabIcon('mine', false)}
            <span>我的</span>
          </button>
        </nav>

        <div class="mp-home-bar" aria-hidden="true"></div>
      </div>`;
  }

  /* ========================================================================
     4. 挂载四份纯代码小程序界面（2 份舞台 3D 展示 + 2 份弹窗高清交互）
     ======================================================================== */
  document.getElementById('stageLoginMount').innerHTML = buildLoginMarkup('stL', false);
  document.getElementById('stageHomeMount').innerHTML = buildHomeMarkup(false);
  document.getElementById('modalLoginMount').innerHTML = buildLoginMarkup('mdL', true);
  document.getElementById('modalHomeMount').innerHTML = buildHomeMarkup(true);

  /* ========================================================================
     5. DOM 引用与状态
     ======================================================================== */
  const showcase = document.getElementById('showcase');
  const stageFrame = document.getElementById('stageFrame');
  const isoGridSvg = document.getElementById('isoGridSvg');
  const visualSpacer = document.getElementById('visualSpacer');
  const appIconBtn = document.getElementById('appIconBtn');
  const versionBadge = document.getElementById('versionBadge');
  const ooddGroup = document.getElementById('ooddGroup');
  const ooddChips = Array.from(document.querySelectorAll('.oodd-chip'));
  const ooddHint = document.getElementById('ooddHint');
  const ooddHintText = document.getElementById('ooddHintText');
  const hintClearBtn = document.getElementById('hintClearBtn');
  const kwSpans = Array.from(document.querySelectorAll('.kw'));
  const satelliteBtn = document.getElementById('satelliteBtn');
  const farmLayer = document.getElementById('farmLayer');
  const phoneLoginBtn = document.getElementById('phoneLoginBtn');
  const phoneHomeBtn = document.getElementById('phoneHomeBtn');
  const previewBtn = document.getElementById('previewBtn');
  const replayBtn = document.getElementById('replayBtn');
  const themeBtn = document.getElementById('themeBtn');
  const themeIcon = document.getElementById('themeIcon');
  const printBtn = document.getElementById('printBtn');

  const previewModal = document.getElementById('previewModal');
  const modalIphoneShell = document.getElementById('modalIphoneShell');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const tabLogin = document.getElementById('tabLogin');
  const tabHome = document.getElementById('tabHome');
  const deviceScreen = document.getElementById('deviceScreen');
  const modalCaption = document.getElementById('modalCaption');

  const accountInput = document.getElementById('accountInput');
  const pwdInput = document.getElementById('pwdInput');
  const pwdEyeBtn = document.getElementById('pwdEyeBtn');
  const eyeIcon = document.getElementById('eyeIcon');
  const forgotBtn = document.getElementById('forgotBtn');
  const loginSubmitBtn = document.getElementById('loginSubmitBtn');
  const registerBtn = document.getElementById('registerBtn');

  const mpHomeRoot = document.getElementById('mpHomeRoot');
  const mpBannerCard = document.getElementById('mpBannerCard');
  const mpBannerImg = document.getElementById('mpBannerImg');
  const mpUserName = document.getElementById('mpUserName');
  const mpLogoutBtn = document.getElementById('mpLogoutBtn');
  const miniSheet = document.getElementById('miniSheet');
  const miniSheetTitle = document.getElementById('miniSheetTitle');
  const miniSheetSub = document.getElementById('miniSheetSub');

  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    activeDim: null,
    activeTone: 'mint',
    theme: 'light',
    modalOpen: false,
    modalTab: 'login',
    mpTab: 'home',
    bannerIdx: 0,
    pwdVisible: false
  };

  const DIM_LABELS = {
    users: '服务对象 · 覆盖四类核心农业角色',
    tech: '核心技术 · AI 与大数据能力整合',
    eco: '生态定位 · 技术赋能与资源共享',
    impact: '社会价值 · 助力农业数字化转型'
  };

  const MOON_SVG = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  const SUN_SVG = '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
  const EYE_CLOSED = '<path d="M3 10.5c2.2 3.2 5.4 4.8 9 4.8s6.8-1.6 9-4.8"/><path d="M6.2 13.6L4.5 16M10 15.1l-.5 2.7M14 15.1l.5 2.7M17.8 13.6l1.7 2.4"/>';
  const EYE_OPEN = '<path d="M1.5 12s4-7.2 10.5-7.2S22.5 12 22.5 12s-4 7.2-10.5 7.2S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/>';

  let toastTimer = null;
  let scanTimer = null;
  let sheetTimer = null;
  let targetPx = 0, targetPy = 0, currPx = 0, currPy = 0;
  let parallaxRaf = null;

  function showToast(msg) {
    toastText.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2200);
  }

  /* ========================================================================
     6. 自适应计算 3D iPhone 缩放比例（桌面 16:9 精密比例 + 移动端适配 + 弹窗适配）
     ======================================================================== */
  function syncScales() {
    const isMobile = window.innerWidth <= 960;
    visualSpacer.style.display = isMobile ? 'block' : 'contents';

    if (isMobile) {
      const sw = visualSpacer.clientWidth || window.innerWidth;
      const sc = Math.max(0.28, Math.min(0.62, (sw * 0.345) / 360));
      stageFrame.style.setProperty('--phone-scale', sc.toFixed(4));
    } else {
      const fw = stageFrame.clientWidth || window.innerWidth;
      // 精确对齐 p04.jpg 手机宽度占画布 ~15.4% (未旋转宽度 360px)
      const sc = (fw * 0.154) / 360;
      stageFrame.style.setProperty('--phone-scale', sc.toFixed(4));
    }

    // 弹窗真机高度自适应视口，保持 100% 矢量清晰不裁剪
    const availH = window.innerHeight - 138;
    const availW = window.innerWidth - 40;
    const mScale = Math.min(1, availH / 756, availW / 360);
    modalIphoneShell.style.transform = `scale(${mScale.toFixed(4)})`;
    const stageEl = document.getElementById('modalDeviceStage');
    stageEl.style.width = `${Math.round(360 * mScale)}px`;
    stageEl.style.height = `${Math.round(756 * mScale)}px`;
  }

  /* ========================================================================
     7. 动态生成跨界等轴测 SVG 菱形网格（自动适配浅灰/深色农田交界）
     ======================================================================== */
  function buildIsometricGrid() {
    const ns = 'http://www.w3.org/2000/svg';
    isoGridSvg.innerHTML = '';

    const seamX = ((41.641 - 16.0) / 34.8) * 880;
    const defs = document.createElementNS(ns, 'defs');

    const mkClip = (id, x, w) => {
      const cp = document.createElementNS(ns, 'clipPath');
      cp.id = id;
      const r = document.createElementNS(ns, 'rect');
      r.setAttribute('x', x.toFixed(1));
      r.setAttribute('y', '0');
      r.setAttribute('width', w.toFixed(1));
      r.setAttribute('height', '430');
      cp.appendChild(r);
      return cp;
    };

    defs.appendChild(mkClip('isoClipLight', 0, seamX));
    defs.appendChild(mkClip('isoClipDark', seamX, 880 - seamX));
    isoGridSvg.appendChild(defs);

    const ox = 438, oy = 24, steps = 14;
    const ux = 29.8, uy = 13.8;
    const vx = -29.8, vy = 13.8;

    const mkGroup = (cls, clipId) => {
      const g = document.createElementNS(ns, 'g');
      g.setAttribute('clip-path', `url(#${clipId})`);
      for (let i = 0; i <= steps; i++) {
        const l1 = document.createElementNS(ns, 'line');
        l1.setAttribute('class', cls);
        l1.setAttribute('x1', (ox + i * vx).toFixed(1));
        l1.setAttribute('y1', (oy + i * vy).toFixed(1));
        l1.setAttribute('x2', (ox + i * vx + steps * ux).toFixed(1));
        l1.setAttribute('y2', (oy + i * vy + steps * uy).toFixed(1));
        g.appendChild(l1);

        const l2 = document.createElementNS(ns, 'line');
        l2.setAttribute('class', cls);
        l2.setAttribute('x1', (ox + i * ux).toFixed(1));
        l2.setAttribute('y1', (oy + i * uy).toFixed(1));
        l2.setAttribute('x2', (ox + i * ux + steps * vx).toFixed(1));
        l2.setAttribute('y2', (oy + i * uy + steps * vy).toFixed(1));
        g.appendChild(l2);
      }
      return g;
    };

    isoGridSvg.appendChild(mkGroup('iso-line', 'isoClipLight'));
    isoGridSvg.appendChild(mkGroup('iso-line-dark', 'isoClipDark'));
  }

  /* ========================================================================
     8. 入场编排 & 多层 3D 鼠标阻尼视差
     ======================================================================== */
  function playEntrance() {
    showcase.classList.remove('is-playing');
    void showcase.offsetWidth;
    requestAnimationFrame(() => {
      showcase.classList.add('is-playing');
      if (!prefersReducedMotion) {
        setTimeout(() => triggerScan(false), 980);
      }
    });
  }

  function tickParallax() {
    currPx += (targetPx - currPx) * 0.085;
    currPy += (targetPy - currPy) * 0.085;
    showcase.style.setProperty('--px', currPx.toFixed(4));
    showcase.style.setProperty('--py', currPy.toFixed(4));
    if (Math.abs(targetPx - currPx) > 0.001 || Math.abs(targetPy - currPy) > 0.001) {
      parallaxRaf = requestAnimationFrame(tickParallax);
    } else {
      parallaxRaf = null;
    }
  }

  showcase.addEventListener('pointermove', (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch' || window.innerWidth <= 960 || state.modalOpen) return;
    const rect = showcase.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    showcase.classList.add('has-pointer');
    showcase.style.setProperty('--mx', `${x.toFixed(0)}px`);
    showcase.style.setProperty('--my', `${y.toFixed(0)}px`);
    targetPx = (x / rect.width - 0.5) * 2;
    targetPy = (y / rect.height - 0.5) * 2;
    if (!parallaxRaf) parallaxRaf = requestAnimationFrame(tickParallax);
  });

  showcase.addEventListener('pointerleave', () => {
    showcase.classList.remove('has-pointer');
    targetPx = 0;
    targetPy = 0;
    if (!parallaxRaf) parallaxRaf = requestAnimationFrame(tickParallax);
  });

  /* ========================================================================
     9. 左侧品牌交互（图标波浪 / v1.0 / OODD 关键词联动高亮）
     ======================================================================== */
  appIconBtn.addEventListener('click', () => {
    appIconBtn.classList.remove('is-rippling');
    void appIconBtn.offsetWidth;
    appIconBtn.classList.add('is-rippling');
    showToast('汇智农 · 智慧农业数字化服务平台');
  });

  versionBadge.addEventListener('click', () => {
    showToast('当前展示版本：汇智农小程序 v1.0（纯代码组件版）');
  });

  function renderDimHighlight() {
    ooddGroup.classList.toggle('has-active', Boolean(state.activeDim));
    ooddChips.forEach((chip) => {
      const active = chip.dataset.dim === state.activeDim;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });

    kwSpans.forEach((span) => {
      span.classList.remove('is-lit-mint', 'is-lit-gold');
      if (state.activeDim && span.dataset.dim === state.activeDim) {
        span.classList.add(state.activeTone === 'gold' ? 'is-lit-gold' : 'is-lit-mint');
      }
    });

    if (state.activeDim) {
      ooddHint.classList.toggle('is-gold', state.activeTone === 'gold');
      ooddHintText.textContent = DIM_LABELS[state.activeDim];
      ooddHint.classList.add('is-visible');
    } else {
      ooddHint.classList.remove('is-visible', 'is-gold');
    }
  }

  ooddChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const dim = chip.dataset.dim;
      if (state.activeDim === dim) {
        state.activeDim = null;
      } else {
        state.activeDim = dim;
        state.activeTone = chip.dataset.tone || 'mint';
      }
      renderDimHighlight();
    });
  });

  hintClearBtn.addEventListener('click', () => {
    state.activeDim = null;
    renderDimHighlight();
  });

  /* ========================================================================
     10. 卫星遥感巡田扫描
     ======================================================================== */
  function triggerScan(withToast) {
    farmLayer.classList.remove('is-scanning');
    satelliteBtn.classList.remove('is-scanning');
    void farmLayer.offsetWidth;
    farmLayer.classList.add('is-scanning');
    satelliteBtn.classList.add('is-scanning');
    if (withToast) showToast('卫星遥感巡田扫描已启动');
    clearTimeout(scanTimer);
    scanTimer = setTimeout(() => {
      farmLayer.classList.remove('is-scanning');
      satelliteBtn.classList.remove('is-scanning');
    }, 1450);
  }

  satelliteBtn.addEventListener('click', () => triggerScan(true));
  farmLayer.addEventListener('click', () => triggerScan(true));
  farmLayer.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerScan(true);
    }
  });

  /* ========================================================================
     11. 真机交互预览弹窗（登录页 <-> 首页 / 应用 / 消息 / 我的）
     ======================================================================== */
  function setModalTab(tab) {
    state.modalTab = tab;
    const isHome = tab === 'home';
    deviceScreen.classList.toggle('is-home', isHome);
    tabLogin.classList.toggle('is-active', !isHome);
    tabLogin.setAttribute('aria-selected', String(!isHome));
    tabHome.classList.toggle('is-active', isHome);
    tabHome.setAttribute('aria-selected', String(isHome));
    if (miniSheet) miniSheet.classList.remove('is-show');
    modalCaption.textContent = isHome
      ? '纯代码组件渲染：可点击轮播图、8 项常用应用、核心服务卡片及底部 4 个导航页'
      : '纯代码表单组件：可输入任意账号密码后点击「登录」，平滑切换至首页';
  }

  function setMiniProgramTab(tabId) {
    state.mpTab = tabId;
    const views = mpHomeRoot.querySelectorAll('[data-tab-view]');
    views.forEach((el) => {
      if (el.classList.contains('mp-home-scroll')) {
        el.style.display = el.dataset.tabView === tabId ? 'block' : 'none';
      } else {
        el.classList.toggle('is-active', el.dataset.tabView === tabId);
      }
    });
    const tabBtns = mpHomeRoot.querySelectorAll('[data-mp-tab]');
    tabBtns.forEach((btn) => {
      const id = btn.dataset.mpTab;
      const active = id === tabId;
      btn.classList.toggle('is-active', active);
      const svg = btn.querySelector('svg');
      if (svg) svg.outerHTML = renderTabIcon(id, active);
    });
    if (miniSheet) miniSheet.classList.remove('is-show');
  }

  function showMiniSheet(title, sub) {
    miniSheetTitle.textContent = title;
    miniSheetSub.textContent = sub;
    miniSheet.classList.add('is-show');
    clearTimeout(sheetTimer);
    sheetTimer = setTimeout(() => miniSheet.classList.remove('is-show'), 2500);
  }

  function openPreview(initialTab) {
    state.modalOpen = true;
    syncScales();
    setModalTab(initialTab || 'home');
    if (initialTab === 'home') setMiniProgramTab('home');
    previewModal.classList.add('is-open');
    previewModal.setAttribute('aria-hidden', 'false');
  }

  function closePreview() {
    state.modalOpen = false;
    previewModal.classList.remove('is-open');
    previewModal.setAttribute('aria-hidden', 'true');
    if (miniSheet) miniSheet.classList.remove('is-show');
  }

  phoneLoginBtn.addEventListener('click', () => openPreview('login'));
  phoneHomeBtn.addEventListener('click', () => openPreview('home'));
  phoneLoginBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPreview('login'); }
  });
  phoneHomeBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPreview('home'); }
  });
  previewBtn.addEventListener('click', () => openPreview('home'));
  modalCloseBtn.addEventListener('click', closePreview);
  previewModal.addEventListener('click', (e) => {
    if (e.target === previewModal) closePreview();
  });

  tabLogin.addEventListener('click', () => setModalTab('login'));
  tabHome.addEventListener('click', () => { setModalTab('home'); setMiniProgramTab('home'); });

  // 登录表单交互
  pwdEyeBtn.addEventListener('click', () => {
    state.pwdVisible = !state.pwdVisible;
    pwdInput.type = state.pwdVisible ? 'text' : 'password';
    eyeIcon.innerHTML = state.pwdVisible ? EYE_OPEN : EYE_CLOSED;
  });

  loginSubmitBtn.addEventListener('click', () => {
    const user = accountInput.value.trim();
    mpUserName.textContent = user || '演示用户';
    setModalTab('home');
    setMiniProgramTab('home');
    showToast(user ? `欢迎回来，${user}` : '登录成功，已进入汇智农首页');
  });

  pwdInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') loginSubmitBtn.click();
  });

  forgotBtn.addEventListener('click', () => showToast('演示模式：直接点击「登录」即可体验首页'));
  registerBtn.addEventListener('click', () => showToast('演示模式：手机号注册入口（v1.0）'));

  // 首页轮播切换
  mpBannerCard.addEventListener('click', () => {
    state.bannerIdx = (state.bannerIdx + 1) % BANNER_SLIDES.length;
    const slide = BANNER_SLIDES[state.bannerIdx];
    mpBannerImg.style.filter = slide.filter;
    mpBannerImg.style.objectPosition = slide.pos;
    mpBannerCard.querySelectorAll('.mp-cdot').forEach((d, idx) => {
      d.classList.toggle('is-active', idx === state.bannerIdx);
    });
    showMiniSheet(slide.label, `轮播视野 ${state.bannerIdx + 1} / ${BANNER_SLIDES.length}`);
  });

  // 事件委托处理首页/子页面所有应用按钮与 Tabbar
  mpHomeRoot.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('[data-mp-tab]');
    if (tabBtn) {
      setMiniProgramTab(tabBtn.dataset.mpTab);
      return;
    }
    const gotoBtn = e.target.closest('[data-goto-tab]');
    if (gotoBtn) {
      setMiniProgramTab(gotoBtn.dataset.gotoTab);
      return;
    }
    const modBtn = e.target.closest('[data-mod]');
    if (modBtn) {
      showMiniSheet(modBtn.dataset.mod, modBtn.dataset.sub || '');
    }
  });

  mpLogoutBtn.addEventListener('click', () => {
    setModalTab('login');
    showToast('已退出并返回登录页');
  });

  /* ========================================================================
     12. 顶部工具栏（重播 / 深浅主题 / 打印）与快捷键
     ======================================================================== */
  function applyTheme(next, persist) {
    state.theme = next;
    if (next === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeIcon.innerHTML = SUN_SVG;
    } else {
      document.documentElement.removeAttribute('data-theme');
      themeIcon.innerHTML = MOON_SVG;
    }
    if (persist) {
      try { localStorage.setItem('wdp_portfolio_theme', next); } catch (err) {}
    }
  }

  try {
    if (localStorage.getItem('wdp_portfolio_theme') === 'dark') applyTheme('dark', false);
  } catch (err) {}

  replayBtn.addEventListener('click', () => {
    replayBtn.classList.remove('is-spinning');
    void replayBtn.offsetWidth;
    replayBtn.classList.add('is-spinning');
    playEntrance();
    showToast('已重播入场动效');
  });

  themeBtn.addEventListener('click', () => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
    showToast(next === 'dark' ? '已切换至深色模式' : '已切换至原稿浅色模式');
  });

  printBtn.addEventListener('click', () => window.print());

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA';
    if (e.key === 'Escape') {
      if (state.modalOpen) {
        closePreview();
      } else if (state.activeDim) {
        state.activeDim = null;
        renderDimHighlight();
      }
      return;
    }
    if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'r' || e.key === 'R') {
      replayBtn.click();
    } else if (e.key === 't' || e.key === 'T') {
      themeBtn.click();
    } else if (e.key === ' ' && !state.modalOpen) {
      e.preventDefault();
      openPreview('home');
    }
  });

  /* ========================================================================
     13. 初始化
     ======================================================================== */
  buildIsometricGrid();
  syncScales();
  window.addEventListener('resize', syncScales);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { syncScales(); playEntrance(); });
  } else {
    playEntrance();
  }
})();
