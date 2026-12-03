/**
 * DeepAI Code Theme, Typography & 1990s IBM CRT Shader Engine
 */
(function initDeepAIThemes() {
  if (window.__DEEPAI_THEME_INITIALIZED__) return;
  window.__DEEPAI_THEME_INITIALIZED__ = true;

  const KEYS = {
    theme: 'deepai_theme_id',
    font: 'deepai_font_preset',
    crt: 'deepai_crt_mode',
    v2: 'deepai_theme_v2_default',
  };

  const THEMES = [
    { id: 'monochrome', label: 'سیاه و سفید (B&W)', swatch: '#ffffff', defaultCrt: 'off', defaultFont: 'vazirmatn' },
    { id: 'ibm-1990', label: 'IBM 1990 (سبز CRT)', swatch: '#33ff66', defaultCrt: 'authentic', defaultFont: 'ibm-terminal' },
    { id: 'ibm-amber', label: 'IBM 3179 (کهربایی)', swatch: '#ffb000', defaultCrt: 'authentic', defaultFont: 'ibm-terminal' },
    { id: 'ibm-blue-dos', label: 'IBM DOS (آبی ۱۹۹۰)', swatch: '#0055ff', defaultCrt: 'subtle', defaultFont: 'ibm-terminal' },
    { id: 'cyberpunk', label: 'نئون سایبرپانک', swatch: '#ff2a85', defaultCrt: 'off', defaultFont: 'vazirmatn' },
    { id: 'nord-slate', label: 'نوردیک آرام', swatch: '#88c0d0', defaultCrt: 'off', defaultFont: 'vazirmatn' },
    { id: 'default', label: 'پیش‌فرض DeepAI', swatch: '#6366f1', defaultCrt: 'off', defaultFont: 'vazirmatn' },
  ];

  const FONTS = [
    { id: 'vazirmatn', label: 'وزیرمتن استاندارد' },
    { id: 'vazirmatn-large', label: 'درشت و خوانا' },
    { id: 'persian-compact', label: 'فشرده و کد محور' },
    { id: 'ibm-terminal', label: 'کد ترمینال ۱۹۹۰' },
  ];

  const CRT_MODES = [
    { id: 'off', label: 'خاموش' },
    { id: 'subtle', label: 'ملایم' },
    { id: 'authentic', label: 'اصیل ۱۹۹۰' },
  ];

  // Switch default once to Monochrome B&W for clean readability
  if (!localStorage.getItem(KEYS.v2)) {
    localStorage.setItem(KEYS.theme, 'monochrome');
    localStorage.setItem(KEYS.font, 'vazirmatn');
    localStorage.setItem(KEYS.crt, 'off');
    localStorage.setItem(KEYS.v2, '1');
  }

  let currentTheme = localStorage.getItem(KEYS.theme) || 'monochrome';
  let currentFont = localStorage.getItem(KEYS.font) || 'vazirmatn';
  let currentCrt = localStorage.getItem(KEYS.crt) || 'off';

  function applyAttributes() {
    const html = document.documentElement;
    html.setAttribute('data-deepai-theme', currentTheme);
    html.setAttribute('data-deepai-font', currentFont);
    html.setAttribute('data-deepai-crt', currentCrt);
  }

  function ensureCrtElements() {
    if (!document.body) return;

    if (!document.getElementById('deepai-crt-overlay')) {
      const overlay = document.createElement('div');
      overlay.id = 'deepai-crt-overlay';
      document.body.appendChild(overlay);
    }

    if (!document.getElementById('deepai-crt-canvas')) {
      const canvas = document.createElement('canvas');
      canvas.id = 'deepai-crt-canvas';
      document.body.appendChild(canvas);
    }
    syncCrtShaderLoop();
  }

  // Lightweight 1990s CRT Phosphor Sweep + Micro Grain Shader (stops completely when CRT is off)
  let crtRafId = null;
  let crtSweepY = 0;
  let crtLastTick = 0;

  function syncCrtShaderLoop() {
    const canvas = document.getElementById('deepai-crt-canvas');
    if (!canvas) return;

    if (currentCrt === 'off') {
      if (crtRafId !== null) {
        cancelAnimationFrame(crtRafId);
        crtRafId = null;
      }
      return;
    }

    if (crtRafId !== null) return; // Already running
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 256;
    canvas.height = 144;

    function frame(ts) {
      if (currentCrt === 'off') {
        crtRafId = null;
        return;
      }
      crtRafId = requestAnimationFrame(frame);
      if (document.visibilityState !== 'visible') return;
      if (ts - crtLastTick < 66) return; // ~15fps ultra-lightweight sweep
      crtLastTick = ts;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      let beamColor = '255, 255, 255';
      if (currentTheme === 'ibm-1990') beamColor = '51, 255, 102';
      else if (currentTheme === 'ibm-amber') beamColor = '255, 176, 0';
      else if (currentTheme === 'ibm-blue-dos') beamColor = '85, 255, 255';
      else if (currentTheme === 'cyberpunk') beamColor = '0, 240, 255';

      crtSweepY = (crtSweepY + 1.8) % (h + 36);
      const grad = ctx.createLinearGradient(0, crtSweepY - 30, 0, crtSweepY);
      grad.addColorStop(0, `rgba(${beamColor}, 0)`);
      grad.addColorStop(0.75, `rgba(${beamColor}, 0.05)`);
      grad.addColorStop(1, `rgba(${beamColor}, 0.11)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, crtSweepY - 30, w, 30);

      if (currentCrt === 'authentic') {
        ctx.fillStyle = `rgba(${beamColor}, 0.10)`;
        for (let i = 0; i < 10; i++) {
          ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1);
        }
      }
    }

    crtRafId = requestAnimationFrame(frame);
  }

  let triggerBtn = null;
  let panelEl = null;

  function createThemeUI() {
    if (!document.body || triggerBtn) return;

    triggerBtn = document.createElement('div');
    triggerBtn.id = 'deepai-theme-trigger';
    triggerBtn.title = 'تغییر تم، شیدر CRT و نوع متن (Ctrl+Shift+T)';
    triggerBtn.innerHTML = '<span>🎨</span><span id="deepai-theme-trigger-label">سیاه و سفید</span>';
    triggerBtn.addEventListener('click', () => togglePanel());
    document.body.appendChild(triggerBtn);

    panelEl = document.createElement('div');
    panelEl.id = 'deepai-theme-panel';
    document.body.appendChild(panelEl);

    renderPanel();
  }

  function renderPanel() {
    if (!panelEl) return;

    const themeButtons = THEMES.map(
      (t) => `
      <button class="option-btn ${currentTheme === t.id ? 'active' : ''}" data-action="theme" data-id="${t.id}">
        <span class="swatch" style="background:${t.swatch}"></span>
        <span>${t.label}</span>
      </button>`
    ).join('');

    const fontButtons = FONTS.map(
      (f) => `
      <button class="option-btn ${currentFont === f.id ? 'active' : ''}" data-action="font" data-id="${f.id}">
        <span>${f.label}</span>
      </button>`
    ).join('');

    const crtButtons = CRT_MODES.map(
      (c) => `
      <button class="option-btn ${currentCrt === c.id ? 'active' : ''}" data-action="crt" data-id="${c.id}">
        <span>${c.label}</span>
      </button>`
    ).join('');

    panelEl.innerHTML = `
      <div class="panel-header">
        <span>🎨 استودیو تم، متن و CRT</span>
        <button class="panel-close" id="deepai-panel-close-btn">✕</button>
      </div>

      <div class="section-title">انتخاب تم ظاهری</div>
      <div class="option-grid">${themeButtons}</div>

      <div class="section-title">شیدر مانیتور CRT (دهه ۱۹۹۰)</div>
      <div class="crt-row">${crtButtons}</div>

      <div class="section-title">نوع فونت و اندازه متن</div>
      <div class="option-grid">${fontButtons}</div>

      <div class="panel-footer">کلید میانبر: Ctrl + Shift + T</div>
    `;

    const closeBtn = panelEl.querySelector('#deepai-panel-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => togglePanel(false));
    }

    const buttons = panelEl.querySelectorAll('button[data-action]');
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', handleOptionClick);
    }

    const activeTheme = THEMES.find((t) => t.id === currentTheme);
    const labelEl = document.getElementById('deepai-theme-trigger-label');
    if (labelEl && activeTheme) {
      labelEl.textContent = activeTheme.id === 'monochrome' ? 'سیاه و سفید' : activeTheme.label.split(' ')[0];
    }
  }

  function handleOptionClick(e) {
    const btn = e.currentTarget;
    const action = btn.getAttribute('data-action');
    const id = btn.getAttribute('data-id');

    if (action === 'theme') {
      currentTheme = id;
      localStorage.setItem(KEYS.theme, id);
      const themeObj = THEMES.find((t) => t.id === id);
      if (themeObj) {
        currentCrt = themeObj.defaultCrt;
        localStorage.setItem(KEYS.crt, currentCrt);
        currentFont = themeObj.defaultFont;
        localStorage.setItem(KEYS.font, currentFont);
      }
    } else if (action === 'font') {
      currentFont = id;
      localStorage.setItem(KEYS.font, id);
    } else if (action === 'crt') {
      currentCrt = id;
      localStorage.setItem(KEYS.crt, id);
    }

    applyAttributes();
    syncCrtShaderLoop();
    renderPanel();
  }

  function togglePanel(force) {
    if (!panelEl) return;
    const shouldOpen = typeof force === 'boolean' ? force : !panelEl.classList.contains('open');
    panelEl.classList.toggle('open', shouldOpen);
  }

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && (e.key === 'T' || e.key === 't')) {
      e.preventDefault();
      togglePanel();
    } else if (e.key === 'Escape' && panelEl && panelEl.classList.contains('open')) {
      togglePanel(false);
    }
  });

  function enhanceTerminalLayout() {
    // DeepAI Code uses contenteditable="true" (Lexical/ProseMirror) or textarea inside main
    const editors = document.querySelectorAll('main [contenteditable="true"], main textarea, [data-slot="composer"] [contenteditable="true"], [data-slot="composer"] textarea');
    for (let i = 0; i < editors.length; i++) {
      const ed = editors[i];
      if (!ed.classList.contains('deepai-terminal-editor')) {
        ed.classList.add('deepai-terminal-editor');
      }

      // Walk up to find the outer composer card that contains the toolbar/buttons
      let box = ed.closest('[data-slot="composer"]') || ed.closest('form');
      if (!box) {
        let cur = ed.parentElement;
        for (let depth = 0; depth < 6 && cur && cur.tagName !== 'MAIN'; depth++) {
          if (cur.querySelector('button') && cur.offsetHeight > 60) {
            box = cur;
            break;
          }
          cur = cur.parentElement;
        }
      }

      if (box) {
        if (!box.classList.contains('deepai-terminal-composer')) {
          box.classList.add('deepai-terminal-composer');
        }

        // Tag the editor's immediate scroll/line wrapper for the >_ prompt gutter
        const edWrap = ed.parentElement;
        if (edWrap && edWrap !== box && !edWrap.classList.contains('deepai-terminal-input-wrap')) {
          edWrap.classList.add('deepai-terminal-input-wrap');
        }

        // Tag the send/submit button (last button or purple/primary button in composer)
        const btns = box.querySelectorAll('button');
        if (btns.length > 0) {
          const lastBtn = btns[btns.length - 1];
          if (lastBtn && !lastBtn.classList.contains('deepai-terminal-send-btn')) {
            lastBtn.classList.add('deepai-terminal-send-btn');
          }
        }

        // Tag the connected sub-bar underneath (Local checkout / main)
        let sub = box.nextElementSibling;
        if (!sub && box.parentElement) {
          sub = box.parentElement.nextElementSibling;
        }
        if (sub && !sub.classList.contains('deepai-terminal-subbar')) {
          const txt = sub.textContent || '';
          if (txt.includes('Local') || txt.includes('checkout') || txt.includes('main') || txt.includes('Worktree')) {
            sub.classList.add('deepai-terminal-subbar');
          }
        }
      }
    }
  }

  function boot() {
    applyAttributes();
    ensureCrtElements();
    createThemeUI();
    enhanceTerminalLayout();
    setInterval(enhanceTerminalLayout, 3000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
