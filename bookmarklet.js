(()=>{
if(location.origin!=='https://github.com')return;
if(document.getElementById('gitkit-panel'))return;
const key='gitkit.preferences.v1';let p={};try{p=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
const base={bg:'#101010',surface:'#191919',text:'#eeeeee',muted:'#a0a0a0',border:'#383838',accent:'#dddddd',success:'#a8c5ad',danger:'#d7a0a0',radius:14,spacing:8,blur:18,opacity:85,font:14,shadow:25,brightness:100,saturation:100,letter:0,line:150,buttonRadius:12,avatarRadius:50};
p.custom={...base,...p.custom};p.enabled=p.enabled||{};p.theme=typeof p.theme==='string'?p.theme:'Monochrome';
const themes=[{name:'Custom',...base},{name:'Monochrome',...base},{name:'Liquid Glass',...base,opacity:55,blur:32,radius:22},{name:'Paper',...base,bg:'#f5f5f5',surface:'#ffffff',text:'#222222',muted:'#666666',border:'#cccccc',accent:'#333333'}];
const families=['Slate','Mist','Graphite','Pearl','Ink','Frost','Smoke','Ash','Quartz','Obsidian','Cloud','Steel','Silver','Lunar','Carbon','Stone','Velvet','Dusk','Dawn','Glass'];
for(let i=0;i<496;i++){const h=(i*137.508)%360,s=i%5===0?0:8+i%24,l=8+(i%9)*3,light=i%7===0;themes.push({name:families[i%20]+' '+String(Math.floor(i/20)+1).padStart(2,'0'),...base,bg:'hsl('+h+' '+s+'% '+(light?92:l)+'%)',surface:'hsl('+h+' '+s+'% '+(light?97:l+5)+'%)',text:light?'#222222':'#eeeeee',muted:light?'#555555':'#b5b5b5',border:'hsl('+h+' '+s+'% '+(light?75:l+15)+'%)',radius:8+i%17,blur:i%4===0?28:0,opacity:i%4===0?65:100})}
const make=(tag,txt,parent)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;parent?.append(e);return e};
const host=make('div','',document.body);host.id='gitkit-panel';host.style.cssText='position:fixed;right:14px;top:65px;z-index:2147483647';const root=host.attachShadow({mode:'open'});
make('style',`:host{font:13px system-ui;color:#eee}*{box-sizing:border-box}section{width:min(440px,calc(100vw - 28px));max-height:min(80vh,calc(100dvh - 78px));overflow:auto;overscroll-behavior:contain;background:rgba(20,20,24,.66);-webkit-backdrop-filter:blur(26px) saturate(145%);backdrop-filter:blur(26px) saturate(145%);border:1px solid #ffffff38;border-radius:22px;padding:14px;box-shadow:0 18px 60px #0008}header,nav,.line{display:flex;align-items:center;gap:6px}header{justify-content:space-between}h2{font-size:17px;margin:0}small{color:#aaa}nav{margin:14px 0;flex-wrap:wrap}button,input,select,textarea{font:inherit;color:inherit;background:#252525;border:1px solid #444;border-radius:10px;padding:7px}button{cursor:pointer}button.active{background:#eee;color:#111}label{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:7px 0}input[type=range]{width:48%}input[type=color]{width:42px;height:30px;padding:3px}input[type=search],input[type=url],select,textarea{width:100%;margin:6px 0}a{color:#ddd}article{border:1px solid #333;border-radius:12px;padding:8px;margin:6px 0}p{line-height:1.5} .scroll{max-height:45vh;overflow:auto}
:host {
  --gitkit-ease: cubic-bezier(.2,.75,.25,1);
  opacity: 1;
  visibility: visible;
  transform-origin: top right;
  transition: opacity 160ms ease, transform 190ms var(--gitkit-ease), visibility 190ms;
}
:host([data-closed]) {
  opacity: 0;
  transform: translateY(-6px) scale(.985);
  visibility: hidden;
  pointer-events: none;
}
@starting-style {
  :host(:not([data-closed]):not([data-reduce-motion])) { opacity: 0; transform: translateY(-6px) scale(.985); }
}
header, nav { flex-wrap: wrap; }
button, input, select, textarea { background: rgba(36,36,40,.72); border-color: #ffffff35; }
button { transition: background-color 130ms ease, color 130ms ease, border-color 130ms ease, transform 130ms var(--gitkit-ease); }
@media (hover: hover) {
  button:not(.active):hover { background-color: #47474c; border-color: #ffffff60; }
}
button:active { transform: scale(.96); }
button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible {
  outline: 2px solid #c9d6ff;
  outline-offset: 2px;
}
article { background: #ffffff08; border-color: #ffffff25; }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  section { background: rgba(20,20,24,.94); }
}
:host([data-reduce-motion]), :host([data-reduce-motion][data-closed]), :host([data-reduce-motion]) button {
  transition: none;
  transform: none;
}
@media (prefers-reduced-motion: reduce) {
  :host, :host([data-closed]), button, button:active { transition: none; transform: none; }
}
`,root);
const panel=make('section','',root),head=make('header','',panel);make('h2','GitKit',head);make('small','1.5.3',head);const close=make('button','×',head);close.setAttribute('aria-label','Close GitKit');close.onclick=()=>setPanelOpen(false, true);head.style.cursor='move';head.style.touchAction='none';if(p.position){host.style.left=Math.max(0,Math.min(innerWidth-100,p.position.x))+'px';host.style.top=Math.max(0,Math.min(innerHeight-60,p.position.y))+'px';host.style.right='auto'}let drag;head.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const r=host.getBoundingClientRect();drag={x:e.clientX-r.left,y:e.clientY-r.top};head.setPointerCapture(e.pointerId)});head.addEventListener('pointermove',e=>{if(!drag)return;const x=Math.max(0,Math.min(innerWidth-host.offsetWidth,e.clientX-drag.x)),y=Math.max(0,Math.min(innerHeight-50,e.clientY-drag.y));host.style.left=x+'px';host.style.top=y+'px';host.style.right='auto';p.position={x,y}});head.addEventListener('pointerup',()=>{drag=null;save()});head.addEventListener('pointercancel',()=>{drag=null;save()});const nav=make('nav','',panel),body=make('div','',panel);
nav.setAttribute('aria-label','GitKit sections');
const systemMotion=matchMedia('(prefers-reduced-motion: reduce)');
let tabAnimation;
function setPanelOpen(open, restoreFocus = false) {
  host.toggleAttribute('data-closed', !open);
  host.inert=!open;
  launcher.setAttribute('aria-expanded', String(open));
  if (restoreFocus) launcher.focus({preventScroll:true});
}
panel.addEventListener('keydown', event => {
  if (event.key==='Escape') setPanelOpen(false, true);
});
const sheet=make('style','',document.head);sheet.id='gitkit-style';
const groups=[
['Repository rows','.Box-row'],['Buttons','.btn,.Button'],['Cards','.Box,.blankslate'],['Code blocks','pre,.highlight'],['Inputs','input:not([type=hidden]),textarea,select'],['Navigation','.UnderlineNav-item,.ActionListItem'],['Avatars','.avatar'],['Labels','.Label,.IssueLabel'],['Dialogs','dialog,[role=dialog]'],['Tables','table'],['Markdown','.markdown-body'],['Headers','.AppHeader,.Header'],['Sidebars','.Layout-sidebar'],['Menus','[role=menu],.ActionList'],['Notifications','.notification-list-item'],['File tree','[role=treeitem]'],['Search results','.search-title'],['Timeline','.TimelineItem'],['Tabs','[role=tab]'],['Progress bars','progress'],['Details','details'],['Links','a'],['Images','.markdown-body img'],['Code lines','.blob-code'],['Counters','.Counter']];
const effects=[
['Rounded','border-radius:12px!important'],['Compact','padding-block:4px!important'],['Spacious','padding-block:12px!important'],['Outline','outline:1px solid var(--borderColor-default)!important;outline-offset:-1px'],['Soft shadow','box-shadow:0 3px 12px #0003!important'],['No shadow','box-shadow:none!important'],['Glass','backdrop-filter:blur(18px)!important;background-color:color-mix(in srgb,var(--bgColor-default) 65%,transparent)!important'],['Solid','background-color:var(--bgColor-default)!important'],['Muted','color:var(--fgColor-muted)!important'],['High contrast','color:var(--fgColor-default)!important'],['Small text','font-size:12px!important'],['Large text','font-size:16px!important'],['No animation','animation:none!important;transition:none!important'],['Subtle border','border-color:var(--borderColor-muted)!important'],['Strong border','border-color:var(--fgColor-muted)!important'],['Wrap text','overflow-wrap:anywhere!important;white-space:normal!important'],['Monospace','font-family:ui-monospace,monospace!important'],['Medium weight','font-weight:500!important'],['Bold text','font-weight:700!important'],['Flat corners','border-radius:0!important'],['Pill corners','border-radius:999px!important'],['Letter spacing','letter-spacing:.04em!important'],['Comfortable line height','line-height:1.65!important'],['No text shadow','text-shadow:none!important'],['Underline','text-decoration:underline!important'],['No underline','text-decoration:none!important'],['Relaxed spacing','letter-spacing:.08em!important'],['Thin border','border-width:1px!important'],['Thick border','border-width:2px!important'],['Normal weight','font-weight:400!important'],['Tight line height','line-height:1.2!important'],['Centered text','text-align:center!important']];
const plugins=groups.flatMap(([g,selector],i)=>effects.map(([e,css],j)=>({id:i+'-'+j,name:g+' · '+e,group:g,css:selector+'{'+css+'}'})));
const save=()=>{try{localStorage.setItem(key,JSON.stringify(p))}catch{}};
const safe=(v,d)=>typeof v==='string'&&(/^#[0-9a-f]{6}$/i.test(v)||/^hsl\([\d.]+ [\d.]+% [\d.]+%\)$/.test(v))?v:d;
const num=(v,d,min,max)=>Number.isFinite(Number(v))?Math.min(max,Math.max(min,Number(v))):d;
function apply(){host.toggleAttribute('data-reduce-motion',!!p.motion);if(p.motion)tabAnimation?.cancel();const t=p.theme==='Custom'?p.custom:themes.find(x=>x.name===p.theme)||base;const c=k=>safe(t[k],base[k]);const n=(k,min,max)=>num(t[k],base[k],min,max);sheet.textContent=':root,[data-color-mode]{--bgColor-default:'+c('bg')+'!important;--bgColor-muted:'+c('surface')+'!important;--bgColor-inset:'+c('surface')+'!important;--fgColor-default:'+c('text')+'!important;--fgColor-muted:'+c('muted')+'!important;--fgColor-accent:'+c('accent')+'!important;--fgColor-success:'+c('success')+'!important;--fgColor-danger:'+c('danger')+'!important;--borderColor-default:'+c('border')+'!important;--borderColor-muted:'+c('border')+'!important;--color-canvas-default:'+c('bg')+'!important;--color-fg-default:'+c('text')+'!important;--borderRadius-medium:'+n('radius',0,32)+'px!important}body{font-size:'+n('font',11,20)+'px!important;background-color:'+c('bg')+'!important;color:'+c('text')+'!important}.Box,.btn,.Button,.Label,dialog,.blankslate,.ActionList,.form-control,.AppHeader,.markdown-body pre{border-radius:'+n('radius',0,32)+'px!important}.Box-row{padding-block:'+n('spacing',2,24)+'px!important}.Box,dialog,.AppHeader,.ActionList{background-color:color-mix(in srgb,'+c('surface')+' '+n('opacity',20,100)+'%,transparent)!important;backdrop-filter:blur('+n('blur',0,50)+'px);box-shadow:0 4px '+n('shadow',0,60)+'px #0002}'+(p.compact?'.Box-row{padding-block:4px!important}':'')+(p.motion?'*,*::before,*::after{animation:none!important;transition:none!important}':'')+(p.wrap?'pre{white-space:pre-wrap!important;overflow-wrap:anywhere!important}':'')+(p.wall?'body{background-color:transparent!important}.application-main{background:transparent!important}':'')+'.application-main{filter:brightness('+n('brightness',60,140)+'%) saturate('+n('saturation',0,150)+'%);letter-spacing:'+n('letter',0,3)+'px;line-height:'+n('line',110,200)/100+'}.btn,.Button{border-radius:'+n('buttonRadius',0,32)+'px!important}.avatar{border-radius:'+n('avatarRadius',0,50)+'%!important}'+plugins.filter(x=>p.enabled[x.id]).map(x=>x.css).join('\n');save()}
function button(parent,label,fn){const b=make('button',label,parent);b.onclick=fn;return b}
function toggle(parent,label,value,fn){const l=make('label',label,parent),e=make('input','',l);e.type='checkbox';e.checked=!!value;e.onchange=()=>fn(e.checked)}
let wall,objectURL;const db=new Promise((resolve,reject)=>{const r=indexedDB.open('gitkit-media',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});db.catch(()=>{});
async function media(mode,value){const d=await db;return new Promise((resolve,reject)=>{const tx=d.transaction('files',mode==='get'?'readonly':'readwrite'),s=tx.objectStore('files'),r=mode==='get'?s.get('wall'):mode==='delete'?s.delete('wall'):s.put(value,'wall');tx.oncomplete=()=>resolve(r.result);tx.onerror=()=>reject(tx.error)})}
function show(src,type){wall?.remove();wall=null;if(!src)return;wall=make(type==='video'?'video':'img','',document.body);wall.style.cssText='position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1;pointer-events:none';wall.referrerPolicy='no-referrer';wall.src=src;if(type==='video'){wall.muted=true;wall.loop=true;wall.autoplay=true;wall.playsInline=true}}
function blob(f){if(objectURL)URL.revokeObjectURL(objectURL);objectURL=URL.createObjectURL(f);show(objectURL,f.type.startsWith('video')?'video':'image')}
function link(parent,label,url){const a=make('a',label,parent);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function render(tab){
const changed=p.tab!==tab && body.hasChildNodes();
p.tab=tab;save();body.replaceChildren();
for(const b of nav.children){
  const active=b.textContent===tab;
  b.classList.toggle('active',active);
  b.setAttribute('aria-pressed',String(active));
}
if(changed){
  tabAnimation?.cancel();
  if(!p.motion&&!systemMotion.matches){
    tabAnimation=body.animate([{opacity:.5,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:165,easing:'cubic-bezier(.2,.75,.25,1)'});
  }
}
if(tab==='General'){const tools=make('article','',body);make('strong','Quick actions',tools);const quick=make('div','',tools);quick.className='line';button(quick,'Copy page link',()=>navigator.clipboard.writeText(location.href).catch(()=>alert('Clipboard unavailable')));button(quick,'Top',()=>window.scrollTo({top:0,behavior:'smooth'}));button(quick,'Reset position',()=>{delete p.position;host.style.left='auto';host.style.right='14px';host.style.top='65px';save()});const shortcuts=make('article','',body);make('strong','GitHub shortcuts',shortcuts);for(const [label,path] of [['Notifications','/notifications'],['Issues','/issues'],['Pull requests','/pulls'],['Stars','/stars'],['Explore','/explore']]){const a=link(shortcuts,label,'https://github.com'+path);a.style.marginRight='10px'}for(const [k,l] of [['compact','Compact layout'],['motion','Reduce motion'],['wrap','Wrap code']])toggle(body,l,p[k],v=>{p[k]=v;apply()});make('small','Personal notes',body);const notes=make('textarea','',body);notes.value=p.notes||'';notes.oninput=()=>{p.notes=notes.value;save()};make('small','Wallpaper',body);const url=make('input','',body);url.type='url';url.placeholder='HTTPS image or video URL';const kind=make('select','',body);for(const k of ['image','video'])make('option',k,kind);button(body,'Apply URL',()=>{try{const u=new URL(url.value);if(u.protocol!=='https:')throw Error('HTTPS only');p.wall=u.href;p.kind=kind.value;show(p.wall,p.kind);apply()}catch(e){alert(e.message)}});const upload=make('input','',body);upload.type='file';upload.accept='image/*,video/*';upload.onchange=async()=>{try{const f=upload.files[0];if(!f||! /^(image|video)\//.test(f.type))return;await media('put',f);p.wall='local';blob(f);apply()}catch(e){alert(e.message)}};button(body,'Remove wallpaper',()=>{delete p.wall;show();apply();media('delete').catch(()=>{})});const presence=make('article','',body);make('strong','Public profile availability',presence);make('p','Live online/offline presence: unknown. GitHub does not expose this information. A public status or busy indicator is not proof of online activity.',presence);button(presence,'Find visible profile status',()=>{const e=document.querySelector('.user-status-message-wrapper,.user-status-message,[data-testid="user-status"]');if(e){e.scrollIntoView({block:'center'});e.animate([{outline:'2px solid currentColor'},{outline:'0px solid transparent'}],{duration:1800});}else alert('No public profile status found on this page.')});make('p','Settings stay in this browser.',body);button(body,'Export preferences',()=>{const a=make('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(p,null,2)],{type:'application/json'}));a.download='gitkit-settings.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)});button(body,'Reset appearance',()=>{p.theme='Monochrome';p.custom={...base};p.enabled={};apply();render(tab)})}
if(tab==='Themes'){make('small','500 presets including Custom',body);const search=make('input','',body);search.type='search';search.placeholder='Find a theme';const sel=make('select','',body);function options(){sel.replaceChildren();for(const t of themes.filter(t=>t.name==='Custom'||t.name.toLowerCase().includes(search.value.toLowerCase()))){const o=make('option',t.name,sel);o.value=t.name}sel.value=p.theme}options();search.oninput=options;sel.onchange=()=>{p.theme=sel.value;apply();custom()};const controls=make('div','',body);function custom(){controls.replaceChildren();if(p.theme!=='Custom')return;for(const k of ['bg','surface','text','muted','border','accent','success','danger']){const l=make('label',k,controls),e=make('input','',l);e.type='color';e.value=/^#[0-9a-f]{6}$/i.test(p.custom[k])?p.custom[k]:base[k];e.oninput=()=>{p.custom[k]=e.value;apply()}}for(const [k,min,max] of [['radius',0,32],['spacing',2,24],['blur',0,50],['opacity',20,100],['font',11,20],['shadow',0,60],['brightness',60,140],['saturation',0,150],['letter',0,3],['line',110,200],['buttonRadius',0,32],['avatarRadius',0,50]]){const l=make('label',k,controls),e=make('input','',l);e.type='range';e.min=min;e.max=max;e.value=p.custom[k];const val=make('small',e.value,l);e.oninput=()=>{p.custom[k]=Number(e.value);val.textContent=e.value;apply()}}}custom()}
if(tab==='Plugins'){make('small','800 interface modifiers · 25 categories × 32 effects',body);const q=make('input','',body);q.type='search';q.placeholder='Search modifiers';const list=make('div','',body);list.className='scroll';function refresh(){list.replaceChildren();for(const x of plugins.filter(x=>x.name.toLowerCase().includes(q.value.toLowerCase()))){toggle(list,x.name,p.enabled[x.id],v=>{p.enabled[x.id]=v;apply()})}}q.oninput=refresh;button(body,'Disable all',()=>{p.enabled={};apply();refresh()});refresh()}
if(tab==='Changelog'){for(const [v,desc,ref] of [['1.5.3','Expanded theme controls, 800 modifiers and public status helper','GitKit.1.5.3'],['1.2.2','Linux packaging metadata and versioned releases','035478d12a0352eddc10aaddc4bf79c2865d4825'],['1.0.0','Desktop and Android wrappers','8c44ef5d38353fa325d28229c4a90126051783b7']]){const a=make('article','',body);make('strong','GitKit.'+v,a);make('p',desc,a);link(a,'View source','https://github.com/r3light/GitKit/tree/'+ref)}make('p','',body);link(body,'All releases','https://github.com/r3light/GitKit/releases')}
if(tab==='Credits'){make('h2','r3light',body);make('p','All GitKit development credits: r3light. Independent interface modification, not affiliated with GitHub.',body);link(body,'GitKit source','https://github.com/r3light/GitKit')}
}
for(const tab of ['General','Themes','Plugins','Changelog','Credits'])button(nav,tab,()=>render(tab));
function inject(){if(!host.isConnected)document.body.append(host);if(!launcher.isConnected)document.body.append(launcher);if(!sheet.isConnected)document.head.append(sheet);for(const menu of document.querySelectorAll('dialog,[role=menu]')){if(menu.querySelector('[data-gitkit-menu]')||!/Your profile|Your repositories|Sign out/i.test(menu.textContent))continue;const b=make('button','GitKit',menu);b.dataset.gitkitMenu='1';b.onclick=()=>setPanelOpen(true)}}
const launcher=make('button','GitKit',document.body);launcher.style.cssText='position:fixed;bottom:16px;right:16px;z-index:2147483646;border:1px solid #777;border-radius:20px;background:#161616;color:#eee;padding:8px 14px';launcher.setAttribute('aria-controls',host.id);
launcher.setAttribute('aria-expanded','true');
launcher.onclick=()=>setPanelOpen(host.inert);const observer=new MutationObserver(inject);observer.observe(document.body,{childList:true,subtree:true});inject();document.addEventListener('turbo:load',inject);document.addEventListener('turbo:render',inject);document.addEventListener('pjax:end',inject);window.addEventListener('popstate',inject);render(p.tab||'General');apply();if(p.wall==='local')media('get').then(f=>{if(f)blob(f)}).catch(()=>{});else if(p.wall)show(p.wall,p.kind);
})();