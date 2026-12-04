/* RingMo-World academic project page. Buildless HTML and vanilla JavaScript. */
(() => {
'use strict';
const content=window.RINGMO_CONTENT;if(!content)return;
let lang='en';try{const saved=localStorage.getItem('ringmo-world-language-v2');if(saved==='en'||saved==='zh')lang=saved;}catch(_){}
let currentCase=2;
const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q));
const textFor=v=>v&&typeof v==='object'?(v[lang]??v.en??''):(v??'');
const t=key=>textFor(key.split('.').reduce((o,k)=>o?.[k],content));
const el=(tag,className,text)=>{const n=document.createElement(tag);if(className)n.className=className;if(text!==undefined)n.textContent=text;return n;};
function renderPapers(){
 const parent=$('#paper-list');parent.replaceChildren();
 content.papers.items.forEach(paper=>{
  const article=el('article','paper-item');article.id=paper.id;article.append(el('h3','',paper.title));
  if(paper.venue)article.append(el('p','paper-meta',paper.venue+' · '+paper.year));
  const actions=el('div','paper-actions');
  if(paper.url){const a=el('a','',t('ui.paperLink'));a.href=paper.url;a.target='_blank';a.rel='noopener noreferrer';actions.append(a);}
  if(paper.authors){const details=el('details','paper-authors');details.append(el('summary','',t('ui.authors')),el('p','',paper.authors));actions.append(details);}
  article.append(actions);parent.append(article);
 });
}
function setCase(index){
 currentCase=index;const offset=index*5;
 $('#comparison-output').src='static/images/image'+(offset+5)+'.png';
 $('#comparison-input').src='static/images/image'+(offset+2)+'.png';
 $('#ground-truth-image').src='static/images/image'+(offset+1)+'.png';
 $('#comparison-output').alt='RingMo-World · '+t('ui.case'+index);
 $('#comparison-input').alt=t('ui.input')+' · '+t('ui.case'+index);
 $('#ground-truth-image').alt=t('ui.groundTruth')+' · '+t('ui.case'+index);
 $('#case-panel').setAttribute('aria-labelledby','case-tab-'+index);
 all('[data-case]').forEach(b=>{const selected=Number(b.dataset.case)===index;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;});
 const grid=$('#baseline-grid');grid.replaceChildren();
 [t('ui.groundTruth'),t('ui.input'),'AlphaEarth','OlmoEarth','RingMo-World'].forEach((label,i)=>{
  const figure=el('figure'),image=el('img');image.src='static/images/image'+(offset+i+1)+'.png';image.alt=label+' · '+t('ui.case'+index);image.width=211;image.height=211;image.loading='lazy';figure.append(image,el('figcaption','',label));grid.append(figure);
 });
}
function setLanguage(next){
 lang=next;document.documentElement.lang=next==='zh'?'zh-CN':'en';
 try{localStorage.setItem('ringmo-world-language-v2',lang);}catch(_){}
 all('[data-i18n]').forEach(n=>n.textContent=t(n.dataset.i18n));
 all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 all('[data-zoom-target]').forEach(b=>b.setAttribute('aria-label',t('ui.enlarge')));
 $('.language-switch').setAttribute('aria-label',t('ui.language'));$('.close-dialog').setAttribute('aria-label',t('ui.close'));$('#reveal').setAttribute('aria-label',t('ui.reveal'));
 $('.copy-status').textContent='';renderPapers();setCase(currentCase);document.title=lang==='zh'?'RingMo-World · 时空世界模型':'RingMo-World';
}
all('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
all('[data-case]').forEach(b=>b.addEventListener('click',()=>setCase(Number(b.dataset.case))));
$('#reveal').addEventListener('input',e=>$('#comparison').style.setProperty('--split',e.target.value+'%'));
all('[data-temporal]').forEach(b=>b.addEventListener('click',()=>{
 all('[data-temporal]').forEach(tab=>{const active=tab===b;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;$('#temporal-'+tab.dataset.temporal).hidden=!active;});
}));
all('[role=tablist]').forEach(list=>list.addEventListener('keydown',e=>{
 const tabs=Array.from(list.querySelectorAll('[role=tab]')),current=tabs.indexOf(document.activeElement);if(current<0)return;let next;
 if(e.key==='ArrowRight')next=(current+1)%tabs.length;if(e.key==='ArrowLeft')next=(current-1+tabs.length)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;
 if(next!==undefined){e.preventDefault();tabs[next].focus();tabs[next].click();}
}));
for(const [id,key] of [['overview-video','overviewVideo'],['hefei-video','hefeiVideo']]){
 const video=$('#'+id),source=video.querySelector('source'),url=content.media[key];
 const hlsType='application/vnd.apple.mpegurl';
 source.src=url;source.type=hlsType;
 video.poster=content.media[id==='overview-video'?'overviewPoster':'hefeiPoster'];
 const canUseHls=Boolean(window.Hls&&window.Hls.isSupported());
 // Prefer native HLS where Safari exposes ManagedMediaSource; use Hls.js elsewhere.
 if(video.canPlayType(hlsType)&&('ManagedMediaSource' in window||!canUseHls)){
  video.src=url;
 }else if(canUseHls){
  const hls=new window.Hls({maxBufferLength:15,backBufferLength:30});
  hls.loadSource(url);hls.attachMedia(video);
 }
}
for(const [id,key] of [['prediction-figure','prediction'],['completion-figure','completion'],['synthesis-figure','synthesis'],['method-figure','method']])$('#'+id).src=content.media[key];
const dialog=$('#image-dialog');let lastFocus=null;
all('[data-zoom-target]').forEach(b=>b.addEventListener('click',()=>{
 const source=document.getElementById(b.dataset.zoomTarget),target=dialog.querySelector('img');target.src=source.src;target.alt=source.alt;lastFocus=b;dialog.showModal();$('.close-dialog').focus();
}));
$('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>lastFocus?.focus());
$('#bibtex').textContent=content.bibtex;
$('#copy-citation').addEventListener('click',async()=>{
 let copied=false;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(content.bibtex);copied=true;}}catch(_){}
 if(!copied){const area=el('textarea');area.value=content.bibtex;area.style.cssText='position:fixed;left:-10000px;top:0';document.body.append(area);area.select();try{copied=document.execCommand('copy');}catch(_){}area.remove();$('#copy-citation').focus();}
 $('.copy-status').textContent=t(copied?'ui.copied':'ui.copyFallback');
 if(!copied){const range=document.createRange();range.selectNodeContents($('#bibtex'));window.getSelection().removeAllRanges();window.getSelection().addRange(range);}
});
all('[role=tab][aria-selected=false]').forEach(b=>b.tabIndex=-1);
setLanguage(lang);
})();
