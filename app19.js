// ZONE 14 IQ - Career Mode: a 10-matchday season, each match is a 5-question round that gets harder
(function(){
'use strict';
var Z=window.__z14;if(!Z)return;
function $(id){return document.getElementById(id);}
function ar(){return Z.getLang()==='ar';}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var M=[
 {n:['ودية قبل الموسم','Pre-season friendly'],d:1,w:3},{n:['افتتاح الدوري','League opener'],d:1,w:3},
 {n:['ديربي محلي','Local derby'],d:2,w:3},{n:['دور في الكأس','Cup round'],d:2,w:3},
 {n:['مباراة خارج الأرض','Away trip'],d:2,w:3},{n:['قمة المراكز الأولى','Top-four clash'],d:3,w:4},
 {n:['ربع نهائي الكأس','Cup quarter-final'],d:3,w:4},{n:['مباراة حسم اللقب','Title decider'],d:3,w:4},
 {n:['نصف نهائي الكأس','Cup semi-final'],d:4,w:4},{n:['النهائي','The Final'],d:4,w:4}
];
function load(){var c=Z.store.get('career',null);if(!c||typeof c!=='object'||!Array.isArray(c.s))c={s:[],n:0};return c;}
function save(c){Z.store.set('career',c);}
function nextIdx(c){for(var i=0;i<M.length;i++){if(!c.s[i]||c.s[i]<1)return i;}return M.length;}
function stars(n){var h='';for(var i=1;i<=3;i++)h+='<svg class="cr-st'+(i<=n?' on':'')+'" viewBox="0 0 24 24" width="18" height="18"><use href="#i-star"/></svg>';return h;}
function render(){
 var box=$('career-box');if(!box)return;
 var c=load(),cur=nextIdx(c),total=c.s.reduce(function(a,b){return a+(b||0);},0);
 var h='<div class="co-msg"><b>'+(ar()?'موسمك رقم ':'Season ')+(c.n+1)+'</b><p>'+(cur>=M.length?(ar()?'خلصت الموسم! جمعت '+total+' نجمة من 30.':'Season complete! You earned '+total+' of 30 stars.'):(ar()?'المباراة '+(cur+1)+' من 10. اكسب كل مباراة بعدد إجابات صح كافي عشان تكمل.':'Match '+(cur+1)+' of 10. Win each match with enough correct answers to move on.'))+'</p></div>';
 M.forEach(function(m,i){
  var done=c.s[i]>=1,isCur=i===cur,lock=i>cur;
  h+='<div class="cr-row'+(isCur?' cur':'')+(lock?' lock':'')+'"><div class="cr-n">'+(i+1)+'</div><div class="cr-t"><b>'+esc(m.n[ar()?0:1])+'</b><span>'+(ar()?'محتاج '+m.w+' من 5':'Need '+m.w+' of 5')+'</span></div><div class="cr-s">'+(done?stars(c.s[i]):'')+'</div>'+(isCur?'<button class="btn btn-primary cr-play" data-i="'+i+'">'+(ar()?'العب':'Play')+'</button>':'')+'</div>';
 });
 if(cur>=M.length)h+='<div class="co-btns"><button class="btn btn-primary" id="cr-new">'+(ar()?'موسم جديد':'New season')+'</button></div>';
 box.innerHTML=h;
}
function play(i){
 var m=M[i];
 Z.startQuiz({questions:Z.pickQuestions(5,m.d,null,null,null),mode:'career',diff:m.d,timePer:20,onDone:function(Q){
  var ok=Q.correct,win=ok>=m.w,st=win?(ok>=5?3:ok>=m.w+1?2:1):0,c=load();
  if(win&&(!c.s[i]||c.s[i]<st))c.s[i]=st;
  save(c);
  var left=nextIdx(c);
  Z.showResult({verdict:win?'win':'bad',title:win?(ar()?'كسبت المباراة':'Match won'):(ar()?'خسرت المباراة':'Match lost'),score:Q.score,
   stats:[{v:ok+'/5',k:Z.t('correct_l')},{v:ok>=5?'3':ok>=m.w+1?'2':win?'1':'0',k:ar()?'نجوم':'Stars'},{v:Math.min(left+1,10)+'/10',k:ar()?'المباراة الجاية':'Next match'}],
   detail:win?(left>=M.length?(ar()?'خلصت الموسم كله!':'You finished the season!'):''):(ar()?'محتاج '+m.w+' إجابات صح. حاول تاني.':'You needed '+m.w+' correct. Try again.'),xp:'+'+(Math.round(Q.score/10)+Q.correct*5)+' XP',again:function(){if(win)open();else play(i);}});
 }});
}
function open(){var h=document.querySelector('#scr-career h2');if(h)h.textContent=ar()?'وضع المسيرة':'Career Mode';render();Z.show('career');}
document.addEventListener('click',function(e){
 var p=e.target.closest&&e.target.closest('.cr-play');
 if(p){play(+p.getAttribute('data-i'));return;}
 if(e.target&&e.target.id==='cr-new'){var c=load();c={s:[],n:c.n+1};save(c);render();}
});
var b=$('btn-career');
if(b){b.addEventListener('click',open);
 var t=$('cr-t'),s=$('cr-s');function lab(){if(t)t.textContent=ar()?'وضع المسيرة':'Career Mode';if(s){var c=load(),i=nextIdx(c);s.textContent=ar()?(i>=M.length?'الموسم خلص':'المباراة '+(i+1)+' من 10'):(i>=M.length?'Season complete':'Match '+(i+1)+' of 10');}}
 lab();var lb=$('btn-lang');if(lb)lb.addEventListener('click',function(){setTimeout(lab,0);});}
})();
