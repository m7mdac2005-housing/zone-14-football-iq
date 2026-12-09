// ZONE 14 IQ - online 1v1 duels (private rooms with invite code). All scoring happens on the server.
(function(){
'use strict';
const Z=window.__z14,ZT=window.__z14t;
const S=function(){return window.__z14s;};
const TX={
 ar:{title:'ماتش أونلاين',sub:'غرفة بكود، ضد صاحبك على موبايله',create:'اعمل غرفة جديدة',bot:'العب ضد بوت',guest:'ضيف',or:'أو ادخل بكود صاحبك',join:'ادخل الغرفة',
  login:'لازم حساب (اسم + PIN) عشان تلعب أونلاين.',gologin:'سجّل دخول',wait:'ابعت الكود لصاحبك',waits:'مستني صاحبك يدخل...',share:'شارك اللينك',
  ready:'استعد',start:'الماتش هيبدأ',you:'أنت',opp:'الخصم',ans:'جاوبت.. مستني الخصم',opp_ans:'الخصم جاوب',wrong_code:'الكود غلط أو الغرفة مش موجودة',taken:'الغرفة فيها لاعبين',own:'دي غرفتك',
  err:'مشكلة في الاتصال، جرب تاني',win:'كسبت!',lose:'خسرت',draw:'تعادل',q:'سؤال',tact:'تكتيك',times:'خلص الوقت',xp:'XP',correct_l:'صح',final:'النتيجة',again:'ماتش جديد',left:'الخصم سابك'},
 en:{title:'Online Match',sub:'Private room with a code, play a friend on their phone',create:'Create a room',bot:'Play vs bot',guest:'Guest',or:"Or enter your friend's code",join:'Join room',
  login:'You need an account (name + PIN) to play online.',gologin:'Sign in',wait:'Send this code to your friend',waits:'Waiting for your friend to join...',share:'Share link',
  ready:'Get ready',start:'Match starts in',you:'You',opp:'Opponent',ans:'Answered.. waiting for opponent',opp_ans:'Opponent answered',wrong_code:'Wrong code or room not found',taken:'Room is full',own:'This is your room',
  err:'Connection problem, try again',win:'You won!',lose:'You lost',draw:'Draw',q:'Question',tact:'Tactics',times:"Time's up",xp:'XP',correct_l:'correct',final:'Score',again:'New match',left:'Opponent left'}
};
function T(k){const l=Z.getLang();return (TX[l]&&TX[l][k])||TX.en[k]||k;}
function $(id){return document.getElementById(id);}
function acct(){return S()&&S().acct();}
async function ensureAcct(){
 if(acct())return true;
 // no account: make a guest account silently so a friend can join straight from the link
 try{
  let g=JSON.parse(localStorage.getItem('z14iq_guest')||'null');
  if(!g){g={u:T('guest')+Math.floor(1000+Math.random()*9000),p:String(Math.floor(100000+Math.random()*900000))};localStorage.setItem('z14iq_guest',JSON.stringify(g));}
  let r=await S().login(g.u,g.p);
  if(!r.ok)r=await S().signup(g.u,g.p);
  if(!r.ok&&r.err==='taken'){g.u=T('guest')+Math.floor(10000+Math.random()*90000);localStorage.setItem('z14iq_guest',JSON.stringify(g));r=await S().signup(g.u,g.p);}
  return !!r.ok;
 }catch(e){return false;}
}
let code=null,poll=null,offset=0,D=null,rendered=-1,lastReveal=-1,timerRaf=null,inflight=false;
const TQ=15;

function setLobbyText(){
 $('d-title').textContent=T('title');$('d-create').textContent=T('create');$('d-or').textContent=T('or');
 $('d-join').textContent=T('join');$('d-login-t').textContent=T('login');$('d-gologin').textContent=T('gologin');
 $('d-wait-t').textContent=T('wait');$('d-wait-s').textContent=T('waits');$('d-share').textContent=T('share');
 $('d-bot').textContent=T('bot');const a=$('v-online-t'),b=$('v-online-s');if(a)a.textContent=T('title');if(b)b.textContent=T('sub');
}
async function openLobby(autoCode,mode){
 stop();setLobbyText();
 Z.show('duel');
 const auto=!!(autoCode||mode);
 if(auto&&!acct()){await ensureAcct();}
 const ok=!!acct();
 $('d-login').classList.toggle('hidden',ok);$('d-menu').classList.toggle('hidden',!ok);$('d-wait').classList.add('hidden');
 if(!ok)return;
 if(autoCode)joinRoom(autoCode);
 else if(mode==='create')createRoom();
 else if(mode==='bot')botRoom();
}
async function botRoom(){
 const a=acct();if(!a)return;
 const lv=Z.store.get('botlv',2);
 const r=await rpc('create_bot_duel',{p_player:a.id,p_level:lv});
 if(r.error||!r.data){Z.toast(T('err'));return;}
 code=r.data;startPoll();
}
function stop(){clearTimeout(poll);poll=null;cancelAnimationFrame(timerRaf);code=null;D=null;rendered=-1;lastReveal=-1;}
async function rpc(n,a){
 try{const r=await S().rpc(n,a);if(r.error)return {error:r.error};return {data:r.data};}catch(e){return {error:e};}
}
async function createRoom(){
 const a=acct();if(!a)return;
 $('d-create').disabled=true;
 const pk=window.__dpack||{cat:'mixed',diff:0};
 const r=await rpc('create_duel_ex',{p_player:a.id,p_cat:pk.cat,p_diff:pk.diff});
 $('d-create').disabled=false;
 if(r.error||!r.data){Z.toast(T('err'));return;}
 code=r.data;showWait();startPoll();
}
function showWait(){
 $('d-menu').classList.add('hidden');$('d-wait').classList.remove('hidden');
 $('d-room').textContent=code;
 $('d-link').value=location.origin+location.pathname+'?room='+code;
 const pk=window.__dpack||{cat:'mixed',diff:0};let pl=$('d-wait-pk');
 if(!pl){pl=document.createElement('p');pl.id='d-wait-pk';pl.className='hint';$('d-room').parentNode.insertBefore(pl,$('d-room').nextSibling);}
 const cn={mixed:'الكل',history:'تاريخ',clubs:'أندية',players:'لاعبين',rules:'قواعد',tactics:'تكتيك',tournaments:'بطولات'},dn=['أي مستوى','سهل','متوسط','صعب','خبير'];
 pl.textContent='الباقة: '+String(pk.cat).split(',').map(function(c){return cn[c]||c;}).join(' + ')+' · '+dn[pk.diff||0]+' (5 أسئلة + 2 تكتيكية)';
}
async function joinRoom(c){
 const a=acct();if(!a)return;
 c=String(c||'').trim().toUpperCase();if(c.length<4){Z.toast(T('wrong_code'));return;}
 if(c.length===6&&window.__z14p){window.__z14p.join(c);return;}
 $('d-join').disabled=true;
 const r=await rpc('join_duel',{p_player:a.id,p_code:c});
 $('d-join').disabled=false;
 if(r.error){Z.toast(T('err'));return;}
 if(r.data==='ok'){code=c;startPoll();return;}
 if(r.data==='own'){code=c;showWait();startPoll();return;}
 Z.toast(r.data==='taken'?T('taken'):T('wrong_code'));
}
function startPoll(){clearTimeout(poll);tick();}
async function tick(){
 if(!code)return;
 if(inflight){poll=setTimeout(tick,300);return;}
 inflight=true;
 const t0=Date.now();
 const r=await rpc('duel_state',{p_player:acct().id,p_code:code});
 inflight=false;
 if(!code)return;
 if(r.data&&!r.data.err){
  const rtt=(Date.now()-t0)/1000;
  offset=r.data.now+rtt/2-Date.now()/1000;
  D=r.data;onState();
 }
 let wait=1200;
 if(D&&D.status==='playing')wait=700;
 if(D&&D.status==='done'){return;}
 poll=setTimeout(tick,wait);
}
function srvNow(){return Date.now()/1000+offset;}
function itemOf(id){
 const n=parseInt(id.slice(1),10);
 if(id[0]==='t')return {type:'t',s:TACTICAL[n],qid:id};
 return {type:'q',q:QUIZ[n],qid:id};
}
function onState(){
 if(D.status==='waiting'){if(code&&$('d-wait').classList.contains('hidden'))showWait();return;}
 if(D.status==='done'){finish();return;}
 // playing
 const me=D.you==='h'?'h':'g';
 if(!document.getElementById('scr-duel-play').classList.contains('active')){Z.show('duel-play');}
 render();
 const mine=me==='h'?D.sh:D.sg,theirs=me==='h'?D.sg:D.sh;
 const mn=me==='h'?D.nh:D.ng,on=me==='h'?D.ng:D.nh;
 $('dp-names').textContent=mn+'  '+mine+' - '+theirs+'  '+on;
 $('dp-score').textContent=mine;
 const st=$('dp-status');
 if(D.reveal_at==null){
  st.textContent=D.me_ans?T('ans'):(D.op_ans?T('opp_ans'):'');
 }
}
function render(){
 const cur=D.cur,it=itemOf(D.qids[cur]);
 const lang=Z.getLang();
 if(rendered!==cur){
  rendered=cur;
  const total=D.qids.length;
  $('dp-count').textContent=(cur+1)+' / '+total;
  $('dp-bar').style.width=(cur/total*100)+'%';
  let text,opts;
  if(it.type==='q'){text=it.q[lang].q;opts=it.q[lang].o.slice();$('dp-pitch-wrap').classList.add('hidden');}
  else{text=it.s[lang].t+' — '+it.s[lang].d;opts=it.s[lang].o.slice();$('dp-pitch-wrap').classList.remove('hidden');
   ZT.drawPitch($('dp-pitch'),{red:it.s.red,blue:it.s.blue,ball:it.s.ball,focus:it.s.focus,rnums:it.s.rnums,bnums:it.s.bnums});}
  $('dp-text').textContent=text;
  const order=opts.map((_,i)=>i),r=Z.seededRand(code+'|'+cur);
  for(let i=order.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const x=order[i];order[i]=order[j];order[j]=x;}
  const box=$('dp-opts');box.innerHTML='';
  const letters=(lang==='ar')?['أ','ب','ج','د']:['A','B','C','D'];
  order.forEach(function(oi,pos){
   const b=document.createElement('button');b.className='opt';b.setAttribute('data-oi',String(oi));
   const lt=document.createElement('span');lt.className='opt-letter';lt.textContent=letters[pos]||'';
   const tx=document.createElement('span');tx.textContent=opts[oi];
   b.appendChild(lt);b.appendChild(tx);
   b.onclick=function(){pick(cur,oi,b);};
   box.appendChild(b);
  });
  $('dp-status').textContent='';
  mine_choice=null;
 }
 // countdown overlay before first question start
 const n=srvNow();
 const ov=$('dp-count-ov');
 if(n<D.q_start&&cur===0){
  ov.classList.remove('hidden');$('dp-count-n').textContent=Math.max(1,Math.ceil(D.q_start-n));$('dp-count-t').textContent=T('start');
 }else ov.classList.add('hidden');
 // reveal
 if(D.reveal_at!=null&&lastReveal!==cur){
  lastReveal=cur;
  showReveal();
 }
 cancelAnimationFrame(timerRaf);timerLoop();
}
let mine_choice=null;
async function pick(cur,oi,btn){
 if(mine_choice!==null||D.reveal_at!=null||srvNow()<D.q_start)return;
 mine_choice=oi;
 document.querySelectorAll('#dp-opts .opt').forEach(function(b){b.classList.add('dim');});
 btn.classList.remove('dim');btn.classList.add('picked');
 Z.sfx.click();
 const r=await rpc('duel_answer',{p_player:acct().id,p_code:code,p_idx:cur,p_ans:String(oi)});
 $('dp-status').textContent=T('ans');
 clearTimeout(poll);tick();
}
function showReveal(){
 const me=D.you,op=me==='h'?'g':'h';
 const mine=D.reveal&&D.reveal[me],theirs=D.reveal&&D.reveal[op];
 document.querySelectorAll('#dp-opts .opt').forEach(function(b){
  const oi=b.getAttribute('data-oi');b.classList.remove('dim','picked');
  if(oi===D.correct)b.classList.add('correct');
  else if(mine&&mine.a===oi)b.classList.add('wrong');
 });
 if(window.__z14fx)window.__z14fx.result(!!(mine&&mine.ok));
 Z.buzz(mine&&mine.ok?30:[60,40,60]);
 const f=function(x){return x?(x.ok?'+'+x.pts:'✗'):'—';};
 const msg=T('you')+': '+f(mine)+'   ·   '+T('opp')+': '+f(theirs);
 $('dp-status').textContent=msg;
}
function timerLoop(){
 const CIRC=150.8;
 const n=srvNow();
 let left=TQ-(n-D.q_start);
 if(D.reveal_at!=null||n<D.q_start)left=D.reveal_at!=null?0:TQ;
 left=Math.max(0,Math.min(TQ,left));
 $('dp-timer').textContent=Math.ceil(left);
 $('dp-ringfg').style.strokeDashoffset=CIRC*(1-left/TQ);
 $('dp-ring').classList.toggle('low',left<=5);$('dp-ring').classList.toggle('crit',left<=3);
 if(D&&D.status==='playing'){
  if(D.reveal_at==null&&n<D.q_start+TQ+1.5)timerRaf=requestAnimationFrame(timerLoop);
  else if(D.reveal_at==null)timerRaf=requestAnimationFrame(timerLoop);
 }
}
function esc2(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function finish(){
 cancelAnimationFrame(timerRaf);
 const me=D.you,mine=me==='h'?D.sh:D.sg,theirs=me==='h'?D.sg:D.sh;
 const mc=me==='h'?D.ch:D.cg,xp=me==='h'?D.xh:D.xg;
 const on=me==='h'?D.ng:D.nh;
 const w=mine>theirs?1:mine<theirs?-1:0;
 const nq=D.qids.length;
 const dr=me==='h'?D.dh:D.dg;
 const myName=me==='h'?D.nh:D.ng;
 try{const a=acct();if(a){a.rating=Math.max(100,(a.rating||1000)+(dr||0));a.xp=(a.xp||0)+(xp||0);a.level=1+Math.floor(a.xp/100);localStorage.setItem('z14iq_acct',JSON.stringify(a));}}catch(e){}
 stop();
 if(w>0)Z.award('vs');
 Z.showResult({
  verdict:w>0?'win':w===0?'ok':'bad',
  title:(w>0?T('win'):w===0?T('draw'):T('lose'))+' · '+on,
  score:mine+' - '+theirs,
  stats:[{v:mc+'/'+nq,k:T('correct_l')},{v:xp||0,k:T('xp')},{v:(dr>0?'+':'')+(dr||0),k:'IQ'}],
  detail:'<span dir="ltr" style="display:inline-block"><b>'+esc2(myName)+'</b> '+mine+' &nbsp;·&nbsp; <b>'+esc2(on)+'</b> '+theirs+'</span>',xp:'+'+(xp||0)+' XP',
  again:function(){openLobby();}
 });
}
document.addEventListener('click',function(e){
 const t=e.target;if(!t)return;
 const id=(t.closest&&t.closest('button'))?t.closest('button').id:t.id;
 if(id==='v-online')openLobby();
 else if(id==='d-back'){stop();Z.show('versus');}
 else if(id==='d-create')createRoom();
 else if(id==='d-bot')botRoom();
 else if(id==='d-join')joinRoom($('d-code').value);
 else if(id==='d-gologin'){Z.show('profile');}
 else if(id==='d-share'){
  const url=$('d-link').value,txt='ZONE 14 IQ - '+code+' '+url;
  if(navigator.share)navigator.share({title:'ZONE 14 IQ',text:txt,url:url}).catch(function(){});
  else{try{navigator.clipboard.writeText(txt);}catch(x){}Z.toast(Z.t('copied'));}
 }
});
document.addEventListener('click',function(e){
 const b=e.target&&e.target.closest&&e.target.closest('#v-friend');
 if(b){e.stopImmediatePropagation();e.preventDefault();if(window.__z14p)window.__z14p.open();else openLobby(null,'create');}
},true);
// deep link ?room=CODE
try{
 const m=location.search.match(/[?&]room=([A-Za-z0-9]{4,6})/);
 if(m){setTimeout(async function(){const c=m[1].toUpperCase();if(c.length===6&&window.__z14p){await ensureAcct();window.__z14p.join(c);}else openLobby(c);},900);}
 const bm=location.search.match(/[?&]bot=1/);
 if(bm&&!m){setTimeout(function(){openLobby(null,'bot');},900);}
}catch(e){}
window.__z14d={ensure:ensureAcct,open:openLobby,state:function(){return D;}};
})();

(function(){
 const Z=window.__z14;
 function draw(){
  const b=document.getElementById('d-botlv');if(!b)return;
  const ar=Z.getLang()==='ar',cur=Z.store.get('botlv',2);
  const names=ar?['سهل','متوسط','صعب']:['Easy','Medium','Hard'];
  b.innerHTML='';
  names.forEach(function(n,i){const x=document.createElement('button');x.type='button';x.className='pchip'+(cur===i+1?' on':'');x.textContent=n;x.onclick=function(){Z.store.set('botlv',i+1);draw();};b.appendChild(x);});
 }
 const s=document.getElementById('scr-duel');
 if(s)new MutationObserver(function(){if(s.classList.contains('active'))draw();}).observe(s,{attributes:true,attributeFilter:['class']});
 draw();
})();
