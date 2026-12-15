/* Audio Visual React 5.7 — independent, locally generated QR overlay. */
(function (root) {
  'use strict';
  const MODES = ['off', 'always', 'auto', 'manual'];
  const SIZES = {s: 10, m: 15, l: 20, xl: 30, xxl: 40, xxxl: 60};
  const EFFECTS = ['fade', 'zoom', 'glitch', 'slide'];
  const PERIOD = 30000, HOLD = 8000, TRANSITION = 240;
  const valid = (value, values, fallback) => values.includes(value) ? value : fallback;
  function normalizeLink(value) {
    try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol) && u.hostname ? u.href : null; }
    catch (_) { return null; }
  }
  function create(options) {
    const {overlay, canvas, status, save, read} = options;
    let mode = valid(read('broadcast_qr_mode'), MODES, read('broadcast_show_qr') === 'false' ? 'off' : 'auto');
    let size = valid(read('broadcast_qr_size'), Object.keys(SIZES), 'xl');
    let effect = valid(read('broadcast_qr_effect'), [...EFFECTS, 'random'], 'fade');
    let enabled = false, renderedLink = '', visible = false, ready = false, moduleCount = 0;
    let period=[15,30,60,120].includes(+read('avr_qr_period'))?+read('avr_qr_period')*1000:PERIOD;
    let duration=[5,8,10].includes(+read('avr_qr_hold'))?+read('avr_qr_hold')*1000:HOLD;
    let position=valid(read('avr_qr_position'),['tl','tr','bl','br','custom'],'br');
    const bounds=()=>{const r=overlay.parentElement?.getBoundingClientRect();return {width:r?.width||innerWidth,height:r?.height||innerHeight,left:r?.left||0,top:r?.top||0};};
    let interval = null, hold = null, exit = null, animation = null, activeEffect = 'fade';
    const setStatus = s => { if (status) status.textContent = s; };
    function fit() {
      const {width,height}=bounds();const viewport=Math.min(width,height);
      const ideal = Math.max((moduleCount + 8) * 2, Math.round(viewport * SIZES[size] / 100));
      const cap = Math.max(1, viewport - 24);
      const pixels = Math.min(cap, ideal);
      overlay.style.width = pixels + 'px';
      const x = read('broadcast_qr_x'), y = read('broadcast_qr_y');
      if (position==='custom' && x !== null && y !== null && x !== '' && y !== '' && Number.isFinite(+x) && Number.isFinite(+y)) {
        overlay.style.left = Math.max(12, Math.min(width - pixels - 12, +x * Math.max(0, width - pixels))) + 'px';
        overlay.style.top = Math.max(12, Math.min(height - pixels - 12, +y * Math.max(0, height - pixels))) + 'px';
        overlay.style.right = 'auto'; overlay.style.bottom = 'auto';
      } else {
        overlay.style.left = position.endsWith('l')?'12px':'auto'; overlay.style.top = position.startsWith('t')?'12px':'auto'; overlay.style.right=position.endsWith('l')?'auto':'12px';overlay.style.bottom=position.startsWith('t')?'auto':'12px';
      }
    }
    function draw(raw) {
      const link = normalizeLink(raw);
      if (!link) { setStatus('Inserisci un URL HTTP o HTTPS valido.'); return false; }
      if (link === renderedLink && ready) return true;
      try {
        const scratch = document.createElement('div');
        const generator = new root.QRCode(scratch, {text:link, width:256, height:256, correctLevel:root.QRCode.CorrectLevel.M});
        const matrix = generator._oQRCode;
        const n = matrix.getModuleCount(), unit = 8, quiet = 4;
        canvas.width = canvas.height = (n + 2 * quiet) * unit;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#000';
        for (let row=0; row<n; row++) for (let col=0; col<n; col++) {
          if (matrix.isDark(row,col)) ctx.fillRect((col+quiet)*unit,(row+quiet)*unit,unit,unit);
        }
        moduleCount = n; renderedLink = link; ready = true;
        save('broadcast_qr_url', raw.trim()); fit(); setStatus('QR pronto · ' + mode.toUpperCase()); return true;
      } catch (_) { setStatus('Impossibile generare il QR. Prova un link più corto.'); return false; }
    }
    function frames(name) {
      if (name === 'zoom') return [{opacity:0,transform:'scale(.84)'},{opacity:1,transform:'none'}];
      if (name === 'slide') return [{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}];
      if (name === 'glitch') return [{opacity:0,transform:'translateX(-8px)'},{opacity:.6,transform:'translateX(5px)'},{opacity:1,transform:'none'}];
      return [{opacity:0},{opacity:1}];
    }
    function cancelAnimation() { if(animation) animation.cancel(); animation = null; }
    function animate(enter) {
      cancelAnimation();
      if (typeof canvas.animate !== 'function' || (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches)) return false;
      const f = frames(activeEffect);
      animation = canvas.animate(enter ? f : f.reverse(), {duration:TRANSITION,easing:'ease-out',fill:'none'});
      return true;
    }
    function hide(immediate=false) {
      clearTimeout(hold); hold=null; clearTimeout(exit); exit=null;
      if (!visible && overlay.hidden) return;
      visible=false; overlay.setAttribute('aria-hidden','true'); overlay.style.pointerEvents='none';
      if (!immediate && animate(false)) {
        exit=setTimeout(()=>{overlay.hidden=true;cancelAnimation();},TRANSITION);
      } else { cancelAnimation(); overlay.hidden=true; }
    }
    function show(timed=false) {
      if(!enabled || mode==='off' || !ready) return;
      clearTimeout(exit); exit=null; clearTimeout(hold); hold=null;
      if(!visible) {
        activeEffect=effect==='random' ? EFFECTS[Math.floor(Math.random()*EFFECTS.length)] : effect;
        overlay.hidden=false; overlay.setAttribute('aria-hidden','false'); overlay.style.pointerEvents='auto';
        visible=true; fit(); animate(true);
      }
      if(timed) hold=setTimeout(()=>hide(),duration);
    }
    function stop() { clearInterval(interval); interval=null; clearTimeout(hold); hold=null; }
    function restart() {
      stop(); hide(true);
      if(!enabled || mode==='off' || !ready) return;
      if(mode==='always') show();
      if(mode==='auto') { show(true); interval=setInterval(()=>show(true),period); }
    }
    function configure(on, raw) {
      const before=enabled, wasReady=ready;
      enabled=!!on;
      const ok=draw(raw);
      if (!ok) { stop(); hide(true); ready=false; return; }
      if(before!==enabled || !wasReady) restart();
      else if(!enabled) hide(true);
    }
    function setMode(v) {
      mode=valid(v,MODES,'auto'); save('broadcast_qr_mode',mode);
      save('broadcast_show_qr',String(mode!=='off')); restart();
      if(ready) setStatus('QR pronto · '+mode.toUpperCase());
    }
    function setSize(v) { size=valid(v,Object.keys(SIZES),'xl'); save('broadcast_qr_size',size); if(ready) fit(); }
    function setTiming(p,d){period=[15,30,60,120].includes(+p)?+p*1000:PERIOD;duration=[5,8,10].includes(+d)?+d*1000:HOLD;save('avr_qr_period',String(period/1000));save('avr_qr_hold',String(duration/1000));restart();}
    function setPosition(p){position=valid(p,['tl','tr','bl','br','custom'],'br');save('avr_qr_position',position);if(ready)fit();}
    function setEffect(v) { effect=valid(v,[...EFFECTS,'random'],'fade'); save('broadcast_qr_effect',effect); }
    function trigger() {
      if(!enabled || mode==='off' || !ready) return;
      if(mode==='always') { setMode('manual'); return; }
      if(visible) hide(); else show(mode==='auto');
    }
    function reset() {
      save('broadcast_qr_x',''); save('broadcast_qr_y','');
      overlay.style.left=''; overlay.style.top=''; overlay.style.right=''; overlay.style.bottom='';
      setPosition('br');setTiming(30,8);setSize('xl'); setEffect('fade'); setMode('auto');
    }
    let drag=null;
    overlay.addEventListener('pointerdown', e=>{
      if(!visible || (e.pointerType==='mouse' && e.button!==0)) return;
      const rect=overlay.getBoundingClientRect(); drag={id:e.pointerId,x:e.clientX-rect.left,y:e.clientY-rect.top};
      overlay.setPointerCapture(e.pointerId);
    });
    overlay.addEventListener('pointermove',e=>{
      if(!drag || drag.id!==e.pointerId) return;
      const w=overlay.offsetWidth;
      const b=bounds();const x=Math.max(12,Math.min(b.width-w-12,e.clientX-b.left-drag.x));
      const y=Math.max(12,Math.min(b.height-w-12,e.clientY-b.top-drag.y));
      overlay.style.left=x+'px'; overlay.style.top=y+'px'; overlay.style.right='auto';overlay.style.bottom='auto';
    });
    function endDrag(e) {
      if(!drag || drag.id!==e.pointerId) return;
      const r=overlay.getBoundingClientRect(), w=overlay.offsetWidth;
      const b=bounds();position='custom';save('avr_qr_position','custom');
      save('broadcast_qr_x',String((r.left-b.left)/Math.max(1,b.width-w)));
      save('broadcast_qr_y',String((r.top-b.top)/Math.max(1,b.height-w))); drag=null;
    }
    overlay.addEventListener('pointerup',endDrag); overlay.addEventListener('pointercancel',endDrag);
    root.addEventListener('resize',()=>{if(ready)fit();});
    return {configure,setMode,setSize,setEffect,setTiming,setPosition,fit,trigger,reset,get mode(){return mode;},get size(){return size;},get effect(){return effect;},get visible(){return visible;}};
  }
  root.AVRQr={create,normalizeLink,SIZES,PERIOD,HOLD};
})(window);
