// ZONE 14 IQ - core app
(function(){
'use strict';

/* ---------- i18n ---------- */
const I = {
ar:{
 tagline:'Football From A Different Angle · كورة من زاوية مختلفة',start:'يلا نلعب',
 tagline3:'فكّر. حلّل. اتخذ القرار.',nv_home:'الرئيسية',nv_quiz:'كويز',nv_tact:'تكتيك',nv_vs:'1 ضد 1',nv_top:'الترتيب',nv_me:'أنت',sm_quiz:'كويز',sm_tact:'تكتيك',sm_vs:'1 ضد 1',sm_daily:'يومي',
 sec_modes:'أوضاع اللعب',sec_ai:'ذكاء ZONE 14',sec_compete:'التنافس',sec_you:'مسيرتك',
 acct_title:'الحساب السحابي',acct_user:'اسم اللاعب',acct_pin:'الرمز السري PIN',acct_login:'دخول',acct_signup:'حساب جديد',acct_logout:'تسجيل خروج',acct_delete:'حذف الحساب نهائيا',del_title:'حذف الحساب نهائيا',del_warn:'ده مش ممكن الرجوع فيه. هيتحذف نهائي: حسابك، نقاطك ومستواك، تقييمك، نتائج مبارياتك وبطولاتك، مكانك في الترتيب، وبلاغاتك عن الأسئلة. الحذف بيحصل فورًا من قاعدة البيانات الحية، وأي نسخة احتياطية بتتشال في مدة أقصاها 7 أيام، ومفيش استرجاع بيرجّع الحساب.',del_pin:'الرمز السري',del_cancel:'إلغاء',del_go:'احذف نهائيا',del_err_pin:'الرمز السري غلط. الحساب زي ما هو.',del_err:'مش قادر أحذف الحساب دلوقتي. جرّب تاني.',del_done:'تم حذف الحساب وكل نتائجه.',acct_hint:'سجّل حساب عشان نقاطك تتحفظ على السيرفر وتدخل الترتيب العالمي',acct_err:'حصلت مشكلة، جرّب تاني',acct_err_taken:'الاسم ده محجوز',acct_err_wrong:'اسم أو رمز غلط',acct_err_locked:'محاولات كتير غلط، جرب بعد 15 دقيقة',xp_synced:'محفوظة في حسابك',report_ask:'إيه المشكلة في السؤال ده؟ (اختياري)',report_sent:'وصل بلاغك، شكرًا 🚩',
 m_quiz:'كويز الكورة',m_quiz_sub:'اختبر معلوماتك الكروية · 10 أسئلة',
 m_tact:'تكتيك الماتش',m_tact_sub:'قرارات تكتيكية على الملعب',
 m_versus:'تحدي 1 ضد 1',m_versus_sub:'على نفس الموبايل أو مع صديق',
 m_daily:'التحدي اليومي',m_daily_sub:'تحدي جديد كل يوم',
 m_board:'الترتيب',m_board_sub:'ترتيب IQ العالمي',
 m_badges:'الإنجازات',m_badges_sub:'الأوسمة اللي كسبتها',
 beta_note:'نسخة تجريبية (MVP) — سجّل حساب سحابي من الملف الشخصي عشان نقاطك تدخل الترتيب العالمي.',
 pick_diff:'اختار مستوى الصعوبة',d_easy:'سهل',d_mid:'متوسط',d_hard:'صعب',d_expert:'خبير',
 quiz_rules:'10 أسئلة · لكل سؤال 15 ثانية · الإجابة الصح 100 نقطة + بونص سرعة لحد 50',
 why:'التفسير التكتيكي',ans_explain:'ليه؟',src_label:'المصدر',next:'التالي',home:'الرئيسية',play_again:'العب تاني',
 v_local:'على نفس الموبايل',v_local_sub:'لاعبين بالدور · 3 جولات',
 v_friend:'تحدي صديق لايف',v_friend_sub:'اعمل غرفة وابعت اللينك، يدخل ويبدأ الماتش فوراً',
 v_friend_how:'هتلعب 10 أسئلة، وبعدها يظهرلك لينك تبعته لصاحبك. هو يلعب نفس الأسئلة ويشوف مين كسب. (النتايج على الشرف في النسخة دي)',
 share:'شارك نتيجتك',copied:'اتنسخ!', copy:'نسخ',pass_phone:'ادّي الموبايل للاعب التاني',ready:'أنا جاهز',
 profile:'الملف الشخصي',your_name:'اسمك',save:'حفظ',
 board_note:'الترتيب العالمي بيتحسب من نقاط XP المسجلة على السيرفر. سجّل حساب عشان تظهر هنا.',
 correct:'صح!',wrong:'غلط',time_up:'الوقت خلص',
 cats:{history:'تاريخ الكورة',clubs:'أندية ومنتخبات',tournaments:'بطولات ونهائيات',players:'لاعيبة ومدربين',rules:'قوانين وإحصائيات',tactics:'خطط وتشكيلات'},
 daily_done:'لعبت تحدي النهارده، ارجع بكرة',streak:'سلسلة الأيام',level:'مستوى',
 hello:'أهلًا',guest:'ضيف',xp:'نقطة خبرة',
 r_great:'ممتاز!',r_good:'كويس جدًا',r_ok:'مش وحش',r_bad:'ركز أكتر',
 win:'كسبان!',lose:'خسران',draw:'تعادل',
 v_round1:'الجولة 1: أسئلة كورة (5)',v_round2:'الجولة 2: تكتيك (3)',v_round3:'الجولة الفاصلة',
 v_final:'النتيجة النهائية',challenge_me:'العب وتحداني',your_score:'نتيجتك',friend_score:'نتيجة صاحبك',
 badge_first:{n:'أول خطوة',d:'لعبت أول ماتش'},badge_sharp:{n:'قناص',d:'10/10 في كويز'},
 badge_tact:{n:'عبقري تكتيكي',d:'5 إجابات تكتيكية صح ورا بعض'},badge_streak3:{n:'مواظب',d:'سلسلة 3 أيام'},
 badge_vs:{n:'المتحدي',d:'كسبت ماتش 1 ضد 1'},badge_daily:{n:'يومي',d:'لعبت التحدي اليومي'},main_mode:'الوضع الرئيسي',play_now:'العب دلوقتي',tagline2:'Think Like a Manager · فكّر كمدرب',m_profile_sub:'مستواك وإحصائياتك',
 d_easy_s:'للإحماء',d_mid_s:'التحدي المعتاد',d_hard_s:'لأهل الكورة',d_expert_s:'للعباقرة بس',
 ft:'FULL TIME · صافرة النهاية',career:'مسيرتك',st_played:'ماتش',st_acc:'الدقة',st_wins:'فوز 1v1',st_perfect:'علامة كاملة',st_tact:'تكتيك صح',
 next_rank:'الرتبة الجاية',correct_l:'صح',acc_l:'الدقة',days_l:'أيام',
 ranks:['المبتدئ','الواعد','المحلل','التكتيكي','الاستراتيجي','عبقري كرة القدم']
},
en:{
 tagline:'Football From A Different Angle',start:'Let\'s play',
 tagline3:'Think. Solve. Decide.',nv_home:'Home',nv_quiz:'Quiz',nv_tact:'Tactics',nv_vs:'1v1',nv_top:'Ranks',nv_me:'You',sm_quiz:'Quiz',sm_tact:'Tactics',sm_vs:'1 VS 1',sm_daily:'Daily',
 sec_modes:'GAME MODES',sec_ai:'ZONE 14 AI',sec_compete:'COMPETE',sec_you:'YOUR CAREER',
 acct_title:'Cloud account',acct_user:'Player name',acct_pin:'PIN code',acct_login:'Log in',acct_signup:'Sign up',acct_logout:'Log out',acct_delete:'Delete my account',del_title:'Delete my account',del_warn:'This cannot be undone. Permanently deleted: your account, your points and level, your rating, your match and cup results, your place on the leaderboard, and your question reports. It is removed from the live database immediately; any backup copy is removed within 7 days, and no restore brings the account back.',del_pin:'PIN',del_cancel:'Cancel',del_go:'Delete permanently',del_err_pin:'Wrong PIN. Nothing was deleted.',del_err:'Could not delete the account right now. Try again.',del_done:'Account and all its results deleted.',acct_hint:'Create an account so your XP is saved on the server and you enter the global leaderboard',acct_err:'Something went wrong, try again',acct_err_taken:'That name is taken',acct_err_wrong:'Wrong name or PIN',acct_err_locked:'Too many wrong tries, try again in 15 minutes',xp_synced:'saved to your account',report_ask:'What is wrong with this question? (optional)',report_sent:'Report sent, thanks',
 m_quiz:'Football Quiz',m_quiz_sub:'Test your football knowledge · 10 questions',
 m_tact:'Tactical Master',m_tact_sub:'Tactical decisions on the pitch',
 m_versus:'1 VS 1 Challenge',m_versus_sub:'Same device or with a friend',
 m_daily:'Daily Challenge',m_daily_sub:'A new challenge every day',
 m_board:'Leaderboard',m_board_sub:'Global IQ ranking',
 m_badges:'Achievements',m_badges_sub:'Badges you earned',
 beta_note:'Beta build (MVP) — create a cloud account from your profile so your XP enters the global leaderboard.',
 pick_diff:'Pick a difficulty',d_easy:'Easy',d_mid:'Medium',d_hard:'Hard',d_expert:'Expert',
 quiz_rules:'10 questions · 15 seconds each · correct answer = 100 pts + up to 50 speed bonus',
 why:'Tactical explanation',ans_explain:'Why?',src_label:'Source',next:'Next',home:'Home',play_again:'Play again',
 v_local:'Same device',v_local_sub:'Two players taking turns · 3 rounds',
 v_friend:'Live friend challenge',v_friend_sub:'Create a room, send the link, the match starts when they join',
 v_friend_how:'You play 10 questions, then you get a link to send your friend. They play the same questions and see who won. (Scores are on the honor system in this build)',
 share:'Share your score',copied:'Copied!', copy:'Copy',pass_phone:'Pass the phone to the other player',ready:'I\'m ready',
 profile:'Profile',your_name:'Your name',save:'Save',
 board_note:'The global leaderboard counts server-recorded XP. Create an account to appear here.',
 correct:'Correct!',wrong:'Wrong',time_up:'Time\'s up',
 cats:{history:'History',clubs:'Clubs & Nations',tournaments:'Tournaments',players:'Players & Coaches',rules:'Rules & Stats',tactics:'Formations'},
 daily_done:'You played today\'s challenge, come back tomorrow',streak:'day streak',level:'Level',
 hello:'Hello',guest:'Guest',xp:'XP',
 r_great:'Excellent!',r_good:'Very good',r_ok:'Not bad',r_bad:'Focus more',
 win:'You win!',lose:'You lose',draw:'Draw',
 v_round1:'Round 1: Quiz (5)',v_round2:'Round 2: Tactical (3)',v_round3:'Tiebreaker',
 v_final:'Final score',challenge_me:'Beat me if you can',your_score:'Your score',friend_score:'Friend\'s score',
 badge_first:{n:'First step',d:'Played your first match'},badge_sharp:{n:'Sharpshooter',d:'10/10 in a quiz'},
 badge_tact:{n:'Tactical Genius',d:'5 tactical answers right in a row'},badge_streak3:{n:'Regular',d:'3-day streak'},
 badge_vs:{n:'Challenger',d:'Won a 1 VS 1 match'},badge_daily:{n:'Daily',d:'Played the daily challenge'}
,main_mode:'MAIN MODE',play_now:'Play now',tagline2:'Think Like a Manager',m_profile_sub:'Your level and stats',
 d_easy_s:'Warm-up',d_mid_s:'The usual test',d_hard_s:'For football people',d_expert_s:'Geniuses only',
 ft:'FULL TIME',career:'Your career',st_played:'Matches',st_acc:'Accuracy',st_wins:'1v1 wins',st_perfect:'Perfect scores',st_tact:'Tactical right',
 next_rank:'Next rank',correct_l:'Correct',acc_l:'Accuracy',days_l:'days',
 ranks:['Rookie','Prospect','Analyst','Tactician','Strategist','Football Genius']
}};


/* ---------- sound engine (WebAudio, offline) ---------- */
let audioCtx=null,soundOn=localStorage.getItem('z14iq_sound')!=='off';
function ac(){if(!audioCtx){try{audioCtx=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(audioCtx&&audioCtx.state==='suspended'){try{audioCtx.resume();}catch(e){}}return audioCtx;}
function beep(f,d,type,vol,when){
 if(!soundOn)return;const c=ac();if(!c)return;
 const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.value=f;
 g.gain.setValueAtTime(0,(when||0)+c.currentTime);
 g.gain.linearRampToValueAtTime(vol||.14,(when||0)+c.currentTime+.012);
 g.gain.exponentialRampToValueAtTime(.0001,(when||0)+c.currentTime+d);
 o.connect(g);g.connect(c.destination);o.start((when||0)+c.currentTime);o.stop((when||0)+c.currentTime+d+.02);
}
const sfx={
 click(){beep(520,.07,'triangle',.08);},
 correct(){beep(660,.12,'sine',.15);beep(880,.16,'sine',.15,.09);beep(1175,.22,'sine',.13,.18);},
 wrong(){beep(220,.22,'sawtooth',.1);beep(160,.3,'sawtooth',.09,.1);},
 tick(){beep(950,.05,'square',.06);},
 whistle(){beep(2200,.5,'square',.05);beep(2200,.35,'square',.05,.6);},
 badge(){beep(523,.15,'sine',.14);beep(659,.15,'sine',.14,.12);beep(784,.3,'sine',.14,.24);}
};
function buzz(ms){try{if(navigator.vibrate)navigator.vibrate(ms);}catch(e){}}
function toast(msg){
 const d=document.createElement('div');d.className='toast';d.textContent=msg;document.body.appendChild(d);
 setTimeout(()=>{d.style.opacity='0';d.style.transition='opacity .3s';setTimeout(()=>d.remove(),350);},1600);
}

/* ---------- confetti ---------- */
function confetti(){
 const cv=document.getElementById('confetti');if(!cv)return;
 cv.width=innerWidth;cv.height=innerHeight;
 const ctx=cv.getContext('2d');
 const colors=['#ff2e4d','#ffd166','#4da3ff','#3ee6a8','#ffffff','#ff6b35'];
 const ps=[];
 const lite=document.documentElement.classList.contains('lite');const N=lite?30:70,F=lite?110:150;
 for(let i=0;i<N;i++)ps.push({x:Math.random()*cv.width,y:-20-Math.random()*cv.height*.5,w:5+Math.random()*7,h:8+Math.random()*10,c:colors[i%colors.length],vy:2+Math.random()*3.5,vx:-1.5+Math.random()*3,r:Math.random()*Math.PI,vr:-.1+Math.random()*.2});
 let frames=0;
 (function anim(){
  ctx.clearRect(0,0,cv.width,cv.height);
  ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore();});
  if(++frames<F)requestAnimationFrame(anim);else ctx.clearRect(0,0,cv.width,cv.height);
 })();
}

/* ---------- state ---------- */
const LS='z14iq_';
let lang=(function(){try{var l=localStorage.getItem(LS+'lang');if(l)l=String(l).replace(/["']/g,'').toLowerCase();return (l==='ar'||l==='en')?l:'ar';}catch(e){return 'ar';}})();
const store={
 get(k,d){try{const v=localStorage.getItem(LS+k);if(v===null)return d;const p=JSON.parse(v);if(d!==undefined&&d!==null){if(Array.isArray(d)!==Array.isArray(p)||typeof p!==typeof d||p===null)return d;}else if(p===undefined)return d;if(d&&typeof d==='object'&&!Array.isArray(d))return Object.assign({},d,p);return p;}catch(e){return d;}},
 set(k,v){try{localStorage.setItem(LS+k,JSON.stringify(v));}catch(e){}}
};
const profile={
 get name(){return store.get('name','')},
 set name(v){store.set('name',v)},
 get xp(){return store.get('xp',0)},
 set xp(v){store.set('xp',Math.max(0,Math.round(v)))},
 get badges(){return store.get('badges',[])},
 get streak(){return store.get('streak',{count:0,last:''})},
 get tactRow(){return store.get('tactrow',0)},
 set tactRow(v){store.set('tactrow',v)},
 get stats(){return store.get('stats',{played:0,correct:0,total:0,wins:0,perfect:0,tact:0})},
 set stats(v){store.set('stats',v)}
};
function statAdd(patch){
 const st=profile.stats;
 for(const k in patch)st[k]=(st[k]||0)+patch[k];
 profile.stats=st;
}
function rankOf(st,xp){
 const acc=st.total>0?st.correct/st.total*100:0;
 if(st.played>=40&&acc>=85&&st.tact>=50)return 5;
 if(st.played>=20&&acc>=75&&st.tact>=25)return 4;
 if(acc>=65&&st.tact>=10)return 3;
 if(st.total>=20&&acc>=50)return 2;
 if(st.played>=5)return 1;
 return 0;
}
const RANK_XP=[0,150,400,800,1500,2600];
function t(k){const d=I[lang]||I.ar;return d[k]!==undefined?d[k]:k;}
function catName(c){return (I[lang]||I.ar).cats[c]||c;}
// question banks load after the home screen is up, so first paint stays light
window.__z14q={ready:false,loading:false,queue:null};
(function(){
 const NEED=['quiz-setup','tactical','versus','party-setup','career','xi','coach','daily','missions'];
 const SCREENS=['scr-quiz-setup','scr-quiz','scr-tactical','scr-versus','scr-party-setup','scr-career','scr-xi','scr-coach','scr-duel','scr-party-room','scr-missions'];
 function overlay(on){var o=document.getElementById('qload');if(o)o.classList[on?'remove':'add']('hidden');}
 function inject(src,cb,eb){var s=document.createElement('script');s.src=src;s.onload=cb;s.onerror=eb||cb;document.head.appendChild(s);}
 function finish(){
  if(window.__z14q.ready)return;
  window.__z14q.ready=true;window.__z14q.loading=false;overlay(false);
  var f=window.__z14q.queue;window.__z14q.queue=null;
  if(f)setTimeout(f,40);
 }
 function load(){
  if(window.__z14q.ready||window.__z14q.loading)return;
  window.__z14q.loading=true;
  var v=window.__z14v||'1',left=2;
  function ok(){if(--left===0)finish();}
  function bad(){
   window.__z14q.loading=false;
   var o=document.getElementById('qload');
   if(o){o.classList.remove('hidden');var t=o.querySelector('span[data-i18n]');if(t)t.textContent='محتاج نت عشان تحمّل الأسئلة…';}
   setTimeout(load,4000);
  }
  inject('data-quiz.js?v='+v,ok,bad);
  inject('data-tactical.js?v='+v,ok,bad);
 }
 window.__z14q.load=load;
 function whenIdle(){var ric=window.requestIdleCallback||function(f){return setTimeout(f,2000);};ric(function(){load();},{timeout:2500});}
 if(document.readyState==='complete')whenIdle();else window.addEventListener('load',whenIdle);
 document.addEventListener('click',function(e){
  if(window.__z14q.ready)return;
  var t=e.target;
  var go=t&&t.closest&&t.closest('[data-go]');
  var act=document.querySelector('.screen.active');
  var needs=(go&&NEED.indexOf(go.getAttribute('data-go'))>=0)||(act&&SCREENS.indexOf(act.id)>=0);
  if(!needs)return;
  e.preventDefault();e.stopPropagation();
  overlay(true);
  window.__z14q.queue=function(){try{t.click();}catch(err){}};
  load();
 },true);
})();
function levelOf(xp){return Math.floor(Math.sqrt(xp/300))+1;}
function levelProgress(xp){const l=levelOf(xp);const lo=300*(l-1)*(l-1),hi=300*l*l;return Math.min(100,Math.round((xp-lo)/(hi-lo)*100));}
function todayStr(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function touchStreak(){
 const s=profile.streak,td=todayStr();
 if(s.last===td)return s.count;
 const y=new Date(Date.now()-864e5);const ys=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();
 const count=(s.last===ys)?s.count+1:1;
 store.set('streak',{count,last:td});
 if(count>=3)award('streak3');
 return count;
}
function addXP(n){profile.xp=profile.xp+n;}
function award(id){
 if(profile.badges.indexOf(id)>=0)return;
 store.set('badges',profile.badges.concat([id]));
}
function saveScore(mode,score){
 const b=store.get('board',[]);
 b.push({n:profile.name||t('guest'),m:mode,s:score,d:Date.now()});
 b.sort((a,b2)=>b2.s-a.s);
 store.set('board',b.slice(0,20));
}

/* ---------- error logging ---------- */
function logErr(msg){
 try{const l=store.get('errlog',[]);l.push({m:String(msg).slice(0,180),t:Date.now()});store.set('errlog',l.slice(-10));}catch(e){}
}
window.addEventListener('error',function(e){logErr((e.message||'err')+' @'+(e.filename||'').split('/').pop()+':'+e.lineno);});

/* ---------- navigation ---------- */
const screens={};
document.querySelectorAll('.screen').forEach(function(s){screens[s.id.replace('scr-','')]=s;});
let curScreen='splash';
function show(id){
 try{
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  const el=screens[id];
  if(!el)throw new Error('no screen '+id);
  el.classList.add('active');
  curScreen=id;
  window.scrollTo(0,0);
 }catch(e){
  logErr('show '+id+': '+(e.message||e));
 }
}

/* ---------- phone back button / swipe: stay inside the app ---------- */
(function(){
 let lastBack=0;
 try{history.replaceState({z14:0},'');history.pushState({z14:1},'');}catch(e){return;}
 window.addEventListener('popstate',function(){
  try{history.pushState({z14:1},'');}catch(e){}
  const id=curScreen;
  if(id==='home'||id==='splash'){
   const now=Date.now();
   if(now-lastBack<2500){lastBack=0;try{history.go(-2);}catch(e){}return;}
   lastBack=now;toast(lang==='ar'?'ارجع تاني للخروج':'Press back again to exit');return;
  }
  const inGame=(id==='quiz'||id==='tactical'||id==='versus-play'||id==='duel-play'||id==='party-room');
  if(inGame&&id!=='party-room'){
   if(!window.confirm(lang==='ar'?'تخرج من اللعبة؟ التقدم هيضيع.':'Leave the game? Progress will be lost.'))return;
   clearInterval(timerInt);
  }
  const back=document.querySelector('#scr-'+id+' .bar-back button');
  if(back){back.click();return;}
  show('home');
 });
})();
function setTxt(id,v){const e=document.getElementById(id);if(e)e.textContent=v;}
function applyLang(){
 document.documentElement.lang=lang;
 document.documentElement.dir=(lang==='ar')?'rtl':'ltr';
 document.querySelectorAll('[data-i18n]').forEach(el=>{const v=t(el.getAttribute('data-i18n'));if(typeof v==='string')el.textContent=v;});
 setTxt('btn-lang',(lang==='ar')?'EN':'ع');
 setTxt('hello-name',t('hello')+' '+(profile.name||t('guest')));
 const sc=touchStreak();
 const sl=document.getElementById('streak-line');
 if(sl)sl.innerHTML='<svg><use href="#i-flame"/></svg> '+sc+' '+(lang==='ar'?(sc>=3&&sc<=10?'أيام':'يوم'):t('streak'));
 setTxt('chip-level',(lang==='ar'?'مستوى ':'Lv ')+levelOf(profile.xp));
 {const l=levelOf(profile.xp);setTxt('hh-lvl',(lang==='ar'?'مستوى ':'Level ')+l);setTxt('hh-xp',profile.xp+' / '+(300*l*l)+(lang==='ar'?' خبرة':' XP'));const f=document.getElementById('hh-fill');if(f)f.style.width=Math.max(4,levelProgress(profile.xp))+'%';}
 const si=document.querySelector('#btn-sound use');
 if(si)si.setAttribute('href',soundOn?'#i-sound':'#i-soundoff');
 const p1=document.getElementById('v-name1'),p2=document.getElementById('v-name2');
 if(p1)p1.placeholder=(lang==='ar')?'اسم اللاعب 1':'Player 1 name';
 if(p2)p2.placeholder=(lang==='ar')?'اسم اللاعب 2':'Player 2 name';
}

/* ---------- quiz mode ---------- */
let Q=null,timerInt=null;
function seededRand(seed){let h=2166136261;const s=String(seed);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return function(){h+=h<<13;h^=h>>>7;h+=h<<3;h^=h>>>17;h+=h<<5;h>>>=0;return (h%100000)/100000;};}
function seenAll(){let v=[];try{v=store.get('seen_all',null);}catch(e){}
 if(!Array.isArray(v)){v=[];for(let d=0;d<=4;d++){const o=store.get('seen_d'+d,[]);if(Array.isArray(o))o.forEach(function(x){if(v.indexOf(x)<0)v.push(x);});}store.set('seen_all',v);}
 return v;}
let seenTimer=null;
function syncSeen(){clearTimeout(seenTimer);seenTimer=setTimeout(async function(){
 try{const S=window.__z14s;const a=S&&S.acct&&S.acct();if(!a||!a.id)return;
  const r=await S.rpc('seen_sync',{p_player:a.id,p_seen:seenAll()});
  if(r&&Array.isArray(r.data)){const l=seenAll();r.data.forEach(function(x){if(l.indexOf(x)<0)l.push(x);});store.set('seen_all',l);}
 }catch(e){}},1500);}
setTimeout(syncSeen,4000);
function pickQuestions(n,diff,seed,pool,cat){
 pool=pool||QUIZ;
 if(cat==='mixed')cat=null;
 const cats=cat?String(cat).split(','):null;
 let arr=pool.filter(q=>(!diff||q.d===diff)&&(!cats||cats.indexOf(q.c)>=0));
 if(arr.length<n&&cats)arr=pool.filter(q=>cats.indexOf(q.c)>=0);
 if(arr.length<n)arr=pool.filter(q=>!diff||q.d===diff);
 if(arr.length<n)arr=pool.slice();
 {const sn=new Set();arr=arr.filter(q=>{const k=String(q.en&&q.en.q||'').toLowerCase().replace(/[^a-z0-9]/g,'');if(!k)return true;if(sn.has(k))return false;sn.add(k);return true;});}
 // seeded picks (daily, friend challenge) must stay identical for everyone; solo, bot and local versus picks are tracked
 const track=pool===QUIZ&&(seed===undefined||seed===null||String(seed).indexOf('vs')===0);
 const r=seededRand(seed||(Math.random()+':'+Date.now()));
 arr=arr.slice();
 for(let i=arr.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const tmp=arr[i];arr[i]=arr[j];arr[j]=tmp;}
 if(!track)return arr.slice(0,n);
 // never repeat a question across games until this level bank is exhausted, then start a new cycle
 let seen=seenAll();
 const idOf=function(q){return QUIZ.indexOf(q);};
 let out=arr.filter(q=>seen.indexOf(idOf(q))<0).slice(0,n);
 if(out.length<n){
  const bank=arr.map(idOf);
  seen=seen.filter(x=>bank.indexOf(x)<0);
  const have=out.map(idOf);
  out=out.concat(arr.filter(q=>have.indexOf(idOf(q))<0).slice(0,n-out.length));
 }
 out.forEach(q=>{const id=idOf(q);if(seen.indexOf(id)<0)seen.push(id);});
 store.set('seen_all',seen);syncSeen();
 return out;
}
function startQuiz(opts){
 Q={salt:randId(),qs:opts.questions,i:0,score:0,correct:0,mode:opts.mode||'quiz',diff:opts.diff||0,onDone:opts.onDone,timePer:opts.timePer||15,answered:false,ans:{}};
 show('quiz');renderQ();
}
function renderQ(){
 clearInterval(timerInt);
 const q=Q.qs[Q.i];
 window.__z14cur='q'+QUIZ.indexOf(q);
 document.getElementById('q-bar').style.width=(Q.i/Q.qs.length*100)+'%';
 document.getElementById('q-count').textContent=(Q.i+1)+' / '+Q.qs.length;
 document.getElementById('q-score').textContent=Q.score;
 document.getElementById('q-explain').classList.add('hidden');
 document.getElementById('q-cat').textContent=catName(q.c);
 document.getElementById('q-text').textContent=q[lang].q;
 const box=document.getElementById('q-opts');box.innerHTML='';
 const opts=q[lang].o.map((txt,idx)=>({txt,idx}));
 const r=seededRand(Q.salt+'|'+Q.i);for(let i=opts.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const tmp=opts[i];opts[i]=opts[j];opts[j]=tmp;}
 Q.answered=false;
 let timeLeft=Q.timePer;
 const tEl=document.getElementById('q-timer'),ring=document.getElementById('q-ring'),fg=document.getElementById('q-ringfg');
 const CIRC=150.8;
 tEl.textContent=timeLeft;ring.classList.remove('low');ring.classList.remove('crit');
 fg.style.strokeDashoffset=0;
 Q.startT=Date.now();
 timerInt=setInterval(()=>{
  timeLeft--;tEl.textContent=Math.max(0,timeLeft);
  fg.style.strokeDashoffset=CIRC*(1-timeLeft/Q.timePer);
  if(timeLeft<=5){ring.classList.add('low');sfx.tick();}
  if(timeLeft<=3){ring.classList.add('crit');buzz(40);}
  if(timeLeft<=0){clearInterval(timerInt);answerQ(-1,q);}
 },1000);
 opts.forEach((o,oi)=>{addOption(box,oi,o.txt,()=>{clearInterval(timerInt);answerQ(o.idx,q);});});
}
function answerQ(idx,q){
 if(Q.answered)return;Q.answered=true;
 Q.ans['q'+QUIZ.indexOf(q)]=String(idx);
 try{if(window.__z14coach)window.__z14coach.rec('q',q.c,idx===q.a);}catch(e){}
 const btns=document.querySelectorAll('#q-opts .opt');
 btns.forEach(b=>b.classList.add('dim'));
 let pts=0;
 const elapsed=(Date.now()-Q.startT)/1000;
 /* tier: 2 best call, 1 acceptable, 0 wrong. Banks without a tier list stay one-answer-only. */
 const tierOf=function(qq,i){return Array.isArray(qq.t)?(qq.t[i]|0):(i===qq.a?2:0);};
 const myTier=tierOf(q,idx);
 if(window.__z14fx)window.__z14fx.result(myTier===2);
 if(myTier===2){pts=100+Math.max(0,Math.round(50*(1-elapsed/Q.timePer)));Q.correct++;buzz(30);}
 else if(myTier===1){pts=50;Q.partial=(Q.partial||0)+1;buzz(30);}
 else{buzz([60,40,60]);}
 q[lang].o.forEach((txt,i)=>{
  const b=Array.from(btns).find(x=>x.lastChild&&x.lastChild.textContent===txt);
  if(!b)return;
  if(tierOf(q,i)===2){b.classList.remove('dim');b.classList.add('correct');}
  else if(i===idx){b.classList.remove('dim');b.classList.add(myTier===1?'partial':'wrong');}
 });
 Q.score+=pts;
 document.getElementById('q-score').textContent=Q.score;
 if(pts>0){const pop=document.createElement('div');pop.className='score-pop';pop.textContent='+'+pts;document.body.appendChild(pop);setTimeout(()=>pop.remove(),950);}
 const hasE=!!q.e;
 if(hasE){
  const okTxt=q[lang].o[q.a];
  document.getElementById('q-explain-title').textContent=(myTier===2)?t('ans_explain'):(myTier===1?((lang==='en'?'Acceptable call, but the best one is: ':'قرار مقبول، لكن الأفضل: ')+okTxt):((lang==='en'?'Correct answer: ':'الإجابة الصحيحة: ')+okTxt));
  const tierTxt=q.x&&q.x[lang]&&q.x[lang][myTier];
  document.getElementById('q-explain-text').textContent=tierTxt||((lang==='en'&&q.f)?q.f:q.e);
  const sEl=document.getElementById('q-src');
  if(q.s){sEl.textContent=t('src_label')+': '+q.s;sEl.style.display='';}else sEl.style.display='none';
  document.getElementById('q-explain').classList.remove('hidden');
 }
 const goNext=function(){if(Q.nxt!==token)return;Q.nxt=null;Q.i++;if(Q.i>=Q.qs.length)endQuiz();else renderQ();};
 const token=++nextToken;Q.nxt=token;
 if(hasE){
  let nb=document.getElementById('q-next');
  if(!nb){nb=document.createElement('button');nb.id='q-next';nb.className='btn btn-primary';nb.style.cssText='width:100%;margin-top:12px';document.getElementById('q-explain').appendChild(nb);}
  nb.textContent=(Q.i+1>=Q.qs.length)?(lang==='en'?'Finish':'إنهاء'):t('next');
  nb.onclick=goNext;
  setTimeout(goNext,16000);
 }else setTimeout(goNext,900);
}
function endQuiz(){
 clearInterval(timerInt);
 const gained=Math.round(Q.score/10)+Q.correct*5;
 addXP(gained);
 award('first');
 const perfect=(Q.correct===Q.qs.length&&Q.qs.length>=10);
 if(Q.mode==='quiz'&&perfect)award('sharp');
 if(Q.mode==='quiz'||Q.mode==='daily'){saveScore(Q.mode,Q.score);}
 if(Q.mode==='daily')award('daily');
 statAdd({played:1,correct:Q.correct,total:Q.qs.length,perfect:perfect?1:0});
 if(window.__z14s&&(Q.mode==='quiz'||Q.mode==='daily')){window.__z14s.syncResult('quiz',Q.ans);}
 if(Q.onDone){Q.onDone(Q);return;}
 const ratio=Q.correct/Q.qs.length;
 showResult({
  verdict:ratio>=0.8?'win':ratio>=0.4?'ok':'bad',
  title:ratio>=0.8?t('r_great'):ratio>=0.6?t('r_good'):ratio>=0.4?t('r_ok'):t('r_bad'),
  score:Q.score,
  stats:[{v:Q.correct+'/'+Q.qs.length,k:t('correct_l')},{v:Math.round(ratio*100)+'%',k:t('acc_l')},{v:levelOf(profile.xp),k:t('level')}],
  detail:catName(Q.qs[0]?Q.qs[0].c:'')||'',
  xp:'+'+gained+' '+t('xp')
 });
}
function showResult(o){
 const vEl=document.getElementById('r-emoji');
 const verdict=o.verdict||(o.emoji==='🏆'||o.emoji==='🧠'||o.emoji==='⚔️'?'win':(o.emoji==='😢'||o.emoji==='📚'?'bad':'ok'));
 const ico=verdict==='win'?'#i-trophy':verdict==='ok'?'#i-medal':'#i-target';
 vEl.className='r-verdict'+(verdict==='win'?'':' silver');
 vEl.innerHTML='<svg><use href="'+ico+'"/></svg>';
 document.getElementById('r-title').textContent=o.title;
 const scEl=document.getElementById('r-score');
 if(typeof o.score==='number'){
  (function countUp(target){let cur=0;const steps=Math.min(40,Math.max(1,target));const inc=target/steps;const iv=setInterval(()=>{cur+=inc;if(cur>=target){cur=target;clearInterval(iv);}scEl.textContent=Math.round(cur);},28);})(o.score);
 }else{scEl.textContent=o.score!==undefined&&o.score!==null?o.score:'';}
 const stBox=document.getElementById('r-stats');
 if(o.stats&&o.stats.length){stBox.style.display='';stBox.innerHTML=o.stats.map(function(x){return '<div class="r-stat"><b>'+x.v+'</b><span>'+x.k+'</span></div>';}).join('');}
 else{stBox.style.display='none';stBox.innerHTML='';}
 sfx.whistle();buzz([80,60,80]);
 if((o.score||0)>0&&verdict==='win')setTimeout(confetti,250);
 document.getElementById('r-detail').innerHTML=o.detail||'';
 document.getElementById('r-xp').textContent=o.xp||'';
 // personal best per mode: a clear sense of progress between games
 (function(){
  const bEl=document.getElementById('r-best'); if(!bEl) return;
  if(typeof o.score!=='number'){bEl.textContent='';bEl.className='r-best';return;}
  const key='best_'+(o.bestKey||o.title||'game');
  let prev=store.get(key); prev=(typeof prev==='number')?prev:null;
  const isNew=(prev===null)?o.score>0:o.score>prev;
  if(isNew) store.set(key,o.score);
  const best=isNew?o.score:prev;
  bEl.className='r-best'+(isNew?' new':'');
  bEl.textContent = isNew ? ((lang==='ar'?'رقم قياسي جديد · أفضل نتيجة ':'New personal best · ')+best)
                          : ((lang==='ar'?'أفضل نتيجة عندك · ':'Your best · ')+best);
 })();
 const ch=document.getElementById('r-challenge');
 if(o.challengeLink){ch.classList.remove('hidden');document.getElementById('r-link').value=o.challengeLink;}
 else ch.classList.add('hidden');
 document.getElementById('r-again').onclick=()=>{if(o.again)o.again();else show('home');};
 show('result');
}
document.addEventListener('click',function(e){
 if(e.target&&e.target.closest&&e.target.closest('#btn-sound')){soundOn=!soundOn;localStorage.setItem('z14iq_sound',soundOn?'on':'off');const u=document.querySelector('#btn-sound use');if(u)u.setAttribute('href',soundOn?'#i-sound':'#i-soundoff');sfx.click();}
 if(e.target&&(e.target.id==='btn-copy-link'||e.target.id==='btn-copy-link2')){const inp=e.target.previousElementSibling;if(inp){inp.select();try{navigator.clipboard.writeText(inp.value);}catch(err){document.execCommand('copy');}toast(t('copied'));}}
 if(e.target&&e.target.id==='r-share'){
  const txt='ZONE 14 IQ — '+document.getElementById('r-title').textContent+' '+document.getElementById('r-score').textContent+' — '+location.href;
  if(navigator.share){navigator.share({title:'ZONE 14 IQ',text:txt,url:location.href}).catch(()=>{});}
  else{try{navigator.clipboard.writeText(txt);}catch(err){}toast(t('copied'));}
 }
 if(e.target&&(e.target.id==='btn-start'||e.target.classList.contains('menu-card')||e.target.classList.contains('diff-btn')))sfx.click();
});
window.__z14ready=true;
function escHtml(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function byId(id){return document.getElementById(id);}
function isAr(){return lang==='ar';}
/* run fn now and again after every language switch (home card labels) */
function onLang(fn){fn();const b=byId('btn-lang');if(b)b.addEventListener('click',function(){setTimeout(fn,0);});}
/* random id from the crypto source, falls back to the clock */
function randId(){try{const a=new Uint32Array(2);crypto.getRandomValues(a);return a[0].toString(36)+a[1].toString(36);}catch(e){return Date.now().toString(36);}}
let nextToken=0;
/* duel and party rooms: draw one server-chosen question (text, optional pitch, shuffled options) */
/* one answer button (letter badge + text) appended to box; every mode uses this */
function addOption(box,pos,text,onclick){
 const letters=(lang==='ar')?['\u0623','\u0628','\u062c','\u062f']:['A','B','C','D'];
 const b=document.createElement('button');b.className='opt';
 const lt=document.createElement('span');lt.className='opt-letter';lt.textContent=letters[pos]||'';
 const tx=document.createElement('span');tx.textContent=text;
 b.appendChild(lt);b.appendChild(tx);b.onclick=onclick;box.appendChild(b);return b;
}
function renderServerItem(it,code,cur,sep,pick){
 let text,opts;
 if(it.type==='q'){text=it.q[lang].q;opts=it.q[lang].o.slice();byId('dp-pitch-wrap').classList.add('hidden');}
 else{text=it.s[lang].t+sep+it.s[lang].d;opts=it.s[lang].o.slice();byId('dp-pitch-wrap').classList.remove('hidden');
  window.__z14t.drawPitch(byId('dp-pitch'),{red:it.s.red,blue:it.s.blue,ball:it.s.ball,focus:it.s.focus,rnums:it.s.rnums,bnums:it.s.bnums});}
 byId('dp-text').textContent=text;
 const order=opts.map(function(_,i){return i;}),r=seededRand(code+'|'+cur);
 for(let i=order.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const x=order[i];order[i]=order[j];order[j]=x;}
 const box=byId('dp-opts');box.innerHTML='';
 order.forEach(function(oi,pos){addOption(box,pos,opts[oi],function(){pick(oi,this);});});
}
window.__z14={addOption,renderServerItem,esc:escHtml,$:byId,isAr,onLang,randId,show,startQuiz,pickQuestions,seededRand,showResult,t,award,addXP,saveScore,store,profile,todayStr,touchStreak,sfx:sfx,buzz:buzz,toast:toast,confetti:confetti,logErr:logErr,getLang:function(){return lang;},setLang:function(l){lang=l;store.set('lang',l);applyLang();},applyLang:applyLang,levelOf:levelOf,levelProgress:levelProgress,statAdd:statAdd,rankOf:rankOf,RANK_XP:RANK_XP};
})();
