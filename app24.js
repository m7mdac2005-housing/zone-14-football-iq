// ZONE 14 IQ - Analyze My Game: what this round says about your weak spots, on the result screen.
(function(){
'use strict';
var Z=window.__z14;if(!Z)return;
var $=Z.$;
function ar(){return Z.isAr();}
function T(a,b){return ar()?a:b;}
var NAME={history:['التاريخ','History'],clubs:['الأندية','Clubs'],tournaments:['البطولات','Tournaments'],tactics:['التكتيك','Tactics'],rules:['القوانين','Rules'],players:['اللاعبين','Players']};
var ADVICE={
 history:['راجع تواريخ البطولات الكبيرة، سؤال واحد كل يوم بيكفي.','Go over the big tournament years, one question a day is enough.'],
 clubs:['انتقالات الأندية الكبيرة بتتغير كل موسم، تابعها.','Big club transfers change every season, keep up with them.'],
 tournaments:['شكل البطولات (مجموعات وخروج مغلوب) بيتكرر، راجعه مرة.','Tournament formats repeat, review them once.'],
 tactics:['السيناريوهات التكتيكية محتاجة تدريب، جرّب وضع التكتيك.','Tactical scenarios need practice, try the tactics mode.'],
 rules:['قوانين اللعبة أسهل نقطة تكسبها، ابدأ بالتسلل.','The laws are the easiest points, start with offside.'],
 players:['اعرف مركز كل لاعب وناديه الحالي.','Know each player position and current club.']
};
var log=[],orig=null;

function hookCoach(){
 var c=window.__z14coach;
 if(!c||!c.rec)return setTimeout(hookCoach,300);
 if(c.__an)return;
 orig=c.rec;
 c.rec=function(kind,cat,ok){
  try{if(kind==='q'&&cat)log.push({c:String(cat),ok:!!ok});}catch(e){}
  try{return orig.apply(c,arguments);}catch(e){}
 };
 c.__an=1;
}
var startQuiz=Z.startQuiz;
Z.startQuiz=function(){log=[];return startQuiz.apply(Z,arguments);};

function rows(){
 var m={},order=[];
 log.forEach(function(x){if(!m[x.c]){m[x.c]={n:0,ok:0};order.push(x.c);}m[x.c].n++;if(x.ok)m[x.c].ok++;});
 return order.map(function(k){return {k:k,n:m[k].n,ok:m[k].ok};}).sort(function(a,b){return (a.ok/a.n)-(b.ok/b.n);});
}
function pct(a,b){return Math.round(a/b*100);}

function render(){
 var scr=document.getElementById('scr-result');
 if(!scr||!scr.classList.contains('active'))return;
 var box=$('an-wrap');
 if(log.length<4){if(box)box.innerHTML='';return;}
 var rs=rows();
 if(!rs.length)return;
 var best=rs[rs.length-1],worst=rs[0];
 var h='<div class="an-h">'+T('تحليل ماتشك','Your match analysis')+'</div>';
 rs.forEach(function(r){
  var p=pct(r.ok,r.n);
  var nm=NAME[r.k]?T(NAME[r.k][0],NAME[r.k][1]):r.k;
  h+='<div class="an-row"><span class="an-nm">'+Z.esc(nm)+'</span>'
    +'<span class="an-bar"><i style="width:'+p+'%"></i></span>'
    +'<span class="an-v">'+r.ok+'/'+r.n+'</span></div>';
 });
 var bnm=NAME[best.k]?T(NAME[best.k][0],NAME[best.k][1]):best.k;
 var wnm=NAME[worst.k]?T(NAME[worst.k][0],NAME[worst.k][1]):worst.k;
 var thin=(best.n<2||worst.n<2);
 if(thin){
  var missed=rs.filter(function(r){return r.ok<r.n;}).map(function(r){return NAME[r.k]?T(NAME[r.k][0],NAME[r.k][1]):r.k;});
  if(missed.length){
   h+='<div class="an-note">'+T('ضيّعت نقاط في: '+missed.join('، ')+'.','Points dropped in: '+missed.join(', ')+'.')+'</div>';
  }
 }
 if(!thin&&best.k===worst.k){
  h+='<div class="an-note">'+T('جولة كلها في '+Z.esc(bnm)+'، جرّب تصنيف تاني المرة الجاية.','This round was all '+Z.esc(bnm)+', try another category next time.')+'</div>';
 }else if(!thin){
  h+='<div class="an-note">'+T('أقوى حاجة عندك: '+Z.esc(bnm)+'، ومحتاج شغل على: '+Z.esc(wnm)+'.','Strongest: '+Z.esc(bnm)+'. Needs work: '+Z.esc(wnm)+'.')+'</div>';
 }
 if(worst.ok<worst.n&&ADVICE[worst.k]){
  h+='<div class="an-adv">'+T(ADVICE[worst.k][0],ADVICE[worst.k][1])+'</div>';
 }
 if(!box){
  box=document.createElement('div');
  box.id='an-wrap';box.className='an-wrap';
  var det=$('r-detail');
  if(det&&det.parentNode)det.parentNode.insertBefore(box,det.nextSibling);
  else scr.appendChild(box);
 }
 box.innerHTML=h;
}
function watch(){
 var el=document.getElementById('scr-result');
 if(!el||!window.MutationObserver)return;
 new MutationObserver(function(){
  if(el.classList.contains('active'))setTimeout(render,1400);
 }).observe(el,{attributes:true,attributeFilter:['class']});
}
function init(){hookCoach();watch();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
try{window.__z14an={log:function(){return log.slice();},render:render};}catch(e){}
})();
