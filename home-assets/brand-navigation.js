const companyPanels={
 about:{label:'关于我们',title:'欧百博',body:'专注驾驶室与转向系统配件。产品目录覆盖 NX、TX、MAX 驾驶室系列，并按车身、内饰、悬置与举升等部位分类，帮助您查找所需配件。',actions:true},
 news:{label:'新闻',title:'欧百博新闻',body:'产品动态与公司资讯将在这里更新。',note:'暂无已发布的新闻内容。'},
 contact:{label:'联系我们',title:'配件咨询',body:'咨询时请准备车型、配件名称或编号，以及原件照片，便于核对安装位置与规格。',note:'公司电话、邮箱及地址将在资料确认后补充。',actions:true}
};
const companyDialog=document.createElement('dialog');
companyDialog.className='company-dialog';
companyDialog.setAttribute('aria-labelledby','company-panel-title');
document.body.append(companyDialog);
let companyCloseTimer;
function closeCompanyPanel(){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){companyDialog.close();return}
 companyDialog.classList.add('closing');
 clearTimeout(companyCloseTimer);
 companyCloseTimer=setTimeout(()=>{companyDialog.close();companyDialog.classList.remove('closing')},150);
}
document.addEventListener('click',event=>{
 const trigger=event.target.closest('[data-company-panel]');
 if(trigger){
  closeMenu();
  const k = trigger.dataset.companyPanel;
  if(k==='contact'){ window.location.href='./contact.html'; return; }
  if(k==='about'){ window.location.href='./about.html'; return; }
  if(k==='news'){ window.location.href='./news.html'; return; }
 }
});
companyDialog.addEventListener('cancel',event=>{event.preventDefault();closeCompanyPanel()});
companyDialog.addEventListener('click',event=>{
 if(event.target.closest('.company-close'))closeCompanyPanel();
 if(event.target===companyDialog){const box=companyDialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)closeCompanyPanel()}
 const product=event.target.closest('[data-company-product]');
 if(product){event.stopPropagation();companyDialog.close();window.location.href = product.dataset.companyProduct==='steer' ? './steering.html' : './cab.html';}
});
