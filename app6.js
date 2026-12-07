// ZONE 14 FOOTBALL IQ - server daily challenge, weekly missions, monthly season
(function(){
'use strict';
const Z=window.__z14;
const TX={
 ar:{title:'المهام والموسم',login:'سجّل دخول (اسم + PIN) عشان تدخل التحدي والمهام.',gologin:'سجّل دخول',
  daily:'تحدي اليوم',daily_s:'نفس الـ10 أسئلة للكل. محاولة واحدة في اليوم.',daily_go:'ابدأ تحدي اليوم',daily_done:'خلصت تحدي النهارده',
  week:'مهام الأسبوع',season:'موسم الشهر (حسب XP الشهر)',claim:'استلم',claimed:'تم',
  m:{answer40:'جاوب 40 سؤال',correct25:'جاوب 25 إجابة صح',duels3:'العب 3 ماتشات أونلاين',win1:'اكسب ماتش أونلاين',daily3:'خلّص تحدي اليوم 3 مرات'},
  err:'مشكلة في الاتصال، جرب تاني',score:'صح',nodata:'لسه مفيش حد',resTitle:'تحدي اليوم'},
 en:{title:'Missions & Season',login:'Sign in (name + PIN) to play the daily challenge and missions.',gologin:'Sign in',
  daily:'Daily Challenge',daily_s:'Same 10 questions for everyone. One attempt per day.',daily_go:'Start daily challenge',daily_done:"You finished today's challenge",
  week:'Weekly missions',season:'Monthly season (by XP this month)',claim:'Claim',claimed:'Done',
  m:{answer40:'Answer 40 questions',correct25:'Get 25 correct answers',duels3:'Play 3 online matches',win1:'Win an online match',daily3:'Finish the daily challenge 3 times'},
  err:'Connection problem, try again',score:'correct',nodata:'Nobody yet',resTitle:'Daily Challenge'}
};
function T(k){const l=Z.getLang();return (TX[l]&&TX[l][k])||TX.en[k]||k;}
function $(id){return document.getElementById(id);}
function S(){return window.__z14s;}
function acct(){return S()&&S().acct();}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
async function rpc(n,a){try{const r=await S().rpc(n,a||{});return r.error?{error:r.error}:{data:r.data};}catch(e){return {error:e};}}
function texts(){
 $('mm-title').textContent=T('title');$('mm-login-t').textContent=T('login');$('mm-gologin').textContent=T('gologin');
 $('mm-daily-h').textContent=T('daily');$('mm-daily-s').textContent=T('daily_s');$('mm-week-h').textContent=T('week');$('mm-season-h').textContent=T('season');
 $('mm-card-t').textContent=T('title');$('mm-card-s').textContent=Z.getLang()==='ar'?'تحدي اليوم + مهام الأسبوع + موسم الشهر':'Daily challenge, weekly missions, monthly season';
}
async function open(){
 texts();Z.show('missions');
 const a=acct();
 $('mm-login').classList.toggle('hidden',!!a);$('mm-body').classList.toggle('hidden',!a);
 if(!a)return;
 refresh();
}
function rows(list,fmt){
 return list&&list.length?list.map(function(r,i){return '<div class="board-row'+((acct()&&r.username===acct().username)?' me':'')+'"><span class="board-rank">'+(i+1)+'</span><span class="board-name">'+esc(r.username)+'</span><span class="board-score">'+fmt(r)+'</span></div>';}).join(''):'<p class="hint">'+T('nodata')+'</p>';
}
async function refresh(){
 const a=acct();if(!a)return;
 const [st,db,ms,sb]=await Promise.all([rpc('daily_status',{p_player:a.id}),rpc('daily_board'),rpc('get_missions',{p_player:a.id}),rpc('season_board')]);
 const done=st.data&&st.data.done;
 const btn=$('mm-daily-go');
 btn.disabled=!!done;btn.textContent=done?(T('daily_done')+' · '+st.data.correct+'/'+st.data.total):T('daily_go');
 $('mm-daily-board').innerHTML=rows(db.data,function(r){return r.correct+'/10';});
 const box=$('mm-week');
 if(ms.data&&ms.data.missions){
  box.innerHTML=ms.data.missions.map(function(m){
   const pct=Math.round(m.progress/m.target*100),ready=m.progress>=m.target&&!m.claimed;
   return '<div class="board-row" style="flex-direction:column;align-items:stretch;gap:6px"><div style="display:flex;justify-content:space-between;gap:8px"><span class="board-name">'+esc(T('m')[m.key]||m.key)+'<small>'+m.progress+' / '+m.target+' · +'+m.reward+' XP</small></span>'
    +(m.claimed?'<span class="hint">'+T('claimed')+'</span>':'<button class="btn '+(ready?'btn-primary':'btn-ghost2')+'" data-claim="'+m.key+'"'+(ready?'':' disabled')+'>'+T('claim')+'</button>')+'</div>'
    +'<div class="q-progress"><div style="width:'+pct+'%;height:100%;background:var(--gold);border-radius:4px"></div></div></div>';
  }).join('');
 }
 $('mm-season').innerHTML=rows(sb.data,function(r){return r.xp+' XP';});
}
async function startDaily(){
 const a=acct();if(!a)return;
 const g=await rpc('get_daily');
 if(g.error||!g.data){Z.toast(T('err'));return;}
 const qs=g.data.qids.map(function(id){return QUIZ[parseInt(id.slice(1),10)];}).filter(Boolean);
 Z.startQuiz({questions:qs,mode:'sdaily',timePer:15,onDone:async function(Q){
  const r=await rpc('submit_daily',{p_player:a.id,p_answers:Q.ans});
  const d=r.data||{};
  Z.showResult({verdict:(d.correct||0)>=8?'win':(d.correct||0)>=5?'ok':'bad',title:T('resTitle'),score:(d.correct||0)+'/'+(d.total||10),
   stats:[{v:d.correct||0,k:T('score')},{v:'+'+(d.xp||0),k:'XP'}],detail:'',xp:'+'+(d.xp||0)+' XP',again:function(){open();}});
  try{const x=acct();if(x&&d.xp){x.xp=(x.xp||0)+d.xp;x.level=1+Math.floor(x.xp/100);localStorage.setItem('z14iq_acct',JSON.stringify(x));}}catch(e){}
 }});
}
document.addEventListener('click',async function(e){
 const t=e.target;if(!t||!t.closest)return;
 const b=t.closest('button');if(!b)return;
 if(b.id==='btn-missions')open();
 else if(b.id==='mm-gologin')Z.show('profile');
 else if(b.id==='mm-daily-go')startDaily();
 else if(b.getAttribute('data-claim')){
  b.disabled=true;
  const r=await rpc('claim_mission',{p_player:acct().id,p_key:b.getAttribute('data-claim')});
  if(r.data&&r.data.ok){Z.toast('+'+r.data.reward+' XP');try{const x=acct();x.xp=(x.xp||0)+r.data.reward;x.level=1+Math.floor(x.xp/100);localStorage.setItem('z14iq_acct',JSON.stringify(x));}catch(e){}}
  refresh();
 }
});
document.addEventListener('DOMContentLoaded',texts);
setTimeout(texts,500);
window.__z14m={open:open};
})();
