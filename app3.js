// ZONE 14 FOOTBALL IQ - versus, daily, boards, wiring (uses window.__z14 and __z14t)
(function(){
'use strict';
const Z=window.__z14, ZT=window.__z14t;

/* ---------- versus (same device) ---------- */
let V=null;
function startVersusLocal(){
 const quiz1=Z.pickQuestions(5,0,'vs1-'+Math.random());
 const quiz2=Z.pickQuestions(3,0,'vs2-'+Math.random());
 const tact=TACTICAL.slice(0,3);
 const decider=Z.pickQuestions(5,0,'vsd-'+Math.random());
 const vn=window.__vnames||{n1:'',n2:''};
 V={p:[{n:vn.n1,s:0,c:0},{n:vn.n2,s:0,c:0}],cur:0,phase:'r1',
    r1:quiz1,r2:tact,dec:decider,idx:0,p1answers:[],seedD:0};
 showTurn(0);
}
function showTurn(pi){
 V.cur=pi;V.idx=0;
 document.getElementById('v-opts').innerHTML='';
 document.getElementById('v-qtext').textContent='';
 document.getElementById('v-pitch-wrap').classList.add('hidden');
 document.getElementById('v-handover').classList.remove('hidden');
 const nm=V.p[pi].n||(pi===0?(Z.profile.name||(Z.getLang()==='ar'?'اللاعب 1':'Player 1')):(Z.getLang()==='ar'?'اللاعب 2':'Player 2'));
 const tb=document.getElementById('v-turn');tb.textContent='🎮 '+nm;tb.classList.toggle('p2',pi===1);
 Z.show('versus-play');
}
document.addEventListener('click',function(e){
 if(e.target&&e.target.id==='v-ready'){
  document.getElementById('v-handover').classList.add('hidden');
  renderV();
 }
});
function vItem(){
 if(V.phase==='r1')return {type:'q',q:V.r1[V.idx]};
 if(V.phase==='r2')return {type:'t',s:V.r2[V.idx]};
 return {type:'q',q:V.dec[V.seedD%V.dec.length],fast:true};
}
function renderV(){
 const lang=Z.getLang();
 const it=vItem();
 const phaseTxt=V.phase==='r1'?Z.t('v_round1'):V.phase==='r2'?Z.t('v_round2'):Z.t('v_round3');
 document.getElementById('v-round').textContent=phaseTxt+' · '+(V.idx+1);
 document.getElementById('v-scores').textContent=(V.p[0].n||'P1')+' '+V.p[0].s+' - '+V.p[1].s+' '+(V.p[1].n||'P2');
 const box=document.getElementById('v-opts');box.innerHTML='';
 let opts,correctIdx,text;
 if(it.type==='q'){
  text=it.q[lang].q;opts=it.q[lang].o.slice();correctIdx=it.q.a;
  document.getElementById('v-pitch-wrap').classList.add('hidden');
 }else{
  text=it.s[lang].t+' — '+it.s[lang].d;opts=it.s[lang].o.slice();correctIdx=it.s.a;
  document.getElementById('v-pitch-wrap').classList.remove('hidden');
  ZT.drawPitch(document.getElementById('v-pitch'),{red:it.s.red,blue:it.s.blue,ball:it.s.ball,focus:it.s.focus,rnums:it.s.rnums,bnums:it.s.bnums});
 }
 document.getElementById('v-qtext').textContent=text;
 const order=opts.map((_,i)=>i);
 const r=Z.seededRand(V.phase+V.idx+V.cur+'v');for(let i=order.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const tmp=order[i];order[i]=order[j];order[j]=tmp;}
 V.locked=false;
 const letters=(lang==='ar')?['أ','ب','ج','د']:['A','B','C','D'];
 order.forEach((oi,pos)=>{
  const b=document.createElement('button');b.className='opt';
  const lt=document.createElement('span');lt.className='opt-letter';lt.textContent=letters[pos]||'';
  const tx=document.createElement('span');tx.textContent=opts[oi];
  b.appendChild(lt);b.appendChild(tx);
  b.onclick=()=>{
   if(V.locked)return;V.locked=true;
   const ok=(oi===correctIdx);
   if(ok){V.p[V.cur].s+=it.type==='t'?150:100;V.p[V.cur].c++;Z.sfx.correct();Z.buzz(30);}else{Z.sfx.wrong();Z.buzz([60,40,60]);}
   b.classList.add(ok?'correct':'wrong');
   if(!ok){Array.from(box.children).forEach(x=>{if(x.lastChild&&x.lastChild.textContent===opts[correctIdx])x.classList.add('correct');});}
   setTimeout(nextV,750);
  };
  box.appendChild(b);
 });
}
function nextV(){
 V.idx++;
 const perRound=V.phase==='r1'?5:V.phase==='r2'?3:1;
 if(V.idx<perRound){renderV();return;}
 if(V.phase==='r1'){
  if(V.cur===0){showTurn(1);}
  else{V.phase='r2';showTurn(0);}
 }else if(V.phase==='r2'){
  if(V.cur===0){showTurn(1);}
  else{
   if(V.p[0].s!==V.p[1].s){endVersus();}
   else{V.phase='dec';V.seedD++;showTurn(0);}
  }
 }else{
  if(V.p[0].c>V.p[1].c||V.p[0].s!==V.p[1].s){endVersus();}
  else{V.seedD++;showTurn(0);}
 }
}
function endVersus(){
 const w=V.p[0].s>V.p[1].s?0:V.p[1].s>V.p[0].s?1:-1;
 Z.addXP(100);Z.award('first');if(w>=0)Z.award('vs');
 const lang=Z.getLang();
 Z.showResult({
  emoji:w>=0?'🏆':'🤝',
  title:w>=0?((V.p[w].n||(w===0?'Player 1':'Player 2'))+' '+(lang==='ar'?'كسب!':'wins!')):Z.t('draw'),
  score:V.p[0].s+' - '+V.p[1].s,
  detail:Z.t('v_final'),
  xp:'+100 XP',
  again:startVersusLocal
 });
}

/* ---------- friend challenge by link ---------- */
function b64(s){return btoa(unescape(encodeURIComponent(s))).replace(/=+$/,'');}
function ub64(s){return decodeURIComponent(escape(atob(s)));}
function startFriendChallenge(){
 const seed='fc'+Date.now().toString(36);
 const qs=Z.pickQuestions(10,0,seed);
 Z.startQuiz({questions:qs,mode:'friend',onDone:function(Q){
  const name=Z.profile.name||'Z14';
  const link=location.origin+location.pathname+'#c='+seed+'-'+Q.score+'-'+b64(name);
  Z.showResult({
   emoji:'🔗',
   title:Z.getLang()==='ar'?'ابعت اللينك لصاحبك!':'Send the link to your friend!',
   score:Q.score,
   detail:Z.t('v_friend_how'),
   xp:'+'+(Math.round(Q.score/10))+' XP',
   challengeLink:link,
   again:function(){Z.show('home');}
  });
 }});
}
function handleIncomingChallenge(hash){
 try{
  const m=hash.match(/#c=([a-z0-9]+)-(\d+)-([A-Za-z0-9+/\-_]+)/i);
  if(!m)return false;
  const seed=m[1],theirScore=parseInt(m[2],10),theirName=ub64(m[3].replace(/-/g,'+').replace(/_/g,'/'));
  const qs=Z.pickQuestions(10,0,seed);
  alert(theirName+': '+Z.t('challenge_me')+' ('+theirScore+' ⭐)');
  Z.startQuiz({questions:qs,mode:'friend',onDone:function(Q){
   const win=Q.score>theirScore,draw=Q.score===theirScore;
   Z.showResult({
    emoji:win?'🏆':draw?'🤝':'😢',
    title:win?Z.t('win'):draw?Z.t('draw'):Z.t('lose'),
    score:Q.score+' - '+theirScore,
    detail:Z.t('your_score')+': '+Q.score+'<br>'+theirName+': '+theirScore,
    xp:'+'+(Math.round(Q.score/10))+' XP'
   });
  }});
  history.replaceState(null,'',location.pathname);
  return true;
 }catch(e){return false;}
}

/* ---------- daily challenge ---------- */
function startDaily(){
 const key='daily_'+Z.todayStr();
 if(Z.store.get(key,null)!==null){
  alert(Z.t('daily_done'));
  return;
 }
 const qs=Z.pickQuestions(10,0,'daily-'+Z.todayStr());
 Z.startQuiz({questions:qs,mode:'daily',onDone:function(Q){
  Z.store.set(key,Q.score);
  Z.showResult({
   emoji:'📅',
   title:Z.t('m_daily'),
   score:Q.score,
   detail:Q.correct+' / '+Q.qs.length+' ✅',
   xp:'+'+(Math.round(Q.score/10)+Q.correct*5)+' XP',
   again:function(){Z.show('home');}
  });
 }});
}

/* ---------- boards & badges & profile ---------- */
function renderBoard(){
 const b=Z.store.get('board',[]);
 const me=Z.profile.name;
 const box=document.getElementById('board-list');
 if(!b.length){box.innerHTML='<p class="hint">—</p>';return;}
 box.innerHTML='';
 b.forEach(function(r,i){
  const d=document.createElement('div');
  d.className='board-row'+((r.n===me&&me)?' me':'');
  d.innerHTML='<span class="board-rank">'+(i+1)+'</span><span>'+r.n+'</span><span class="q-cat">'+(r.m==='daily'?'📅':'❓')+'</span><span>'+r.s+' ⭐</span>';
  box.appendChild(d);
 });
}
function renderBadges(){
 const got=Z.profile.badges;
 const defs=[
  {id:'first',icon:'👣'},{id:'sharp',icon:'🎯'},{id:'tact',icon:'🧠'},
  {id:'streak3',icon:'🔥'},{id:'vs',icon:'⚔️'},{id:'daily',icon:'📅'}
 ];
 const box=document.getElementById('badge-list');box.innerHTML='';
 defs.forEach(function(d){
  const info=window.__z14.t('badge_'+d.id);
  const has=got.indexOf(d.id)>=0;
  const el=document.createElement('div');
  el.className='badge'+(has?'':' locked');
  el.innerHTML='<div class="b-ico">'+d.icon+'</div><div class="b-n">'+(info.n||d.id)+'</div><div class="b-d">'+(info.d||'')+'</div>';
  box.appendChild(el);
 });
}
function renderProfile(){
 document.getElementById('p-name').value=Z.profile.name;
 const xp=Z.profile.xp;
 document.getElementById('p-level').textContent=Z.t('level')+' '+Z.levelOf(xp);
 document.getElementById('p-xpbar').style.width=Z.levelProgress(xp)+'%';
 document.getElementById('p-xpnum').textContent=xp+' XP';
}

/* ---------- wiring ---------- */
function bind(){
 document.querySelectorAll('[data-go]').forEach(function(el){
  el.addEventListener('click',function(){
   const g=el.getAttribute('data-go');
   if(g==='home'){Z.applyLang();Z.show('home');}
   else if(g==='quiz-setup')Z.show('quiz-setup');
   else if(g==='tactical')ZT.startTactical({});
   else if(g==='versus')Z.show('versus');
   else if(g==='daily')startDaily();
   else if(g==='leaderboard'){renderBoard();Z.show('leaderboard');}
   else if(g==='badges'){renderBadges();Z.show('badges');}
  });
 });
 document.getElementById('btn-start').onclick=function(){Z.show('home');};
 document.getElementById('btn-lang').onclick=function(){Z.setLang(Z.getLang()==='ar'?'en':'ar');};
 document.getElementById('chip-profile').onclick=function(){renderProfile();Z.show('profile');};
 document.getElementById('p-save').onclick=function(){Z.profile.name=document.getElementById('p-name').value.trim();Z.applyLang();Z.show('home');};
 document.querySelectorAll('.diff-btn').forEach(function(b){
  b.onclick=function(){
   const d=parseInt(b.getAttribute('data-diff'),10);
   Z.startQuiz({questions:Z.pickQuestions(10,d),mode:'quiz',diff:d});
  };
 });
 document.getElementById('v-local').onclick=function(){
 const nm=document.getElementById('v-names');
 if(nm.classList.contains('hidden')){nm.classList.remove('hidden');document.getElementById('v-name1').value=Z.profile.name||'';return;}
 startVersusLocal();
};
document.getElementById('v-go').onclick=function(){
 V_names();
 startVersusLocal();
};
function V_names(){
 const n1=document.getElementById('v-name1').value.trim(),n2=document.getElementById('v-name2').value.trim();
 window.__vnames={n1:n1,n2:n2};
}
 document.getElementById('v-friend').onclick=function(){
  document.getElementById('friend-area').classList.remove('hidden');
  startFriendChallenge();
 };
 function copyFrom(id){
  const inp=document.getElementById(id);
  inp.select();
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(inp.value);}
  else{document.execCommand&&document.execCommand('copy');}
 }
 document.getElementById('btn-copy-link').onclick=function(){copyFrom('friend-link');};
 document.getElementById('btn-copy-link2').onclick=function(){copyFrom('r-link');};
}

/* ---------- init ---------- */
document.addEventListener('DOMContentLoaded',function(){
 Z.applyLang();
 bind();
 const hash=location.hash||'';
 if(hash.indexOf('#c=')===0){
  if(!handleIncomingChallenge(hash)){Z.show('splash');}
 }else{
  Z.show('splash');
 }
 // test hook: ?screen=quiz|tactical|versus|home
 const m=(location.search||'').match(/screen=(\w+)/);
 if(m){
  if(m[1]==='quiz')Z.startQuiz({questions:Z.pickQuestions(10,0,'test'),mode:'quiz'});
  else if(m[1]==='tactical')ZT.startTactical({seed:'test'});
  else if(m[1]==='versus')startVersusLocal();
  else Z.show(m[1]);
 }
});
})();
