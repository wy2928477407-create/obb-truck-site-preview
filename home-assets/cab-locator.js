const cabLocatorViews = [
  {key:'exterior', label:'车身外观', groups:[0,1,2,3,4]},
  {key:'interior', label:'驾驶室内部', groups:[5,6]},
  {key:'mounting', label:'悬置与举升', groups:[7]}
];
const cabLocatorScenes = [
  {key:'exterior',src:'https://truck-atlas-review-7c4m.vercel.app/images/studio.webp',alt:'HOWO NX 车身外观',caption:'HOWO NX',note:'车身部位示意',pins:[[0,50,23],[1,47.7,43.6],[2,29,34],[3,41.7,28.6],[4,22,61.8]]},
  {key:'interior',src:'https://truck-atlas-review-7c4m.vercel.app/images/cab-interior-photo.webp',alt:'驾驶室内部写实示意，左侧座椅与卧铺，右侧仪表台与空调',caption:'驾驶室内部',note:'部位示意',pins:[[5,77,51],[6,25,57]]},
  {key:'mounting',src:'https://truck-atlas-review-7c4m.vercel.app/images/cab-tilt-photo.webp',alt:'驾驶室向前翻起的写实示意，可见下方举升装置',caption:'悬置与举升',note:'部位示意',pins:[[7,47,46]]}
];

function cabLocator() {
  const rows=cabGroups.map((entry,i)=>`<button type="button" data-cab-group="${i}" aria-pressed="${i===0}"><span>${String(i+1).padStart(2,'0')}</span>${entry.name}<b aria-hidden="true">→</b></button>`).join('');
  const scenes=cabLocatorScenes.map((scene,i)=>`<div class="cab-scene ${i===0?'is-current':''}" data-cab-scene="${scene.key}" aria-hidden="${i!==0}" ${i===0?'':'inert'}>
    <div class="locframe"><img class="photo" src="${scene.src}" alt="${scene.alt}" decoding="async" draggable="false"><div class="pins">${scene.pins.map(([group,x,y])=>`<button type="button" class="pin" data-cab-group="${group}" aria-label="定位${cabGroups[group].name}" aria-pressed="${group===0}" style="left:${x}%;top:${y}%">${String(group+1).padStart(2,'0')}</button>`).join('')}</div></div>
    <div class="loccaption"><span>${scene.caption}</span><span>${scene.note}</span></div>
  </div>`).join('');
  return `<section class="locator cab-locator" id="locator"><div class="wrap">
    ${title('Assembly finder','从车身部位查配件')}
    <div class="locatorgrid">
      <div class="lcopy">${over('NX · WD615')}<h3>NX 驾驶室</h3><div class="loclist" aria-label="驾驶室八类部件">${rows}</div></div>
      <div class="loccanvas cab-visual">${scenes}
        <div class="cab-view-tabs" aria-label="选择查看部位">${cabLocatorViews.map((view,i)=>`<button type="button" data-cab-view="${view.key}" aria-pressed="${i===0}">${view.label}</button>`).join('')}</div>
      </div>
      <div class="locresult cab-locator-result" aria-live="polite"></div>
    </div>
  </div></section>`;
}

document.addEventListener('DOMContentLoaded',()=>{
  const root=document.querySelector('.cab-locator');
  if(!root)return;
  const lastGroup={exterior:0,interior:5,mounting:7};
  const result=root.querySelector('.cab-locator-result');
  let sceneKey='exterior';
  function selectGroup(group){
    const entry=cabGroups[group], view=cabLocatorViews.find(v=>v.groups.includes(group));
    const nextScene=view.key;
    lastGroup[view.key]=group;
    root.querySelectorAll('[data-cab-group]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.cabGroup)===group)));
    root.querySelectorAll('[data-cab-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.cabView===view.key)));
    root.querySelectorAll('[data-cab-scene]').forEach(scene=>{
      const active=scene.dataset.cabScene===nextScene;
      scene.classList.toggle('is-current',active);
      scene.inert=!active;
      scene.setAttribute('aria-hidden',String(!active));
    });
    result.innerHTML=`${over(entry.en)}<div class="drawing">${diagram(entry)}</div><small>NX · WD615</small><h4>${entry.part}</h4><code>${entry.number}</code><p class="cab-group-parts">${entry.parts}</p>${jump('cab','查看分类 '+arrow,'textlink',`data-model="NX" data-group="${group}"`)}`;
    if(sceneKey!==nextScene && !matchMedia('(prefers-reduced-motion:reduce)').matches){
      result.getAnimations().forEach(animation=>animation.cancel());
      result.animate([{opacity:.45},{opacity:1}],{duration:220,easing:'ease-out'});
    }
    sceneKey=nextScene;
  }
  root.addEventListener('click',event=>{
    const group=event.target.closest('[data-cab-group]');
    if(group){selectGroup(Number(group.dataset.cabGroup));return;}
    const view=event.target.closest('[data-cab-view]');
    if(view)selectGroup(lastGroup[view.dataset.cabView]);
  });
  root.querySelector('.cab-view-tabs').addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    const buttons=[...root.querySelectorAll('[data-cab-view]')],index=buttons.indexOf(event.target);
    if(index<0)return;
    event.preventDefault();
    const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
    buttons[next].focus();selectGroup(lastGroup[buttons[next].dataset.cabView]);
  });
  selectGroup(0);
});
