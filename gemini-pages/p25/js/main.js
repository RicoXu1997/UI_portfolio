/* ============================================================
   p25 — 优化交互（新增商品 SKU 向导 · 渔资采购系统商户平台）
   Pure Vanilla ES6 JavaScript · Live Cartesian SKU Generator
   ============================================================ */

(() => {
  'use strict';

  const EXTRA_COLORS = ['绿色', '金色', '银灰', '深蓝'];
  const EXTRA_SIZES = ['中尺寸', '特大号', '标准款'];

  const state = {
    step: 2, // Default Step 2: 商品详情 (matches p25.jpg!)
    focusMode: null, // 'steps' | 'sku' | null
    showColorImg: true,
    colorAttr: '颜色',
    colors: [
      { id: 'c1', name: '白色', hasImg: true },
      { id: 'c2', name: '红色', hasImg: false },
      { id: 'c3', name: '蓝色', hasImg: false }
    ],
    sizeAttr: '尺寸',
    sizes: [
      { id: 's1', name: '大尺寸' },
      { id: 's2', name: '小尺寸' }
    ],
    draftSize: '',
    skuData: {}, // key: `${cId}_${sId}` -> { price, stock, code }
    origin: '',
    shelfLife: '0',
    storage: '常温保存',
    // Step 1
    prodTitle: '水产多维鱼虾蟹蛙海参电解多维 500g/包',
    prodCat: '饲料动保 / 营养添加剂',
    // Step 3
    shipType: 'uniform',
    shipFee: '10.00',
    publishMode: 'auto',
    allowReturn7: true
  };

  const root = document.documentElement;
  const slide = document.getElementById('slide');
  const adminScreen = document.getElementById('adminScreen');
  const admBody = document.getElementById('admBody');
  const stepBody = document.getElementById('stepBody');
  const wzFill = document.getElementById('wzFill');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnSave = document.getElementById('btnSave');
  const btnSideToggle = document.getElementById('btnSideToggle');
  const admToast = document.getElementById('admToast');

  const beforeSheet = document.getElementById('beforeSheet');
  const wfModal = document.getElementById('wfModal');
  const wfmBg = document.getElementById('wfmBg');
  const wfmClose = document.getElementById('wfmClose');
  const wfmBody = document.getElementById('wfmBody');

  const btnReplay = document.getElementById('btnReplay');
  const btnTheme = document.getElementById('btnTheme');
  const hoverTip = document.getElementById('hoverTip');

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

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

  // ==================== Stepper Sync ====================
  function syncWizardBar() {
    const s = state.step;
    wzFill.style.width = s === 1 ? '0%' : s === 2 ? '30%' : '60%';
    document.querySelectorAll('.wz-step').forEach((btn) => {
      const n = Number(btn.dataset.step);
      btn.classList.toggle('is-done', n < s);
      btn.classList.toggle('is-cur', n === s);
      btn.querySelector('.wz-dot').textContent = n < s ? '✓' : String(n);
    });
    btnPrev.disabled = s === 1;
    btnNext.textContent = s === 3 ? '提交审核' : '下一步';
  }

  // ==================== Render Step Views ====================
  function getSkuCell(key) {
    if (!state.skuData[key]) state.skuData[key] = { price: '0', stock: '0', code: '' };
    return state.skuData[key];
  }

  function renderMatrixRows() {
    const validColors = state.colors.filter((c) => c.name.trim());
    const validSizes = state.sizes.filter((s) => s.name.trim());
    if (!validColors.length || !validSizes.length) {
      return `<tr><td colspan="5" style="text-align:center;color:#9aa3b0;padding:14px;">请至少保留一个${esc(state.colorAttr)}与${esc(state.sizeAttr)}规格值</td></tr>`;
    }
    let out = '';
    validColors.forEach((c) => {
      validSizes.forEach((sz, si) => {
        const key = `${c.id}_${sz.id}`;
        const cell = getSkuCell(key);
        out += `
          <tr>
            ${si === 0 ? `<td rowspan="${validSizes.length}">${esc(c.name)}</td>` : ''}
            <td>${esc(sz.name)}</td>
            <td><input class="sm-in" type="number" min="0" value="${esc(cell.price)}" data-sku-key="${key}" data-sku-field="price" aria-label="销售价格" /></td>
            <td><input class="sm-in" type="number" min="0" value="${esc(cell.stock)}" data-sku-key="${key}" data-sku-field="stock" aria-label="商品库存" /></td>
            <td><input class="sm-in" type="text" value="${esc(cell.code)}" placeholder="" data-sku-key="${key}" data-sku-field="code" aria-label="商品编码" /></td>
          </tr>
        `;
      });
    });
    return out;
  }

  function renderStep() {
    syncWizardBar();

    if (state.step === 1) {
      stepBody.innerHTML = `
        <div class="card-box">
          <div class="cb-head"><span class="cb-title"><i></i>基础信息</span></div>
          <div class="param-field">
            <label class="pl">商品分类 <em style="color:#e5544d;font-style:normal;">*</em></label>
            <select class="param-in" id="s1Cat">
              <option ${state.prodCat === '饲料动保 / 营养添加剂' ? 'selected' : ''}>饲料动保 / 营养添加剂</option>
              <option ${state.prodCat === '养殖器械 / 智能增氧设备' ? 'selected' : ''}>养殖器械 / 智能增氧设备</option>
              <option ${state.prodCat === '生鲜水产 / 优质苗种' ? 'selected' : ''}>生鲜水产 / 优质苗种</option>
            </select>
          </div>
          <div class="param-field">
            <label class="pl">商品标题 <em style="color:#e5544d;font-style:normal;">*</em></label>
            <input class="param-in" id="s1Title" type="text" value="${esc(state.prodTitle)}" />
          </div>
          <div class="param-field">
            <label class="pl">商品主图（1:1，最多 5 张）</label>
            <div style="display:flex;gap:8px;margin-top:2px;">
              <div style="width:52px;height:52px;border-radius:4px;overflow:hidden;border:1px solid #dce3ed;">
                <svg viewBox="0 0 28 28" style="width:100%;height:100%;"><use href="#sku-swatch-fish"/></svg>
              </div>
              <button type="button" class="val-add-btn" style="width:52px;height:52px;font-size:18px;" data-toast="已模拟添加主图示例">+</button>
            </div>
          </div>
        </div>
      `;
      document.getElementById('s1Cat').addEventListener('change', (e) => { state.prodCat = e.target.value; });
      document.getElementById('s1Title').addEventListener('input', (e) => { state.prodTitle = e.target.value; });
      return;
    }

    if (state.step === 3) {
      stepBody.innerHTML = `
        <div class="card-box">
          <div class="cb-head"><span class="cb-title"><i></i>物流与运费</span></div>
          <div class="param-field">
            <label class="pl">快递运费</label>
            <div class="radio-row">
              <label><input type="radio" name="st3" ${state.shipType === 'uniform' ? 'checked' : ''} data-s3-ship="uniform" />统一邮费 ¥${esc(state.shipFee)}</label>
              <label><input type="radio" name="st3" ${state.shipType === 'free' ? 'checked' : ''} data-s3-ship="free" />全场包邮</label>
              <label><input type="radio" name="st3" ${state.shipType === 'tpl' ? 'checked' : ''} data-s3-ship="tpl" />按运费模板计算</label>
            </div>
          </div>
        </div>
        <div class="card-box">
          <div class="cb-head"><span class="cb-title"><i></i>上架与售后承诺</span></div>
          <div class="param-field">
            <label class="pl">上架方式</label>
            <div class="radio-row">
              <label><input type="radio" name="pm3" ${state.publishMode === 'auto' ? 'checked' : ''} data-s3-pub="auto" />审核通过后自动上架</label>
              <label><input type="radio" name="pm3" ${state.publishMode === 'manual' ? 'checked' : ''} data-s3-pub="manual" />暂存仓库手动上架</label>
            </div>
          </div>
          <div class="param-field">
            <label class="sg-chk"><input type="checkbox" ${state.allowReturn7 ? 'checked' : ''} id="s3Ret7" />支持 7 天无理由退换货（生鲜鲜活类除外）</label>
          </div>
        </div>
      `;
      stepBody.querySelectorAll('[data-s3-ship]').forEach((r) => {
        r.addEventListener('change', () => { state.shipType = r.dataset.s3Ship; });
      });
      stepBody.querySelectorAll('[data-s3-pub]').forEach((r) => {
        r.addEventListener('change', () => { state.publishMode = r.dataset.s3Pub; });
      });
      document.getElementById('s3Ret7').addEventListener('change', (e) => { state.allowReturn7 = e.target.checked; });
      return;
    }

    // Default Step 2: 商品详情 (matches p25.jpg!)
    const colorChips = state.colors
      .map((c, idx) => {
        const thumbBtn = state.showColorImg
          ? `<button type="button" class="val-thumb ${c.hasImg ? '' : 'is-empty'}" data-toggle-img="${c.id}" data-tip="${c.hasImg ? '点击移除示例配图' : '点击为该属性绑定配图'}" aria-label="切换规格配图">
               <svg viewBox="${c.hasImg ? '0 0 28 28' : '0 0 18 18'}"><use href="${c.hasImg ? '#sku-swatch-fish' : '#ic-pic-empty'}"/></svg>
             </button>`
          : '';
        const addAfter =
          idx === state.colors.length - 1
            ? `<button type="button" class="val-add-btn" id="btnAddColor" data-tip="新增颜色属性并自动更新下方表格">+</button>`
            : '';
        return `
          <div class="val-chip">
            ${thumbBtn}
            <input class="val-in" type="text" value="${esc(c.name)}" data-color-id="${c.id}" aria-label="颜色规格名" />
            <button type="button" class="val-del" data-del-color="${c.id}" data-tip="删除该属性值" aria-label="删除"><svg viewBox="0 0 14 14"><use href="#ic-trash"/></svg></button>
            ${addAfter}
          </div>
        `;
      })
      .join('');

    const sizeChips = state.sizes
      .map(
        (s) => `
        <div class="val-chip">
          <input class="val-in" type="text" value="${esc(s.name)}" data-size-id="${s.id}" aria-label="尺寸规格名" />
          <button type="button" class="val-del" data-del-size="${s.id}" data-tip="删除该尺寸" aria-label="删除"><svg viewBox="0 0 14 14"><use href="#ic-trash"/></svg></button>
        </div>
      `
      )
      .join('');

    stepBody.innerHTML = `
      <div class="card-box zone-sku">
        <div class="cb-head">
          <span class="cb-title"><i></i>规格详情</span>
          <button type="button" class="add-spec-btn" id="btnAddSpecGroup" data-tip="快速新增一个颜色属性体验联动">⊕ 新增规格</button>
        </div>

        <div class="sub-lbl">规格属性<em>*</em></div>

        <!-- Group 1: 颜色 (with inline image linkage!) -->
        <div class="spec-group">
          <div class="sg-head">
            <select class="sg-select" id="selColorAttr" aria-label="规格名称">
              <option ${state.colorAttr === '颜色' ? 'selected' : ''}>颜色</option>
              <option ${state.colorAttr === '口味' ? 'selected' : ''}>口味</option>
              <option ${state.colorAttr === '包装' ? 'selected' : ''}>包装</option>
            </select>
            <label class="sg-chk" data-tip="勾选可为每个属性值同行绑定配图">
              <input type="checkbox" id="chkColorImg" ${state.showColorImg ? 'checked' : ''} />
              <span>添加规格图片</span>
            </label>
            <button type="button" class="sg-del" id="btnResetSpec" data-tip="恢复默认颜色与尺寸">
              <svg viewBox="0 0 14 14"><use href="#ic-trash"/></svg><span>删除</span>
            </button>
          </div>
          <div class="sg-vals">${colorChips}</div>
        </div>

        <!-- Group 2: 自定义 / 尺寸 -->
        <div class="spec-group">
          <div class="sg-head">
            <select class="sg-select" aria-label="自定义规格类型">
              <option selected>自定义</option>
              <option>重量</option>
              <option>容量</option>
            </select>
            <input class="sg-name-in" id="inSizeAttr" type="text" value="${esc(state.sizeAttr)}" aria-label="自定义规格名" />
            <button type="button" class="sg-del" data-toast="请至少保留一组二级规格">
              <svg viewBox="0 0 14 14"><use href="#ic-trash"/></svg><span>删除</span>
            </button>
          </div>
          <div class="sg-vals">
            ${sizeChips}
            <div class="val-chip">
              <input class="val-in" id="inDraftSize" type="text" placeholder="请输入" value="${esc(state.draftSize)}" aria-label="新增尺寸输入" />
              <button type="button" class="val-del" id="btnClearDraft" aria-label="清空"><svg viewBox="0 0 14 14"><use href="#ic-trash"/></svg></button>
              <button type="button" class="val-add-btn" id="btnAddSize" data-tip="添加新尺寸并自动生成对应 SKU 行">+</button>
            </div>
          </div>
        </div>

        <div class="sub-lbl">销售规格<em>*</em></div>

        <table class="sku-matrix" aria-label="销售规格自动组合表">
          <thead>
            <tr>
              <th style="width:15%;">${esc(state.colorAttr)}</th>
              <th style="width:16%;">${esc(state.sizeAttr)}</th>
              <th style="width:23%;">销售价格(元)<em>*</em></th>
              <th style="width:23%;">商品库存<em>*</em></th>
              <th style="width:23%;">商品编码</th>
            </tr>
          </thead>
          <tbody id="skuMatrixBody">${renderMatrixRows()}</tbody>
        </table>
      </div>

      <div class="card-box">
        <div class="cb-head"><span class="cb-title"><i></i>商品参数</span></div>
        <div class="param-field">
          <label class="pl">产地</label>
          <select class="param-in" id="selOrigin" aria-label="产地">
            <option value="" ${!state.origin ? 'selected' : ''}>请选择产地</option>
            <option value="山东济南" ${state.origin === '山东济南' ? 'selected' : ''}>山东济南</option>
            <option value="山东日照" ${state.origin === '山东日照' ? 'selected' : ''}>山东日照</option>
            <option value="江苏连云港" ${state.origin === '江苏连云港' ? 'selected' : ''}>江苏连云港</option>
            <option value="广东湛江" ${state.origin === '广东湛江' ? 'selected' : ''}>广东湛江</option>
          </select>
        </div>
        <div class="param-field">
          <label class="pl">保质期(天)</label>
          <input class="param-in" id="inShelf" type="number" min="0" value="${esc(state.shelfLife)}" />
        </div>
        <div class="param-field">
          <label class="pl">贮存条件</label>
          <div class="radio-row">
            ${['常温保存', '低温保鲜', '冷冻保存']
              .map((opt) => `<label><input type="radio" name="storageOpt" value="${opt}" ${state.storage === opt ? 'checked' : ''} />${opt}</label>`)
              .join('')}
          </div>
        </div>
      </div>
    `;

    // Bind Step 2 live events
    document.getElementById('chkColorImg').addEventListener('change', (e) => {
      settleNow();
      state.showColorImg = e.target.checked;
      renderStep();
    });

    document.getElementById('selColorAttr').addEventListener('change', (e) => {
      settleNow();
      state.colorAttr = e.target.value;
      renderStep();
    });

    document.getElementById('inSizeAttr').addEventListener('input', (e) => {
      settleNow();
      state.sizeAttr = e.target.value || '尺寸';
      const th = stepBody.querySelector('.sku-matrix th:nth-child(2)');
      if (th) th.textContent = state.sizeAttr;
    });

    const addNewColor = () => {
      settleNow();
      if (state.colors.length >= 6) { showToast('演示最多支持 6 个颜色属性'); return; }
      const nextName = EXTRA_COLORS.find((n) => !state.colors.some((c) => c.name === n)) || `配色${state.colors.length + 1}`;
      state.colors.push({ id: `c${Date.now()}`, name: nextName, hasImg: false });
      renderStep();
      showToast(`已新增「${nextName}」，SKU 表格已自动同步`);
    };

    const btnAC = document.getElementById('btnAddColor');
    if (btnAC) btnAC.addEventListener('click', addNewColor);
    document.getElementById('btnAddSpecGroup').addEventListener('click', addNewColor);

    document.getElementById('btnResetSpec').addEventListener('click', () => {
      settleNow();
      state.colors = [
        { id: 'c1', name: '白色', hasImg: true },
        { id: 'c2', name: '红色', hasImg: false },
        { id: 'c3', name: '蓝色', hasImg: false }
      ];
      state.sizes = [
        { id: 's1', name: '大尺寸' },
        { id: 's2', name: '小尺寸' }
      ];
      renderStep();
      showToast('已恢复默认规格组合');
    });

    const inDraft = document.getElementById('inDraftSize');
    inDraft.addEventListener('input', (e) => { state.draftSize = e.target.value; });
    const commitSize = () => {
      settleNow();
      if (state.sizes.length >= 4) { showToast('演示最多支持 4 个尺寸属性'); return; }
      const name = state.draftSize.trim() || EXTRA_SIZES.find((n) => !state.sizes.some((s) => s.name === n)) || `规格${state.sizes.length + 1}`;
      state.sizes.push({ id: `s${Date.now()}`, name });
      state.draftSize = '';
      renderStep();
      showToast(`已添加「${name}」，SKU 表格已自动更新`);
    };
    document.getElementById('btnAddSize').addEventListener('click', commitSize);
    inDraft.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); commitSize(); } });
    document.getElementById('btnClearDraft').addEventListener('click', () => { state.draftSize = ''; inDraft.value = ''; });

    stepBody.querySelectorAll('[data-color-id]').forEach((inp) => {
      inp.addEventListener('input', () => {
        settleNow();
        const item = state.colors.find((c) => c.id === inp.dataset.colorId);
        if (item) {
          item.name = inp.value;
          document.getElementById('skuMatrixBody').innerHTML = renderMatrixRows();
        }
      });
    });

    stepBody.querySelectorAll('[data-size-id]').forEach((inp) => {
      inp.addEventListener('input', () => {
        settleNow();
        const item = state.sizes.find((s) => s.id === inp.dataset.sizeId);
        if (item) {
          item.name = inp.value;
          document.getElementById('skuMatrixBody').innerHTML = renderMatrixRows();
        }
      });
    });

    document.getElementById('selOrigin').addEventListener('change', (e) => { state.origin = e.target.value; });
    document.getElementById('inShelf').addEventListener('input', (e) => { state.shelfLife = e.target.value; });
    stepBody.querySelectorAll('input[name="storageOpt"]').forEach((r) => {
      r.addEventListener('change', () => { state.storage = r.value; });
    });
  }

  // Delegated Step 2 clicks & SKU inputs
  stepBody.addEventListener('click', (e) => {
    const imgBtn = e.target.closest('[data-toggle-img]');
    if (imgBtn) {
      settleNow();
      const c = state.colors.find((x) => x.id === imgBtn.dataset.toggleImg);
      if (c) { c.hasImg = !c.hasImg; renderStep(); }
      return;
    }
    const delC = e.target.closest('[data-del-color]');
    if (delC) {
      settleNow();
      if (state.colors.length <= 1) { showToast('至少保留 1 个颜色属性'); return; }
      state.colors = state.colors.filter((x) => x.id !== delC.dataset.delColor);
      renderStep();
      return;
    }
    const delS = e.target.closest('[data-del-size]');
    if (delS) {
      settleNow();
      if (state.sizes.length <= 1) { showToast('至少保留 1 个尺寸属性'); return; }
      state.sizes = state.sizes.filter((x) => x.id !== delS.dataset.delSize);
      renderStep();
      return;
    }
    const tBtn = e.target.closest('[data-toast]');
    if (tBtn) showToast(tBtn.dataset.toast);
  });

  stepBody.addEventListener('input', (e) => {
    const sm = e.target.closest('[data-sku-key]');
    if (!sm) return;
    const cell = getSkuCell(sm.dataset.skuKey);
    cell[sm.dataset.skuField] = sm.value;
  });

  // ==================== Wizard & Sidebar Controls ====================
  document.querySelectorAll('.wz-step').forEach((b) => {
    b.addEventListener('click', () => {
      settleNow();
      state.step = Number(b.dataset.step);
      renderStep();
    });
  });

  btnPrev.addEventListener('click', () => {
    settleNow();
    if (state.step > 1) { state.step -= 1; renderStep(); }
  });

  btnNext.addEventListener('click', () => {
    settleNow();
    if (state.step < 3) { state.step += 1; renderStep(); }
    else showToast('商品信息已提交审核（演示）');
  });

  btnSave.addEventListener('click', () => {
    settleNow();
    const count = state.colors.filter((c) => c.name.trim()).length * state.sizes.filter((s) => s.name.trim()).length;
    showToast(`已保存至草稿箱（共 ${count} 条 SKU 组合）`);
  });

  btnSideToggle.addEventListener('click', () => {
    settleNow();
    admBody.classList.toggle('is-collapsed');
  });

  // ==================== Story Focus Modes & BEFORE Lightbox ====================
  function setFocusMode(mode) {
    settleNow();
    state.focusMode = state.focusMode === mode ? null : mode;
    if (state.focusMode === 'sku' && state.step !== 2) {
      state.step = 2;
      renderStep();
    }
    adminScreen.classList.toggle('focus-steps', state.focusMode === 'steps');
    adminScreen.classList.toggle('focus-sku', state.focusMode === 'sku');
    document.querySelectorAll('.story-btn').forEach((b) => {
      const on = b.dataset.focus === state.focusMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  document.querySelectorAll('[data-focus]').forEach((b) => {
    b.addEventListener('click', () => setFocusMode(b.dataset.focus));
  });

  function openWfModal() {
    settleNow();
    hideTip();
    wfmBody.innerHTML = '';
    const clone = beforeSheet.cloneNode(true);
    clone.removeAttribute('id');
    clone.removeAttribute('data-tip');
    clone.removeAttribute('tabindex');
    wfmBody.appendChild(clone);
    wfModal.hidden = false;
  }
  function closeWfModal() { wfModal.hidden = true; }

  beforeSheet.addEventListener('click', openWfModal);
  beforeSheet.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openWfModal(); }
  });
  wfmBg.addEventListener('click', closeWfModal);
  wfmClose.addEventListener('click', closeWfModal);

  // ==================== Utility Controls (Replay R / Theme T) ====================
  function replayAnimations() {
    hideTip();
    closeWfModal();
    state.focusMode = null;
    adminScreen.classList.remove('focus-steps', 'focus-sku');
    document.querySelectorAll('.story-btn').forEach((b) => {
      b.classList.remove('is-active');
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
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
      if (e.key === 'Escape') document.activeElement.blur();
      return;
    }
    const k = e.key.toLowerCase();
    if (k === 'r') replayAnimations();
    else if (k === 't') toggleTheme();
    else if (k === 'escape') {
      closeWfModal();
      if (state.focusMode) setFocusMode(state.focusMode);
      hideTip();
    }
  });

  // ==================== Init ====================
  renderStep();
  scheduleSettle();
})();
