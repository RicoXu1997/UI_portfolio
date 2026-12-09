/* ============================================================
   p29 — 多重合复用（表格组件化 · 物联网设备中台）
   Pure Vanilla ES6 JavaScript · Live Figma Variant Sync
   ============================================================ */

(() => {
  'use strict';

  const INITIAL_ROWS = Array.from({ length: 10 }, (_, idx) => {
    const isEven = idx % 2 === 1;
    return {
      id: idx + 1,
      iccid: isEven ? '8986112320103040065' : '8986112025003253327',
      status: idx === 4 ? '异常' : '正常',
      carrier: '中国电信',
      device: isEven ? '墒情设备035' : '气象设备001',
      code: '587204140',
      quota: isEven ? 20480 : 100,
      used: isEven ? 20480 : 100,
      threshold: isEven ? 20480 : 100,
      checked: idx === 4
    };
  });

  const SIZE_LABELS = { large: 'large 大...', medium: 'medium 中...', small: 'small 小...' };
  const ALIGN_LABELS = { left: 'left 左', center: 'center 中', right: 'right 右' };

  const state = {
    rows: INITIAL_ROWS.map((r) => ({ ...r })),
    size: 'large',
    align: 'left',
    zebra: false,
    tagStyled: true,
    page: 1,
    filters: { iccid: '', device: '', code: '' }
  };

  const root = document.documentElement;
  const slide = document.getElementById('slide');
  const tablePopCard = document.getElementById('tablePopCard');
  const simTbody = document.getElementById('simTbody');
  const chkAllBtn = document.getElementById('chkAllBtn');
  const pagerTotal = document.getElementById('pagerTotal');
  const cardToast = document.getElementById('cardToast');

  const fltForm = document.getElementById('fltForm');
  const btnFltReset = document.getElementById('btnFltReset');
  const btnFltExp = document.getElementById('btnFltExp');

  const propSizeBtn = document.getElementById('propSizeBtn');
  const propSizeTxt = document.getElementById('propSizeTxt');
  const propAlignBtn = document.getElementById('propAlignBtn');
  const propAlignTxt = document.getElementById('propAlignTxt');
  const demoChk = document.getElementById('demoChk');
  const demoTag = document.getElementById('demoTag');
  const demoSwitch = document.getElementById('demoSwitch');

  const btnReplay = document.getElementById('btnReplay');
  const btnTheme = document.getElementById('btnTheme');
  const hoverTip = document.getElementById('hoverTip');

  // ==================== Settle & Toast ====================
  let settleTimer = null;
  function scheduleSettle() {
    clearTimeout(settleTimer);
    slide.classList.remove('is-settled');
    settleTimer = setTimeout(() => slide.classList.add('is-settled'), 820);
  }
  function settleNow() {
    clearTimeout(settleTimer);
    slide.classList.add('is-settled');
  }

  let toastTimer = null;
  function showToast(msg) {
    cardToast.textContent = msg;
    cardToast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => cardToast.classList.remove('is-show'), 1700);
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

  // ==================== Render Table ====================
  function getFilteredRows() {
    const f = state.filters;
    return state.rows.filter((r) => {
      if (f.iccid && !r.iccid.includes(f.iccid)) return false;
      if (f.device && !r.device.includes(f.device)) return false;
      if (f.code && !r.code.includes(f.code)) return false;
      return true;
    });
  }

  function renderTable() {
    const list = getFilteredRows();
    const checkedCnt = list.filter((r) => r.checked).length;

    chkAllBtn.classList.remove('is-checked', 'is-indet');
    if (list.length && checkedCnt === list.length) chkAllBtn.classList.add('is-checked');
    else if (checkedCnt > 0) chkAllBtn.classList.add('is-indet');

    pagerTotal.textContent = list.length === 10 && !state.filters.iccid && !state.filters.device && !state.filters.code
      ? '共11条'
      : `共${list.length}条`;

    if (!list.length) {
      simTbody.innerHTML = '<tr><td colspan="10" style="text-align:center;color:#9aa4b0;padding:24px;">未找到匹配的流量卡，点击「重置」恢复</td></tr>';
      return;
    }

    simTbody.innerHTML = list
      .map((r) => {
        const stCls = r.status === '异常' ? 'is-err' : 'is-ok';
        return `
          <tr class="${r.checked ? 'is-checked' : ''}">
            <td class="col-chk">
              <button type="button" class="chk-box ${r.checked ? 'is-checked' : ''}" data-chk-id="${r.id}" aria-label="勾选第${r.id}行"></button>
            </td>
            <td>${r.iccid}</td>
            <td class="col-st"><span class="st-pill ${stCls}">${r.status}</span></td>
            <td>${r.carrier}</td>
            <td class="col-pin-l">${r.device}</td>
            <td>${r.code}</td>
            <td class="col-num">${r.quota}</td>
            <td class="col-num">${r.used}</td>
            <td class="col-num">${r.threshold}</td>
            <td class="col-pin-r">
              <div class="op-links">
                <button type="button" class="op-btn" data-op="edit" data-id="${r.id}"><svg viewBox="0 0 14 14"><use href="#ic-edit"/></svg>编辑</button>
                <button type="button" class="op-btn" data-op="view" data-id="${r.id}"><svg viewBox="0 0 14 14"><use href="#ic-eye"/></svg>查看</button>
                <button type="button" class="op-btn" data-op="del"  data-id="${r.id}"><svg viewBox="0 0 14 14"><use href="#ic-trash"/></svg>删除</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  // ==================== Sync Right Figma Variant Controls -> Left Table ====================
  function syncVariantsUI() {
    tablePopCard.classList.remove('size-large', 'size-medium', 'size-small', 'align-left', 'align-center', 'align-right');
    tablePopCard.classList.add(`size-${state.size}`, `align-${state.align}`);
    tablePopCard.classList.toggle('is-zebra', state.zebra);
    tablePopCard.classList.toggle('tag-plain', !state.tagStyled);

    propSizeTxt.textContent = SIZE_LABELS[state.size];
    propAlignTxt.textContent = ALIGN_LABELS[state.align];

    document.querySelectorAll('[data-set-size]').forEach((b) => {
      const on = b.dataset.setSize === state.size;
      b.classList.toggle('is-cur', on);
      const raw = b.textContent.replace(/^✓\s*/, '');
      b.textContent = on ? `✓ ${raw}` : raw;
    });

    document.querySelectorAll('[data-set-align]').forEach((b) => {
      const on = b.dataset.setAlign === state.align;
      b.classList.toggle('is-cur', on);
      const raw = b.textContent.replace(/^✓\s*/, '');
      b.textContent = on ? `✓ ${raw}` : raw;
    });
  }

  document.querySelectorAll('[data-set-size]').forEach((b) => {
    b.addEventListener('click', () => {
      settleNow();
      state.size = b.dataset.setSize;
      syncVariantsUI();
      showToast(`已切换单元格尺寸：${SIZE_LABELS[state.size]}`);
    });
  });

  document.querySelectorAll('[data-set-align]').forEach((b) => {
    b.addEventListener('click', () => {
      settleNow();
      state.align = b.dataset.setAlign;
      syncVariantsUI();
      showToast(`已切换排列方式：${ALIGN_LABELS[state.align]}`);
    });
  });

  propSizeBtn.addEventListener('click', () => {
    settleNow();
    const order = ['large', 'medium', 'small'];
    state.size = order[(order.indexOf(state.size) + 1) % order.length];
    syncVariantsUI();
  });

  propAlignBtn.addEventListener('click', () => {
    settleNow();
    const order = ['left', 'center', 'right'];
    state.align = order[(order.indexOf(state.align) + 1) % order.length];
    syncVariantsUI();
  });

  document.querySelectorAll('[data-prop-sw]').forEach((sw) => {
    sw.addEventListener('click', () => {
      settleNow();
      const on = sw.classList.toggle('is-on');
      sw.setAttribute('aria-pressed', String(on));
      const key = sw.dataset.propSw;
      if (key === 'zebra') {
        state.zebra = on;
        syncVariantsUI();
        showToast(on ? '已开启表格斑马纹' : '已关闭表格斑马纹');
      } else if (key === 'tag') {
        state.tagStyled = on;
        syncVariantsUI();
      }
    });
  });

  // Left-side variant cell samples interactive toggles
  demoChk.addEventListener('click', () => demoChk.classList.toggle('is-checked'));
  demoTag.addEventListener('click', () => {
    const err = demoTag.classList.toggle('is-err');
    demoTag.classList.toggle('is-ok', !err);
    demoTag.textContent = err ? '异常' : '正常';
  });
  demoSwitch.addEventListener('click', () => {
    const on = demoSwitch.classList.toggle('is-on');
    demoSwitch.setAttribute('aria-checked', String(on));
  });

  // ==================== Table Row & Filter Interactions ====================
  chkAllBtn.addEventListener('click', () => {
    settleNow();
    const list = getFilteredRows();
    const allOn = list.length > 0 && list.every((r) => r.checked);
    list.forEach((r) => { r.checked = !allOn; });
    renderTable();
  });

  simTbody.addEventListener('click', (e) => {
    const chk = e.target.closest('[data-chk-id]');
    if (chk) {
      settleNow();
      const row = state.rows.find((r) => r.id === Number(chk.dataset.chkId));
      if (row) { row.checked = !row.checked; renderTable(); }
      return;
    }

    const op = e.target.closest('[data-op]');
    if (op) {
      settleNow();
      const id = Number(op.dataset.id);
      const row = state.rows.find((r) => r.id === id);
      if (!row) return;
      if (op.dataset.op === 'edit') showToast(`正在编辑：${row.device}（${row.iccid}）`);
      else if (op.dataset.op === 'view') showToast(`${row.device} · ${row.carrier} · 已用 ${row.used}/${row.quota} MB`);
      else if (op.dataset.op === 'del') {
        state.rows = state.rows.filter((r) => r.id !== id);
        renderTable();
        showToast(`已移除 ${row.device}（点击「重置」可恢复）`);
      }
    }
  });

  fltForm.addEventListener('submit', (e) => {
    e.preventDefault();
    settleNow();
    state.filters.iccid = document.getElementById('fIccid').value.trim();
    state.filters.device = document.getElementById('fDevName').value.trim();
    state.filters.code = document.getElementById('fDevCode').value.trim();
    renderTable();
  });

  btnFltReset.addEventListener('click', () => {
    settleNow();
    fltForm.reset();
    state.filters = { iccid: '', device: '', code: '' };
    state.rows = INITIAL_ROWS.map((r) => ({ ...r }));
    renderTable();
    showToast('已重置列表与筛选条件');
  });

  btnFltExp.addEventListener('click', () => {
    showToast('已收纳次要筛选项以保持高屏效');
  });

  document.querySelectorAll('[data-toast]').forEach((b) => {
    b.addEventListener('click', () => showToast(b.dataset.toast));
  });

  document.getElementById('pgNums').addEventListener('click', (e) => {
    const b = e.target.closest('[data-pg]');
    if (!b) return;
    settleNow();
    const v = b.dataset.pg;
    if (v === 'prev') state.page = Math.max(1, state.page - 1);
    else if (v === 'next') state.page = Math.min(11, state.page + 1);
    else state.page = Number(v);
    document.querySelectorAll('.pg-btn').forEach((x) => {
      x.classList.toggle('is-on', Number(x.dataset.pg) === state.page);
    });
  });

  // ==================== Utility Controls (Replay R / Theme T) ====================
  function replayAnimations() {
    hideTip();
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
    if (tag === 'INPUT') {
      if (e.key === 'Escape') document.activeElement.blur();
      return;
    }
    const k = e.key.toLowerCase();
    if (k === 'r') replayAnimations();
    else if (k === 't') toggleTheme();
    else if (k === 'escape') hideTip();
  });

  // ==================== Init ====================
  syncVariantsUI();
  renderTable();
  scheduleSettle();
})();
