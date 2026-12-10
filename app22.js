// ZONE 14 IQ - Weekly Cup: the same 10 questions, in the same order, for everyone in a given week
(function(){
'use strict';
var Z=window.__z14;if(!Z)return;
var $=Z.$;
var ar=Z.isAr;
function weekKey(d){
 var t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));
 var day=t.getUTCDay()||7;
 t.setUTCDate(t.getUTCDate()+4-day);
 var y=t.getUTCFullYear();
 var y0=new Date(Date.UTC(y,0,1));
 return y+'-w'+Math.ceil((((t-y0)/86400000)+1)/7);
}
function seed(){return 'cup-'+weekKey(new Date());}
function build(){
 var sd=seed();
 var qs=Z.pickQuestions(10,0,sd).map(function(q){return JSON.parse(JSON.stringify(q));});
 var rnd=Z.seededRand(sd+'#opt');
 qs.forEach(function(q){
  var idx=[0,1,2,3];for(var i=3;i>0;i--){var j=Math.floor(rnd()*(i+1));var t=idx[i];idx[i]=idx[j];idx[j]=t;}
  var a=q.a,ao=q.ar.o.slice(),eo=q.en.o.slice();
  q.ar={q:q.ar.q,o:idx.map(function(k){return ao[k];})};
  q.en={q:q.en.q,o:idx.map(function(k){return eo[k];})};
  q.a=idx.indexOf(a);
 });
 return qs;
}
function start(){
 var qs=build();
 if(!qs.length)return;
 Z.startQuiz({questions:qs,mode:'quiz',diff:0,timePer:20});
}
try{window.__z14cup={build:build,seed:seed,start:start};}catch(e){}
var b=$('btn-cup');
if(b){b.addEventListener('click',start);
 var t=$('cup-t'),s=$('cup-s');
 function lab(){
  if(t)t.textContent=ar()?'كأس الأسبوع':'Weekly Cup';
  if(s)s.textContent=ar()?'نفس 10 أسئلة لكل اللاعبين الأسبوع ده':'The same 10 questions for every player this week';
 }
 Z.onLang(lab);
}
})();
