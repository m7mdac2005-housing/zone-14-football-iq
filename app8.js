// ZONE 14 IQ - party rooms (2-8 players, host picks category/level/count). Server-timed, see sql/006_party.sql
(function(){
'use strict';
const Z=window.__z14,ZT=window.__z14t;
const S=function(){return window.__z14s;};
const TX={
 ar:{title:'غرفة أصحاب',sub:'اختار نوع الأسئلة والمستوى وعدد اللاعبين',cat:'نوع الأسئلة',lvl:'المستوى',cnt:'عدد الأسئلة',max:'عدد اللاعبين',create:'اعمل الغرفة',
  c_mixed:'مختلط',c_tactical:'تكتيك',c_history:'تاريخ',c_clubs:'أندية',c_players:'لاعبين',c_rules:'قواعد',c_tournaments:'بطولات',
  l_0:'أي مستوى',l_1:'سهل',l_2:'متوسط',l_3:'صعب',l_4:'خبير',tact_note:'التكتيك مستواه مختلط',tact_note2:'المستوى بيتطبق على أسئلة الكويز بس',multi:'اختار واحدة أو أكتر',capnote:'الحد الأقصى لهذه الباقة والمستوى: {n} سؤال (عشان من غير تكرار ولا خلط)',qword:'سؤال',
  room:'الغرفة',invite:'ابعت اللينك لأصحابك',players:'اللاعبين',host:'صاحب الغرفة',start:'ابدأ الماتش',need:'محتاج لاعبين على الأقل',wait_host:'مستني صاحب الغرفة يبدأ...',
  share:'شارك اللينك',copied:'اتنسخ',full:'الغرفة مليانة',started:'الماتش بدأ فعلاً',nf:'الكود غلط أو الغرفة اتقفلت',err:'مشكلة في الاتصال، جرب تاني',
  login:'لازم حساب عشان تلعب',ans:'جاوبت.. مستني الباقي',you:'أنت',begin:'الماتش هيبدأ',rank:'المركز',of:'من',correct_l:'صح',xp:'XP',again:'غرفة جديدة',final:'الترتيب النهائي',pts:'نقطة'},
 en:{title:'Friends room',sub:'Pick the question type, level and player count',cat:'Question type',lvl:'Level',cnt:'Questions',max:'Players',create:'Create room',
  c_mixed:'Mixed',c_tactical:'Tactics',c_history:'History',c_clubs:'Clubs',c_players:'Players',c_rules:'Rules',c_tournaments:'Tournaments',
  l_0:'Any level',l_1:'Easy',l_2:'Medium',l_3:'Hard',l_4:'Expert',tact_note:'Tactics mixes levels',tact_note2:'The level applies to the quiz packs only',multi:'pick one or more',capnote:'Maximum for this pack and level: {n} questions (so nothing repeats or mixes)',qword:'questions',
  room:'Room',invite:'Send the link to your friends',players:'Players',host:'Host',start:'Start match',need:'Need at least 2 players',wait_host:'Waiting for the host to start...',
  share:'Share link',copied:'Copied',full:'Room is full',started:'The match already started',nf:'Wrong code or the room is closed',err:'Connection problem, try again',
  login:'You need an account to play',ans:'Answered.. waiting for the others',you:'You',begin:'Match starts in',rank:'Place',of:'of',correct_l:'correct',xp:'XP',again:'New room',final:'Final ranking',pts:'pts'}
};
function T(k){const l=Z.getLang();return (TX[l]&&TX[l][k])||TX.en[k]||k;}
function $(id){return document.getElementById(id);}
function acct(){return S()&&S().acct();}
async function rpc(n,a){try{const r=await S().rpc(n,a);if(r.error)return {error:r.error};return {data:r.data};}catch(e){return {error:e};}}
const CATS=['mixed','tactical','history','clubs','players','rules','tournaments'];
let sel={cat:'mixed',diff:0,count:10,max:4};
let code=null,poll=null,offset=0,D=null,rendered=-1,lastReveal=-1,timerRaf=null,inflight=false,mine_choice=null,done=false;
const TQ=15;

function chips(id,items,cur,onpick){
 const box=$(id);box.innerHTML='';
 items.forEach(function(it){
  const b=document.createElement('button');b.type='button';b.className='pchip'+(String(it.v)===String(cur)?' on':'');b.textContent=it.t;
  b.onclick=function(){onpick(it.v);};box.appendChild(b);
 });
}
function renderSetup(){
 $('ps-title').textContent=T('title');$('ps-sub').textContent=T('sub');
 $('ps-l-cat').textContent=T('cat')+' ('+T('multi')+')';$('ps-l-lvl').textContent=T('lvl');$('ps-l-cnt').textContent=T('cnt');$('ps-l-max').textContent=T('max');
 (function(){const box=$('ps-cat');box.innerHTML='';const cur=String(sel.cat);
  CATS.forEach(function(c){const on=c==='mixed'?cur==='mixed':cur.split(',').indexOf(c)>=0;
   const b=document.createElement('button');b.type='button';b.className='pchip'+(on?' on':'');b.setAttribute('aria-pressed',on?'true':'false');b.textContent=T('c_'+c);
   b.onclick=function(){
    if(c==='mixed'){sel.cat='mixed';}else{let set=cur==='mixed'?[]:cur.split(',');const i=set.indexOf(c);if(i>=0)set.splice(i,1);else set.push(c);
     set.sort(function(x,y){return CATS.indexOf(x)-CATS.indexOf(y);});sel.cat=set.length?set.join(','):'mixed';}
    renderSetup();};box.appendChild(b);});})();
 chips('ps-lvl',[0,1,2,3,4].map(function(c){return {v:c,t:T('l_'+c)};}),sel.diff,function(v){sel.diff=v;renderSetup();});
 $('ps-lvl-note').textContent=sel.cat==='tactical'?T('tact_note'):(sel.cat.indexOf('tactical')>=0?T('tact_note2'):'');
 $('ps-lvl').classList.toggle('dimmed',sel.cat==='tactical');
 let avail=999;try{if(sel.cat!=='tactical'&&typeof QUIZ!=='undefined'){const cs=sel.cat==='mixed'?null:sel.cat.split(',');const hasT=cs&&cs.indexOf('tactical')>=0;
   const n=QUIZ.filter(function(q){return (!cs||cs.indexOf(q.c)>=0)&&(!sel.diff||q.d===sel.diff);}).length;
   const nt=(sel.cat==='mixed'||hasT)&&typeof TACTICAL!=='undefined'?TACTICAL.length:0;avail=n+nt;}}catch(e){}
 const cnts=[5,10,15,20].filter(function(c){return c<=avail;});if(!cnts.length)cnts.push(5);
 if(cnts.indexOf(sel.count)<0)sel.count=cnts[cnts.length-1];
 chips('ps-cnt',cnts.map(function(c){return {v:c,t:String(c)};}),sel.count,function(v){sel.count=v;renderSetup();});
 let cn=$('ps-cnt-note');if(!cn){cn=document.createElement('p');cn.id='ps-cnt-note';cn.className='hint';$('ps-cnt').parentNode.insertBefore(cn,$('ps-cnt').nextSibling);}
 cn.textContent=cnts.length<4?(T('capnote').replace('{n}',cnts[cnts.length-1])):'';
 chips('ps-max',[2,4,6,8].map(function(c){return {v:c,t:String(c)};}),sel.max,function(v){sel.max=v;renderSetup();});
 $('ps-create').textContent=T('create');
}
async function ensure(){
 if(acct())return true;
 if(window.__z14d&&window.__z14d.ensure)return await window.__z14d.ensure();
 return false;
}
async function openSetup(){
 stop();
 if(!(await ensure())){Z.toast(T('login'));Z.show('profile');return;}
 renderSetup();Z.show('party-setup');
}
async function create(){
 const a=acct();if(!a)return;
 $('ps-create').disabled=true;
 const r=await rpc('party_create',{p_player:a.id,p_cat:sel.cat,p_diff:sel.cat==='tactical'?0:sel.diff,p_count:sel.count,p_max:sel.max});
 $('ps-create').disabled=false;
 if(r.error||!r.data){Z.toast(T('err'));return;}
 code=r.data;done=false;Z.show('party-room');startPoll();
}
async function join(c){
 if(!(await ensure())){Z.toast(T('login'));return;}
 c=String(c||'').trim().toUpperCase();
 const r=await rpc('party_join',{p_player:acct().id,p_code:c});
 if(r.error){Z.toast(T('err'));return;}
 if(r.data==='ok'){stop();code=c;done=false;Z.show('party-room');startPoll();return;}
 Z.toast(r.data==='full'?T('full'):r.data==='started'?T('started'):T('nf'));
}
function stop(){clearTimeout(poll);poll=null;cancelAnimationFrame(timerRaf);code=null;D=null;rendered=-1;lastReveal=-1;mine_choice=null;}
function startPoll(){clearTimeout(poll);tick();}
async function tick(){
 if(!code)return;
 if(document.hidden){poll=setTimeout(tick,4000);return;}
 if(inflight){poll=setTimeout(tick,300);return;}
 inflight=true;const t0=Date.now();
 const r=await rpc('party_state',{p_player:acct().id,p_code:code});
 inflight=false;if(!code)return;
 if(r.data&&!r.data.err){offset=r.data.now+(Date.now()-t0)/2000-Date.now()/1000;D=r.data;onState();}
 else if(r.data&&r.data.err){Z.toast(T('nf'));stop();Z.show('home');return;}
 if(D&&D.status==='done')return;
 poll=setTimeout(tick,D&&D.status==='playing'?1200:2500);
}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&code&&!inflight){clearTimeout(poll);tick();}});
function srvNow(){return Date.now()/1000+offset;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function roomUi(){
 $('pr-code').textContent=code;
 $('pr-link').value=location.origin+location.pathname+'?room='+code;
 $('pr-title').textContent=T('room');$('pr-inv').textContent=T('invite');$('pr-share').textContent=T('share');
 $('pr-pl').textContent=T('players')+' ('+D.board.length+'/'+D.max+')';
 const box=$('pr-players');box.innerHTML='';
 D.board.forEach(function(p){
  const d=document.createElement('div');d.className='pr-p'+(p.id===D.you?' me':'');
  d.innerHTML='<span class="pr-av">'+esc((p.name||'?').charAt(0).toUpperCase())+'</span><span class="pr-n">'+esc(p.name)+'</span>'+(p.id===D.host?'<span class="pr-h">'+T('host')+'</span>':'');
  box.appendChild(d);
 });
 const isHost=D.you===D.host,bt=$('pr-start');
 bt.classList.toggle('hidden',!isHost);
 bt.textContent=D.board.length<2?T('need'):T('start');bt.disabled=D.board.length<2;
 $('pr-wait').textContent=isHost?'':T('wait_host');
 const meta=[String(D.cat).split(',').map(function(x){return T('c_'+x);}).join(' + '),D.cat==='tactical'?'':T('l_'+D.diff),D.qids.length+' '+T('qword')].filter(Boolean).join(' · ');
 $('pr-meta').textContent=meta;
}
function itemOf(id){const n=parseInt(id.slice(1),10);if(id[0]==='t')return {type:'t',s:TACTICAL[n]};return {type:'q',q:QUIZ[n]};}
function onState(){
 if(D.status==='waiting'){if(!$('scr-party-room').classList.contains('active'))Z.show('party-room');roomUi();return;}
 if(D.status==='done'){finish();return;}
 if(!$('scr-duel-play').classList.contains('active'))Z.show('duel-play');
 render();board();
}
function board(){
 const b=$('dp-board');b.classList.remove('hidden');b.innerHTML='';
 D.board.forEach(function(p,i){
  const d=document.createElement('div');d.className='pb'+(p.id===D.you?' me':'')+(p.answered&&D.reveal_at==null?' ok':'');
  d.innerHTML='<b>'+(i+1)+'</b><span>'+esc(p.name)+'</span><em>'+p.score+'</em>';b.appendChild(d);
 });
 const me=D.board.find(function(p){return p.id===D.you;});
 $('dp-score').textContent=me?me.score:0;
 $('dp-names').textContent=T('room')+' '+D.code+' · '+D.board.length+' '+T('players');
 if(D.reveal_at==null)$('dp-status').textContent=D.me_ans?T('ans'):'';
}
function render(){
 const cur=D.cur,it=itemOf(D.qids[cur]),lang=Z.getLang();
 if(rendered!==cur){
  rendered=cur;const total=D.qids.length;
  $('dp-count').textContent=(cur+1)+' / '+total;$('dp-bar').style.width=(cur/total*100)+'%';
  let text,opts;
  if(it.type==='q'){text=it.q[lang].q;opts=it.q[lang].o.slice();$('dp-pitch-wrap').classList.add('hidden');}
  else{text=it.s[lang].t+' - '+it.s[lang].d;opts=it.s[lang].o.slice();$('dp-pitch-wrap').classList.remove('hidden');
   ZT.drawPitch($('dp-pitch'),{red:it.s.red,blue:it.s.blue,ball:it.s.ball,focus:it.s.focus,rnums:it.s.rnums,bnums:it.s.bnums});}
  $('dp-text').textContent=text;
  const order=opts.map(function(_,i){return i;}),r=Z.seededRand(code+'|'+cur);
  for(let i=order.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const x=order[i];order[i]=order[j];order[j]=x;}
  const box=$('dp-opts');box.innerHTML='';
  const letters=(lang==='ar')?['أ','ب','ج','د']:['A','B','C','D'];
  order.forEach(function(oi,pos){
   const b=document.createElement('button');b.className='opt';b.setAttribute('data-oi',String(oi));
   const lt=document.createElement('span');lt.className='opt-letter';lt.textContent=letters[pos]||'';
   const tx=document.createElement('span');tx.textContent=opts[oi];
   b.appendChild(lt);b.appendChild(tx);b.onclick=function(){pick(cur,oi,b);};box.appendChild(b);
  });
  $('dp-status').textContent='';mine_choice=null;
 }
 const n=srvNow(),ov=$('dp-count-ov');
 if(n<D.q_start&&cur===0){ov.classList.remove('hidden');$('dp-count-n').textContent=Math.max(1,Math.ceil(D.q_start-n));$('dp-count-t').textContent=T('begin');}
 else ov.classList.add('hidden');
 if(D.reveal_at!=null&&lastReveal!==cur){lastReveal=cur;showReveal();}
 cancelAnimationFrame(timerRaf);timerLoop();
}
async function pick(cur,oi,btn){
 if(mine_choice!==null||D.reveal_at!=null||srvNow()<D.q_start)return;
 mine_choice=oi;
 document.querySelectorAll('#dp-opts .opt').forEach(function(b){b.classList.add('dim');});
 btn.classList.remove('dim');btn.classList.add('picked');
 if(Z.sfx&&Z.sfx.click)Z.sfx.click();
 await rpc('party_answer',{p_player:acct().id,p_code:code,p_idx:cur,p_ans:String(oi)});
 $('dp-status').textContent=T('ans');clearTimeout(poll);tick();
}
function showReveal(){
 const mine=D.reveal&&D.reveal[D.you];
 document.querySelectorAll('#dp-opts .opt').forEach(function(b){
  const oi=b.getAttribute('data-oi');b.classList.remove('dim','picked');
  if(oi===D.correct)b.classList.add('correct');else if(mine&&mine.a===oi)b.classList.add('wrong');
 });
 if(window.__z14fx)window.__z14fx.result(!!(mine&&mine.ok));
 if(Z.buzz)Z.buzz(mine&&mine.ok?30:[60,40,60]);
 const rows=D.board.filter(function(p){return D.reveal&&D.reveal[p.id]&&D.reveal[p.id].ok;}).length;
 $('dp-status').textContent=(mine?(mine.ok?'+'+mine.pts:'✗'):'—')+'   ·   '+rows+'/'+D.board.length+' '+T('correct_l');
}
function timerLoop(){
 const CIRC=150.8,n=srvNow();let left=TQ-(n-D.q_start);
 if(D.reveal_at!=null||n<D.q_start)left=D.reveal_at!=null?0:TQ;
 left=Math.max(0,Math.min(TQ,left));
 $('dp-timer').textContent=Math.ceil(left);$('dp-ringfg').style.strokeDashoffset=CIRC*(1-left/TQ);
 $('dp-ring').classList.toggle('low',left<=5);$('dp-ring').classList.toggle('crit',left<=3);
 if(D&&D.status==='playing')timerRaf=requestAnimationFrame(timerLoop);
}
function finish(){
 if(done)return;done=true;
 cancelAnimationFrame(timerRaf);
 const b=D.board,idx=b.findIndex(function(p){return p.id===D.you;}),me=b[idx]||{score:0,correct:0,xp:0};
 const rank=idx+1,N=b.length,nq=D.qids.length,xp=me.xp||0;
 try{const a=acct();if(a){a.xp=(a.xp||0)+xp;a.level=1+Math.floor(a.xp/100);localStorage.setItem('z14iq_acct',JSON.stringify(a));}}catch(e){}
 $('dp-board').classList.add('hidden');
 const eh=function(t){return String(t).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});};
 const list=b.map(function(p,i){return '<span dir="ltr" style="display:block">'+(i+1)+'. <b>'+eh(p.name)+'</b> &nbsp;'+eh(p.score)+'</span>';}).join('');
 stop();
 if(rank===1)Z.award('vs');
 Z.showResult({verdict:rank===1?'win':'ok',title:T('rank')+' '+rank+' '+T('of')+' '+N,score:String(me.score),
  stats:[{v:me.correct+'/'+nq,k:T('correct_l')},{v:xp,k:T('xp')},{v:rank+'/'+N,k:T('rank')}],detail:T('final')+':'+list,xp:'+'+xp+' XP',again:function(){openSetup();}});
}
document.addEventListener('click',function(e){
 const t=e.target;if(!t||!t.closest)return;
 const bt=t.closest('button');const id=bt?bt.id:'';
 if(id==='ps-create')create();
 else if(id==='ps-back'||id==='pr-back'){stop();Z.show('home');}
 else if(id==='d-party')openSetup();
 else if(id==='pr-start'){rpc('party_start',{p_player:acct().id,p_code:code}).then(function(r){if(r.data==='need_players')Z.toast(T('need'));clearTimeout(poll);tick();});}
 else if(id==='pr-share'){
  const url=$('pr-link').value,txt='ZONE 14 IQ - '+code+' '+url;
  if(navigator.share)navigator.share({title:'ZONE 14 IQ',text:txt,url:url}).catch(function(){});
  else{try{navigator.clipboard.writeText(txt);}catch(x){}Z.toast(T('copied'));}
 }
 else if(id==='pr-copy'){try{navigator.clipboard.writeText($('pr-link').value);}catch(x){}Z.toast(T('copied'));}
});
window.__z14p={open:openSetup,join:join};
})();
