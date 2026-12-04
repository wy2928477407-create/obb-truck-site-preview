let type='',model='NX',group=0,pinned=false,timer=0,lastSource=null;
const headerEl=document.querySelector('header'),fly=document.querySelector('#flyout'),body=fly.querySelector('.menubody'),triggers=[...document.querySelectorAll('.trigger')];
function info(){
 const g=(type==='cab'?cabGroups:steeringGroups)[group],known=type==='steer'||model==='NX';
 const target = type==='steer' ? './product-steering.html' : (model==='TX' ? './product-tx-cab.html' : (model==='MAX' ? './product-max-cab.html' : './product-nx-cab.html'));
 const linkText = type==='cab'&&model==='NX'&&group===0 ? '查看总成与 10 项零件 →' : (type==='steer' ? '查看转向系统总成详情 →' : `查看 ${model} 驾驶室详情 →`);
 return `<div class="detailart">${known?diagram(g):`<img class="modelpreview" src="https://truck-atlas-review-7c4m.vercel.app/images/${model.toLowerCase()}.webp" alt="${model} 车系外观示意">`}</div><div class="detailtext"><small>${known?'NX · WD615 清单示例':model+' · 分类结构预览'}</small><h4>${known?g.part:g.name}</h4><span>${known?g.number:'车型配件清单待补充'}</span><a href="${target}" style="display:block;margin-top:10px;color:#164dac;font-weight:650">${linkText}</a></div>`;
}
function menuContent(){
 const cab=type==='cab',groups=cab?cabGroups:steeringGroups;
 body.innerHTML=`<div class="menutop"><span>${cab?'驾驶室目录':'转向系统目录'}</span><button class="closemenu" aria-label="收起目录">收起 ×</button></div><div class="menucontent"><div class="menuleft">${over(cab?'CAB SERIES':'STEERING')}<h3>${cab?'选择车系':'转向系统'}</h3>${cab?`<div class="modeltabs">${models.map(m=>`<a href="./cab.html?series=${m.toLowerCase()}" data-tabmodel="${m}" aria-pressed="${m===model}">${m} <span>→</span></a>`).join('')}</div>`:'<p class="quiet">NX / WD615<br>底盘转向装置</p>'}<a href="${cab?'./cab.html':'./steering.html'}" style="display:inline-block;margin-top:14px;color:#164dac;font-size:13px;font-weight:650">进入${cab?'驾驶室':'转向系统'}全部目录 →</a></div>
 <div class="menucenter"><div class="grouphead"><b>${cab?model+' 驾驶室':'转向总成'}</b><small>${cab?'八大分类':'三个分组'}</small></div><div class="menulist">${groups.map((g,i)=>`<a href="${itemHref(i)}" data-select="${i}" aria-pressed="${i===group}">${g.name}<span>›</span></a>`).join('')}</div><p class="grouphint">${cab&&model!=='NX'?'分类结构示意，具体配件待对应车型清单确认。':groups[group].parts}</p></div><div class="menudetail" aria-live="polite">${info()}</div></div>`;
}
function openMenu(next,options={}){
 clearTimeout(timer);type=next;model=options.model||'NX';group=Number(options.group||0);pinned=!!options.pin;
 triggers.forEach(t=>t.setAttribute('aria-expanded',String(t.dataset.type===type)));
 menuContent();fly.inert=false;fly.setAttribute('aria-hidden','false');headerEl.classList.add('opened');
}
function closeMenu(restore=false){
 clearTimeout(timer);if(!type)return;
 const active=triggers.find(t=>t.dataset.type===type);type='';pinned=false;
 if(restore)(lastSource?.isConnected?lastSource:active).focus();
 triggers.forEach(t=>t.setAttribute('aria-expanded','false'));headerEl.classList.remove('opened');fly.inert=true;fly.setAttribute('aria-hidden','true');lastSource=null;
}
triggers.forEach(t=>{
 t.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(timer);if(type!==t.dataset.type){lastSource=t;openMenu(t.dataset.type)}}});
 t.addEventListener('click',()=>{if(type===t.dataset.type&&pinned){closeMenu();return}lastSource=t;openMenu(t.dataset.type,{pin:true})});
 t.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();lastSource=t;openMenu(t.dataset.type,{pin:true});body.querySelector('[data-tabmodel],[data-select]').focus()}});
});
headerEl.addEventListener('pointerleave',()=>{if(!pinned)timer=setTimeout(()=>closeMenu(),160)});
headerEl.addEventListener('pointerenter',()=>clearTimeout(timer));
headerEl.addEventListener('focusout',e=>{if(type&&e.relatedTarget&&!headerEl.contains(e.relatedTarget))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu(true)});
const CAB_CAT_KEYS = ['body','door','glass','mirror','exterior','dash','seat','susp'];
function itemHref(idx){
 if(type==='steer') return './product-steering.html';
 if(model==='NX' && Number(idx)===0) return './product-nx-cab.html';
 return `./cab.html?series=${model.toLowerCase()}&cat=${CAB_CAT_KEYS[Number(idx)]||'all'}`;
}
function selectGroup(idx){
 group = Number(idx);
 body.querySelectorAll('[data-select]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)));
 body.querySelector('.menudetail').innerHTML=info();
 if(model==='NX'||type==='steer')body.querySelector('.grouphint').textContent=(type==='steer'?steeringGroups:cabGroups)[group].parts;
}
body.addEventListener('pointerover',e=>{
 const tab=e.target.closest('[data-tabmodel]');
 if(tab && tab.dataset.tabmodel!==model){ model=tab.dataset.tabmodel; group=0; menuContent(); return; }
 const item=e.target.closest('[data-select]');
 if(item && Number(item.dataset.select)!==group) selectGroup(item.dataset.select);
});
document.addEventListener('click',e=>{
 const jump=e.target.closest('[data-open]'),tab=e.target.closest('[data-tabmodel]'),item=e.target.closest('[data-select]');
 if(jump){
  const dest = jump.dataset.open==='steer' ? './product-steering.html' : (jump.dataset.model==='TX' ? './product-tx-cab.html' : (jump.dataset.model==='MAX' ? './product-max-cab.html' : './product-nx-cab.html'));
  window.location.href = dest;
  return;
 }
 
 if(item){
  const idx=Number(item.dataset.select);
  if(type==='steer'){ window.location.href='./product-steering.html'; return; }
  if(model==='NX' && idx===0){ window.location.href='./product-nx-cab.html'; return; }
  const catKey=CAB_CAT_KEYS[idx]||'all';
  window.location.href=`./cab.html?series=${model.toLowerCase()}&cat=${catKey}`;
  return;
 }
 if(e.target.closest('.closemenu')){closeMenu(true);return}
 if(!headerEl.contains(e.target)||e.target.closest('.navlink'))closeMenu();
});

const directorySections = {structure:0, doors:1, mirrors:3};
const directorySection = new URLSearchParams(location.search).get('cab');
if (Object.hasOwn(directorySections, directorySection)) {
 openMenu('cab', {model:'NX', group:directorySections[directorySection], pin:true});
}
