// ZONE 14 IQ - leaderboard by specialty (quiz / tactical / all) and period (week / month / all time). See sql/007_specialty_board.sql
(function(){
'use strict';
const Z=window.__z14;
const TX={
 ar:{w:'الأسبوع',m:'الشهر',a:'كل الوقت',all:'الكل',quiz:'كويز',tactical:'تكتيك',pts:'نقطة',games:'لعبة',empty:'لسه مفيش نتائج في الفترة دي. العب وسجّل حساب عشان تظهر.'},
 en:{w:'This week',m:'This month',a:'All time',all:'Overall',quiz:'Quiz',tactical:'Tactical',pts:'pts',games:'games',empty:'No results yet for this period. Play with an account to appear here.'}
};
let per='week',mode='all';
function T(k){return TX[Z.getLang()==='en'?'en':'ar'][k];}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function chips(){
 const pad=document.querySelector('#scr-leaderboard .pad');if(!pad)return;
 let bar=document.getElementById('lb-chips');
 if(!bar){bar=document.createElement('div');bar.id='lb-chips';pad.insertBefore(bar,pad.firstChild);}
 const mk=function(group,items,cur){return '<div class="lb-row">'+items.map(function(k){return '<button class="lb-chip'+(k===cur?' on':'')+'" data-g="'+group+'" data-k="'+k+'">'+T(group==='p'?({week:'w',month:'m',all:'a'})[k]:k)+'</button>';}).join('')+'</div>';};
 bar.innerHTML=mk('m',['all','quiz','tactical'],mode)+mk('p',['week','month','all'],per);
 bar.querySelectorAll('.lb-chip').forEach(function(b){b.onclick=function(){if(b.dataset.g==='p')per=b.dataset.k;else mode=b.dataset.k;load();};});
}
async function load(){
 chips();
 const box=document.getElementById('board-list');
 const S=window.__z14s;
 try{
  const r=await S.rpc('specialty_board',{p_period:per,p_mode:mode});
  if(r.error)throw r.error;
  const me=S.acct()?S.acct().username:null;
  box.innerHTML='';
  if(!r.data||!r.data.length){box.innerHTML='<p class="hint">'+T('empty')+'</p>';return;}
  r.data.forEach(function(x,i){
   const d=document.createElement('div');
   d.className='board-row'+((me&&x.username===me)?' me':'');
   d.innerHTML='<span class="board-rank">'+(i+1)+'</span><span class="board-name">'+esc(x.username)+'<small>'+x.games+' '+T('games')+'</small></span><span class="board-score">'+x.pts+' <small>'+T('pts')+'</small></span>';
   box.appendChild(d);
  });
 }catch(e){window.__z14sbOff=true;chips();if(window.__z14rb)window.__z14rb();}
}
window.__z14sb=load;
})();
