const $=s=>document.querySelector(s),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* Safe storage: some in-app WebViews block localStorage, so fall back to memory */
const LS=(()=>{const m={};return{get:k=>{try{const v=localStorage.getItem(k);if(v!==null)return v}catch{}return m[k]??null},set:(k,v)=>{m[k]=v;try{localStorage.setItem(k,v)}catch{}}}})();
const IC={
home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
box:'<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
dl:'<path d="M12 3v12M7 11l5 5 5-5M4 20h16"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
cart:'<path d="M3 4h2l2.4 11h10.2L20 7H6"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
heart:'<path d="M20.8 5.6a5 5 0 0 0-7-.3L12 7l-1.8-1.7a5 5 0 0 0-7 7L12 21l8.8-8.4a5 5 0 0 0 0-7z"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
arr:'<path d="M7 17 17 7M8 7h9v9"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16v4z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6"/>',
up:'<path d="M12 16V4M7 8l5-5 5 5M4 20h16"/>',
out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
mon:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
ph:'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
alert:'<path d="M12 3l10 18H2L12 3z"/><path d="M12 10v5M12 18h.01"/>',
chev:'<path d="M6 9l6 6 6-6"/>',
sort:'<path d="M7 4v16M4 17l3 3 3-3M17 20V4M14 7l3-3 3 3"/>',
tag:'<path d="M3 12V3h9l9 9-9 9-9-9z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'};
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+Object.entries(IC).map(([k,v])=>`<symbol id="${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')+'<symbol id="logo" viewBox="192 218 748 909"><polygon points="410,423 232,566 232,774 465,918 465,1006 556,1086 556,824 305,639 410,549"/><polygon points="575,258 465,369 465,615 613,721 613,1087 707,993 707,788 760,826 760,926 900,806 900,778 575,533"/><polygon points="630,366 630,489 899,687 899,536"/></symbol></svg>');
const ic=(n,c='')=>`<svg class="i ${c}"><use href="#${n}"/></svg>`;
/* Premium option sheet (replaces native dropdowns) */
function ovl(){let o=$('#pk');if(!o){o=document.createElement('div');o.id='pk';o.className='ov';o.style.zIndex=120;o.onclick=e=>{if(e.target==o)o.classList.remove('s')};document.body.appendChild(o)}return o}
function pick(title,opts,val,cb){const o=ovl();
o.innerHTML=`<div class="sh"><button class="ib cx" type="button" aria-label="Close">${ic('x')}</button><h3 class="ttl">${E(title)}</h3>${opts.map(([v,l,s])=>`<button type="button" class="opt ${String(v)==String(val)?'on':''}" data-v="${E(v)}"><span><b>${E(l)}</b>${s?`<small>${E(s)}</small>`:''}</span>${ic('check')}</button>`).join('')}</div>`;
o.classList.add('s');o.querySelector('.cx').onclick=()=>o.classList.remove('s');
o.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{o.classList.remove('s');cb(b.dataset.v)})}
function ask(title,msg,ok,cb){const o=ovl();
o.innerHTML=`<div class="sh"><h3 class="ttl">${E(title)}</h3><p class="mu" style="margin-bottom:16px">${E(msg)}</p><div class="row"><button class="btn glass grow" type="button" id="ak">Cancel</button><button class="btn dark grow" type="button" id="ay">${E(ok)}</button></div></div>`;
o.classList.add('s');$('#ak').onclick=()=>o.classList.remove('s');$('#ay').onclick=()=>{o.classList.remove('s');cb()}}
let _t;function toast(m){let e=$('#ts');if(!e){e=document.createElement('div');e.id='ts';e.className='toast glass';e.setAttribute('role','status');document.body.appendChild(e)}e.textContent=m;e.classList.add('on');clearTimeout(_t);_t=setTimeout(()=>e.classList.remove('on'),2800)}
function setT(t){document.documentElement.dataset.theme=t;LS.set('sx_th',t);$('#th use')?.setAttribute('href',t=='dark'?'#sun':'#moon');document.querySelector('meta[name=theme-color]')?.setAttribute('content',t=='dark'?'#0c0b0f':'#f5f4f1')}
$('#th')?.addEventListener('click',()=>setT(document.documentElement.dataset.theme=='dark'?'light':'dark'));
setT(LS.get('sx_th')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
