/* node tests/qr.test.cjs — real QR encoder, simulated DOM and clock */
function run(qr, controller, URLClass) {
  function check(v,msg){if(!v)throw Error(msg);}
  let now=0,id=0;const tasks=new Map(),storage=new Map(),rects=[],checks=[];
  const set=(fn,ms,repeat=false)=>{tasks.set(++id,{fn,t:now+ms,ms,repeat});return id;};
  const clear=i=>tasks.delete(i);
  function tick(ms){const end=now+ms;while(true){const next=[...tasks].filter(([_,v])=>v.t<=end).sort((a,b)=>a[1].t-b[1].t)[0];if(!next)break;const [k,v]=next;now=v.t;if(v.repeat)v.t+=v.ms;else tasks.delete(k);v.fn();}now=end;}
  function el(tag='div',record=false){const c={fillStyle:'',strokeStyle:'',fillRect(...a){if(record)rects.push([this.fillStyle,...a]);},strokeRect(){},clearRect(){}};return {tagName:tag.toUpperCase(),style:{},hidden:true,children:[],appendChild(x){this.children.push(x);},getContext(){return c;},setAttribute(){},addEventListener(){},get offsetWidth(){return parseInt(this.style.width)||0;},getBoundingClientRect(){return {left:12,top:12};},setPointerCapture(){},animate(){return {cancel(){}};},toDataURL(){return 'data:image/png;base64,AA';}};}
  const doc={documentElement:{tagName:'html'},createElement:tag=>el(tag)};
  const root={addEventListener(){},matchMedia(){return {matches:false};},devicePixelRatio:1};
  root.QRCode=new Function('document','navigator','window','CanvasRenderingContext2D',qr+';return QRCode;')(doc,{userAgent:'test'},root,function(){});
  const mod=new Function('window','document','innerWidth','innerHeight','setTimeout','clearTimeout','setInterval','clearInterval','URL',controller+';return window.AVRQr;')(root,doc,1280,720,(f,m)=>set(f,m),clear,(f,m)=>set(f,m,true),clear,URLClass);
  const overlay=el(),canvas=el('canvas',true),status=el();
  const c=mod.create({overlay,canvas,status,save:(k,v)=>storage.set(k,String(v)),read:k=>storage.get(k)??null});
  c.configure(true,'https://emanuelebdc.com');
  check(c.visible&&!overlay.hidden,'AUTO initial appearance: '+status.textContent);
  check(canvas.width===canvas.height&&canvas.width>0,'Square raster');
  const black=rects.filter(x=>x[0]==='#000');check(rects[0][0]==='#fff'&&black.length>0&&black.every(x=>x[1]>=32&&x[2]>=32&&x[1]+x[3]<=canvas.width-32&&x[2]+x[4]<=canvas.height-32),'4 modules quiet zone');
  checks.push('Bundled QR encoder and four-module quiet zone');
  tick(7999);check(c.visible,'visible until 8s');tick(1);check(!c.visible,'hidden at 8s');tick(240);check(overlay.hidden,'exit completes');tick(21759);check(!c.visible,'hidden before 30s');tick(1);check(c.visible,'shows at 30s');tick(8000);check(!c.visible,'second hold ends');tick(22000);check(c.visible,'shows at 60s');
  checks.push('AUTO: 0s, 30s, 60s; hold 8s');
  c.setMode('off');tick(60000);check(!c.visible&&overlay.hidden,'OFF cancels schedule');
  c.setMode('always');tick(60000);check(c.visible,'ALWAYS persists');
  c.setMode('manual');check(!c.visible,'manual starts hidden');c.trigger();check(c.visible,'Q show');c.trigger();check(!c.visible,'Q hide');tick(60000);check(!c.visible,'manual has no timer');
  checks.push('OFF, ALWAYS, MANUAL and cancellation');
  c.setMode('always');const widths=[];for(const size of Object.keys(mod.SIZES)){c.setSize(size);widths.push(parseInt(overlay.style.width));}check(widths.every((w,i)=>w>=60&&w<=696&&(i===0||w>widths[i-1])),'Six distinct sizes at desktop viewport: '+widths);
  for(const effect of ['fade','zoom','glitch','slide','random']){c.setEffect(effect);check(c.effect===effect,'Effect selection');}
  check(storage.get('broadcast_qr_size')==='xxxl'&&storage.get('broadcast_qr_effect')==='random','Settings persisted');
  checks.push('Six desktop sizes, five effects, settings persistence');
  c.configure(true,'javascript:alert(1)');check(!c.visible&&overlay.hidden,'Invalid URL hidden');c.configure(true,'https://example.com');check(c.visible,'Recovery from invalid URL');c.configure(false,'https://example.com');tick(60000);check(!c.visible&&overlay.hidden,'Master off cancels timers');
  checks.push('Invalid URL, recovery, master off');return checks;
}
if(typeof require!=='undefined'&&require.main===module){const fs=require('node:fs'),path=require('node:path');const src=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');console.log(run(src('qrcode.min.js'),src('qr-overlay.js'),URL).join('\n'));}
if(typeof module!=='undefined')module.exports=run;
