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
    uiText: 'deepai_ui_text_preset',
  };

  const THEMES = [
    { id: 'ibm-1990', label: 'IBM 1990 (سبز CRT)', swatch: '#33ff66', defaultCrt: 'authentic', defaultFont: 'ibm-terminal', defaultText: 'ibm-1990' },
    { id: 'ibm-amber', label: 'IBM 3179 (کهربایی)', swatch: '#ffb000', defaultCrt: 'authentic', defaultFont: 'ibm-terminal', defaultText: 'ibm-1990' },
    { id: 'ibm-blue-dos', label: 'IBM DOS (آبی ۱۹۹۰)', swatch: '#0055ff', defaultCrt: 'subtle', defaultFont: 'ibm-terminal', defaultText: 'ibm-1990' },
    { id: 'cyberpunk', label: 'نئون سایبرپانک', swatch: '#ff2a85', defaultCrt: 'off', defaultFont: 'vazirmatn', defaultText: 'default' },
    { id: 'nord-slate', label: 'نوردیک آرام', swatch: '#88c0d0', defaultCrt: 'off', defaultFont: 'vazirmatn', defaultText: 'persian-pro' },
    { id: 'default', label: 'پیش‌فرض DeepAI', swatch: '#6366f1', defaultCrt: 'off', defaultFont: 'vazirmatn', defaultText: 'default' },
  ];

  const FONTS = [
    { id: 'vazirmatn', label: 'وزیرمتن استاندارد' },
    { id: 'ibm-terminal', label: 'فونت ترمینال ۱۹۹۰' },
    { id: 'persian-compact', label: 'فشرده و کد محور' },
    { id: 'persian-relaxed', label: 'درشت و خوانا' },
  ];

  const CRT_MODES = [
    { id: 'off', label: 'خاموش' },
    { id: 'subtle', label: 'ملایم' },
    { id: 'authentic', label: 'اصیل ۱۹۹۰' },
  ];

  const UI_TEXT_PRESETS = [
    {
      id: 'default',
      label: 'اصلی برنامه',
      hero: null,
      placeholder: null,
    },
    {
      id: 'ibm-1990',
      label: 'ترمینال DOS 1990',
      hero: 'C:\\DEEPAI> READY FOR INPUT_',
      placeholder: 'C:\\DEEPAI> دستور یا کد خود را وارد کنید...',
    },
    {
      id: 'persian-pro',
      label: 'فارسی صمیمی',
      hero: 'امروز چه چیزی با هم بسازیم؟',
      placeholder: 'ایده، سوال یا کد خودت رو اینجا بنویس...',
    },
    {
      id: 'minimal-clean',
      label: 'مینیمال سریع',
      hero: 'آماده شروع...',
      placeholder: 'پیام بنویسید...',
    },
  ];

  // Default to IBM 1990 Terminal on first load if not yet set, or read saved
  let currentTheme = localStorage.getItem(KEYS.theme) || 'ibm-1990';
  let currentFont = localStorage.getItem(KEYS.font) || 'ibm-terminal';
  let currentCrt = localStorage.getItem(KEYS.crt) || 'authentic';
  let currentUiText = localStorage.getItem(KEYS.uiText) || 'ibm-1990';

  function applyAttributes() {
    const html = document.documentElement;
    html.setAttribute('data-deepai-theme', currentTheme);
    html.setAttribute('data-deepai-font', currentFont);
    html.setAttribute('data-deepai-crt', currentCrt);
    html.setAttribute('data-deepai-uitext', currentUiText);
    applyUiTextPreset();
    updateBannerText();
  }

  function applyUiTextPreset() {
    const preset = UI_TEXT_PRESETS.find((p) => p.id === currentUiText);
    if (!preset) return;

    // Update hero title if present
    const headings = document.querySelectorAll('h1');
    for (let i = 0; i < headings.length; i++) {
      const h = headings[i];
      if (!h.dataset.deepaiOrigText) {
        const txt = (h.textContent || '').trim();
        if (txt.includes('What should we') || txt.includes('Choose a project') || txt.includes('Add a project')) {
          h.dataset.deepaiOrigText = txt;
        }
      }
      if (h.dataset.deepaiOrigText) {
        h.textContent = preset.hero || h.dataset.deepaiOrigText;
      }
    }

    // Update main composer textarea placeholder
    const textareas = document.querySelectorAll('textarea');
    for (let i = 0; i < textareas.length; i++) {
      const ta = textareas[i];
      if (!ta.dataset.deepaiOrigPlaceholder && ta.getAttribute('placeholder')) {
        ta.dataset.deepaiOrigPlaceholder = ta.getAttribute('placeholder');
      }
      if (ta.dataset.deepaiOrigPlaceholder) {
        ta.setAttribute('placeholder', preset.placeholder || ta.dataset.deepaiOrigPlaceholder);
      }
    }
  }

  function ensureCrtElements() {
    if (!document.body) return;

    if (!document.getElementById('deepai-ibm-terminal-banner')) {
      const banner = document.createElement('div');
      banner.id = 'deepai-ibm-terminal-banner';
      banner.innerHTML =
        '<span>IBM PERSONAL SYSTEM/2 // MODEL 80 TERMINAL [1990]</span>' +
        '<span id="deepai-ibm-clock">P39 PHOSPHOR CRT :: READY</span>';
      document.body.prepend(banner);
    }

    if (!document.getElementById('deepai-crt-overlay')) {
      const overlay = document.createElement('div');
      overlay.id = 'deepai-crt-overlay';
      document.body.appendChild(overlay);
    }

    if (!document.getElementById('deepai-crt-canvas')) {
      const canvas = document.createElement('canvas');
      canvas.id = 'deepai-crt-canvas';
      document.body.appendChild(canvas);
      startCrtShaderLoop(canvas);
    }
  }

  function updateBannerText() {
    const clockEl = document.getElementById('deepai-ibm-clock');
    if (!clockEl) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    clockEl.textContent = `P39 CRT // ${hh}:${mm} // CTRL+SHIFT+T: THEMES`;
  }

  // Lightweight 1990s CRT Phosphor Sweep + Micro Grain Shader
  let crtAnimTimer = null;
  function startCrtShaderLoop(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let sweepY = 0;
    let lastTick = 0;

    function resize() {
      // Render at lower internal resolution for authentic soft phosphor bloom & ultra-low CPU
      canvas.width = 320;
      canvas.height = 180;
    }
    resize();

    function frame(ts) {
      crtAnimTimer = requestAnimationFrame(frame);
      if (currentCrt === 'off' || document.visibilityState !== 'visible') return;
      if (ts - lastTick < 50) return; // ~20fps for authentic CRT sweep with minimal CPU
      lastTick = ts;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Determine phosphor tint based on active theme
      let beamColor = '51, 255, 102';
      if (currentTheme === 'ibm-amber') beamColor = '255, 176, 0';
      else if (currentTheme === 'ibm-blue-dos') beamColor = '85, 255, 255';
      else if (currentTheme === 'cyberpunk') beamColor = '0, 240, 255';

      // Rolling CRT vertical refresh bar
      sweepY = (sweepY + 2.2) % (h + 40);
      const grad = ctx.createLinearGradient(0, sweepY - 36, 0, sweepY);
      grad.addColorStop(0, `rgba(${beamColor}, 0)`);
      grad.addColorStop(0.75, `rgba(${beamColor}, 0.08)`);
      grad.addColorStop(1, `rgba(${beamColor}, 0.18)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, sweepY - 36, w, 36);

      // Subtle CRT phosphor static specks
      if (currentCrt === 'authentic') {
        ctx.fillStyle = `rgba(${beamColor}, 0.14)`;
        for (let i = 0; i < 18; i++) {
          const x = Math.random() * w;
          const y = Math.random() * h;
          ctx.fillRect(x, y, 1.5, 1);
        }
      }
    }

    crtAnimTimer = requestAnimationFrame(frame);
  }

  // Build Theme & Text Studio UI
  let triggerBtn = null;
  let panelEl = null;

  function createThemeUI() {
    if (!document.body || triggerBtn) return;

    triggerBtn = document.createElement('div');
    triggerBtn.id = 'deepai-theme-trigger';
    triggerBtn.title = 'تغییر تم، شیدر CRT و نوع متن (Ctrl+Shift+T)';
    triggerBtn.innerHTML = '<span>🎨</span><span id="deepai-theme-trigger-label">تم و متن</span>';
    triggerBtn.addEventListener('click', togglePanel);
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

    const textButtons = UI_TEXT_PRESETS.map(
      (p) => `
      <button class="option-btn ${currentUiText === p.id ? 'active' : ''}" data-action="uitext" data-id="${p.id}">
        <span>${p.label}</span>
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

      <div class="section-title">نوع فونت و متن</div>
      <div class="option-grid">${fontButtons}</div>

      <div class="section-title">سبک متن رابط کاربری</div>
      <div class="option-grid">${textButtons}</div>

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
      labelEl.textContent = activeTheme.id === 'ibm-1990' ? 'IBM 1990' : activeTheme.label.split(' ')[0];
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
        currentUiText = themeObj.defaultText;
        localStorage.setItem(KEYS.uiText, currentUiText);
      }
    } else if (action === 'font') {
      currentFont = id;
      localStorage.setItem(KEYS.font, id);
    } else if (action === 'crt') {
      currentCrt = id;
      localStorage.setItem(KEYS.crt, id);
    } else if (action === 'uitext') {
      currentUiText = id;
      localStorage.setItem(KEYS.uiText, id);
    }

    applyAttributes();
    renderPanel();
  }

  function togglePanel(force) {
    if (!panelEl) return;
    const shouldOpen = typeof force === 'boolean' ? force : !panelEl.classList.contains('open');
    panelEl.classList.toggle('open', shouldOpen);
  }

  // Hotkey: Ctrl + Shift + T to open/close Theme Studio
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && (e.key === 'T' || e.key === 't')) {
      e.preventDefault();
      togglePanel();
    } else if (e.key === 'Escape' && panelEl && panelEl.classList.contains('open')) {
      togglePanel(false);
    }
  });

  // Re-apply UI text preset when React re-renders hero/composer
  const uiObserver = new MutationObserver(() => {
    applyUiTextPreset();
  });

  function boot() {
    applyAttributes();
    ensureCrtElements();
    createThemeUI();
    updateBannerText();
    setInterval(updateBannerText, 30000);

    if (document.body) {
      uiObserver.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
