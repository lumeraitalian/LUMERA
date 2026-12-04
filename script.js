const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const LANGS=['en','it'],ORDER=['meso-serum','peeling'],KEY='lumera-lang';
let T={},data=null,cur=[],idx=0,opener=null,stat='';
const lsGet=()=>{try{return localStorage.getItem(KEY)}catch{return null}};
const lsSet=v=>{try{localStorage.setItem(KEY,v)}catch{}};
const t=(k,v={})=>String(k.split('.').reduce((a,p)=>a?.[p],T)??'').replace(/\{(\w+)\}/g,(_,x)=>v[x]);
const usd=p=>p===''||p==null?'':new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:p%1?2:0}).format(p);
const bar=$('#bar'),burger=$('#burger'),vw=$('#vw');

function labels(){
  $$('[data-cat-title]').forEach(e=>e.textContent=t(`categories.${e.dataset.catTitle}.title`));
  $$('.tile-b').forEach(b=>{const p=b.dataset.price;b.setAttribute('aria-label',p===''?b.dataset.name:`${b.dataset.name}, ${t('product.priceAria',{price:usd(+p)})}`)});
  burger.setAttribute('aria-label',t(bar.classList.contains('open')?'nav.closeMenu':'nav.openMenu'));
  $('#status').textContent=stat?t('status.'+stat):'';
  if(vw.classList.contains('on'))fill();
}
async function setLang(l,save){
  try{T=await(await fetch(`locales/${l}.json`)).json()}catch{return}
  document.documentElement.lang=l;if(save)lsSet(l);
  document.title=t('meta.title');$('meta[name=description]').content=t('meta.description');
  $$('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
  $$('[data-i18n-aria]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.i18nAria)));
  $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
  labels();
}
const navSync=()=>$$('[data-cat]').forEach(a=>a.hidden=!$('#'+a.dataset.cat));

const io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;e.target.style.setProperty('--d',(k++*110)+'ms');e.target.classList.add('in');io.unobserve(e.target)})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});

function build(){
  const host=$('#collections');
  ORDER.forEach(cat=>{
    const items=data.categories?.[cat]||[];if(!items.length)return;
    const s=document.createElement('section');s.className='coll';s.id=cat;s.setAttribute('aria-labelledby','h-'+cat);
    s.innerHTML=`<div class="wrap"><h2 id="h-${cat}" data-cat-title="${cat}"></h2><ul class="gal"></ul></div>`;
    const ul=$('ul',s);
    items.forEach(p=>{
      const li=document.createElement('li');li.className='tile';
      li.innerHTML='<button class="tile-b" type="button"><span class="ph"><img width="1080" height="1080" loading="lazy" decoding="async" alt=""></span><span class="cap"><span class="nm"></span><span class="pr"></span></span></button>';
      const b=$('button',li),img=$('img',li);
      $('.nm',li).textContent=p.name;$('.pr',li).textContent=usd(p.price);
      b.dataset.name=p.name;b.dataset.price=p.price??'';
      img.alt=`${p.brand?p.brand+' ':''}${p.name}`;
      img.onerror=()=>{io.unobserve(li);li.remove();if(!ul.children.length){s.remove();navSync()}};
      img.src=p.src;
      b.onclick=()=>openViewer(ul,li,b);
      ul.append(li);io.observe(li);
    });
    host.append(s);
  });
  navSync();labels();
}

function fill(){
  const c=cur[idx],img=$('img',vw);
  img.style.opacity=0;
  setTimeout(()=>{img.onload=()=>img.style.opacity=1;img.src=c.src;img.alt=c.alt;if(img.complete)img.style.opacity=1},140);
  $('.vname',vw).textContent=c.name;$('.vprice',vw).textContent=usd(c.price);
  $('.vcount',vw).textContent=t('viewer.counter',{current:idx+1,total:cur.length});
}
function openViewer(ul,li,b){
  cur=$$('.tile',ul).map(l=>{const i=$('img',l);return{src:i.src,alt:i.alt,name:$('.nm',l).textContent,price:$('.tile-b',l).dataset.price}});
  idx=$$('.tile',ul).indexOf(li);opener=b;
  fill();vw.classList.add('on');vw.setAttribute('aria-hidden','false');
  document.documentElement.style.overflow='hidden';$('.vx',vw).focus();
}
function closeViewer(){
  vw.classList.remove('on');vw.setAttribute('aria-hidden','true');
  document.documentElement.style.overflow='';opener?.focus();
}
const step=d=>{if(cur.length>1){idx=(idx+d+cur.length)%cur.length;fill()}};
$('.vx',vw).onclick=closeViewer;$('.vp',vw).onclick=()=>step(-1);$('.vn',vw).onclick=()=>step(1);
vw.addEventListener('click',e=>{if(!e.target.closest('img,button,figcaption'))closeViewer()});
let sx=0,sy=0;
vw.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
vw.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))step(dx<0?1:-1);else if(Math.abs(dy)>90)closeViewer()});
document.addEventListener('keydown',e=>{
  if(vw.classList.contains('on')){
    if(e.key==='Escape')closeViewer();
    else if(e.key==='ArrowLeft')step(-1);else if(e.key==='ArrowRight')step(1);
    else if(e.key==='Tab'){const f=$$('.vb',vw),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}
  }else if(e.key==='Escape')menu(false);
});

function menu(open){bar.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);labels()}
burger.onclick=()=>menu(!bar.classList.contains('open'));
$$('.nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));

(async()=>{
  const q=new URLSearchParams(location.search).get('lang');
  const l=[q,lsGet()].find(x=>LANGS.includes(x))||'en';
  stat='loading';await setLang(l);
  $$('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.lang,true));
  try{data=await(await fetch('data/products.json')).json();stat='';build()}
  catch{stat='error';labels()}
})();
