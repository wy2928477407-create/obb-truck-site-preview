const bannerParts = [
  { photo:'mirror', title:'外后视镜', system:'cab', group:3 },
  { photo:'door', title:'车门把手', system:'cab', group:1 },
  { photo:'rod', title:'转向拉杆', system:'steer', group:1 },
  { photo:'pump', title:'转向叶片泵', system:'steer', group:2 }
];
const bannerViews = {'cab-wide':'驾驶室总成',collection:'配件精选','steering-wide':'转向组合'};
const wideBanners={
 'cab-wide':{title:'CABIN<br>COMPONENTS',cn:'驾驶室总成与外饰配件',summary:'从驾驶室本体到车门、后视镜与保险杠，完整呈现车身配件。',action:'查看驾驶室配件',system:'cab',group:0,alt:'驾驶室总成、车门、后视镜及保险杠完整组合示意'},
 'interior-wide':{title:'INSIDE<br>THE CABIN',cn:'座舱内部配件',summary:'仪表台、座椅与内饰，按部位找到所需配件。',action:'查看内饰配件',system:'cab',group:6,alt:'完整仪表台、座椅与门内饰组合示意'},
 'steering-wide':{title:'STEERING<br>COMPONENTS',cn:'转向系统配件组合',summary:'转向操纵、杆系与助力装置，按功能查找对应总成。',action:'查看转向系统',system:'steer',group:0,alt:'转向器、方向盘管柱、转向拉杆及助力泵组合示意'}
};
function selectedBanner(){
 const key=new URLSearchParams(location.search).get('banner');
 return Object.hasOwn(bannerViews,key)?key:'cab-wide';
}
function bannerControls(view){
 return `<nav class="banner-picks" aria-label="首页 Banner">${Object.entries(bannerViews).map(([key,name],index)=>`<button type="button" data-banner-view="${key}" aria-label="显示第 ${index+1} 张：${name}" ${view===key?'aria-current="true"':''}></button>`).join('')}</nav>`;
}
function wideBanner(view){
 const item=wideBanners[view];
 return `<div class="wide-scene"><img src="https://truck-atlas-review-7c4m.vercel.app/banner-assets/${view}.webp" alt="${item.alt}" decoding="async"><div class="wide-shade"></div></div><div class="wide-content wrap"><div class="wide-copy"><h1 lang="en">${item.title}</h1><p class="banner-cn">${item.cn}</p><p class="banner-summary">${item.summary}</p><button type="button" class="hero-action banner-cta" data-open="${item.system}" data-group="${item.group}">${item.action} <span aria-hidden="true">↗</span></button></div></div>`;
}
function collectionBanner(){
  const tiles=bannerParts.map(p=>`<button class="part-tile" data-open="${p.system}" data-group="${p.group}" aria-label="${p.title}，展开${label(p.system)}分类"><span class="part-window"><img src="https://truck-atlas-review-7c4m.vercel.app/banner-assets/${p.photo}.webp" alt=""></span><span class="part-title">${p.title}</span></button>`).join('');
  return `<div class="collection-scene" aria-hidden="true"></div><div class="collection-content">
    <div class="banner-copy"><h1 lang="en">HEAVY TRUCK<br>SPARE PARTS</h1>
    <p class="banner-cn">重卡驾驶室与转向配件</p><p class="banner-summary">从车门、镜组到转向杆系与助力装置，按车型和部位查找配件。</p>
    <div class="hex-line" aria-label="配件分类示例">${tiles}</div>
    <button type="button" class="hero-action banner-cta" data-open="cab" data-group="0">进入配件目录 <span aria-hidden="true">↗</span></button></div>
  </div>`;
}
function focusBanner(){
  return `<div class="focus-field"><div class="focus-copy">
      <p class="focus-family">重卡配件图录 <span>/</span> 转向系统</p>
      <h1 lang="en">POWER<br>STEERING</h1>
      <h2>转向叶片泵</h2><p class="focus-number"><span>零件编号</span><b>WG9725471016</b></p>
      <div class="focus-actions"><button class="hero-action" data-open="steer" data-group="2">查看转向助力 <span aria-hidden="true">↗</span></button><a href="#series">驾驶室目录 ↓</a></div>
    </div><figure class="pump-stage">
      <img class="pump-plate" src="assets/power.webp" alt="" aria-hidden="true">
      <img class="pump-main" src="https://truck-atlas-review-7c4m.vercel.app/banner-assets/pump.webp" alt="转向叶片泵 WG9725471016，金属泵体与驱动齿轮">
      <figcaption><span>NX / WD615</span><span>转向助力装置</span></figcaption>
    </figure></div>`;
}
function bannerArt(view){return wideBanners[view]?wideBanner(view):view==='focus'?focusBanner():collectionBanner()}
function partsBanner(){
 const view=selectedBanner();
 document.body.dataset.banner=view;
 document.body.dataset.bannerTone=view==='focus'?'light':'dark';
 return `<section class="partshero" aria-label="驾驶室与转向系统配件" aria-roledescription="轮播"><div class="banner-art">${bannerArt(view)}</div>${bannerControls(view)}</section>`;
}
document.addEventListener('DOMContentLoaded',()=>{
 const hero=document.querySelector('.partshero');if(!hero)return;
 const preload={};
 Object.keys(bannerViews).filter(key=>wideBanners[key]).forEach(key=>{const img=new Image();img.src=`https://truck-atlas-review-7c4m.vercel.app/banner-assets/${key}.webp`;preload[key]=img.decode().catch(()=>{})});
 let request=0;
 async function changeView(view=selectedBanner()){
  const currentRequest=++request;
  if(preload[view])await preload[view];
  if(currentRequest!==request)return;
  if(document.body.dataset.banner!==view){
   const ready=document.createElement('div');ready.innerHTML=bannerArt(view);
   await Promise.all([...ready.querySelectorAll('img')].map(img=>img.decode().catch(()=>{})));
   if(currentRequest!==request)return;
   const art=hero.querySelector('.banner-art:not(.banner-outgoing)');
   hero.querySelectorAll('.banner-outgoing').forEach(el=>el.remove());
   const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
   let outgoing;
   if(!reduced){outgoing=art.cloneNode(true);outgoing.classList.add('banner-outgoing');outgoing.inert=true;outgoing.setAttribute('aria-hidden','true');hero.insertBefore(outgoing,art)}
   document.body.dataset.banner=view;
   document.body.dataset.bannerTone=view==='focus'?'light':'dark';
   art.replaceChildren(...ready.childNodes);
   art.getAnimations().forEach(animation=>animation.cancel());
   if(!reduced){art.animate([{opacity:0},{opacity:1}],{duration:440,easing:'cubic-bezier(.22,1,.36,1)'});outgoing.animate([{opacity:1},{opacity:0}],{duration:440,easing:'ease-out'}).finished.then(()=>outgoing.remove()).catch(()=>outgoing.remove())}
  }
  hero.querySelectorAll('[data-banner-view]').forEach(a=>{if(a.dataset.bannerView===view)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});

 }
 function goTo(view){const url=new URL(location.href);url.searchParams.set('banner',view);if(view!==selectedBanner())history.pushState(null,'',url);changeView(view)}
 const controls=hero.querySelector('.banner-picks');
 let timer;
 const views=Object.keys(bannerViews);
 function autoPlay(){
  clearInterval(timer);
  if(document.hidden || matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  timer=setInterval(()=>{
   const current=views.indexOf(document.body.dataset.banner);
   changeView(views[(current+1)%views.length]);
  },6000);
 }
 document.addEventListener('visibilitychange',autoPlay);
 matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',autoPlay);
 autoPlay();
 controls.addEventListener('click',e=>{
  const link=e.target.closest('[data-banner-view]');
  if(link){if(e.button!==0||e.metaKey||e.shiftKey||e.ctrlKey||e.altKey)return;e.preventDefault();goTo(link.dataset.bannerView);autoPlay()}
 });
 controls.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const keys=Object.keys(bannerViews),index=keys.indexOf(document.body.dataset.banner);goTo(keys[e.key==='Home'?0:e.key==='End'?keys.length-1:(index+(e.key==='ArrowRight'?1:-1)+keys.length)%keys.length])});
 window.addEventListener('popstate',()=>{changeView();autoPlay()});
 const observer=new IntersectionObserver(([entry])=>{document.body.classList.toggle('past-banner',!entry.isIntersecting)},{rootMargin:`-${document.querySelector('header').getBoundingClientRect().height}px 0px 0px 0px`});observer.observe(hero);
});
