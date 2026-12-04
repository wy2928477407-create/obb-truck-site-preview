const variant = document.body.dataset.variant;
const directions = {a:'车系展厅', b:'部件定位台', c:'驾驶位图鉴'};
const models = ['NX','TX','MAX'];
const over = text => `<span class="over">${text}</span>`;
const arrow = '<span class="arr" aria-hidden="true">↗</span>';
const icon = name => `<img class="icon" src="assets/${name}.svg" alt="">`;
const REAL_PHOTO_MAP = {
  cab: 'https://truck-atlas-review-7c4m.vercel.app/images/nx-cab/cab-front-left.webp',
  door: 'https://truck-atlas-review-7c4m.vercel.app/images/nx-cab/right-door.webp',
  screen: 'https://truck-atlas-review-7c4m.vercel.app/images/mirror-photo.webp',
  mirror: './assets/real-mirror.jpg',
  bumper: './assets/real-exterior.jpg',
  dash: 'https://truck-atlas-review-7c4m.vercel.app/images/dash-photo.webp',
  seats: 'https://truck-atlas-review-7c4m.vercel.app/images/cab-interior-photo.webp',
  suspension: 'https://truck-atlas-review-7c4m.vercel.app/images/cab-tilt-photo.webp',
  steer: 'https://truck-atlas-review-7c4m.vercel.app/images/dash-photo.webp',
  power: 'https://truck-atlas-review-7c4m.vercel.app/banner-assets/pump.webp',
  link: './assets/parts-hinge-bolts.jpg'
};
const diagram = item => `<img class="diagram" style="object-fit:cover;border-radius:8px;width:100%;aspect-ratio:4/3;max-height:170px;display:block" src="${REAL_PHOTO_MAP[item.image] || 'https://truck-atlas-review-7c4m.vercel.app/images/nx-cab/cab-front-left.webp'}" alt="${item.part}实拍图">`;
const photo = (key,alt,cls='') => `<img class="photo ${cls}" src="https://truck-atlas-review-7c4m.vercel.app/images/${key}.webp" alt="${alt}">`;
const jump = (type,text,cls='',params='') => `<button class="${cls}" data-open="${type}" ${params}>${text}</button>`;
const label = type => type==='cab'?'驾驶室':'转向系统';
const brand = '<span class="brand-logo"><img src="https://truck-atlas-review-7c4m.vercel.app/images/oubaibo-logo-a.png" alt="欧百博" width="2160" height="720"></span>';
function header(){
 return `<header>${variant==='a'?contactTopbar():''}<div class="wrap navrow"><a href="./a.html" class="brand" aria-label="欧百博首页">${brand}</a><nav class="products main-navigation" aria-label="主导航"><a class="site-nav-item" href="./a.html" aria-current="page">首页</a>${['cab','steer'].map(t=>`<button class="trigger" data-type="${t}" aria-expanded="false" aria-controls="flyout">${label(t)}<i></i></button>`).join('')}<a class="site-nav-item" href="./about.html">关于我们</a><a class="site-nav-item" href="./news.html">新闻</a><a class="site-nav-item" href="./contact.html">联系我们</a></nav>${variant==='a'?`<form class="nav-search" role="search" aria-label="搜索配件"><input id="nav-search-input" type="search" placeholder="配件名称 / 编号" aria-label="配件名称或编号" autocomplete="off"><button type="submit" aria-label="搜索配件"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg></button></form>`:`<a class="navlink" href="#library">${icon('clipboard-list')} 配件索引</a>`}</div><section id="flyout" class="flyout" aria-label="产品目录" aria-hidden="true" inert><div class="menubody wrap"></div></section></header>`;
}
function themes(){
 return `<nav class="switcher" aria-label="切换首页方案"><span>方案预览</span>${Object.keys(directions).map(k=>`<a href="${k}.html" title="${directions[k]}" aria-label="方案 ${k.toUpperCase()} ${directions[k]}" ${k===variant?'aria-current="page"':''}>${k.toUpperCase()}</a>`).join('')}</nav>`;
}
function footer(){
 return `<footer><div class="wrap foot"><a class="brand" href="./a.html">${brand}</a><div><a href="./cab.html">驾驶室</a><span>/</span><a href="./steering.html">转向系统</a><span>/</span><a href="./about.html">关于我们</a><span>/</span><a href="./news.html">新闻</a><span>/</span><a href="./contact.html">联系我们</a></div><a href="#app">回到顶部 ↑</a></div></footer>`;
}
function title(en,cn,desc=''){
 return `<div class="sectionhead"><div>${over(en)}<h2>${cn}</h2></div>${desc?`<p>${desc}</p>`:''}</div>`;
}
function families(compact=false){
 return `<section id="series-gallery" class="families ${compact?'compact':''}"><div class="wrap">${title('Cab series','按车系选驾驶室','选择车系，展开八类驾驶室部件。')}<div class="familygrid">${models.map((m,i)=>jump('cab',`${photo(m.toLowerCase(),m+' 车系外观')}<div class="familyshade"></div><div class="familytext"><span>HOWO</span><h3>${m}</h3><p>浏览驾驶室分类</p></div><span class="round">${arrow}</span>`,'family',`data-model="${m}"`)).join('')}</div></div></section>`;
}
const gallery = [
 {image:'dash-photo',title:'仪表台与转向操纵',sub:'驾驶位',body:'从转向盘、管柱到仪表台，按总成名称对照装配图。',type:'steer',g:0},
 {image:'mirror-photo',title:'车门与后视镜',sub:'车身侧面',body:'先辨认安装侧与镜组位置，再查看对应的后视镜总成。',type:'cab',g:3},
 {image:'seat-photo',title:'座椅与驾驶室内饰',sub:'座舱内部',body:'从座椅、卧铺到内衬，按所在部位进入驾驶室目录。',type:'cab',g:6}
];
function galleryView(hero=false){
 const g=gallery[0];
 return `<section class="gallerysection ${hero?'galleryhero':''}" id="gallery"><div class="wrap">${hero?'':title('Cabin close-up','驾驶位细节','按实物位置查看对应的配件分组。')}<div class="gallerybox"><div class="gcopy">${over(hero?'Cabin field guide':'Inside the cab')}${hero?'<h1>驾驶位里的<br>重卡配件</h1>':'<h3>从驾驶位<br>找到配件</h3>'}<div class="gdetail" aria-live="polite"><strong id="gtitle">${g.title}</strong><p id="gdesc">${g.body}</p></div><button id="gopen" class="textlink" data-open="${g.type}" data-group="${g.g}">展开对应分类 ${arrow}</button><div class="gsteps"><button data-step="-1" aria-label="上一处部位">←</button><span id="gcount">01 / 03</span><button data-step="1" aria-label="下一处部位">→</button></div></div><div class="gstage"><div class="glarge">${gallery.map((item,i)=>`<img src="https://truck-atlas-review-7c4m.vercel.app/images/${item.image}.webp" alt="${item.title}部位示意" class="${i===0?'on':''}">`).join('')}<span id="gcaption">驾驶位</span></div><div class="gthumbs" aria-label="选择驾驶位照片">${gallery.map((item,i)=>`<button data-gallery="${i}" aria-pressed="${i===0}">${photo(item.image,item.sub)}<span>${item.sub}</span></button>`).join('')}</div></div></div></div></section>`;
}
const locatorItems=[
 {g:0,text:'驾驶室本体',x:48,y:43},
 {g:3,text:'外后视镜',x:41.7,y:28.6},
 {g:4,text:'前保险杠',x:22,y:61.8}
];
function locator(hero=false){
 return `<section class="locator ${hero?'locatorhero':''}" id="locator"><div class="wrap">${hero?'':title('Assembly finder','从车身部位查配件')}<div class="locatorgrid"><div class="lcopy">${over(hero?'Assembly finder  /  HOWO NX':'NX · WD615')}${hero?'<h1>驾驶室部件<br>定位台</h1>':'<h3>NX 驾驶室</h3>'}<p>选择车身上的标记，对照该部位的装配图和清单编号。</p><div class="loclist">${locatorItems.map((item,i)=>`<button data-loc="${i}" aria-pressed="${i===0}"><span>0${i+1}</span>${item.text}<b>→</b></button>`).join('')}</div></div><div class="loccanvas"><div class="locframe">${photo('studio','HOWO NX 车身部位示意')}<div class="pins">${locatorItems.map((item,i)=>`<button class="pin" style="left:${item.x}%;top:${item.y}%" data-loc="${i}" aria-label="定位${item.text}" aria-pressed="${i===0}">0${i+1}</button>`).join('')}</div></div><div class="loccaption">HOWO NX <span>车身部位示意</span></div></div><div class="locresult" aria-live="polite"></div></div></div></section>`;
}
function steeringBand(){
 return `<section class="steeringband" id="steering"><div class="wrap bandinner"><div>${over('Steering system')}<h2>转向系统</h2><p>从方向盘到助力装置，按功能查看总成。</p></div><div class="bandlinks">${steeringGroups.map((g,i)=>jump('steer',`<span>${g.name}</span><small>${g.en}</small>${arrow}`,'',`data-group="${i}"`)).join('')}</div></div></section>`;
}
function systems(){
 return `<section class="systems wrap">${title('System directory','两套产品目录')}<div class="systempair">${[['cab','nx','驾驶室','NX、TX、MAX 三个车系','truck'],['steer','dash-photo','转向系统','操纵、杆系和助力装置','settings-2']].map(([t,p,name,d,ic])=>jump(t,`${photo(p,name+'场景')}<div>${icon(ic)}<h3>${name}</h3><p>${d}</p></div><span class="round">${arrow}</span>`,'systemtile')).join('')}</div></section>`;
}
const libraryItems = [...cabGroups,...steeringGroups];
function library(){
 return `<section class="library" id="library"><div class="wrap">${title('Parts index  /  NX','NX 配件索引','WD615 · TT004360 清单节选')}<div class="librarybar"><div class="filters" aria-label="筛选系统">${['全部','驾驶室','转向系统'].map((t,i)=>`<button data-filter="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div><label class="findbox"><span aria-hidden="true"></span><input type="search" id="findpart" placeholder="输入配件名称或编号" aria-label="搜索配件名称或编号"></label></div><div id="results" class="resultgrid"></div><div class="pager"><span id="pos" aria-live="polite"></span><div><button data-page="-1" aria-label="上一组配件">←</button><button data-page="1" aria-label="下一组配件">→</button></div></div></div></section>`;
}
function guide(){
 const rows=[['如何按车型查找驾驶室配件？','在“驾驶室”菜单选择 NX、TX 或 MAX，再选车门、风窗、内饰等分类。当前可核对的零件编号来自 NX WD615 清单。'],['如何核对左右侧和驾驶位配置？','以车辆配置记录及原件标注为准。此份 NX 清单包含右置驾驶室条目，核对时同时查看部件名称、安装侧与编号。'],['已知配件编号，在哪里查？','在本页配件索引输入完整编号或其中一段，即可筛选当前展示的 NX 总成示例。']];
 return `<section class="guide wrap"><div>${over('Selection notes')}<h2>配件核对指南</h2></div><div class="questions">${rows.map(([q,a],i)=>`<details ${i===0?'open':''}><summary>${q}<span>+</span></summary><p>${a}</p></details>`).join('')}</div></section>`;
}
function aPage(){
 return `${partsBanner()}${cabLocator()}${families()}${productShowcase()}${companyIntroduction()}${steeringBand()}${marketDistribution()}${library()}${guide()}`;
}
function bPage(){return locator(true)+systems()+library()+steeringBand()+guide()}
function modelSpread(){
 return `<section class="cab-directory" id="series"><div class="spread wrap">${title('Cab directory','驾驶室八类部件')}<div class="spreadgrid"><div class="spreadmodel"><div class="spreadphoto">${models.map((m,i)=>`<img src="https://truck-atlas-review-7c4m.vercel.app/images/${m.toLowerCase()}.webp" alt="${m} 车系外观" class="${i===0?'on':''}">`).join('')}<b id="spreadname">NX</b></div><div class="spreadtabs" aria-label="选择驾驶室车系">${models.map((m,i)=>`<button data-series="${m}" aria-pressed="${i===0}">${m}</button>`).join('')}</div></div><div class="spreadrows">${cabGroups.map((g,i)=>jump('cab',`<span><strong>${g.name}</strong><small>${g.en}</small></span>${arrow}`,'spreadlink',`data-group="${i}" data-model="NX"`)).join('')}</div></div></div></section>`;
}
function cPage(){return galleryView(true)+modelSpread()+steeringBand()+library()+guide()}
document.querySelector('#app').innerHTML=header()+'<main>'+({a:aPage,b:bPage,c:cPage}[variant])()+'</main>'+footer()+(variant==='a'?contactSidebar():'');

function showLocator(index){
 const entry=cabGroups[locatorItems[index].g];
 document.querySelectorAll('[data-loc]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.loc===index)));
 document.querySelector('.locresult').innerHTML=`${over('Assembly drawing')}<div class="drawing">${diagram(entry)}</div><small>NX · WD615</small><h4>${entry.part}</h4><code>${entry.number}</code>${jump('cab','查看分类 '+arrow,'textlink',`data-group="${locatorItems[index].g}"`)}`;
}
if(document.querySelector('.locatorhero')){
 showLocator(0);
 document.querySelectorAll('[data-loc]').forEach(b=>b.addEventListener('click',()=>showLocator(+b.dataset.loc)));
}
if(document.querySelector('.gallerybox')){
 let current=0;
 function showGallery(i){
  current=(i+gallery.length)%gallery.length;
  const g=gallery[current];
  document.querySelectorAll('[data-gallery]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===current)));
  document.querySelectorAll('.glarge img').forEach((img,n)=>{img.classList.toggle('on',n===current);img.setAttribute('aria-hidden',String(n!==current))});
  document.querySelector('#gtitle').textContent=g.title;document.querySelector('#gdesc').textContent=g.body;document.querySelector('#gcaption').textContent=g.sub;document.querySelector('#gcount').textContent='0'+(current+1)+' / 03';
  const open=document.querySelector('#gopen');open.dataset.open=g.type;open.dataset.group=g.g;
 }
 document.querySelectorAll('[data-gallery]').forEach(b=>b.addEventListener('click',()=>showGallery(+b.dataset.gallery)));
 document.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>showGallery(current+Number(b.dataset.step))));
 showGallery(0);
}
document.querySelectorAll('[data-series]').forEach(button=>button.addEventListener('click',()=>{
 const model=button.dataset.series;
 document.querySelectorAll('[data-series]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.series===model)));
 document.querySelectorAll('.spreadphoto img').forEach((img,i)=>{img.classList.toggle('on',models[i]===model);img.setAttribute('aria-hidden',String(models[i]!==model))});
 document.querySelectorAll('.spreadlink').forEach(b=>b.dataset.model=model);
 document.querySelector('#spreadname').textContent=model;
}));
let filter=0,offset=0;
function showResults(){
 const query=document.querySelector('#findpart').value.trim().toLowerCase();
 const items=libraryItems.filter(g=>(!filter||(filter===1?cabGroups:steeringGroups).includes(g))&&[g.name,g.part,g.parts,g.en,g.number].join(' ').toLowerCase().includes(query));
 const matched=items.slice(offset,offset+4);
 document.querySelector('#results').innerHTML=matched.map(g=>{
  const cab=cabGroups.includes(g),group=(cab?cabGroups:steeringGroups).indexOf(g);
  return jump(cab?'cab':'steer',`<div class="rart">${diagram(g)}</div><div class="rdata"><small>${g.name}</small><h3>${g.part}</h3><div><code>${g.number}</code>${arrow}</div></div>`,'result',`data-group="${group}"`);
 }).join('')||'<div class="empty">当前清单节选没有匹配项。<button id="reset">查看全部示例 →</button></div>';
 document.querySelector('#pos').textContent=items.length?`${offset+1}–${Math.min(offset+4,items.length)} / ${items.length} 项`:'0 项';
 document.querySelector('[data-page="-1"]').disabled=offset===0;document.querySelector('[data-page="1"]').disabled=offset+4>=items.length;
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.filter===filter)));
}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=+b.dataset.filter;offset=0;showResults()}));
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>{offset+=4*Number(b.dataset.page);showResults()}));
document.querySelector('#findpart').addEventListener('input',()=>{offset=0;showResults()});
document.querySelector('#results').addEventListener('click',e=>{if(e.target.closest('#reset')){document.querySelector('#findpart').value='';filter=0;offset=0;showResults();document.querySelector('#findpart').focus()}});
showResults();

const navSearch=document.querySelector('.nav-search');
if(navSearch){
 navSearch.addEventListener('focusin',()=>closeMenu());
 navSearch.addEventListener('submit',e=>{
  e.preventDefault();closeMenu();
  const input=document.querySelector('#findpart');
  input.value=document.querySelector('#nav-search-input').value.trim();filter=0;offset=0;showResults();
  document.querySelector('#library').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});
  input.focus({preventScroll:true});
 });
}
