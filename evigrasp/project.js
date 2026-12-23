'use strict';
const {clips,sparse,notes}=JSON.parse(document.querySelector('#data').textContent);
const video=document.querySelector('#video');
const language=document.querySelector('#lang');
const langFile=language.getAttribute('href');
const options=[...document.querySelectorAll('[data-clip]')];
const rows=[...document.querySelectorAll('tbody tr')];
function selectClip(id,play){
  const clip=clips.find(c=>c[0]===id);
  if(!clip)return;
  const [key,label,speed,detail,scope]=clip;
  options.forEach(a=>a.setAttribute('aria-current',String(a.dataset.clip===key)));
  video.parentElement.classList.toggle('wide',key==='bag'||key==='case');
  const file='media/'+key+'.mp4';
  if(video.getAttribute('src')!==file){
    video.pause();
    video.poster='media/'+key+'.jpg';
    video.src=file;
    video.load();
  }
  video.setAttribute('aria-label',label+' · '+speed+' · '+detail);
  document.getElementById('clipfile').href=file;
  document.getElementById('description').textContent=detail;
  document.getElementById('condition').textContent=scope;
  language.href=langFile+'#'+key;
  if(play) video.play().catch(()=>{video.controls=true});
}
function selectCoverage(k){
  document.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===k)));
  rows.forEach((row,r)=>row.querySelectorAll('td').forEach((cell,j)=>cell.textContent=sparse[k][j][r]));
  document.getElementById('note').textContent=notes[k];
}
options.forEach(a=>a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
  e.preventDefault();
  selectClip(a.dataset.clip,true);
  try{history.replaceState(null,'',a.hash)}catch{location.hash=a.hash}
}));
document.querySelectorAll('[data-k]').forEach(b=>b.addEventListener('click',()=>selectCoverage(b.dataset.k)));
const jump=()=>{const id=location.hash.slice(1);if(!clips.some(c=>c[0]===id))return;
  selectClip(id,false);
  if(matchMedia('(max-width:900px)').matches)video.scrollIntoView({block:'center'});
};
window.addEventListener('hashchange',jump);
jump();
