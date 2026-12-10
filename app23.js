// ZONE 14 IQ - Replay Challenge: after a round, turn it into a link a friend can replay and beat.
(function(){
'use strict';
var Z=window.__z14;if(!Z)return;
var $=Z.$;
function ar(){return Z.isAr();}
function T(a,b){return ar()?a:b;}
var lastQs=null,lastMode='quiz',replaying=false,busy=false,active=null;

function token(){
 try{var s=window.__z14s;var a=s&&s.acct&&s.acct();return a&&a.token?1:0;}catch(e){return 0;}
}
function link(code){return location.origin+location.pathname+'?c='+code;}

/* remember what the round was made of */
var startQuiz=Z.startQuiz;
Z.startQuiz=function(opts){
 try{
  if(!replaying){lastQs=(opts&&opts.questions)||null;lastMode=(opts&&opts.mode)||'quiz';}
 }catch(e){}
 return startQuiz.apply(Z,arguments);
};

/* the result screen is rendered by the engine itself, so watch for it instead of hooking internals */
function watchResult(){
 var el=document.getElementById('scr-result');
 if(!el||!window.MutationObserver)return;
 new MutationObserver(function(){
  if(el.classList.contains('active'))setTimeout(afterResult,1300);
 }).observe(el,{attributes:true,attributeFilter:['class']});
}
function afterResult(){
 var scr=document.getElementById('scr-result');
 if(!scr||!scr.classList.contains('active'))return;
 if(replaying||busy)return;
 if(!lastQs||!lastQs.length)return;
 if(!token())return;
 var sc=parseInt(String(($('r-score')||{}).textContent||'').replace(/[^0-9]/g,''),10)||0;
 if(!(sc>0))return;
 var qs=lastQs.slice(0,20);
 if(qs.length<3)return;
 busy=true;
 var p=window.__z14s.rpc('challenge_create',{p_qtxt:JSON.stringify(qs.map(function(q){return q.en.q;})),p_target:sc,p_mode:lastMode});
 Promise.resolve(p).then(function(r){
  busy=false;
  if(!r||r.error||!r.data)return;
  var code=String(r.data);
  var box=$('r-challenge'),inp=$('r-link');
  if(box&&inp){inp.value=link(code);box.classList.remove('hidden');}
  active=code;
  try{Z.toast(T('تحدي صاحبك جاهز','Your challenge link is ready'));}catch(e){}
 }).catch(function(){busy=false;});
}

/* share the challenge link, not the plain page */
document.addEventListener('click',function(e){
 if(!active)return;
 var t=e.target&&e.target.closest?e.target.closest('#r-share'):null;
 if(!t)return;
 var url=link(active);
 var txt=T('جرب نفس الأسئلة وتغلّب على نتيجتي في ZONE 14 IQ','Play the same questions and beat my score in ZONE 14 IQ');
 e.preventDefault();e.stopPropagation();
 if(navigator.share){navigator.share({title:'ZONE 14 IQ',text:txt,url:url}).catch(function(){});}
 else{try{navigator.clipboard.writeText(url);Z.toast(T('تم نسخ اللينك','Link copied'));}catch(x){}}
},true);

/* opening a challenge link replays the exact set */
function boot(){
 var m=/[?&]c=([A-Z0-9]{4,10})/i.exec(location.search||'');
 if(!m)return;
 var code=m[1].toUpperCase();
 var p=window.__z14s&&window.__z14s.rpc?window.__z14s.rpc('challenge_get',{p_code:code}):null;
 if(!p)return;
 Promise.resolve(p).then(function(r){
  var d=r&&r.data;
  if(!d||!d.qtxt)return;
  var bank=(typeof QUIZ!=='undefined'&&QUIZ)?QUIZ:[];
  var byText={};
  bank.forEach(function(q){if(q&&q.en&&q.en.q)byText[q.en.q]=q;});
  var qs=[];
  (d.qtxt||[]).forEach(function(t){if(byText[t])qs.push(byText[t]);});
  if(qs.length<1)return;
  replaying=true;
  Z.toast(T('تحدي من '+d.owner+' — عدّي '+d.target,'Challenge from '+d.owner+' — beat '+d.target));
  Z.startQuiz({questions:qs,mode:d.mode||'quiz',diff:0,timePer:20,onDone:function(Q){finish(code,d,Q);}});
 }).catch(function(){});
}
function finish(code,d,Q){
 var score=Q.score||0;
 var p=window.__z14s.rpc('challenge_submit',{p_code:code,p_score:score});
 Promise.resolve(p).then(function(r){
  var x=r&&r.data;
  var beat=x&&x.beat;
  var msg;
  if(x){
   msg = beat
    ? T('غلبت '+x.owner+': نتيجتك '+x.you+' والهدف '+x.target, 'You beat '+x.owner+': your '+x.you+' vs target '+x.target)
    : T('عدّيت '+x.owner+': نتيجتك '+x.you+' والهدف '+x.target, 'You did not beat '+x.owner+': your '+x.you+' vs target '+x.target);
  }else{
   msg = T('خلصت التحدي','Challenge finished');
  }
  Z.showResult({
   verdict:beat?'win':'ok',
   title:beat?T('غلبت التحدي','Challenge won'):T('التحدي خلص','Challenge finished'),
   score:score,
   stats:[{v:Q.correct+'/'+Q.qs.length,k:T('صح','correct')},{v:String(x?x.target:d.target),k:T('الهدف','target')}],
   detail:'<div class="rd-note">'+Z.esc(msg)+'</div>',
   xp:''
  });
  replaying=false;
 }).catch(function(){replaying=false;});
}
function init(){watchResult();setTimeout(boot,900);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
else init();
try{window.__z14chal={boot:boot,active:function(){return active;},dbg:function(){return {qs:lastQs?lastQs.length:0,tok:token(),busy:busy,active:active,rep:replaying};}};}catch(e){}
})();
