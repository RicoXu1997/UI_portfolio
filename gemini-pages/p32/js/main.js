/* ==========================================================================
   p32 — 组件系统-设计规范 (精修细节版)
   Multi-Tone Spot Illustrations, Scenic Card SVG Banners, SVG Stars & Rings
   ========================================================================== */

(() => {
  'use strict';

  const STAR_FULL = `<svg viewBox="0 0 14 14" fill="#f59e0b"><path d="M7 1.2l1.8 3.6 4 .6-2.9 2.8.7 4L7 10.3 3.4 12.2l.7-4-2.9-2.8 4-.6z"/></svg>`;
  const STAR_EMPTY = `<svg viewBox="0 0 14 14" fill="#e2e8f0"><path d="M7 1.2l1.8 3.6 4 .6-2.9 2.8.7 4L7 10.3 3.4 12.2l.7-4-2.9-2.8 4-.6z"/></svg>`;

  const CLOUD_BANNER_BLUE = `
    <svg viewBox="0 0 140 52" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="skyB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#93c5fd"/><stop offset="55%" stop-color="#dbeafe"/><stop offset="100%" stop-color="#bfdbfe"/>
        </linearGradient>
      </defs>
      <rect width="140" height="52" fill="url(#skyB)"/>
      <circle cx="112" cy="14" r="10" fill="#ffffff" opacity="0.55"/>
      <path d="M0 44 Q32 28 68 38 T140 34 V52 H0Z" fill="#ffffff" opacity="0.52"/>
      <path d="M18 30 Q26 20 38 24 Q46 18 56 26 Q64 26 64 32 H18Z" fill="#ffffff" opacity="0.82"/>
    </svg>`;

  const CLOUD_BANNER_MINT = `
    <svg viewBox="0 0 140 52" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="skyM" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#6ee7b7"/><stop offset="55%" stop-color="#d1fae5"/><stop offset="100%" stop-color="#a7f3d0"/>
        </linearGradient>
      </defs>
      <rect width="140" height="52" fill="url(#skyM)"/>
      <circle cx="28" cy="14" r="9" fill="#ffffff" opacity="0.55"/>
      <path d="M0 42 Q40 24 84 36 T140 30 V52 H0Z" fill="#ffffff" opacity="0.5"/>
      <path d="M74 28 Q82 18 94 22 Q102 16 112 24 Q120 24 120 30 H74Z" fill="#ffffff" opacity="0.82"/>
    </svg>`;

  const BN_ICONS = {
    info: `<svg viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" fill="#2383e2"/><path d="M7 6.2v3.5M7 4.2h.01" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    ok:   `<svg viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" fill="#1ac18c"/><path d="M4.5 7.2l1.8 1.8 3.4-3.6" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    warn: `<svg viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" fill="#f59e0b"/><path d="M7 4.2v3.4M7 9.8h.01" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    err:  `<svg viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" fill="#ef4444"/><path d="M5 5l4 4M9 5l-4 4" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>`
  };

  /* ==================== Populate 8 Refined Spec Boards ==================== */
  function renderBoards() {
    // 1. Empty State Grid (Multi-tone layered SVG spot illustrations)
    const emptyItems = [
      { label: '暂无数据', cta: '', tint: '#dbeafe', stroke: '#2383e2', art: '<rect x="10" y="6" width="20" height="14" rx="2.5" fill="#dbeafe" stroke="#2383e2"/><path d="M14 11h12M14 15h7" stroke="#2383e2"/>' },
      { label: '无搜索结果', cta: '', tint: '#ede9fe', stroke: '#7d6cf5', art: '<circle cx="18" cy="12" r="5.5" fill="#ede9fe" stroke="#7d6cf5"/><path d="M22.2 16.2l4.2 3.8" stroke="#7d6cf5"/>' },
      { label: '网络异常', cta: '重试', tint: '#fef3c7', stroke: '#f59e0b', art: '<path d="M12 18h16a4 4 0 0 0 .6-7.9A5.8 5.8 0 0 0 16 8.5a4.5 4.5 0 0 0-4 9.5z" fill="#fef3c7" stroke="#f59e0b"/>' },
      { label: '暂无权限', cta: '', tint: '#fee2e2', stroke: '#ef4444', art: '<rect x="13" y="11" width="14" height="9" rx="2" fill="#fee2e2" stroke="#ef4444"/><path d="M16 11V8.8a4 4 0 0 1 8 0V11" stroke="#ef4444"/>' },
      { label: '页面未找到', cta: '返回', tint: '#dbeafe', stroke: '#2383e2', art: '<rect x="10" y="6" width="20" height="14" rx="2" fill="#dbeafe" stroke="#2383e2"/><path d="M16 11l8 5M24 11l-8 5" stroke="#2383e2"/>' },
      { label: '暂无消息', cta: '', tint: '#d1fae5', stroke: '#1ac18c', art: '<path d="M10 8h20v10h-12l-4 3v-3h-4z" fill="#d1fae5" stroke="#1ac18c"/>' },
      { label: '设备离线', cta: '重连', tint: '#fef3c7', stroke: '#f59e0b', art: '<circle cx="20" cy="16" r="2.2" fill="#f59e0b"/><path d="M15 12a7 7 0 0 1 10 0M12 9a11 11 0 0 1 16 0" stroke="#f59e0b"/>' },
      { label: '提交成功', cta: '查看', tint: '#d1fae5', stroke: '#1ac18c', art: '<circle cx="20" cy="13" r="7" fill="#d1fae5" stroke="#1ac18c"/><path d="M16.5 13l2.4 2.4 4.6-4.6" stroke="#1ac18c"/>' }
    ];
    document.querySelector('[data-mount="empty"]').innerHTML = `
      <div class="m-empty-grid">
        ${emptyItems.map(it => `
          <div class="m-emp-cell">
            <svg viewBox="0 0 40 26" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
              <ellipse cx="20" cy="23.5" rx="11" ry="1.8" fill="#e2e8f0" opacity="0.75"/>
              ${it.art}
            </svg>
            <span class="m-emp-lbl">${it.label}</span>
            ${it.cta ? `<span class="m-emp-btn">${it.cta}</span>` : ''}
          </div>
        `).join('')}
      </div>`;

    // 2. Select Matrix (Popout shadow, focus rings, multi-tag chips)
    const selSpecs = [
      { cls: 'is-blue', ph: '气象监测站', rows: ['气象监测站', '土壤墒情站', '水文监测站', '虫情测报站'], on: [0] },
      { cls: '',        ph: '请选择站点', rows: ['曹县砖庙镇', '博兴宏创园', '小清河桥站', '博兴南立交'], on: [] },
      { cls: 'is-red',  ph: '必填项校验', rows: ['请选择分类', '农田气象站', '病虫害测报', '农机监控点'], on: [] },
      { cls: 'is-blue', ph: '<span class="m-sel-chip">气象 ×</span><span class="m-sel-chip">+2</span>', rows: ['正常在线', '告警待查', '离线维护', '待检校准'], on: [0, 1] },
      { cls: '',        ph: '搜索关键词', rows: ['李庙村示范点', '广志合作社', '东区主干渠', '西区泵站'], on: [0] },
      { cls: 'is-dis',  ph: '禁用态不可选', rows: ['默认选项 A', '默认选项 B', '默认选项 C', '默认选项 D'], on: [] }
    ];
    document.querySelector('[data-mount="select"]').innerHTML = `
      <div class="m-sel-grid">
        ${selSpecs.map(s => `
          <div class="m-sel-box">
            <div class="m-sel-inp ${s.cls}"><span style="display:inline-flex;gap:3px;align-items:center;">${s.ph}</span><span>▾</span></div>
            <div class="m-sel-pop">
              ${s.rows.map((r, i) => `<div class="m-sel-row${s.on.includes(i) ? ' is-on' : ''}"><span>${r}</span>${s.on.includes(i) ? '<span>✓</span>' : ''}</div>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>`;

    // 3. Card Matrix (Scenic SVG cloud banners + avatars + polished CTAs)
    document.querySelector('[data-mount="card"]').innerHTML = `
      <div class="m-card-row">
        <div class="m-ui-card">
          <div class="m-ui-top"><span class="m-ui-tleft"><i class="m-ui-av"></i>农田气象概览</span><em>详情 ›</em></div>
          <div class="m-ui-banner">${CLOUD_BANNER_BLUE}</div>
          <div class="m-ui-body">
            <div class="m-ui-desc">统一 16px 内边距与 8px 圆角，支持标题栏与操作区组合。</div>
            <div class="m-ui-foot"><span class="m-ui-tag">在线 99%</span><span class="m-card-cta">查看</span></div>
          </div>
        </div>
        <div class="m-ui-card">
          <div class="m-ui-top"><span class="m-ui-tleft"><i class="m-ui-av is-mint"></i>土壤墒情监测</span><em>更多 ›</em></div>
          <div class="m-ui-banner">${CLOUD_BANNER_MINT}</div>
          <div class="m-ui-body">
            <div class="m-ui-desc">适配 12 列 4px 栅格伸缩布局，清晰区分主次信息层级。</div>
            <div class="m-ui-foot"><span class="m-ui-tag">运行正常</span><span class="m-card-cta">进入</span></div>
          </div>
        </div>
      </div>`;

    // 4. Form Controls Matrix (Required asterisks, SVG stars, SVG progress rings)
    const ringSvg = (pct, color) => {
      const r = 11, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
      return `<svg class="m-ring-svg" viewBox="0 0 28 28">
        <circle cx="14" cy="14" r="${r}" fill="none" stroke="#e6ebf2" stroke-width="2.6"/>
        <circle cx="14" cy="14" r="${r}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 14 14)"/>
        <text x="14" y="16.4" text-anchor="middle" font-size="6.4" font-weight="700" fill="#1f2730">${pct}%</text>
      </svg>`;
    };

    document.querySelector('[data-mount="form"]').innerHTML = `
      <div class="m-form-rows">
        <div class="m-f-inputs">
          <div class="m-f-grp"><span class="m-f-lbl"><i class="m-req">*</i>站点名称</span><div class="m-f-inp is-val"><span>博兴气象站01</span></div></div>
          <div class="m-f-grp"><span class="m-f-lbl"><i class="m-req">*</i>设备类型</span><div class="m-f-inp"><span>请选择类型</span><span>▾</span></div></div>
        </div>
        <div class="m-f-checkrow">
          <div class="m-rad-grp">
            <span class="m-rad-it"><i class="m-rad-dot is-on"></i>正常在线</span>
            <span class="m-rad-it"><i class="m-rad-dot"></i>停用</span>
          </div>
          <div class="m-chk-grp">
            <span class="m-chk-it"><i class="m-chk-sq is-on">✓</i>短信</span>
            <span class="m-chk-it"><i class="m-chk-sq is-on">✓</i>推送</span>
            <span class="m-chk-it"><i class="m-chk-sq"></i>语音</span>
          </div>
        </div>
        <div class="m-f-mid">
          <div class="m-sw-row"><span class="m-f-sw"></span><span>告警推送</span><span class="m-f-sw is-off"></span><span>静音</span></div>
          <div class="m-stars-svg">${STAR_FULL}${STAR_FULL}${STAR_FULL}${STAR_FULL}${STAR_EMPTY}</div>
        </div>
        <div class="m-step-tags">
          <span class="m-num-step"><i>−</i><b>30s</b><i>+</i></span>
          <span class="m-tag-grp">
            <span class="m-ftag">气象 ×</span>
            <span class="m-ftag is-mint">墒情 ×</span>
            <span class="m-ftag is-add">+ 标签</span>
          </span>
        </div>
        <div class="m-f-bot">
          <div class="m-slider-box">
            <div class="m-sl-head"><span>阈值调节</span><em>65%</em></div>
            <div class="m-slider"></div>
          </div>
          <div class="m-rings">
            ${ringSvg(75, '#2383e2')}
            ${ringSvg(42, '#1ac18c')}
          </div>
        </div>
      </div>`;

    // 5. Cascader Matrix (Breadcrumb path + 3-column popover)
    const cascRows = [
      { path: '山东省 / 滨州市 / <b>博兴县</b>', c1: ['山东省', '江苏省', '河南省', '河北省'], a1: 0, c2: ['滨州市', '菏泽市', '济南市', '潍坊市'], a2: 0, c3: ['博兴县', '邹平市', '惠民县', '阳信县'], a3: 0 },
      { path: '物联网 / 墒情站 / <b>温度计</b>', c1: ['物联网', '农田测', '园区管', '冷链库'], a1: 0, c2: ['气象站', '墒情站', '水文站', '虫情站'], a2: 1, c3: ['湿度计', '温度计', '雨量筒', '风速仪'], a3: 1 },
      { path: '基地二 / 南地块 / <b>小麦田</b>', c1: ['基地一', '基地二', '基地三', '示范园'], a1: 1, c2: ['西地块', '东地块', '南地块', '北地块'], a2: 2, c3: ['小麦田', '玉米田', '葡萄园', '番茄棚'], a3: 0 }
    ];
    document.querySelector('[data-mount="cascader"]').innerHTML = `
      <div class="m-casc-grid">
        ${cascRows.map(r => `
          <div class="m-casc-wrap">
            <div class="m-casc-path">${r.path}</div>
            <div class="m-casc-box">
              <div class="m-casc-col">${r.c1.map((t, i) => `<div class="m-casc-it${i === r.a1 ? ' is-on' : ''}"><span>${t}</span><span>›</span></div>`).join('')}</div>
              <div class="m-casc-col">${r.c2.map((t, i) => `<div class="m-casc-it${i === r.a2 ? ' is-on' : ''}"><span>${t}</span><span>›</span></div>`).join('')}</div>
              <div class="m-casc-col">${r.c3.map((t, i) => `<div class="m-casc-it${i === r.a3 ? ' is-on' : ''}"><span>${t}</span>${i === r.a3 ? '<span>✓</span>' : ''}</div>`).join('')}</div>
            </div>
          </div>
        `).join('')}
      </div>`;

    // 6. Timeline (Ringed nodes + connected horizontal progress stepper)
    document.querySelector('[data-mount="timeline"]').innerHTML = `
      <div class="m-tl-wrap">
        <div class="m-tl-grid">
          <div class="m-tl-col">
            <div class="m-tl-node"><span class="m-tl-t">组件库 v2.0 发布</span><span class="m-tl-d">2024-07-11 18:00</span></div>
            <div class="m-tl-node is-ok"><span class="m-tl-t">一轮走查闭环</span><span class="m-tl-d">2024-07-10 15:30</span></div>
            <div class="m-tl-node is-ok"><span class="m-tl-t">Figma 变体封装</span><span class="m-tl-d">2024-07-07 11:20</span></div>
            <div class="m-tl-node is-gray"><span class="m-tl-t">Token 规范定稿</span><span class="m-tl-d">2024-07-04 09:40</span></div>
          </div>
          <div class="m-tl-col">
            <div class="m-tl-node is-ok"><span class="m-tl-t">1920 栅格验收</span><span class="m-tl-d">2024-07-11 16:45</span></div>
            <div class="m-tl-node"><span class="m-tl-t">1440 适配调优</span><span class="m-tl-d">2024-07-09 14:10</span></div>
            <div class="m-tl-node is-ok"><span class="m-tl-t">组件走查建库</span><span class="m-tl-d">2024-07-05 10:15</span></div>
            <div class="m-tl-node is-gray"><span class="m-tl-t">需求架构评审</span><span class="m-tl-d">2024-07-01 09:00</span></div>
          </div>
        </div>
        <div class="m-tl-horiz">
          <span class="m-tl-step is-ok">立项</span>
          <span class="m-tl-step is-ok">规范</span>
          <span class="m-tl-step is-cur">走查</span>
          <span class="m-tl-step">上线</span>
        </div>
      </div>`;

    // 7. Banner (Left accent strip + crisp SVG icons)
    document.querySelector('[data-mount="banner"]').innerHTML = `
      <div class="m-bn-list">
        <div class="m-bn-bar m-bn-info"><span class="m-bn-l">${BN_ICONS.info}TSD 组件库 Token 已同步至 v2.4</span><span class="m-bn-x">×</span></div>
        <div class="m-bn-bar m-bn-ok"><span class="m-bn-l">${BN_ICONS.ok}已完成 4px 栅格多端一致性校验</span><span class="m-bn-x">×</span></div>
        <div class="m-bn-bar m-bn-warn"><span class="m-bn-l">${BN_ICONS.warn}检测到 2 条走查缺陷待复核确认</span><span class="m-bn-x">×</span></div>
        <div class="m-bn-bar m-bn-err"><span class="m-bn-l">${BN_ICONS.err}必填字段校验未通过，请检查输入</span><span class="m-bn-x">×</span></div>
        <div class="m-bn-bar m-bn-info is-multi">
          <span class="m-bn-l">${BN_ICONS.info}<span class="m-bn-col"><span>多端规范公告 · 4px 基准递增</span><span class="m-bn-sub">支持 1920×1080 与 1440×900 栅格自动缩放</span></span></span>
          <span class="m-bn-x">×</span>
        </div>
        <div class="m-bn-bar m-bn-ok is-multi">
          <span class="m-bn-l">${BN_ICONS.ok}<span class="m-bn-col"><span>同步成功 · 24 项走查记录已归档</span><span class="m-bn-sub">云效缺陷库与 Figma 规范已保持一致</span></span></span>
          <span class="m-bn-x">×</span>
        </div>
      </div>`;

    // 8. Button Matrix (Real Figma Variant Sheet with Spinner & Dividers)
    document.querySelector('[data-mount="button"]').innerHTML = `
      <div class="m-btn-wrap">
        <div class="m-btn-sec">
          <span class="m-btn-lbl">语义主按钮</span>
          <div class="m-btn-row">
            <span class="m-pill b-pri">主要按钮</span>
            <span class="m-pill b-ok">成功</span>
            <span class="m-pill b-warn">警告</span>
            <span class="m-pill b-err">危险</span>
          </div>
        </div>
        <div class="m-btn-sec">
          <span class="m-btn-lbl">浅色语义填充</span>
          <div class="m-btn-row">
            <span class="m-pill b-soft-b">主色浅底</span>
            <span class="m-pill b-soft-g">成功</span>
            <span class="m-pill b-soft-w">告警</span>
            <span class="m-pill b-soft-r">删除</span>
          </div>
        </div>
        <div class="m-btn-sec">
          <span class="m-btn-lbl">次级 / 描边 / 禁用</span>
          <div class="m-btn-row">
            <span class="m-pill b-sec">次级按钮</span>
            <span class="m-pill b-line">线框</span>
            <span class="m-pill b-dash">虚线</span>
            <span class="m-pill b-dis">禁用</span>
          </div>
        </div>
        <div class="m-btn-sec">
          <span class="m-btn-lbl">胶囊圆角按钮</span>
          <div class="m-btn-row">
            <span class="m-pill b-pri b-round">立即查询</span>
            <span class="m-pill b-ok b-round">导出表格</span>
            <span class="m-pill b-sec b-round">重置</span>
          </div>
        </div>
        <div class="m-btn-sec">
          <span class="m-btn-lbl">尺寸规范 (4px)</span>
          <div class="m-btn-row">
            <span class="m-pill b-pri b-lg">大按钮 L</span>
            <span class="m-pill b-pri">默认 M</span>
            <span class="m-pill b-pri b-sm">小 S</span>
            <span class="m-pill b-sec b-sm">紧凑</span>
          </div>
        </div>
        <div class="m-btn-sec">
          <span class="m-btn-lbl">图标与加载态</span>
          <div class="m-btn-row">
            <span class="m-pill b-pri">+ 添加</span>
            <span class="m-pill b-ok"><i class="m-spin"></i>同步中</span>
            <span class="m-pill b-sq b-pri">+</span>
            <span class="m-pill b-sq b-sec">✎</span>
            <span class="m-pill b-sq b-err">×</span>
          </div>
        </div>
      </div>`;
  }

  /* ==================== Interactive Atomic Filter ==================== */
  let activeLevel = null;
  const wallBand = document.querySelector('.wall-band');
  const atomCols = document.querySelectorAll('.atom-col');
  const boards = document.querySelectorAll('.spec-board');

  atomCols.forEach(col => {
    col.addEventListener('click', () => {
      const lv = col.dataset.level;
      if (activeLevel === lv) {
        activeLevel = null;
        atomCols.forEach(c => c.classList.remove('is-active'));
        wallBand.classList.remove('has-filter');
        boards.forEach(b => b.classList.remove('is-match'));
        return;
      }
      activeLevel = lv;
      atomCols.forEach(c => c.classList.toggle('is-active', c.dataset.level === lv));
      wallBand.classList.add('has-filter');
      boards.forEach(b => {
        const list = (b.dataset.levels || '').split(' ');
        b.classList.toggle('is-match', list.includes(lv));
      });
      showToast(`已高亮「${col.querySelector('.atom-name').textContent}」层级关联规范画板（再次点击取消）`);
    });
  });

  /* ==================== Interactive Venn Diagram ==================== */
  const VENN_NOTES = {
    consistency:   '统一性 Consistency · 4px 基准栅格与设计 Token 100% 跨端复用',
    effectiveness: '效率 Effectiveness · 组件化沉淀使设计与研发还原耗时降低 45%',
    collaboration: '协作 Collaboration · Figma 变体库与开源前端组件库双向映射'
  };

  document.querySelectorAll('.venn-ring').forEach(ring => {
    const activate = () => {
      document.querySelectorAll('.venn-ring').forEach(r => r.classList.remove('is-focus'));
      ring.classList.add('is-focus');
      showToast(VENN_NOTES[ring.dataset.venn]);
    };
    ring.addEventListener('click', activate);
    ring.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  /* ==================== Live Component Playground Modal ==================== */
  const compModal = document.getElementById('compModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  const PLAYGROUND = {
    button: {
      title: 'Button 按钮规范',
      html: `
        <div class="pg-row">
          <button class="pg-btn p-blue" type="button">主要按钮 Primary</button>
          <button class="pg-btn p-mint" type="button">成功按钮 Success</button>
          <button class="pg-btn p-warn" type="button">警告按钮 Warning</button>
          <button class="pg-btn p-err" type="button">危险按钮 Danger</button>
          <button class="pg-btn p-ghost" type="button">次级按钮 Default</button>
        </div>
        <p class="pg-spec-note">高度遵循 4px 倍数规范（Large 40px / Default 32px / Small 24px），支持主次层级、状态色与图标按钮变体。</p>`
    },
    banner: {
      title: 'Banner 公告提示条',
      html: `
        <div class="pg-banner b-info"><span>信息提示：组件系统 Token 已同步至 v2.4</span></div>
        <div class="pg-banner b-ok"><span>成功提示：已完成 1920×1080 与 1440×900 响应式校验</span></div>
        <div class="pg-banner b-warn"><span>警告提示：检测到 2 处表单间距需按 4px 栅格微调</span></div>
        <div class="pg-banner b-err"><span>错误提示：请填写必填字段后再提交审核</span></div>
        <p class="pg-spec-note">提供 Info / Success / Warning / Error 四类语义色，支持单行轻量提示与多行带描述公告模式。</p>`
    },
    select: {
      title: 'Select 选择器组件',
      html: `
        <div class="pg-row">
          <select style="height:34px;padding:0 12px;border:1px solid #d5dde8;border-radius:6px;min-width:220px;">
            <option>曹县砖庙镇李庙村（默认选中）</option>
            <option>曹县广志专业合作社</option>
            <option>博兴宏创监测点</option>
          </select>
          <select style="height:34px;padding:0 12px;border:1px solid #2383e2;border-radius:6px;min-width:180px;">
            <option>气象站（激活态）</option>
            <option>墒情站</option>
            <option>水文站</option>
          </select>
        </div>
        <p class="pg-spec-note">覆盖默认、悬浮、激活、禁用与错误校验 5 种交互态，支持单选、多选标签与远程搜索过滤。</p>`
    },
    card: {
      title: 'Card 卡片容器规范',
      html: `
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;">
          <div style="border:1px solid #e5eaf1;border-radius:8px;overflow:hidden;">
            <div style="height:64px;background:linear-gradient(135deg,#99d0ff,#e4f2ff);"></div>
            <div style="padding:12px;"><strong>高标准农田监测卡片</strong><p style="font-size:12px;color:#6b7684;margin-top:4px;">内边距 16px，圆角 8px，支持操作区与封面图组合。</p></div>
          </div>
          <div style="border:1px solid #e5eaf1;border-radius:8px;overflow:hidden;">
            <div style="height:64px;background:linear-gradient(135deg,#a7f3d0,#ecfdf5);"></div>
            <div style="padding:12px;"><strong>物联网设备概览卡片</strong><p style="font-size:12px;color:#6b7684;margin-top:4px;">统一阴影层级与标题基线，适配多列栅格伸缩。</p></div>
          </div>
        </div>
        <p class="pg-spec-note">作为模板层核心容器，严格遵循 4px/8px 间距递增与统一描边/阴影 Token。</p>`
    },
    form: {
      title: 'Form 表单控件集',
      html: `
        <div class="pg-row">
          <input type="text" value="物联网设备中台" style="height:34px;padding:0 10px;border:1px solid #d5dde8;border-radius:6px;" />
          <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" checked /> 启用斑马纹</label>
          <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" checked /> 自动同步</label>
          <input type="range" min="0" max="100" value="65" />
        </div>
        <p class="pg-spec-note">整合输入框、开关、评分、滑块与单复选框，统一 32px 标准控件高度与标签右对齐/顶对齐规则。</p>`
    },
    cascader: {
      title: 'Cascader 级联选择器',
      html: `
        <div class="pg-row">
          <span class="pg-btn p-blue">山东省</span>
          <span>›</span>
          <span class="pg-btn p-mint">滨州市 / 菏泽市</span>
          <span>›</span>
          <span class="pg-btn p-ghost">博兴县 · 曹县</span>
        </div>
        <p class="pg-spec-note">支持三级行政区划与基地/地块层级钻取，单列固定宽度并保留清晰选中路径高亮。</p>`
    },
    timeline: {
      title: 'Timeline 时间轴组件',
      html: `
        <div style="border-left:2px solid #e2e8f0;padding-left:14px;display:flex;flex-direction:column;gap:10px;">
          <div><strong style="color:#2383e2;">2024-07-11</strong> · 完成 TSD 生态组件系统一期规范发布</div>
          <div><strong style="color:#1ac18c;">2024-07-10</strong> · 完成物联网设备中台一轮设计走查闭环</div>
          <div><strong style="color:#6b7684;">2024-07-04</strong> · 建立 4px 栅格与 Figma Variants 组件库</div>
        </div>
        <p class="pg-spec-note">支持纵向与横向双模式，节点语义色与业务状态（进行中、已完成、待处理）保持一致。</p>`
    },
    empty: {
      title: 'Empty 空状态插画规范',
      html: `
        <div style="text-align:center;padding:18px 0;">
          <div style="font-size:15px;font-weight:600;margin-bottom:6px;">暂无相关监测数据</div>
          <div style="font-size:12px;color:#6b7684;margin-bottom:12px;">涵盖无数据、搜索为空、无权限、网络异常等标准空状态插画</div>
          <button class="pg-btn p-blue" type="button">立即添加监测站点</button>
        </div>
        <p class="pg-spec-note">统一双色线性插画笔触与语义点缀色，搭配清晰引导文案与主操作按钮，降低页面空白焦虑。</p>`
    }
  };

  function openBoardModal(key) {
    const cfg = PLAYGROUND[key];
    if (!cfg) return;
    modalTitle.textContent = cfg.title;
    modalBody.innerHTML = cfg.html;
    compModal.hidden = false;
  }

  function closeModal() {
    compModal.hidden = true;
  }

  boards.forEach(b => {
    const trigger = () => openBoardModal(b.dataset.board);
    b.addEventListener('click', trigger);
    b.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  modalClose.addEventListener('click', closeModal);
  compModal.addEventListener('click', e => {
    if (e.target === compModal) closeModal();
  });

  /* ==================== Toast & Hover Tooltip ==================== */
  const pageToast = document.getElementById('pageToast');
  const hoverTip = document.getElementById('hoverTip');
  let toastTimer = null;

  function showToast(msg) {
    pageToast.textContent = msg;
    pageToast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => pageToast.classList.remove('is-show'), 2400);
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
    if (e.target.closest('[data-tip]')) hoverTip.classList.remove('is-show');
  });

  /* ==================== Replay (R) & Full-Page Theme Toggle (T) ==================== */
  function replayEntrance() {
    document.body.classList.remove('is-ready');
    void document.body.offsetWidth;
    document.body.classList.add('is-ready');
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-surface');
    document.documentElement.setAttribute('data-surface', cur === 'light' ? 'dark' : 'light');
  }

  document.getElementById('btnReplay').addEventListener('click', replayEntrance);
  document.getElementById('btnTheme').addEventListener('click', toggleTheme);

  document.addEventListener('keydown', e => {
    if (e.target.matches('input, select, textarea')) return;
    if (e.key === 'Escape' && !compModal.hidden) closeModal();
    if (e.key === 'r' || e.key === 'R') replayEntrance();
    if (e.key === 't' || e.key === 'T') toggleTheme();
  });

  /* ==================== Boot ==================== */
  renderBoards();
  requestAnimationFrame(() => document.body.classList.add('is-ready'));
})();
