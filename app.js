/**
 * BROADCAST LIVE — Studio Visualizer (v5.0.0)
 * Minimalist 5-Engine Audio-Reactive System, Non-Black Palettes,
 * Title & Profile Card, QR Station with CTA/URL, & Bottom Spectrogram.
 * Author: Emanuele BDC (EmaF205)
 */

// Analytical Damped Spring Solver (emaf205-web-motion-ui)
class Spring {
  constructor({ stiffness = 220, damping = 15, mass = 1 } = {}) {
    this.stiffness = stiffness;
    this.damping = damping;
    this.mass = mass;
    this.current = 0;
    this.target = 0;
    this.velocity = 0;
    this.animating = false;
    this.rafId = null;
    this.onUpdate = null;
  }
  set(targetVal, startVal = null) {
    if (startVal !== null) this.current = startVal;
    this.target = targetVal;
    if (!this.animating) {
      this.animating = true;
      this._tick(performance.now());
    }
  }
  _tick(lastTime) {
    this.rafId = requestAnimationFrame((now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      const displacement = this.current - this.target;
      const springForce = -this.stiffness * displacement;
      const dampingForce = -this.damping * this.velocity;
      const acceleration = (springForce + dampingForce) / this.mass;
      this.velocity += acceleration * dt;
      this.current += this.velocity * dt;
      if (typeof this.onUpdate === 'function') this.onUpdate(this.current, this.velocity);
      const isSettled = Math.abs(displacement) < 0.001 && Math.abs(this.velocity) < 0.001;
      if (isSettled) {
        this.current = this.target;
        this.velocity = 0;
        this.animating = false;
        if (typeof this.onUpdate === 'function') this.onUpdate(this.current, 0);
      } else {
        this._tick(now);
      }
    });
  }
  stop() {
    this.animating = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('visual-canvas');
  const engine = new VisualEngine(canvas);
  window.engine = engine;

  // DOM Elements — HUD
  const hudContainer = document.getElementById('hud');
  const micPrompt = document.getElementById('mic-prompt');
  const statusToast = document.getElementById('status-toast');
  const statusToastText = document.getElementById('status-toast-text');
  const menuFab = document.getElementById('menu-fab');

  // DOM Elements — STATION 1: Title Card with Optional Profile Photo
  const textBanner = document.getElementById('text-banner');
  const textContent = document.getElementById('text-content');
  const textProfileBadge = document.getElementById('text-profile-badge');
  const profileImgElement = document.getElementById('profile-img-element');
  const toggleTextBanner = document.getElementById('toggle-text-banner');
  const groupTextBody = document.getElementById('group-text-body');
  const inputBannerText = document.getElementById('input-banner-text');
  const textSizeBtns = document.querySelectorAll('.text-size-chip-btn[data-text-size]');
  const toggleProfilePhoto = document.getElementById('toggle-profile-photo');
  const profileUploadRow = document.getElementById('profile-upload-row');
  const profileUrlRow = document.getElementById('profile-url-row');
  const inputProfileFile = document.getElementById('input-profile-file');
  const inputProfileUrl = document.getElementById('input-profile-url');
  const profilePreviewThumb = document.getElementById('profile-preview-thumb');

  // DOM Elements — STATION 2: QR & Media
  const mediaCard = document.getElementById('media-card');
  const mediaItemsContainer = document.getElementById('media-items-container');
  const mediaQrBlock = document.getElementById('media-qr-block');
  const mediaImgBlock = document.getElementById('media-img-block');
  const mediaCta = document.getElementById('media-cta');
  const mediaQrContainer = document.getElementById('media-qr-container');
  const mediaImgElement = document.getElementById('media-img-element');
  const mediaUrl = document.getElementById('media-url');
  const mediaResizeHandle = document.getElementById('media-resize-handle');
  const toggleMediaCard = document.getElementById('toggle-media-card');
  const groupMediaBody = document.getElementById('group-media-body');
  const toggleQrEnable = document.getElementById('toggle-qr-enable');
  const toggleImgEnable = document.getElementById('toggle-img-enable');
  const mediaSizeBtns = document.querySelectorAll('.size-chip-btn[data-media-size]');
  const mediaQrFields = document.getElementById('media-qr-fields');
  const mediaImgFields = document.getElementById('media-img-fields');
  const inputQrLink = document.getElementById('input-qr-link');
  const toggleQrCta = document.getElementById('toggle-qr-cta');
  const qrCtaInputRow = document.getElementById('qr-cta-input-row');
  const inputQrCta = document.getElementById('input-qr-cta');
  const toggleQrUrl = document.getElementById('toggle-qr-url');
  const qrUrlInputRow = document.getElementById('qr-url-input-row');
  const inputQrDisplayUrl = document.getElementById('input-qr-display-url');
  const inputImgFile = document.getElementById('input-img-file');
  const inputImgUrl = document.getElementById('input-img-url');
  const imgPreviewThumb = document.getElementById('img-preview-thumb');

  // DOM Elements — STATION 3: Geometric Digital Clock Widget
  const clockWidget = document.getElementById('clock-widget');
  const clockDigits = document.getElementById('clock-digits');
  const clockDateRow = document.getElementById('clock-date-row');
  const clockDateText = document.getElementById('clock-date-text');
  const clockTzTag = document.getElementById('clock-tz-tag');
  const toggleClockWidget = document.getElementById('toggle-clock-widget');
  const toggleClockSeconds = document.getElementById('toggle-clock-seconds');
  const toggleClockDate = document.getElementById('toggle-clock-date');
  const groupClockBody = document.getElementById('group-clock-body');

  // DOM Elements — STATION 4: Unified Vertical Card (Stack Mode)
  const unifiedCard = document.getElementById('unified-card');
  const toggleUnifiedStack = document.getElementById('toggle-unified-stack');
  const groupUnifiedBody = document.getElementById('group-unified-body');

  // DOM Elements — Bottom Spectrogram (1/3 Viewport Height)
  const bottomSpectrogram = document.getElementById('bottom-spectrogram');
  const spectrogramCanvas = document.getElementById('spectrogram-canvas');
  const toggleSpectrogram = document.getElementById('toggle-spectrogram');
  let spectroCtx = spectrogramCanvas ? spectrogramCanvas.getContext('2d') : null;

  // DOM Elements — Digital LED Marquee Ticker ("Farmacia" Style)
  const marqueeTicker = document.getElementById('marquee-ticker');
  const marqueeTextChunk1 = document.getElementById('marquee-text-chunk-1');
  const marqueeTextChunk2 = document.getElementById('marquee-text-chunk-2');
  const toggleMarquee = document.getElementById('toggle-marquee');
  const inputMarqueeText = document.getElementById('input-marquee-text');
  const marqueeColorBtns = document.querySelectorAll('.marquee-color-btn[data-color]');
  const marqueeSizeBtns = document.querySelectorAll('.marquee-size-btn[data-size]');
  const marqueeSpeedBtns = document.querySelectorAll('.marquee-speed-btn[data-speed]');
  const marqueePosBtns = document.querySelectorAll('.marquee-pos-btn[data-pos]');

  // DOM Elements — iOS Settings Drawer
  const settingsDrawer = document.getElementById('settings-drawer');
  const settingsCloseBtn = document.getElementById('settings-close-btn');

  // Master Actions & Active Counter
  const btnLoadDemo = document.getElementById('btn-load-demo');
  const btnClearAll = document.getElementById('btn-clear-all');
  const activeOverlaysCount = document.getElementById('active-overlays-count');

  // Scene & Atmosphere Elements
  const activeSceneName = document.getElementById('active-scene-name');
  const activeThemeName = document.getElementById('active-theme-name');
  const selectSceneDropdown = document.getElementById('select-scene-dropdown');
  const selectThemeDropdown = document.getElementById('select-theme-dropdown');
  const selectMarqueeSizeDropdown = document.getElementById('select-marquee-size-dropdown');
  const selectMarqueeColorDropdown = document.getElementById('select-marquee-color-dropdown');
  const sceneSelectBtns = document.querySelectorAll('.scene-select-btn[data-scene]');
  const themeChipBtns = document.querySelectorAll('.theme-chip-btn[data-theme]');
  const templateTabBtns = document.querySelectorAll('.template-tab-btn[data-filter]');
  const btnToggleAutorotate = document.getElementById('btn-toggle-autorotate');
  const sceneModeIndicator = document.getElementById('scene-mode-indicator');
  const autorotateBtnLabel = document.getElementById('autorotate-btn-label');
  const btnStyleMinimal = document.getElementById('btn-style-minimal');
  const btnStyleTurbo = document.getElementById('btn-style-turbo');

  // Studio Controls & PWA Elements
  const toggleAutohide = document.getElementById('toggle-autohide');
  const btnToggleMic = document.getElementById('btn-toggle-mic');
  const btnQuickFullscreen = document.getElementById('btn-quick-fullscreen');
  const btnQuickReset = document.getElementById('btn-quick-reset');
  const btnInstallPwaDrawer = document.getElementById('btn-install-pwa-drawer');
  const pwaInstallBanner = document.getElementById('pwa-install-banner');
  const btnPwaInstall = document.getElementById('btn-pwa-install');
  const btnPwaDismiss = document.getElementById('btn-pwa-dismiss');
  let deferredPrompt = null;

  // Mobile Quick-Tap Scene Pill Elements
  const mobileScenePill = document.getElementById('mobile-scene-pill');
  const btnMobilePrevScene = document.getElementById('btn-mobile-prev-scene');
  const btnMobileCurrScene = document.getElementById('btn-mobile-curr-scene');
  const btnMobileNextScene = document.getElementById('btn-mobile-next-scene');
  const pillChBadge = document.querySelector('.pill-ch-badge');
  const pillSceneTitle = document.querySelector('.pill-scene-title');

  // Defaults
  const DEFAULT_TEXT = "EMANUELE BDC // ARTIFICIAL INTELLIGENCE DIALOGUES";
  const DEFAULT_QR_URL = "https://emanuelebdc.com";
  const DEFAULT_AVATAR = "assets/ema-portrait.jpg";

  // App State — Overlays (Default FALSE for pristine studio canvas)
  let isTextVisible = safeStorageGet('broadcast_show_text') === 'true';
  let currentTextSize = safeStorageGet('broadcast_text_size') || 'm';
  let isProfileVisible = safeStorageGet('broadcast_show_profile') === 'true';
  let profileAvatarSrc = safeStorageGet('broadcast_profile_img') || DEFAULT_AVATAR;

  // App State — Clock Widget
  let isClockVisible = safeStorageGet('broadcast_show_clock') === 'true';
  let isClockSeconds = safeStorageGet('broadcast_clock_seconds') !== 'false';
  let isClockDate = safeStorageGet('broadcast_clock_date') !== 'false';

  // App State — Unified Vertical Card
  let isUnifiedStack = safeStorageGet('broadcast_unified_stack') === 'true';

  // App State — Media Station (Independent QR + Custom Image)
  let isMediaVisible = safeStorageGet('broadcast_show_media') === 'true';
  let isQrEnabled = safeStorageGet('broadcast_show_qr') !== 'false';
  let isImgEnabled = safeStorageGet('broadcast_show_img') === 'true';
  let currentMediaSize = safeStorageGet('broadcast_media_size') || 'm';
  let customImgData = safeStorageGet('broadcast_custom_img') || DEFAULT_AVATAR;
  let isQrCtaVisible = safeStorageGet('broadcast_show_qr_cta') === 'true';
  let isQrUrlVisible = safeStorageGet('broadcast_show_qr_url') === 'true';

  let isSpectrogramVisible = safeStorageGet('broadcast_show_spectrogram') === 'true';

  // App State — Digital LED Marquee Ticker ("Farmacia" Style)
  const DEFAULT_MARQUEE_TEXT = "+++ EMANUELE BDC // ARTIFICIAL INTELLIGENCE DIALOGUES // LIVE BROADCAST +++";
  let isMarqueeVisible = safeStorageGet('broadcast_show_marquee') === 'true';
  let marqueeText = safeStorageGet('broadcast_marquee_text') || DEFAULT_MARQUEE_TEXT;
  let marqueeColor = safeStorageGet('broadcast_marquee_color') || 'theme';
  let marqueeSize = safeStorageGet('broadcast_marquee_size') || 'xxl';
  let marqueeSpeed = safeStorageGet('broadcast_marquee_speed') || 'normal';
  let marqueePos = safeStorageGet('broadcast_marquee_pos') || 'bottom';

  let isAutoRotating = true;
  let autoRotateTimer = null;
  let isDrawerOpen = false;
  let isAutohideEnabled = true;
  let idleTimer = null;
  let toastTimeout = null;

  // Audio State
  let audioCtx = null;
  let analyser = null;
  let micStream = null;
  let isMicActive = false;

  const audioData = {
    volume: 0,
    bass: 0,
    mid: 0,
    high: 0,
    rawFreq: null,
    rawWave: null,
    isSpeaking: false
  };

  // --- Resilient Storage Setter & Getter (prevents QuotaExceededError crashes) ---
  function safeStorageSet(key, val) {
    try {
      localStorage.setItem(key, String(val));
    } catch (err) {
      if (err.name === 'QuotaExceededError' || err.code === 22) {
        console.warn(`[Storage Quota Exceeded] Unable to persist key: ${key}`);
      }
    }
  }
  window.safeStorageSet = safeStorageSet;

  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }
  window.safeStorageGet = safeStorageGet;
  function safeStorageRemove(key) { try { localStorage.removeItem(key); } catch (_) {} }

  let qrController = null;
  const studioTabs = [...document.querySelectorAll('[data-studio-tab]')];
  const studioSections = [...document.querySelectorAll('[data-studio-section]')];
  let studioMode = ['background','reactive','ambient'].includes(safeStorageGet('avr_mode')) ? safeStorageGet('avr_mode') : 'background';
  const storedNumber = (key, fallback, min, max) => {const raw=safeStorageGet(key);const n=Number(raw);return raw!==null&&raw!==''&&Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;};
  let intensity=storedNumber('avr_intensity',50,0,100)/100;
  let speed=storedNumber('avr_speed',50,0,100)/100;
  let sensitivity=storedNumber('avr_sensitivity',100,0,200)/100;
  let rotationSeconds=storedNumber('avr_rotation',20,10,120);
  let cleanScreen=false, appRunning=false, clipRecorder=null, externalPreset=null, externalFrame=null, externalTimeout=null, galleryOpen=true;
  const byId=id=>document.getElementById(id);
  const stage=byId('studio-stage'), shell=byId('stage-shell'), splash=byId('avr-splash');
  let format=['16:9','9:16','1:1','full'].includes(safeStorageGet('avr_format'))?safeStorageGet('avr_format'):'16:9';
  byId('studio-format').value=format;
  const fullscreenOption=byId('launch-fullscreen');fullscreenOption.checked=safeStorageGet('avr_launch_fullscreen')!=='false';fullscreenOption.addEventListener('change',()=>safeStorageSet('avr_launch_fullscreen',String(fullscreenOption.checked)));
  function fitStage(){
    const availableW=shell.clientWidth||innerWidth, availableH=shell.clientHeight||innerHeight;
    const label=appRunning?0:28, w=Math.max(1,availableW),h=Math.max(1,availableH-label);
    const ratio=format==='16:9'?16/9:format==='9:16'?9/16:format==='1:1'?1:w/h;
    const sw=Math.min(w,h*ratio),sh=Math.min(h,w/ratio);
    stage.style.width=Math.floor(sw)+'px';stage.style.height=Math.floor(sh)+'px';
    byId('preview-format').textContent=format==='full'?'FULL':format;
    engine.preview=!appRunning||safeStorageGet('avr_eco')!=='false';if(!externalPreset)engine.resize();qrController?.fit();
  }
  byId('studio-format').addEventListener('change',()=>{format=byId('studio-format').value;safeStorageSet('avr_format',format);fitStage();});
  window.addEventListener('resize',fitStage);
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>fitStage()).observe(shell);
  function syncProgressive(){
    byId('title-config').hidden=!isTextVisible;byId('marquee-config').hidden=!isMarqueeVisible;
    byId('qr-config').hidden=qrController?.mode==='off';byId('qr-timing').hidden=qrController?.mode!=='auto';
    byId('media-img-fields').hidden=!isImgEnabled;
  }
  function positionCard(el,position,key){if(!el)return;el.style.left=position.endsWith('l')?'12px':'auto';el.style.right=position.endsWith('l')?'auto':'12px';el.style.top=position.startsWith('t')?'12px':'auto';el.style.bottom=position.startsWith('t')?'auto':'12px';safeStorageRemove(key+'_left');safeStorageRemove(key+'_top');}
  function applyCardPositions(){positionCard(textBanner,byId('title-position').value,'text');positionCard(mediaCard,byId('image-position').value,'media');}
  function bindSelect(id,key,fallback,fn){const el=byId(id);el.value=safeStorageGet(key)||fallback;if(!el.value)el.value=fallback;el.addEventListener('change',()=>{safeStorageSet(key,el.value);fn?.(el.value);});}
  bindSelect('title-position','avr_title_position','tl',applyCardPositions);
  bindSelect('image-position','avr_image_position','tr',applyCardPositions);
  byId('title-size').value=currentTextSize;byId('title-size').addEventListener('change',()=>setTextSize(byId('title-size').value));
  byId('image-size').value=currentMediaSize;byId('image-size').addEventListener('change',()=>setMediaSize(byId('image-size').value));
  byId('input-banner-subtitle').value=safeStorageGet('avr_subtitle')||'';
  byId('input-banner-subtitle').addEventListener('input',()=>{safeStorageSet('avr_subtitle',byId('input-banner-subtitle').value);renderTitleCard();});
  const colorKeys=['foreground','accent','background'];
  function customTheme(){const values=colorKeys.map(k=>byId('custom-'+k).value);const [primary,secondary,bgTop]=values;Object.assign(engine.themes[13],{primary,secondary,accent:secondary,bgTop,bgBottom:bgTop});}
  colorKeys.forEach(k=>{const el=byId('custom-'+k),val=safeStorageGet('avr_color_'+k);if(/^#[0-9a-f]{6}$/i.test(val||''))el.value=val;});
  customTheme();byId('apply-custom-colors').addEventListener('click',()=>{colorKeys.forEach(k=>safeStorageSet('avr_color_'+k,byId('custom-'+k).value));customTheme();engine.themeIndex=13;applyTheme(engine.theme);});
  byId('studio-random').addEventListener('click',()=>{engine.setScene(Math.floor(Math.random()*engine.scenes.length));stopAutoRotation();updateSceneUI(engine.currentSceneInfo,false);});
  function showStudioTab(name) {
    const scroller=document.querySelector('.settings-sections');if(scroller)scroller.scrollTop=0;
    studioTabs.forEach(b=>{const on=b.dataset.studioTab===name;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
    studioSections.forEach(el=>{el.hidden=el.dataset.studioSection!==name;});
  }
  studioTabs.forEach(b=>b.addEventListener('click',()=>showStudioTab(b.dataset.studioTab)));
  showStudioTab('visual');
  function bindStudioSlider(id,initial,suffix,onChange) {
    const input=document.getElementById(id), output=document.getElementById(id+'-value');
    const sync=()=>{output.value=input.value+suffix;output.textContent=input.value+suffix;};
    input.value=initial;sync();input.addEventListener('input',()=>{sync();onChange(Number(input.value));});
  }
  bindStudioSlider('studio-intensity',intensity*100,'%',n=>{intensity=n/100;safeStorageSet('avr_intensity',n);});
  bindStudioSlider('studio-speed',speed*100,'%',n=>{speed=n/100;safeStorageSet('avr_speed',n);});
  bindStudioSlider('studio-sensitivity',sensitivity*100,'%',n=>{sensitivity=n/100;safeStorageSet('avr_sensitivity',n);});
  bindStudioSlider('studio-interval',rotationSeconds,' s',n=>{rotationSeconds=n;safeStorageSet('avr_rotation',n);if(isAutoRotating)startAutoRotation();});
  const modeButtons=[...document.querySelectorAll('[data-studio-mode]')];
  function syncMode(){modeButtons.forEach(b=>{const on=b.dataset.studioMode===studioMode;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});}
  function stopMic(){if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null;}analyser=null;isMicActive=false;updateMicUI(false);}
  function setStudioMode(mode,requestMic=false){studioMode=mode;safeStorageSet('avr_mode',mode);syncMode();if(mode!=='reactive')stopMic();else if(requestMic&&!isMicActive)initAudio();}
  modeButtons.forEach(b=>b.addEventListener('click',()=>setStudioMode(b.dataset.studioMode,false)));
  syncMode();
  async function startStudio(){
    if(appRunning||clipRecorder?.state==='recording')return;
    if(galleryOpen)closeGallery();
    const qrOn=qrController.mode!=='off'&&isMediaVisible;
    if(qrOn&&!window.AVRQr.normalizeLink(inputQrLink.value.trim())){showStudioTab('overlay');byId('setup-status').textContent='Inserisci un link QR valido.';inputQrLink.focus();return;}
    if(studioMode==='reactive'&&!isMicActive){
      byId('setup-status').textContent='Attivazione microfono…';
      const ok=await initAudio();
      if(!ok&&!isMicActive){byId('setup-status').textContent='Microfono non disponibile. Riprova o scegli Background.';return;}
    }
    byId('setup-status').textContent='';safeStorageSet('avr_last_session',JSON.stringify(snapshot()));
    if(fullscreenOption.checked&&!document.fullscreenElement&&document.documentElement.requestFullscreen){try{const p=document.documentElement.requestFullscreen();if(p?.catch)p.catch(()=>{});}catch(_){}}
    appRunning=true;cleanScreen=true;isDrawerOpen=false;
    document.body.classList.remove('avr-setup');document.body.classList.add('studio-clean','avr-running');
    settingsDrawer.setAttribute('inert','');settingsDrawer.classList.add('hidden');
    if(document.activeElement?.blur)document.activeElement.blur();
    fitStage();renderMediaContent();qrController.setTiming(byId('qr-period').value,byId('qr-hold').value);
    if(isAutoRotating)startAutoRotation();
  }
  function returnToSetup(){
    if(!appRunning)return;appRunning=false;cleanScreen=false;isDrawerOpen=true;
    document.body.classList.remove('studio-clean','avr-running');document.body.classList.add('avr-setup');
    settingsDrawer.removeAttribute('inert');settingsDrawer.classList.remove('hidden');
    stopMic();if(document.fullscreenElement&&document.exitFullscreen){try{const p=document.exitFullscreen();if(p?.catch)p.catch(()=>{});}catch(_){}}if(clipRecorder&&clipRecorder.state==='recording')clipRecorder.stop();
    fitStage();renderMediaContent();showGallery();
  }
  document.addEventListener('fullscreenchange',()=>{if(appRunning&&!document.fullscreenElement)returnToSetup();});
  function setClean(on){if(on)startStudio();else returnToSetup();}
  byId('start-studio').addEventListener('click',startStudio);
  byId('resume-session').addEventListener('click',()=>{const raw=safeStorageGet('avr_last_session');if(raw){try{restoreConfig(JSON.parse(raw),true);}catch(_){byId('setup-status').textContent='Ultima sessione non disponibile.';}}else startStudio();});
  canvas.addEventListener('dblclick',()=>{if(cleanScreen)setClean(false);});
  let lastCanvasTap=0;
  canvas.addEventListener('touchend',()=>{const t=performance.now();if(cleanScreen&&t-lastCanvasTap<350)setClean(false);lastCanvasTap=t;},{passive:true});
  // --- 0. ACTIVE OVERLAYS COUNTER & MASTER ACTIONS ---
  function updateOverlaysCountBadge() {
    if (!activeOverlaysCount) return;
    let count = 0;
    if (isTextVisible) count++;
    if (isMediaVisible && (isImgEnabled || (qrController && qrController.mode !== 'off'))) count++;
    if (isClockVisible) count++;
    if (isMarqueeVisible) count++;
    if (isSpectrogramVisible) count++;
    if (isUnifiedStack) count++;

    activeOverlaysCount.textContent = count === 1 ? '1 ATTIVO' : `${count} ATTIVI`;
    activeOverlaysCount.classList.toggle('active', count > 0);
  }
  window.updateOverlaysCountBadge = updateOverlaysCountBadge;

  function loadDemoSetup() {
    setTextVisible(true);
    setMediaVisible(true);
    setClockVisible(true);
    setMarqueeVisible(true);
    setSpectrogramVisible(false);
    setUnifiedStack(false);
    updateOverlaysCountBadge();
    showToast('⚡ DEMO CARICATA: WIDGET ATTIVI', 2500);
  }
  window.loadDemoSetup = loadDemoSetup;

  function resetToCleanSlate() {
    setTextVisible(false);
    setMediaVisible(false);
    setClockVisible(false);
    setMarqueeVisible(false);
    setSpectrogramVisible(false);
    setUnifiedStack(false);
    updateOverlaysCountBadge();
    showToast('↺ SCHERMO PULITO: SOLO VISUALIZZAZIONI 3D', 2500);
  }
  window.resetToCleanSlate = resetToCleanSlate;

  if (btnLoadDemo) {
    btnLoadDemo.addEventListener('click', (e) => {
      e.preventDefault();
      loadDemoSetup();
    });
  }

  if (btnClearAll) {
    btnClearAll.addEventListener('click', (e) => {
      e.preventDefault();
      resetToCleanSlate();
    });
  }

  // --- 1. TOAST NOTIFICATION ---
  function showToast(text, durationMs = 2000) {
    if (cleanScreen) return;
    if (statusToast && statusToastText) {
      statusToastText.textContent = text;
      statusToast.classList.add('visible');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        statusToast.classList.remove('visible');
      }, durationMs);
    }
  }

  // --- 2. TITLE CARD & PROFILE PHOTO ---
  function setTextVisible(visible, updateStorage = true) {
    isTextVisible = !!visible;
    if (updateStorage) safeStorageSet('broadcast_show_text', isTextVisible.toString());
    if (toggleTextBanner) toggleTextBanner.checked = isTextVisible;
    if (textBanner) textBanner.classList.toggle('hidden', !isTextVisible);
    if (groupTextBody) groupTextBody.style.display = isTextVisible ? 'flex' : 'none';
    syncProgressive();
    updateOverlaysCountBadge();
  }
  window.setTextVisible = setTextVisible;

  function setTextSize(size, updateStorage = true) {
    size = (size || 'm').toLowerCase();
    if (!['s', 'm', 'l'].includes(size)) size = 'm';
    currentTextSize = size;
    if (updateStorage) safeStorageSet('broadcast_text_size', size);

    if (textBanner) {
      textBanner.classList.remove('size-s', 'size-m', 'size-l');
      textBanner.classList.add(`size-${size}`);
    }

    if (textSizeBtns) {
      textSizeBtns.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.textSize === size);
      });
    }
  }

  function renderTitleCard() {
    if (!textBanner || !textContent) return;

    const text = inputBannerText ? inputBannerText.value.trim() : '';
    const displayText = text || DEFAULT_TEXT;
    textContent.textContent = displayText;
    const sub=byId('text-subtitle');sub.textContent=byId('input-banner-subtitle').value.trim();sub.hidden=!sub.textContent;
    safeStorageSet('broadcast_banner_text', displayText);

    if (textProfileBadge) {
      textProfileBadge.classList.toggle('hidden', !isProfileVisible);
    }
    if (profileImgElement) {
      profileImgElement.src = profileAvatarSrc;
    }
    if (profilePreviewThumb) {
      profilePreviewThumb.src = profileAvatarSrc;
    }

    textBanner.classList.toggle('hidden', !isTextVisible || !displayText);
  }

  if (textSizeBtns) {
    textSizeBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        setTextSize(btn.dataset.textSize);
        showToast(`TITLE SIZE: ${btn.dataset.textSize.toUpperCase()}`);
      });
    });
  }

  if (inputBannerText) {
    inputBannerText.addEventListener('input', renderTitleCard);
  }

  if (toggleTextBanner) {
    toggleTextBanner.addEventListener('change', (e) => {
      setTextVisible(e.target.checked);
      showToast(isTextVisible ? 'TITLE: ON' : 'TITLE: OFF');
    });
  }

  // Profile Photo Toggle & Upload
  if (toggleProfilePhoto) {
    toggleProfilePhoto.addEventListener('change', (e) => {
      isProfileVisible = e.target.checked;
      safeStorageSet('broadcast_show_profile', isProfileVisible.toString());
      if (profileUploadRow) profileUploadRow.classList.toggle('hidden', !isProfileVisible);
      if (profileUrlRow) profileUrlRow.classList.toggle('hidden', !isProfileVisible);
      renderTitleCard();
      showToast(isProfileVisible ? 'PROFILE PHOTO: ON' : 'PROFILE PHOTO: OFF');
    });
  }

  if (inputProfileFile) {
    inputProfileFile.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        profileAvatarSrc = loadEvt.target.result;
        try {
          safeStorageSet('broadcast_profile_img', profileAvatarSrc);
        } catch (_) {}
        renderTitleCard();
        showToast('PHOTO UPDATED');
      };
      reader.readAsDataURL(file);
    });
  }

  if (inputProfileUrl) {
    inputProfileUrl.addEventListener('change', (e) => {
      const val = e.target.value.trim();
      if (val) {
        profileAvatarSrc = val;
        safeStorageSet('broadcast_profile_img', val);
        renderTitleCard();
        showToast('PHOTO UPDATED');
      }
    });
  }

  // --- Independent QR overlay (image only) ---
  const qrModeSelect = document.getElementById('qr-mode');
  const qrSizeSelect = document.getElementById('qr-size');
  const qrEffectSelect = document.getElementById('qr-effect');
  const qrTrigger = document.getElementById('qr-trigger');
  qrController = window.AVRQr.create({
    overlay: document.getElementById('qr-overlay'),
    canvas: document.getElementById('qr-image'),
    status: document.getElementById('qr-status'),
    save: safeStorageSet, read: safeStorageGet
  });
  function syncQrControls() {
    qrModeSelect.value = qrController.mode;
    qrSizeSelect.value = qrController.size;
    qrEffectSelect.value = qrController.effect;
  }
  syncQrControls();
  bindSelect('qr-period','avr_qr_period','30',()=>qrController.setTiming(byId('qr-period').value,byId('qr-hold').value));
  bindSelect('qr-hold','avr_qr_hold','8',()=>qrController.setTiming(byId('qr-period').value,byId('qr-hold').value));
  bindSelect('qr-position','avr_qr_position','br',v=>qrController.setPosition(v));
  qrModeSelect.addEventListener('change', () => {
    qrController.setMode(qrModeSelect.value);
    if (qrController.mode !== 'off' && !isMediaVisible) setMediaVisible(true);
    syncProgressive();updateOverlaysCountBadge();
  });
  qrSizeSelect.addEventListener('change', () => qrController.setSize(qrSizeSelect.value));
  qrEffectSelect.addEventListener('change', () => qrController.setEffect(qrEffectSelect.value));
  function triggerQr() {
    if (qrController.mode === 'off') qrController.setMode('manual');
    if (!isMediaVisible) { setMediaVisible(true); if (!qrController.visible) qrController.trigger(); }
    else qrController.trigger();
    syncQrControls(); updateOverlaysCountBadge();
  }
  qrTrigger.addEventListener('click', triggerQr);

  // --- 3. CUSTOM IMAGE CARD ---
  function setMediaSize(size, updateStorage = true) {
    size = (size || 'm').toLowerCase();
    if (!['s', 'm', 'l'].includes(size)) size = 'm';
    currentMediaSize = size;
    if (updateStorage) safeStorageSet('broadcast_media_size', size);

    if (mediaCard) {
      mediaCard.classList.remove('size-s', 'size-m', 'size-l');
      mediaCard.classList.add(`size-${size}`);
    }

    if (mediaSizeBtns) {
      mediaSizeBtns.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.mediaSize === size);
      });
    }

    renderMediaContent();
  }

  function renderMediaContent() {
    qrController.configure(isMediaVisible, inputQrLink ? inputQrLink.value.trim() : DEFAULT_QR_URL);
    syncProgressive();
    if (!mediaCard) return;
    mediaCard.classList.toggle('hidden', !(isMediaVisible && isImgEnabled));
    mediaCard.classList.remove('dual-media');
    if (mediaImgBlock) mediaImgBlock.classList.toggle('hidden', !isImgEnabled);
    if (isImgEnabled && mediaImgElement) {
      mediaImgElement.src = customImgData;
      if (imgPreviewThumb) imgPreviewThumb.src = customImgData;
    }
  }

  function setQrEnabled(enable) {
    isQrEnabled = !!enable;
    safeStorageSet('broadcast_show_qr', isQrEnabled.toString());
    if (toggleQrEnable) toggleQrEnable.checked = isQrEnabled;
    if (mediaQrFields) mediaQrFields.classList.toggle('hidden', !isQrEnabled);
    qrController.setMode(isQrEnabled ? 'auto' : 'off'); syncQrControls();
    renderMediaContent();
    showToast(isQrEnabled ? 'QR CODE: ON' : 'QR CODE: OFF');
  }

  function setImgEnabled(enable) {
    isImgEnabled = !!enable;
    safeStorageSet('broadcast_show_img', isImgEnabled.toString());
    if (toggleImgEnable) toggleImgEnable.checked = isImgEnabled;
    if (mediaImgFields) mediaImgFields.classList.toggle('hidden', !isImgEnabled);
    if (isImgEnabled && !isMediaVisible) setMediaVisible(true);
    renderMediaContent();
    showToast(isImgEnabled ? 'CUSTOM IMAGE: ON' : 'CUSTOM IMAGE: OFF');
  }

  if (mediaSizeBtns) {
    mediaSizeBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        setMediaSize(btn.dataset.mediaSize);
        showToast(`MEDIA SIZE: ${btn.dataset.mediaSize.toUpperCase()}`);
      });
    });
  }

  if (toggleQrEnable) {
    toggleQrEnable.addEventListener('change', (e) => setQrEnabled(e.target.checked));
  }

  if (toggleImgEnable) {
    toggleImgEnable.addEventListener('change', (e) => setImgEnabled(e.target.checked));
  }

  if (inputQrLink) {
    inputQrLink.addEventListener('input', () => {
      renderMediaContent();
    });
  }

  if (toggleQrCta) {
    toggleQrCta.addEventListener('change', (e) => {
      isQrCtaVisible = e.target.checked;
      safeStorageSet('broadcast_show_qr_cta', isQrCtaVisible.toString());
      if (qrCtaInputRow) qrCtaInputRow.classList.toggle('hidden', !isQrCtaVisible);
      renderMediaContent();
    });
  }
  if (inputQrCta) inputQrCta.addEventListener('input', renderMediaContent);

  if (toggleQrUrl) {
    toggleQrUrl.addEventListener('change', (e) => {
      isQrUrlVisible = e.target.checked;
      safeStorageSet('broadcast_show_qr_url', isQrUrlVisible.toString());
      if (qrUrlInputRow) qrUrlInputRow.classList.toggle('hidden', !isQrUrlVisible);
      renderMediaContent();
    });
  }
  if (inputQrDisplayUrl) inputQrDisplayUrl.addEventListener('input', renderMediaContent);

  function setMediaVisible(visible, updateStorage = true) {
    isMediaVisible = !!visible;
    if (updateStorage) safeStorageSet('broadcast_show_media', isMediaVisible.toString());
    if (toggleMediaCard) toggleMediaCard.checked = isMediaVisible;
    if (groupMediaBody) groupMediaBody.style.display = isMediaVisible ? 'flex' : 'none';
    renderMediaContent();
    updateOverlaysCountBadge();
  }
  window.setMediaVisible = setMediaVisible;

  if (toggleMediaCard) {
    toggleMediaCard.addEventListener('change', (e) => {
      setMediaVisible(e.target.checked);
      showToast(isMediaVisible ? 'MEDIA: ON' : 'MEDIA: OFF');
    });
  }

  if (mediaResizeHandle) {
    mediaResizeHandle.addEventListener('click', (e) => {
      e.stopPropagation();
      const nextMap = { s: 'm', m: 'l', l: 's' };
      const nextSize = nextMap[currentMediaSize] || 'm';
      setMediaSize(nextSize);
      showToast(`SIZE: ${nextSize.toUpperCase()}`);
    });
  }

  if (inputImgFile) {
    inputImgFile.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        customImgData = loadEvt.target.result;
        try { safeStorageSet('broadcast_custom_img', customImgData); } catch (_) {}
        renderMediaContent();
        showToast('IMAGE LOADED');
      };
      reader.readAsDataURL(file);
    });
  }

  if (inputImgUrl) {
    inputImgUrl.addEventListener('change', (e) => {
      const url = e.target.value.trim();
      if (url) {
        customImgData = url;
        safeStorageSet('broadcast_custom_img', url);
        renderMediaContent();
        showToast('IMAGE UPDATED');
      }
    });
  }

  // --- 3B. CLOCK WIDGET LOGIC ---
  function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    if (clockDigits) {
      clockDigits.textContent = isClockSeconds ? `${hours}:${minutes}:${seconds}` : `${hours}:${minutes}`;
    }

    if (clockDateText) {
      const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
      const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
      const dayName = days[now.getDay()];
      const monthName = months[now.getMonth()];
      const dayNum = String(now.getDate()).padStart(2, '0');
      const year = now.getFullYear();
      clockDateText.textContent = `${dayName}, ${dayNum} ${monthName} ${year}`;
    }

    if (clockTzTag) {
      const tzOffset = -now.getTimezoneOffset() / 60;
      const sign = tzOffset >= 0 ? '+' : '';
      clockTzTag.textContent = `UTC${sign}${tzOffset}`;
    }
  }

  function setClockVisible(visible, updateStorage = true) {
    isClockVisible = !!visible;
    if (updateStorage) safeStorageSet('broadcast_show_clock', isClockVisible.toString());
    if (toggleClockWidget) toggleClockWidget.checked = isClockVisible;
    if (clockWidget) clockWidget.classList.toggle('hidden', !isClockVisible);
    if (groupClockBody) groupClockBody.style.display = isClockVisible ? 'flex' : 'none';
    if (isClockVisible) updateClock();
    updateOverlaysCountBadge();
    if (updateStorage) showToast(isClockVisible ? 'CLOCK: ON' : 'CLOCK: OFF');
  }
  window.setClockVisible = setClockVisible;

  if (toggleClockWidget) {
    toggleClockWidget.addEventListener('change', (e) => setClockVisible(e.target.checked));
  }

  if (toggleClockSeconds) {
    toggleClockSeconds.addEventListener('change', (e) => {
      isClockSeconds = e.target.checked;
      safeStorageSet('broadcast_clock_seconds', isClockSeconds.toString());
      updateClock();
      showToast(isClockSeconds ? 'SECONDS: ON' : 'SECONDS: OFF');
    });
  }

  if (toggleClockDate) {
    toggleClockDate.addEventListener('change', (e) => {
      isClockDate = e.target.checked;
      safeStorageSet('broadcast_clock_date', isClockDate.toString());
      if (clockDateRow) clockDateRow.classList.toggle('hidden', !isClockDate);
      updateClock();
      showToast(isClockDate ? 'DATE: ON' : 'DATE: OFF');
    });
  }

  setInterval(updateClock, 1000);

  // --- 3C. UNIFIED VERTICAL CARD (STACK MODE) ---
  function setUnifiedStack(enabled, updateStorage = true) {
    isUnifiedStack = !!enabled;
    if (updateStorage) safeStorageSet('broadcast_unified_stack', isUnifiedStack.toString());

    if (toggleUnifiedStack) toggleUnifiedStack.checked = isUnifiedStack;
    if (unifiedCard) unifiedCard.classList.toggle('hidden', !isUnifiedStack);

    const slotTitle = unifiedCard ? unifiedCard.querySelector('.unified-slot[data-slot="title"]') : null;
    const slotClock = unifiedCard ? unifiedCard.querySelector('.unified-slot[data-slot="clock"]') : null;
    const slotMedia = unifiedCard ? unifiedCard.querySelector('.unified-slot[data-slot="media"]') : null;

    if (isUnifiedStack) {
      if (slotTitle && textBanner) slotTitle.appendChild(textBanner);
      if (slotClock && clockWidget) slotClock.appendChild(clockWidget);
      if (slotMedia && mediaCard) slotMedia.appendChild(mediaCard);
      restoreCardPosition(unifiedCard, 'unified');
      if (updateStorage) showToast('UNIFIED DOCK: ON');
    } else {
      if (textBanner && hudContainer) hudContainer.appendChild(textBanner);
      if (clockWidget && hudContainer) hudContainer.appendChild(clockWidget);
      if (mediaCard && hudContainer) hudContainer.appendChild(mediaCard);
      restoreCardPosition(textBanner, 'text');
      restoreCardPosition(clockWidget, 'clock');
      restoreCardPosition(mediaCard, 'media');
      if (unifiedCard) unifiedCard.classList.add('hidden');
      if (updateStorage) showToast('UNIFIED DOCK: OFF');
    }
    updateOverlaysCountBadge();
  }
  window.setUnifiedStack = setUnifiedStack;

  if (toggleUnifiedStack) {
    toggleUnifiedStack.addEventListener('change', (e) => setUnifiedStack(e.target.checked));
  }

  // --- 4. BOTTOM SPECTROGRAM DOCK (1/3 Viewport Height) ---
  function updateSpectrogram() {
    if (!spectrogramCanvas || !bottomSpectrogram) return;

    if (isSpectrogramVisible) {
      bottomSpectrogram.classList.remove('hidden');
      const rect = bottomSpectrogram.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor(rect.width);
      const h = Math.floor(rect.height - 22);

      if (spectrogramCanvas.width !== w * dpr || spectrogramCanvas.height !== h * dpr) {
        spectrogramCanvas.width = w * dpr;
        spectrogramCanvas.height = h * dpr;
        spectroCtx.setTransform(1, 0, 0, 1, 0, 0);
        spectroCtx.scale(dpr, dpr);
      }

      spectroCtx.clearRect(0, 0, w, h);

      const theme = engine.theme;
      const barCount = 72;
      const barWidth = Math.max(2, (w / barCount) - 2.5);
      const freq = audioData.rawFreq;

      for (let i = 0; i < barCount; i++) {
        let val = 0;
        if (freq && isMicActive) {
          const bin = Math.floor((i / barCount) * Math.min(freq.length, 128));
          val = (freq[bin] / 255.0);
        } else {
          // Synthetic ambient breath when mic idle
          const t = performance.now() * 0.002;
          val = (Math.sin(t * 3 + i * 0.18) * 0.5 + 0.5) * (0.15 + audioData.volume * 0.4);
        }

        const barHeight = Math.max(3, val * (h - 8));
        const x = i * (barWidth + 2.5) + 4;
        const y = h - barHeight;

        // Gradient Bar
        const grad = spectroCtx.createLinearGradient(0, y, 0, h);
        grad.addColorStop(0, theme.isLight ? '#000000' : theme.primary);
        grad.addColorStop(1, theme.isLight ? 'rgba(0,0,0,0.2)' : `${theme.secondary}33`);

        spectroCtx.fillStyle = grad;
        spectroCtx.fillRect(x, y, barWidth, barHeight);

        // Peak Pip
        spectroCtx.fillStyle = theme.secondary;
        spectroCtx.fillRect(x, Math.max(0, y - 2), barWidth, 2);
      }
    } else {
      bottomSpectrogram.classList.add('hidden');
    }

    document.body.classList.toggle('has-spectrogram', isSpectrogramVisible);
  }

  function setSpectrogramVisible(visible, updateStorage = true) {
    isSpectrogramVisible = !!visible;
    if (updateStorage) safeStorageSet('broadcast_show_spectrogram', isSpectrogramVisible.toString());
    if (toggleSpectrogram) toggleSpectrogram.checked = isSpectrogramVisible;
    updateSpectrogram();
    updateOverlaysCountBadge();
    if (updateStorage) showToast(isSpectrogramVisible ? 'SPETTROGRAMMA: ON' : 'SPETTROGRAMMA: OFF');
  }
  window.setSpectrogramVisible = setSpectrogramVisible;

  if (toggleSpectrogram) {
    toggleSpectrogram.addEventListener('change', (e) => setSpectrogramVisible(e.target.checked));
  }

  // --- 4B. DIGITAL LED MARQUEE TICKER ("Farmacia" Style) ---
  function updateMarqueeUI() {
    if (!marqueeTicker) return;

    if (isMarqueeVisible) {
      marqueeTicker.classList.remove('hidden');
    } else {
      marqueeTicker.classList.add('hidden');
    }

    const cleanText = (marqueeText && marqueeText.trim()) ? marqueeText : DEFAULT_MARQUEE_TEXT;
    if (marqueeTextChunk1) marqueeTextChunk1.textContent = cleanText;
    if (marqueeTextChunk2) marqueeTextChunk2.textContent = cleanText;
    if (inputMarqueeText && inputMarqueeText.value !== cleanText) {
      inputMarqueeText.value = cleanText;
    }

    // Color Palette Class
    ['color-pharmacy', 'color-theme', 'color-amber', 'color-cyan'].forEach(c => marqueeTicker.classList.remove(c));
    marqueeTicker.classList.add(`color-${marqueeColor}`);
    if (marqueeColorBtns) {
      marqueeColorBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.color === marqueeColor);
      });
    }
    if (selectMarqueeColorDropdown) {
      selectMarqueeColorDropdown.value = marqueeColor;
    }

    // Size Class (XL, XXL, XXXXL)
    ['size-xl', 'size-xxl', 'size-xxxxl'].forEach(s => marqueeTicker.classList.remove(s));
    marqueeTicker.classList.add(`size-${marqueeSize}`);
    if (marqueeSizeBtns) {
      marqueeSizeBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.size === marqueeSize);
      });
    }
    if (selectMarqueeSizeDropdown) {
      selectMarqueeSizeDropdown.value = marqueeSize;
    }

    // Speed Class
    ['speed-slow', 'speed-normal', 'speed-fast'].forEach(s => marqueeTicker.classList.remove(s));
    marqueeTicker.classList.add(`speed-${marqueeSpeed}`);
    if (marqueeSpeedBtns) {
      marqueeSpeedBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.speed === marqueeSpeed);
      });
    }

    // Position Class
    ['pos-bottom', 'pos-top'].forEach(p => marqueeTicker.classList.remove(p));
    marqueeTicker.classList.add(`pos-${marqueePos}`);
    if (marqueePosBtns) {
      marqueePosBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.pos === marqueePos);
      });
    }

    if (toggleMarquee) {
      toggleMarquee.checked = isMarqueeVisible;
    }
  }

  function setMarqueeVisible(visible, updateStorage = true) {
    isMarqueeVisible = !!visible;
    if (updateStorage) safeStorageSet('broadcast_show_marquee', isMarqueeVisible.toString());
    if (toggleMarquee) toggleMarquee.checked = isMarqueeVisible;
    updateMarqueeUI();syncProgressive();
    updateOverlaysCountBadge();
    if (updateStorage) showToast(visible ? 'TESTO SCORREVOLE: ON' : 'TESTO SCORREVOLE: OFF');
  }
  window.setMarqueeVisible = setMarqueeVisible;

  if (toggleMarquee) {
    toggleMarquee.addEventListener('change', (e) => setMarqueeVisible(e.target.checked));
  }

  // Dropdown listeners for Marquee Size & Color
  if (selectMarqueeSizeDropdown) {
    selectMarqueeSizeDropdown.addEventListener('change', (e) => {
      marqueeSize = e.target.value;
      safeStorageSet('broadcast_marquee_size', marqueeSize);
      updateMarqueeUI();
      showToast(`DIMENSIONE: ${marqueeSize.toUpperCase()}`);
    });
  }

  if (selectMarqueeColorDropdown) {
    selectMarqueeColorDropdown.addEventListener('change', (e) => {
      marqueeColor = e.target.value;
      safeStorageSet('broadcast_marquee_color', marqueeColor);
      updateMarqueeUI();
      showToast(`COLORE: ${marqueeColor.toUpperCase()}`);
    });
  }

  if (inputMarqueeText) {
    inputMarqueeText.addEventListener('input', (e) => {
      marqueeText = e.target.value;
      safeStorageSet('broadcast_marquee_text', marqueeText);
      const clean = marqueeText.trim() || DEFAULT_MARQUEE_TEXT;
      if (marqueeTextChunk1) marqueeTextChunk1.textContent = clean;
      if (marqueeTextChunk2) marqueeTextChunk2.textContent = clean;
    });
  }

  if (marqueeColorBtns) {
    marqueeColorBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        marqueeColor = btn.dataset.color;
        safeStorageSet('broadcast_marquee_color', marqueeColor);
        updateMarqueeUI();
        showToast(`MARQUEE: ${marqueeColor.toUpperCase()}`);
      });
    });
  }

  if (marqueeSizeBtns) {
    marqueeSizeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        marqueeSize = btn.dataset.size;
        safeStorageSet('broadcast_marquee_size', marqueeSize);
        updateMarqueeUI();
        showToast(`DIMENSIONE: ${marqueeSize.toUpperCase()}`);
      });
    });
  }

  if (marqueeSpeedBtns) {
    marqueeSpeedBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        marqueeSpeed = btn.dataset.speed;
        safeStorageSet('broadcast_marquee_speed', marqueeSpeed);
        updateMarqueeUI();
        showToast(`SPEED: ${marqueeSpeed.toUpperCase()}`);
      });
    });
  }

  if (marqueePosBtns) {
    marqueePosBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        marqueePos = btn.dataset.pos;
        safeStorageSet('broadcast_marquee_pos', marqueePos);
        updateMarqueeUI();
        showToast(`POSITION: ${marqueePos.toUpperCase()}`);
      });
    });
  }

  // --- 5. DRAG & DROP WITH SPRING SETTLING ---
  function restoreCardPosition(element, storageKey) {
    if (!element) return;
    const savedLeft = safeStorageGet(`${storageKey}_left`);
    const savedTop = safeStorageGet(`${storageKey}_top`);
    if (savedLeft !== null && savedTop !== null) {
      element.style.left = `${Math.min(window.innerWidth - 80, Math.max(10, parseFloat(savedLeft)))}px`;
      element.style.top = `${Math.min(window.innerHeight - 60, Math.max(10, parseFloat(savedTop)))}px`;
      element.style.right = 'auto';
      element.style.bottom = 'auto';
    } else {
      element.style.left = '';
      element.style.top = '';
      element.style.right = '';
      element.style.bottom = '';
    }
  }

  function makeDraggable(element, storageKey) {
    if (!element) return;

    let isDragging = false;
    let startX = 0, startY = 0;
    let initialLeft = 0, initialTop = 0;

    restoreCardPosition(element, storageKey);

    function onPointerDown(e) {
      if (
        e.target.closest('.resize-handle') ||
        e.target.closest('input, textarea, button, a, label, select') ||
        (isUnifiedStack && element !== unifiedCard)
      ) return;

      isDragging = true;
      element.classList.add('is-dragging');

      const clientX = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0].clientX);
      const clientY = e.clientY !== undefined ? e.clientY : (e.touches && e.touches[0].clientY);

      startX = clientX;
      startY = clientY;

      const rect = element.getBoundingClientRect();
      const stageRect=stage.getBoundingClientRect();
      initialLeft = rect.left-stageRect.left;
      initialTop = rect.top-stageRect.top;

      element.style.left = `${initialLeft}px`;
      element.style.top = `${initialTop}px`;
      element.style.right = 'auto';
      element.style.bottom = 'auto';

      window.addEventListener('mousemove', onPointerMove);
      window.addEventListener('mouseup', onPointerUp);
      window.addEventListener('touchmove', onPointerMove, { passive: false });
      window.addEventListener('touchend', onPointerUp);
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      if (e.cancelable) e.preventDefault();

      const clientX = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0].clientX);
      const clientY = e.clientY !== undefined ? e.clientY : (e.touches && e.touches[0].clientY);

      const dx = clientX - startX;
      const dy = clientY - startY;

      const rect = element.getBoundingClientRect();
      const stageRect=stage.getBoundingClientRect();
      const maxLeft = stageRect.width - rect.width - 10;
      const maxTop = stageRect.height - rect.height - 10;

      const newLeft = Math.max(10, Math.min(maxLeft, initialLeft + dx));
      const newTop = Math.max(10, Math.min(maxTop, initialTop + dy));

      element.style.left = `${newLeft}px`;
      element.style.top = `${newTop}px`;
    }

    function onPointerUp() {
      if (!isDragging) return;
      isDragging = false;
      element.classList.remove('is-dragging');

      const rect = element.getBoundingClientRect();
      const stageRect=stage.getBoundingClientRect();
      safeStorageSet(`${storageKey}_left`, rect.left-stageRect.left);
      safeStorageSet(`${storageKey}_top`, rect.top-stageRect.top);

      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
    }

    element.addEventListener('mousedown', onPointerDown);
    element.addEventListener('touchstart', onPointerDown, { passive: true });
  }

  makeDraggable(textBanner, 'text');
  makeDraggable(mediaCard, 'media');
  makeDraggable(clockWidget, 'clock');
  makeDraggable(unifiedCard, 'unified');

  // --- 6. 3D SCENE CONTROLS (7 Channels) ---
  const SHORT_SCENE_NAMES = [
    'GEODESIC',
    'TESSERACT',
    'WARP',
    'SYNCHRO',
    'MONOLITH',
    'STELLATION',
    'CYBER HELIX'
  ];

  function updateSceneUI(scene, notify = true) {
    const rawName = scene.name.replace(/^CH \d+ \/\/ /, '');
    if (activeSceneName) activeSceneName.textContent = rawName;
    if (sceneSelectBtns) {
      sceneSelectBtns.forEach((btn, idx) => {
        btn.classList.toggle('active', idx === engine.currentScene);
      });
    }
    if (selectSceneDropdown) {
      selectSceneDropdown.value = engine.currentScene.toString();
      safeStorageSet('avr_scene',engine.currentScene);
    }

    if (pillChBadge) {
      pillChBadge.textContent = String(engine.currentScene + 1).padStart(2, '0');
    }
    if (pillSceneTitle) {
      pillSceneTitle.textContent = SHORT_SCENE_NAMES[engine.currentScene] || rawName;
    }

    if (notify) showToast(`SCENE: ${rawName}`);
  }

  function triggerNextScene() {
    if (navigator.vibrate) navigator.vibrate(12);
    const sc = engine.nextScene();
    updateSceneUI(sc, true);
  }

  function triggerPrevScene() {
    if (navigator.vibrate) navigator.vibrate(12);
    const sc = engine.prevScene();
    updateSceneUI(sc, true);
  }

  // Mobile Pill Quick-Tap Listeners
  if (btnMobileCurrScene) {
    btnMobileCurrScene.addEventListener('click', (e) => {
      e.preventDefault();
      triggerNextScene();
    });
  }

  if (btnMobileNextScene) {
    btnMobileNextScene.addEventListener('click', (e) => {
      e.preventDefault();
      triggerNextScene();
    });
  }

  if (btnMobilePrevScene) {
    btnMobilePrevScene.addEventListener('click', (e) => {
      e.preventDefault();
      triggerPrevScene();
    });
  }

  // Direct Mobile Tap & Swipe on Canvas (1-Tap Animation Switching)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;

  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchStartTime = performance.now();
    }
  }, { passive: true });

  canvas.addEventListener('touchend', (e) => {
    if (isDrawerOpen) return;
    if (e.changedTouches.length === 1) {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const dx = touchEndX - touchStartX;
      const dy = touchEndY - touchStartY;
      const dt = performance.now() - touchStartTime;
      const dist = Math.hypot(dx, dy);

      // Clean Quick Tap on background (< 15px movement, < 350ms duration)
      if (dist < 15 && dt < 350) {
        triggerNextScene();
      }
      // Horizontal swipe to cycle forward (swipe left)
      else if (dx < -50 && Math.abs(dy) < 60 && dt < 450) {
        triggerNextScene();
      }
      // Horizontal swipe to cycle backward (swipe right)
      else if (dx > 50 && Math.abs(dy) < 60 && dt < 450) {
        triggerPrevScene();
      }
    }
  }, { passive: true });

  function startAutoRotation() {
    clearInterval(autoRotateTimer);
    isAutoRotating = true;
    autoRotateTimer = setInterval(() => {
      if (isAutoRotating && appRunning) {
        const sc = engine.nextScene();
        updateSceneUI(sc, true);
      }
    }, rotationSeconds * 1000);
    safeStorageSet('avr_autorotate','true');

    if (sceneModeIndicator) {
      sceneModeIndicator.className = 'scene-mode-pill rotating';
      sceneModeIndicator.textContent = '● ON';
    }
    if (autorotateBtnLabel) autorotateBtnLabel.textContent = 'AUTO-ROTATE SCENES';
  }

  function stopAutoRotation() {
    clearInterval(autoRotateTimer);
    isAutoRotating = false;
    safeStorageSet('avr_autorotate','false');
    if (sceneModeIndicator) {
      sceneModeIndicator.className = 'scene-mode-pill fixed';
      sceneModeIndicator.textContent = 'LOCKED';
    }
    if (autorotateBtnLabel) autorotateBtnLabel.textContent = 'LOCKED (TAP FOR AUTO)';
  }

  if (sceneSelectBtns) {
    sceneSelectBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-scene'), 10);
        const sc = engine.setScene(idx);
        stopAutoRotation();
        updateSceneUI(sc, false);
        showToast(`LOCKED: ${sc.name.replace(/^CH \d+ \/\/ /, '')}`);
      });
    });
  }

  // Dropdown Scene Selector
  if (selectSceneDropdown) {
    selectSceneDropdown.addEventListener('change', (e) => {
      const idx = parseInt(e.target.value, 10);
      const sc = engine.setScene(idx);
      stopAutoRotation();
      updateSceneUI(sc, false);
      showToast(`SCENA: ${sc.name.replace(/^CH \d+ \/\/ /, '')}`);
    });
  }

  if (btnToggleAutorotate) {
    btnToggleAutorotate.addEventListener('click', () => {
      if (isAutoRotating) {
        stopAutoRotation();
        showToast(`LOCKED: ${engine.currentSceneInfo.name.replace(/^CH \d+ \/\/ /, '')}`);
      } else {
        startAutoRotation();
        const sc = engine.nextScene();
        updateSceneUI(sc, false);
        showToast('AUTO-ROTATE: ON');
      }
    });
  }

  // Motion Style Controls (Minimal vs Turbo)
  function setMotionStyle(style) {
    const activeStyle = engine.setMotionStyle(style);
    safeStorageSet('broadcast_motion_style', activeStyle);
    if (btnStyleMinimal) btnStyleMinimal.classList.toggle('active', activeStyle === 'minimal');
    if (btnStyleTurbo) btnStyleTurbo.classList.toggle('active', activeStyle === 'turbo');
    showToast(`MOTION STYLE: ${activeStyle.toUpperCase()}`);
  }

  if (btnStyleMinimal) btnStyleMinimal.addEventListener('click', () => setMotionStyle('minimal'));
  if (btnStyleTurbo) btnStyleTurbo.addEventListener('click', () => setMotionStyle('turbo'));

  // --- 7. ATMOSPHERE & COLOR PALETTE CONTROLS ---
  function applyTheme(theme) {
    document.body.classList.toggle('theme-light', !!theme.isLight);
    if (activeThemeName) activeThemeName.textContent = theme.name.split(' ')[0];
    if (themeChipBtns) {
      themeChipBtns.forEach((btn) => {
        const btnIdx = parseInt(btn.getAttribute('data-theme'), 10);
        btn.classList.toggle('active', btnIdx === engine.themeIndex);
      });
    }
    if (selectThemeDropdown) {
      selectThemeDropdown.value = engine.themeIndex.toString();
    }

    // Dynamic Clock, Marquee & Visualizer Color Binding
    const clockAccent = theme.secondary || theme.accent || '#00D4FF';
    const clockGlow = theme.glow || 'rgba(0, 212, 255, 0.4)';
    const clockPrimary = theme.primary || (theme.isLight ? '#0A0A0A' : '#ffffff');
    const themeSecondary = theme.secondary || '#00D4FF';
    document.documentElement.style.setProperty('--clock-accent', clockAccent);
    document.documentElement.style.setProperty('--clock-glow', clockGlow);
    document.documentElement.style.setProperty('--clock-primary', clockPrimary);
    document.documentElement.style.setProperty('--theme-accent', clockAccent);
    document.documentElement.style.setProperty('--theme-glow', clockGlow);
    document.documentElement.style.setProperty('--theme-primary', clockPrimary);
    document.documentElement.style.setProperty('--theme-secondary', themeSecondary);

    safeStorageSet('broadcast_theme_index', engine.themeIndex.toString());
    showToast(`THEME: ${theme.name}`);
  }
  window.applyTheme = applyTheme;

  // Dropdown Theme Selector
  if (selectThemeDropdown) {
    selectThemeDropdown.addEventListener('change', (e) => {
      const idx = parseInt(e.target.value, 10);
      engine.themeIndex = idx;
      applyTheme(engine.theme);
    });
  }

  if (themeChipBtns) {
    themeChipBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-theme'), 10);
        engine.themeIndex = idx;
        applyTheme(engine.theme);
      });
    });
  }

  // Template Category Filter Tabs (All / Light / Dark)
  if (templateTabBtns) {
    templateTabBtns.forEach((tab) => {
      tab.addEventListener('click', () => {
        templateTabBtns.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.getAttribute('data-filter');
        themeChipBtns.forEach((btn) => {
          const category = btn.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            btn.classList.remove('is-filtered-out');
          } else {
            btn.classList.add('is-filtered-out');
          }
        });
      });
    });
  }

  // --- 8. RESET LAYOUT ---
  if (btnQuickReset) {
    btnQuickReset.addEventListener('click', () => {
      safeStorageRemove('media_left');
      safeStorageRemove('media_top');
      safeStorageRemove('broadcast_media_size');
      safeStorageRemove('text_left');
      safeStorageRemove('text_top');
      safeStorageRemove('broadcast_text_size');
      safeStorageRemove('clock_left');
      safeStorageRemove('clock_top');
      safeStorageRemove('unified_left');
      safeStorageRemove('unified_top');
      safeStorageRemove('broadcast_unified_stack');
      safeStorageRemove('broadcast_show_marquee');
      safeStorageRemove('broadcast_marquee_text');
      safeStorageRemove('broadcast_marquee_color');
      safeStorageRemove('broadcast_marquee_size');
      safeStorageRemove('broadcast_marquee_speed');
      safeStorageRemove('broadcast_marquee_pos');
      isMarqueeVisible = false;
      marqueeText = DEFAULT_MARQUEE_TEXT;
      marqueeColor = 'theme';
      marqueeSize = 'xxl';
      marqueeSpeed = 'normal';
      marqueePos = 'bottom';
      updateMarqueeUI();

      setUnifiedStack(false, true);

      if (mediaCard) {
        mediaCard.style.left = '';
        mediaCard.style.top = '';
        mediaCard.style.right = '';
        mediaCard.style.bottom = '';
      }
      setMediaSize('m');
      qrController.reset(); syncQrControls();

      if (textBanner) {
        textBanner.style.left = '';
        textBanner.style.top = '';
        textBanner.style.right = '';
        textBanner.style.bottom = '';
      }
      setTextSize('m');

      if (clockWidget) {
        clockWidget.style.left = '';
        clockWidget.style.top = '';
        clockWidget.style.right = '';
        clockWidget.style.bottom = '';
      }

      if (unifiedCard) {
        unifiedCard.style.left = '';
        unifiedCard.style.top = '';
        unifiedCard.style.right = '';
        unifiedCard.style.bottom = '';
      }

      showToast('LAYOUT RESET');
    });
  }

  // --- 9. DRAWER & IDLE CONTROLS ---
  let lastFocusedElement = null;

  function resetIdle() {
    document.body.classList.remove('is-idle');
    if (idleTimer) clearTimeout(idleTimer);
    if (!isDrawerOpen && isAutohideEnabled && !cleanScreen) {
      idleTimer = setTimeout(() => {
        document.body.classList.add('is-idle');
      }, 3000);
    }
  }

  ['mousemove', 'pointerdown', 'keydown', 'touchstart'].forEach((evt) => {
    window.addEventListener(evt, resetIdle, { passive: true });
  });

  let drawerFocusTimeout = null;

  function openDrawer() {
    if(appRunning){returnToSetup();return;}
    isDrawerOpen = true;
    lastFocusedElement = (document.activeElement && document.activeElement !== document.body) ? document.activeElement : menuFab;
    document.body.classList.remove('is-idle');
    if (idleTimer) clearTimeout(idleTimer);
    settingsDrawer.classList.remove('hidden');
    settingsDrawer.removeAttribute('inert');
    if (menuFab) menuFab.setAttribute('aria-expanded', 'true');
    if (drawerFocusTimeout) clearTimeout(drawerFocusTimeout);
    if (settingsCloseBtn) {
      drawerFocusTimeout = setTimeout(() => {
        if (isDrawerOpen) settingsCloseBtn.focus();
      }, 50);
    }
  }

  function closeDrawer() {
    if(!appRunning){startStudio();return;}
    if (drawerFocusTimeout) {
      clearTimeout(drawerFocusTimeout);
      drawerFocusTimeout = null;
    }
    isDrawerOpen = false;
    settingsDrawer.classList.add('hidden');
    settingsDrawer.setAttribute('inert','');
    if (menuFab) menuFab.setAttribute('aria-expanded', 'false');
    resetIdle();
    const targetToFocus = (lastFocusedElement && lastFocusedElement !== document.body) ? lastFocusedElement : menuFab;
    if (targetToFocus && typeof targetToFocus.focus === 'function') {
      targetToFocus.focus();
    }
  }

  if (settingsDrawer) {
    settingsDrawer.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        const focusable = settingsDrawer.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const focusableArr = Array.from(focusable).filter(el => !el.disabled && el.offsetParent !== null);
        if (focusableArr.length === 0) return;

        const first = focusableArr[0];
        const last = focusableArr[focusableArr.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    });
  }

  if (menuFab) menuFab.addEventListener('click', () => isDrawerOpen ? closeDrawer() : openDrawer());
  if (settingsCloseBtn) settingsCloseBtn.addEventListener('click',startStudio);
  if (settingsDrawer) {
    const backdrop = settingsDrawer.querySelector('.settings-backdrop');
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
  }

  if (toggleAutohide) {
    toggleAutohide.addEventListener('change', (e) => {
      isAutohideEnabled = e.target.checked;
      safeStorageSet('broadcast_autohide_menu', isAutohideEnabled.toString());
      resetIdle();
      showToast(isAutohideEnabled ? 'AUTO-HIDE: ON' : 'AUTO-HIDE: OFF');
    });
  }

  // Fullscreen
  if (btnQuickFullscreen) {
    btnQuickFullscreen.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
        showToast('FULLSCREEN');
      } else {
        document.exitFullscreen().catch(() => {});
        showToast('EXIT FULLSCREEN');
      }
    });
  }

  // --- 10. MICROPHONE & AUDIO ---
  let micPending=false;
  async function initAudio() {
    if(micPending||isMicActive)return;
    micPending=true;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') await audioCtx.resume();

      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        micStream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
        });

        if(studioMode!=='reactive'){micStream.getTracks().forEach(t=>t.stop());micStream=null;return false;}
        const source = audioCtx.createMediaStreamSource(micStream);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.8;
        source.connect(analyser);

        isMicActive = true;
        updateMicUI(true);
        if (micPrompt) micPrompt.classList.add('hidden');
        showToast('MICROPHONE ACTIVE');
        return true;
      }
      throw new Error('Microphone API unavailable');
    } catch (_) {
      isMicActive = false;
      updateMicUI(false);
      if (micPrompt) micPrompt.classList.add('hidden');
      showToast('MIC UNAVAILABLE · USE LOCALHOST / HTTPS AND ALLOW ACCESS');
      return false;
    } finally {micPending=false;}
  }

  function updateMicUI(active) {
    if (btnToggleMic) {
      btnToggleMic.classList.toggle('muted', !active);
      btnToggleMic.innerHTML = `<span class="mic-dot">●</span><span>MICROPHONE: ${active ? 'ACTIVE' : 'MUTED'}</span>`;
    }
  }

  function toggleMic() {
    if(isMicActive){stopMic();showToast('MICROPHONE OFF');}
    else setStudioMode('reactive',true);
  }

  if (btnToggleMic) btnToggleMic.addEventListener('click', toggleMic);
  if (micPrompt) micPrompt.addEventListener('click', (e) => { e.stopPropagation(); setStudioMode('reactive',true); });
  updateMicUI(false);

  // PWA Installation Handlers
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    // Installation is available in Studio, never as an unsolicited overlay.
  });

  async function triggerPwaInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        showToast('INSTALLING APP...');
      }
      deferredPrompt = null;
      if (pwaInstallBanner) pwaInstallBanner.classList.add('hidden');
    } else {
      const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
      if (isIos) {
        showToast('TAP SHARE ⎋ → ADD TO HOME SCREEN ⊞', 4000);
      } else {
        showToast('PWA READY / USE BROWSER MENU ⊞', 3000);
      }
    }
  }

  if (btnPwaInstall) btnPwaInstall.addEventListener('click', triggerPwaInstall);
  if (btnInstallPwaDrawer) btnInstallPwaDrawer.addEventListener('click', triggerPwaInstall);
  if (btnPwaDismiss) {
    btnPwaDismiss.addEventListener('click', () => {
      if (pwaInstallBanner) pwaInstallBanner.classList.add('hidden');
      safeStorageSet('broadcast_pwa_dismissed', 'true');
    });
  }

  function sampleAudio() {
    if (studioMode!=='reactive' || !analyser || !isMicActive) {
      const t = performance.now() * 0.001;
      const synthVol = studioMode==='ambient' ? 0.15+Math.sin(t*0.9)*0.08 : 0.035+Math.sin(t*0.55)*0.015;
      audioData.rawFreq=null;audioData.rawWave=null;
      audioData.volume = synthVol;
      audioData.bass = synthVol * 1.3;
      audioData.mid = synthVol * 0.8;
      audioData.high = synthVol * 0.5;
      audioData.isSpeaking = false;
      return;
    }

    const bufferLength = analyser.frequencyBinCount;
    const freqData = new Uint8Array(bufferLength);
    const timeData = new Uint8Array(bufferLength);

    analyser.getByteFrequencyData(freqData);
    analyser.getByteTimeDomainData(timeData);

    audioData.rawFreq = freqData;
    audioData.rawWave = timeData;

    let sumSquares = 0;
    for (let i = 0; i < timeData.length; i++) {
      const norm = (timeData[i] - 128) / 128;
      sumSquares += norm * norm;
    }
    const rms = Math.sqrt(sumSquares / timeData.length);
    audioData.volume = Math.min(1.0, rms * 4.2 * sensitivity);

    let bassSum = 0; for (let i = 0; i < 8; i++) bassSum += freqData[i];
    let midSum = 0; for (let i = 8; i < 32; i++) midSum += freqData[i];
    let highSum = 0; for (let i = 32; i < 90; i++) highSum += freqData[i];

    audioData.bass = Math.min(1.0, (bassSum / (8 * 255)) * 2.4 * sensitivity);
    audioData.mid = Math.min(1.0, (midSum / (24 * 255)) * 2.2 * sensitivity);
    audioData.high = Math.min(1.0, (highSum / (58 * 255)) * 2.5 * sensitivity);
    audioData.isSpeaking = audioData.volume > 0.06;
  }

  // --- 11. KEYBOARD SHORTCUTS ---
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if(appRunning){e.preventDefault();returnToSetup();return;}
      if(!appRunning)return;
      if (isDrawerOpen) {
        e.preventDefault();
        closeDrawer();
        return;
      } else if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
        return;
      }
    }

    if(!appRunning)return;
    if(externalPreset&&!['Q','H','F'].includes(e.key.toUpperCase()))return;
    if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(document.activeElement?.tagName) || document.activeElement?.isContentEditable) return;

    const upperKey = e.key.toUpperCase();

    if (upperKey === 'Q') { if (!e.repeat) triggerQr(); }
    else if (upperKey === 'R') {
      startAutoRotation();
      const info = engine.randomize();
      updateSceneUI(engine.currentSceneInfo, false);
      showToast(`RANDOM: ${info.scene.replace(/^CH \d+ \/\/ /, '')}`);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const sc = engine.nextScene();
      updateSceneUI(sc);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const sc = engine.prevScene();
      updateSceneUI(sc);
    } else if (['1', '2', '3', '4', '5', '6', '7', '8'].includes(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      const sc = engine.setScene(idx);
      stopAutoRotation();
      updateSceneUI(sc, false);
      showToast(`LOCKED: ${sc.name.replace(/^CH \d+ \/\/ /, '')}`);
    } else if (e.code === 'Space') {
      e.preventDefault();
      const theme = engine.nextTheme();
      applyTheme(theme);
    } else if (upperKey === 'T') {
      setMarqueeVisible(!isMarqueeVisible);
    } else if (upperKey === 'S') {
      isSpectrogramVisible = !isSpectrogramVisible;
      safeStorageSet('broadcast_show_spectrogram', isSpectrogramVisible.toString());
      if (toggleSpectrogram) toggleSpectrogram.checked = isSpectrogramVisible;
      updateSpectrogram();
      showToast(isSpectrogramVisible ? 'SPECTROGRAM: ON' : 'SPECTROGRAM: OFF');
    } else if (upperKey === 'F') {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
        showToast('FULLSCREEN');
      } else {
        document.exitFullscreen().catch(() => {});
        showToast('EXIT FULLSCREEN');
      }
    } else if (upperKey === 'H') {
      setClean(!cleanScreen);
    } else if (upperKey === 'M') {
      toggleMic();
    }
  });

  // --- 12. INITIALIZATION ---
  try {
    const savedShowMedia = safeStorageGet('broadcast_show_media');
    if (savedShowMedia !== null) isMediaVisible = savedShowMedia === 'true';
    if (toggleMediaCard) toggleMediaCard.checked = isMediaVisible;

    const savedShowText = safeStorageGet('broadcast_show_text');
    if (savedShowText !== null) isTextVisible = savedShowText === 'true';
    if (toggleTextBanner) toggleTextBanner.checked = isTextVisible;

    if (toggleProfilePhoto) toggleProfilePhoto.checked = isProfileVisible;
    if (profileUploadRow) profileUploadRow.classList.toggle('hidden', !isProfileVisible);
    if (profileUrlRow) profileUrlRow.classList.toggle('hidden', !isProfileVisible);

    const savedQrUrl = safeStorageGet('broadcast_qr_url');
    if (savedQrUrl && inputQrLink) inputQrLink.value = savedQrUrl;

    const savedBannerText = safeStorageGet('broadcast_banner_text');
    if (savedBannerText && inputBannerText) inputBannerText.value = savedBannerText;

    if (toggleQrCta) toggleQrCta.checked = isQrCtaVisible;
    if (qrCtaInputRow) qrCtaInputRow.classList.toggle('hidden', !isQrCtaVisible);

    if (toggleQrUrl) toggleQrUrl.checked = isQrUrlVisible;
    if (qrUrlInputRow) qrUrlInputRow.classList.toggle('hidden', !isQrUrlVisible);

    if (toggleQrEnable) toggleQrEnable.checked = isQrEnabled;
    if (mediaQrFields) mediaQrFields.classList.toggle('hidden', !isQrEnabled);

    if (toggleImgEnable) toggleImgEnable.checked = isImgEnabled;
    if (mediaImgFields) mediaImgFields.classList.toggle('hidden', !isImgEnabled);

    if (toggleClockWidget) toggleClockWidget.checked = isClockVisible;
    if (clockWidget) clockWidget.classList.toggle('hidden', !isClockVisible);
    if (groupClockBody) groupClockBody.style.display = isClockVisible ? 'flex' : 'none';

    if (toggleClockSeconds) toggleClockSeconds.checked = isClockSeconds;
    if (toggleClockDate) toggleClockDate.checked = isClockDate;
    if (clockDateRow) clockDateRow.classList.toggle('hidden', !isClockDate);

    if (toggleSpectrogram) toggleSpectrogram.checked = isSpectrogramVisible;
    if (toggleMarquee) toggleMarquee.checked = isMarqueeVisible;
    if (inputMarqueeText) inputMarqueeText.value = marqueeText;

    const savedAutohide = safeStorageGet('broadcast_autohide_menu');
    if (savedAutohide !== null) {
      isAutohideEnabled = savedAutohide === 'true';
      if (toggleAutohide) toggleAutohide.checked = isAutohideEnabled;
    }
  } catch (_) {}

  const savedMotionStyle = safeStorageGet('broadcast_motion_style');
  if (savedMotionStyle) {
    setMotionStyle(savedMotionStyle);
  } else {
    setMotionStyle('minimal');
  }

  setMediaSize(currentMediaSize, false);
  renderMediaContent();
  setTextSize(currentTextSize, false);
  renderTitleCard();
  updateClock();
  setUnifiedStack(isUnifiedStack, false);
  updateSpectrogram();
  updateMarqueeUI();
  updateOverlaysCountBadge();
  resetIdle();

  if (btnQuickReset) {
    btnQuickReset.addEventListener('click', () => {
      resetToCleanSlate();
      setMotionStyle('minimal');
      setStudioMode('background');
      stopAutoRotation();
      engine.setScene(7);engine.themeIndex=12;applyTheme(engine.theme);updateSceneUI(engine.currentSceneInfo,false);
      for(const [id,value] of [['studio-intensity',50],['studio-speed',50],['studio-sensitivity',100],['studio-interval',20]]){const el=document.getElementById(id);el.value=value;el.dispatchEvent(new Event('input'));}
      showToast('IMPOSTAZIONI RIPRISTINATE');
    });
  }

  // Initial atmosphere and scene
  const scene=storedNumber('avr_scene',7,0,engine.scenes.length-1);
  engine.setScene(Math.floor(scene));engine.themeIndex=12;
  const savedThemeIdx = safeStorageGet('broadcast_theme_index');
  if (savedThemeIdx !== null && !isNaN(parseInt(savedThemeIdx, 10))) {
    const sIdx = parseInt(savedThemeIdx, 10);
    if (sIdx >= 0 && sIdx < engine.themes.length) {
      engine.themeIndex = sIdx;
    }
  }
  applyTheme(engine.theme);
  updateSceneUI(engine.currentSceneInfo, false);
  if(safeStorageGet('avr_autorotate')==='true')startAutoRotation();else stopAutoRotation();
  statusToast?.classList.remove('visible');

  // Presets contain only whitelisted scalar configuration values, never uploaded images.
  const allowedKeys=new Set(['avr_catalog_preset','avr_external_speed','avr_mode','avr_format','avr_launch_fullscreen','avr_scene','avr_intensity','avr_speed','avr_sensitivity','avr_rotation','avr_autorotate','avr_qr_period','avr_qr_hold','avr_qr_position','avr_title_position','avr_image_position','avr_subtitle','avr_color_foreground','avr_color_accent','avr_color_background','broadcast_theme_index','broadcast_motion_style','broadcast_show_text','broadcast_show_media','broadcast_show_qr','broadcast_show_img','broadcast_show_clock','broadcast_show_marquee','broadcast_show_spectrogram','broadcast_unified_stack','broadcast_banner_text','broadcast_marquee_text','broadcast_marquee_color','broadcast_marquee_size','broadcast_text_size','broadcast_media_size','broadcast_qr_mode','broadcast_qr_size','broadcast_qr_effect','broadcast_qr_url','broadcast_qr_x','broadcast_qr_y']);
  function snapshot(){const settings={};for(const k of allowedKeys){const v=safeStorageGet(k);if(v!==null)settings[k]=v;}return {schema:1,settings};}
  function restoreConfig(data,launch=false){
    if(!data||data.schema!==1||!data.settings||Array.isArray(data.settings)||typeof data.settings!=='object')throw Error('Formato preset non valido');
    for(const [k,v] of Object.entries(data.settings)){if(!allowedKeys.has(k)||typeof v!=='string'||v.length>500)throw Error('Impostazione non valida');if(k==='broadcast_qr_url'&&!window.AVRQr.normalizeLink(v))throw Error('URL non valido');}
    for(const k of allowedKeys)safeStorageRemove(k);for(const [k,v] of Object.entries(data.settings))safeStorageSet(k,v);
    if(launch)safeStorageSet('avr_launch_restored','true');else safeStorageSet('avr_open_restored','true');location.reload();
  }
  function readPresets(){try{const p=JSON.parse(safeStorageGet('avr_presets')||'[]');return Array.isArray(p)?p:[];}catch(_){return [];}}
  function refreshPresets(){const el=byId('preset-list');el.textContent='';readPresets().forEach((p,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=p.name;el.appendChild(o);});byId('preset-load').disabled=byId('preset-delete').disabled=!el.options.length;}
  function presetStatus(s){byId('preset-status').textContent=s;}
  byId('preset-save').addEventListener('click',()=>{const name=byId('preset-name').value.trim();if(!name){presetStatus('Inserisci un nome.');return;}const p=readPresets(),i=p.findIndex(x=>x.name===name);if(i<0){if(p.length>=20){presetStatus('Massimo 20 preset.');return;}p.push({name,data:snapshot()});}else p[i]={name,data:snapshot()};safeStorageSet('avr_presets',JSON.stringify(p));refreshPresets();presetStatus('Preset salvato.');});
  byId('preset-load').addEventListener('click',()=>{try{restoreConfig(readPresets()[+byId('preset-list').value].data);}catch(e){presetStatus(e.message);}});
  byId('preset-delete').addEventListener('click',()=>{const p=readPresets();p.splice(+byId('preset-list').value,1);safeStorageSet('avr_presets',JSON.stringify(p));refreshPresets();presetStatus('Preset eliminato.');});
  function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
  byId('config-export').addEventListener('click',()=>downloadBlob(new Blob([JSON.stringify(snapshot(),null,2)],{type:'application/json'}),'audio-visual-react.json'));
  byId('config-import').addEventListener('click',()=>byId('config-file').click());
  byId('config-file').addEventListener('change',async e=>{try{const file=e.target.files[0];if(!file||file.size>65536)throw Error('File non valido o troppo grande');restoreConfig(JSON.parse(await file.text()));}catch(err){presetStatus(err.message);}finally{e.target.value='';}});
  refreshPresets();
  const clipBtn=byId('record-clip'),clipStatus=byId('clip-status');
  const canRecord=typeof MediaRecorder!=='undefined'&&typeof canvas.captureStream==='function';
  clipBtn.disabled=!canRecord;if(!canRecord)clipStatus.textContent='Esportazione non supportata da questo browser. Usa uno screen recorder.';
  clipBtn.addEventListener('click',()=>{
    if(clipRecorder?.state==='recording'){clipRecorder.stop();return;}
    if(!canRecord)return;
    try{const stream=canvas.captureStream(30),chunks=[];const mime=['video/webm;codecs=vp8','video/mp4','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));clipRecorder=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:4000000}:{});let timer;
      clipRecorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
      clipRecorder.onstop=()=>{clearTimeout(timer);stream.getTracks().forEach(t=>t.stop());const type=clipRecorder.mimeType||'video/webm';if(chunks.length)downloadBlob(new Blob(chunks,{type}),'avr-clip.'+(type.includes('mp4')?'mp4':'webm'));clipBtn.textContent='Esporta video';byId('start-studio').disabled=false;clipStatus.textContent='Clip terminata.';clipRecorder=null;};
      clipRecorder.onerror=()=>{clipStatus.textContent='Registrazione non riuscita.';if(clipRecorder?.state==='recording')clipRecorder.stop();};
      clipRecorder.start(1000);clipBtn.textContent='Interrompi e salva';byId('start-studio').disabled=true;const seconds=+byId('clip-duration').value;clipStatus.textContent='Registrazione '+seconds+' s · solo visual';timer=setTimeout(()=>{if(clipRecorder?.state==='recording')clipRecorder.stop();},seconds*1000);
    }catch(_){clipStatus.textContent='Esportazione non disponibile. Usa uno screen recorder.';}
  });
  // Catalog: static image cards, one active renderer, no hidden animation work.
  const C=window.AVRCatalog,home=byId('catalog-home'),grid=byId('catalog-grid');
  let chosen=C.find(safeStorageGet('avr_catalog_preset'))||C.entries[0],activeId=safeStorageGet('avr_catalog_preset')||'',lang=['it','en','es'].includes(safeStorageGet('avr_language'))?safeStorageGet('avr_language'):'it',filter='all';
  const langIndex=()=>({en:0,it:1,es:2})[lang],tr=k=>C.dict[lang][k];
  let eco=safeStorageGet('avr_eco')!=='false';
  const ext=byId('external-visual'), speedInput=byId('external-speed');
  function stopExternal(){clearTimeout(externalTimeout);externalTimeout=null;if(externalFrame){externalFrame.remove();externalFrame=null;}ext.hidden=true;ext.style.backgroundImage='';document.body.classList.remove('avr-external');externalPreset=null;}
  function sendExternal(){if(!externalFrame||!externalPreset)return;const w=externalFrame.contentWindow;if(!w)return;w.postMessage({type:'avr-quality',eco},'*');w.postMessage({type:'param',name:externalPreset.param,value:externalPreset.rate*(.25+1.5*Number(speedInput.value)/100)},'*');}
  function externalFailed(){clearTimeout(externalTimeout);if(externalFrame){externalFrame.remove();externalFrame=null;}byId('external-status').textContent=tr('fallback');}
  function mountExternal(p){stopExternal();externalPreset=p;document.body.classList.add('avr-external');ext.hidden=false;ext.style.backgroundImage='url("'+p.thumb+'")';byId('external-name').textContent=p.name;byId('external-status').textContent='';byId('external-format').value=format;speedInput.value=safeStorageGet('avr_external_speed')||'50';byId('external-speed-value').textContent=speedInput.value+'%';const frame=document.createElement('iframe');frame.title=p.name;frame.setAttribute('sandbox','allow-scripts');frame.setAttribute('tabindex','-1');frame.setAttribute('aria-hidden','true');frame.src=p.src;externalFrame=frame;frame.style.opacity='0';frame.addEventListener('error',()=>{if(externalFrame===frame)externalFailed();});frame.addEventListener('load',sendExternal);ext.appendChild(frame);externalTimeout=setTimeout(()=>{if(externalFrame===frame)externalFailed();},5000);}
  window.addEventListener('message',e=>{if(!externalFrame||e.source!==externalFrame.contentWindow)return;if(e.data?.type==='avr-shader-ready'){clearTimeout(externalTimeout);externalFrame.style.opacity='1';sendExternal();}else if(e.data?.type==='avr-shader-error')externalFailed();});
  speedInput.addEventListener('input',()=>{byId('external-speed-value').textContent=speedInput.value+'%';safeStorageSet('avr_external_speed',speedInput.value);sendExternal();});
  byId('external-format').addEventListener('change',()=>{byId('studio-format').value=byId('external-format').value;byId('studio-format').dispatchEvent(new Event('change'));});
  function syncExternalUi(){const external=!!externalPreset;studioTabs.forEach(b=>{b.hidden=external&&['audio','playback'].includes(b.dataset.studioTab);});clipBtn.disabled=external||!canRecord;clipStatus.textContent=external?'Per registrare questo visual usa OBS o uno screen recorder.':(!canRecord?'Esportazione non supportata da questo browser.':'');}
  function closeGallery(){galleryOpen=false;home.hidden=true;document.body.classList.remove('avr-gallery');settingsDrawer.removeAttribute('inert');if(chosen.src)mountExternal(chosen);else stopExternal();syncExternalUi();fitStage();renderMediaContent();}
  function showGallery(){if(clipRecorder?.state==='recording')clipRecorder.stop();clearTimeout(idleTimer);document.body.classList.remove('is-idle');galleryOpen=true;stopMic();stopExternal();qrController.configure(false,inputQrLink.value.trim());home.hidden=false;document.body.classList.add('avr-gallery');settingsDrawer.setAttribute('inert','');renderCatalog();}
  function applyChosen(){if(activeId!==chosen.id){resetToCleanSlate();qrController.setMode('off');setImgEnabled(false);syncQrControls();syncProgressive();stopAutoRotation();setMotionStyle('minimal');setStudioMode(chosen.mode||'background');engine.setScene(chosen.scene??7);engine.themeIndex=chosen.theme??12;applyTheme(engine.theme);updateSceneUI(engine.currentSceneInfo,false);for(const [id,value] of [['studio-intensity',50],['studio-speed',50]]){const el=byId(id);el.value=value;el.dispatchEvent(new Event('input'));}safeStorageRemove('avr_external_speed');activeId=chosen.id;safeStorageSet('avr_catalog_preset',activeId);}closeGallery();showStudioTab('visual');}
  function updateSelection(){byId('catalog-selected').textContent=chosen.name+' · '+chosen.cat[langIndex()];grid.querySelectorAll('.catalog-card').forEach(b=>{const on=b.dataset.id===chosen.id;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));});}
  function renderCatalog(){const catIndex=langIndex();document.documentElement.lang=lang;document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=tr(el.dataset.i18n);});byId('catalog-back').textContent='← '+tr('back');byId('catalog-language').value=lang;byId('catalog-eco').checked=eco;byId('catalog-resume').disabled=!safeStorageGet('avr_last_session');
    const filters=byId('catalog-filter');filters.textContent='';const cats=['all',...new Set(C.entries.map(p=>p.cat[0]))];for(const k of cats){const o=document.createElement('option');o.value=k;o.textContent=k==='all'?tr('all'):C.entries.find(p=>p.cat[0]===k).cat[catIndex];filters.appendChild(o);}filters.value=filter;
    const visible=C.entries.filter(p=>filter==='all'||p.cat[0]===filter);if(!visible.some(p=>p.id===chosen.id))chosen=visible[0]||C.entries[0];
    grid.textContent='';for(const p of visible){const b=document.createElement('button');b.type='button';b.className='catalog-card';b.dataset.id=p.id;const image=document.createElement('div');image.className='catalog-thumb '+(p.css||'');if(p.thumb){const img=document.createElement('img');img.src=p.thumb;img.alt='';img.loading='lazy';img.decoding='async';image.appendChild(img);}const title=document.createElement('strong');title.textContent=p.name;const meta=document.createElement('span');meta.textContent=p.cat[catIndex];b.appendChild(image);b.appendChild(title);b.appendChild(meta);b.addEventListener('click',()=>{chosen=p;updateSelection();});b.addEventListener('dblclick',()=>{chosen=p;applyChosen();startStudio();});grid.appendChild(b);}updateSelection();
  }
  byId('catalog-filter').addEventListener('change',e=>{filter=e.target.value;renderCatalog();});
  byId('catalog-language').addEventListener('change',e=>{lang=e.target.value;safeStorageSet('avr_language',lang);renderCatalog();});
  byId('catalog-eco').addEventListener('change',e=>{eco=e.target.checked;safeStorageSet('avr_eco',String(eco));sendExternal();});
  byId('catalog-play').addEventListener('click',()=>{applyChosen();startStudio();});
  byId('catalog-customize').addEventListener('click',applyChosen);
  byId('catalog-back').addEventListener('click',showGallery);
  byId('catalog-my').addEventListener('click',()=>{const p=C.find(activeId);if(p)chosen=p;applyChosen();showStudioTab('studio');byId('preset-list').focus();});
  byId('catalog-resume').addEventListener('click',()=>byId('resume-session').click());
  showGallery();
  syncProgressive();applyCardPositions();
  if(!isMediaVisible&&!isImgEnabled){qrController.setMode('off');syncQrControls();syncProgressive();}
  isDrawerOpen=true;fitStage();
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  setTimeout(()=>{document.body.classList.remove('avr-boot');splash.setAttribute('aria-hidden','true');splash.classList.add('splash-done');setTimeout(()=>{splash.hidden=true;},reduced?0:200);},reduced?0:550);
  if(safeStorageGet('avr_open_restored')==='true'){safeStorageRemove('avr_open_restored');closeGallery();showStudioTab('visual');}
  if(safeStorageGet('avr_launch_restored')==='true'){safeStorageRemove('avr_launch_restored');closeGallery();if(studioMode==='reactive'){byId('setup-status').textContent='Sessione ripristinata. Tocca Avvia per attivare il microfono.';}else setTimeout(()=>startStudio(),650);}
  byId('resume-session').disabled=!safeStorageGet('avr_last_session');

  // --- 13. MAIN LOOP ---
  let lastTime = performance.now();
  function loop(now) {
    if(document.hidden||galleryOpen||externalPreset||now-lastTime<(appRunning?(eco?32:15):32)){lastTime=galleryOpen||externalPreset?now:lastTime;requestAnimationFrame(loop);return;}
    const dt = Math.min((now - lastTime) * 0.001, 0.1);
    lastTime = now;

    sampleAudio();
    const amount=intensity*2;
    const frame={...audioData,volume:Math.min(1,audioData.volume*amount),bass:Math.min(1,audioData.bass*amount),mid:Math.min(1,audioData.mid*amount),high:Math.min(1,audioData.high*amount)};
    engine.studioIntensity=intensity;engine.studioMode=studioMode;
    engine.render(frame, dt*(0.2+1.6*speed));
    if (isSpectrogramVisible) updateSpectrogram();

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Service Worker
  if ('serviceWorker' in navigator && location.protocol !== 'file:' && window.isSecureContext) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }
});
