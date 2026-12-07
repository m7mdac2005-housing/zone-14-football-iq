// ZONE 14 FOOTBALL IQ - core app
(function(){
'use strict';

/* ---------- i18n ---------- */
const I = {
ar:{
 tagline:'Football From A Different Angle · كورة من زاوية مختلفة',start:'يلا نلعب ⚽',
 m_quiz:'Football Quiz',m_quiz_sub:'اختبر معلوماتك الكروية · 10 أسئلة',
 m_tact:'Tactical Master',m_tact_sub:'قرارات تكتيكية على الملعب',
 m_versus:'تحدي 1 ضد 1',m_versus_sub:'على نفس الموبايل أو مع صديق',
 m_daily:'التحدي اليومي',m_daily_sub:'تحدي جديد كل يوم',
 m_board:'الترتيب',m_board_sub:'أعلى النتائج (على جهازك)',
 m_badges:'الإنجازات',m_badges_sub:'الأوسمة اللي كسبتها',
 beta_note:'نسخة تجريبية أولى (MVP) — النقاط والترتيب بيتسجلوا على جهازك. الحسابات والترتيب العام جايين قريب.',
 pick_diff:'اختار مستوى الصعوبة',d_easy:'سهل 😎',d_mid:'متوسط ⚽',d_hard:'صعب 🔥',d_expert:'خبير 🧠',
 quiz_rules:'10 أسئلة · لكل سؤال 15 ثانية · الإجابة الصح 100 نقطة + بونص سرعة لحد 50',
 why:'التفسير التكتيكي',next:'التالي',home:'الرئيسية',play_again:'العب تاني',
 v_local:'على نفس الموبايل',v_local_sub:'لاعبين بالدور · 3 جولات',
 v_friend:'تحدي صديق برابط',v_friend_sub:'العب وابعتله لينك بنتيجتك',
 v_friend_how:'هتلعب 10 أسئلة، وبعدها يظهرلك لينك تبعته لصاحبك. هو يلعب نفس الأسئلة ويشوف مين كسب. (النتايج على الشرف في النسخة دي)',
 copy:'نسخ',pass_phone:'ادّي الموبايل للاعب التاني 👇',ready:'أنا جاهز',
 profile:'الملف الشخصي',your_name:'اسمك',save:'حفظ',
 board_note:'الترتيب ده محلي على جهازك بس في النسخة الأولى. الترتيب العام هييجي مع الحسابات.',
 correct:'صح! ✅',wrong:'غلط ❌',time_up:'الوقت خلص ⏰',
 cats:{history:'تاريخ الكورة',clubs:'أندية ومنتخبات',tournaments:'بطولات ونهائيات',players:'لاعيبة ومدربين',rules:'قوانين وإحصائيات',tactics:'خطط وتشكيلات'},
 daily_done:'لعبت تحدي النهارده ✅ ارجع بكرة',streak:'سلسلة الأيام',level:'مستوى',
 hello:'أهلًا',guest:'ضيف',xp:'نقطة خبرة',
 r_great:'ممتاز! 🏆',r_good:'كويس جدًا 👏',r_ok:'مش وحش 💪',r_bad:'ركز أكتر 📚',
 win:'كسبان! 🏆',lose:'خسران 😢',draw:'تعادل 🤝',
 v_round1:'الجولة 1: أسئلة كورة (5)',v_round2:'الجولة 2: تكتيك (3)',v_round3:'الجولة الفاصلة ⚡',
 v_final:'النتيجة النهائية',challenge_me:'العب وتحداني 💪',your_score:'نتيجتك',friend_score:'نتيجة صاحبك',
 badge_first:{n:'أول خطوة',d:'لعبت أول ماتش'},badge_sharp:{n:'قناص',d:'10/10 في كويز'},
 badge_tact:{n:'عبقري تكتيكي',d:'5 إجابات تكتيكية صح ورا بعض'},badge_streak3:{n:'مواظب',d:'سلسلة 3 أيام'},
 badge_vs:{n:'المتحدي',d:'كسبت ماتش 1 ضد 1'},badge_daily:{n:'يومي',d:'لعبت التحدي اليومي'}
},
en:{
 tagline:'Football From A Different Angle',start:'Let\'s play ⚽',
 m_quiz:'Football Quiz',m_quiz_sub:'Test your football knowledge · 10 questions',
 m_tact:'Tactical Master',m_tact_sub:'Tactical decisions on the pitch',
 m_versus:'1 VS 1 Challenge',m_versus_sub:'Same device or with a friend',
 m_daily:'Daily Challenge',m_daily_sub:'A new challenge every day',
 m_board:'Leaderboard',m_board_sub:'Top scores (on this device)',
 m_badges:'Achievements',m_badges_sub:'Badges you earned',
 beta_note:'Early MVP build — scores and leaderboard are stored on this device. Accounts and global ranking are coming soon.',
 pick_diff:'Pick a difficulty',d_easy:'Easy 😎',d_mid:'Medium ⚽',d_hard:'Hard 🔥',d_expert:'Expert 🧠',
 quiz_rules:'10 questions · 15 seconds each · correct answer = 100 pts + up to 50 speed bonus',
 why:'Tactical explanation',next:'Next',home:'Home',play_again:'Play again',
 v_local:'Same device',v_local_sub:'Two players taking turns · 3 rounds',
 v_friend:'Challenge a friend by link',v_friend_sub:'Play, then send them a link with your score',
 v_friend_how:'You play 10 questions, then you get a link to send your friend. They play the same questions and see who won. (Scores are on the honor system in this build)',
 copy:'Copy',pass_phone:'Pass the phone to the other player 👇',ready:'I\'m ready',
 profile:'Profile',your_name:'Your name',save:'Save',
 board_note:'This leaderboard is local to this device in the first build. Global ranking comes with accounts.',
 correct:'Correct! ✅',wrong:'Wrong ❌',time_up:'Time\'s up ⏰',
 cats:{history:'History',clubs:'Clubs & Nations',tournaments:'Tournaments',players:'Players & Coaches',rules:'Rules & Stats',tactics:'Formations'},
 daily_done:'You played today\'s challenge ✅ come back tomorrow',streak:'day streak',level:'Level',
 hello:'Hello',guest:'Guest',xp:'XP',
 r_great:'Excellent! 🏆',r_good:'Very good 👏',r_ok:'Not bad 💪',r_bad:'Focus more 📚',
 win:'You win! 🏆',lose:'You lose 😢',draw:'Draw 🤝',
 v_round1:'Round 1: Quiz (5)',v_round2:'Round 2: Tactical (3)',v_round3:'Tiebreaker ⚡',
 v_final:'Final score',challenge_me:'Beat me if you can 💪',your_score:'Your score',friend_score:'Friend\'s score',
 badge_first:{n:'First step',d:'Played your first match'},badge_sharp:{n:'Sharpshooter',d:'10/10 in a quiz'},
 badge_tact:{n:'Tactical Genius',d:'5 tactical answers right in a row'},badge_streak3:{n:'Regular',d:'3-day streak'},
 badge_vs:{n:'Challenger',d:'Won a 1 VS 1 match'},badge_daily:{n:'Daily',d:'Played the daily challenge'}
}};

/* ---------- state ---------- */
const LS='z14iq_';
let lang=localStorage.getItem(LS+'lang')||'ar';
const store={
 get(k,d){try{const v=localStorage.getItem(LS+k);return v===null?d:JSON.parse(v);}catch(e){return d;}},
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
 set tactRow(v){store.set('tactrow',v)}
};
function t(k){return I[lang][k]!==undefined?I[lang][k]:k;}
function catName(c){return I[lang].cats[c]||c;}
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

/* ---------- navigation ---------- */
const screens={};
document.querySelectorAll('.screen').forEach(function(s){screens[s.id.replace('scr-','')]=s;});
function show(id){
 document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
 screens[id].classList.add('active');
 window.scrollTo(0,0);
}
function applyLang(){
 document.documentElement.lang=lang;
 document.documentElement.dir=(lang==='ar')?'rtl':'ltr';
 document.querySelectorAll('[data-i18n]').forEach(el=>{const v=t(el.getAttribute('data-i18n'));if(typeof v==='string')el.textContent=v;});
 document.getElementById('btn-lang').textContent=(lang==='ar')?'EN':'ع';
 document.getElementById('hello-name').textContent=t('hello')+' '+(profile.name||t('guest'))+' 👋';
 const sc=touchStreak();
 document.getElementById('streak-line').textContent='🔥 '+sc+' '+(lang==='ar'?(sc>=3&&sc<=10?'أيام':'يوم'):t('streak'));
 document.getElementById('chip-level').textContent='Lv '+levelOf(profile.xp);
}

/* ---------- quiz mode ---------- */
let Q=null,timerInt=null;
function seededRand(seed){let h=2166136261;const s=String(seed);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return function(){h+=h<<13;h^=h>>>7;h+=h<<3;h^=h>>>17;h+=h<<5;h>>>=0;return (h%100000)/100000;};}
function pickQuestions(n,diff,seed,pool){
 pool=pool||QUIZ;
 let arr=pool.filter(q=>!diff||q.d===diff);
 if(arr.length<n)arr=pool.slice();
 const r=seededRand(seed||Math.random());
 arr=arr.slice();
 for(let i=arr.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const tmp=arr[i];arr[i]=arr[j];arr[j]=tmp;}
 return arr.slice(0,n);
}
function startQuiz(opts){
 Q={qs:opts.questions,i:0,score:0,correct:0,mode:opts.mode||'quiz',diff:opts.diff||0,onDone:opts.onDone,timePer:opts.timePer||15,answered:false};
 show('quiz');renderQ();
}
function renderQ(){
 clearInterval(timerInt);
 const q=Q.qs[Q.i];
 document.getElementById('q-bar').style.width=(Q.i/Q.qs.length*100)+'%';
 document.getElementById('q-count').textContent=(Q.i+1)+' / '+Q.qs.length;
 document.getElementById('q-score').textContent=Q.score+' ⭐';
 document.getElementById('q-cat').textContent=catName(q.c);
 document.getElementById('q-text').textContent=q[lang].q;
 const box=document.getElementById('q-opts');box.innerHTML='';
 const opts=q[lang].o.map((txt,idx)=>({txt,idx}));
 const r=seededRand(Q.i+'sh');for(let i=opts.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const tmp=opts[i];opts[i]=opts[j];opts[j]=tmp;}
 Q.answered=false;
 let timeLeft=Q.timePer;
 const tEl=document.getElementById('q-timer');tEl.textContent=timeLeft;tEl.classList.remove('low');
 Q.startT=Date.now();
 timerInt=setInterval(()=>{timeLeft--;tEl.textContent=timeLeft;if(timeLeft<=5)tEl.classList.add('low');if(timeLeft<=0){clearInterval(timerInt);answerQ(-1,q);}},1000);
 opts.forEach(o=>{
  const b=document.createElement('button');b.className='opt';b.textContent=o.txt;
  b.onclick=()=>{clearInterval(timerInt);answerQ(o.idx,q);};
  box.appendChild(b);
 });
}
function answerQ(idx,q){
 if(Q.answered)return;Q.answered=true;
 const btns=document.querySelectorAll('#q-opts .opt');
 btns.forEach(b=>b.classList.add('dim'));
 let pts=0;
 const elapsed=(Date.now()-Q.startT)/1000;
 if(idx===q.a){pts=100+Math.max(0,Math.round(50*(1-elapsed/Q.timePer)));Q.correct++;}
 q[lang].o.forEach((txt,i)=>{
  const b=Array.from(btns).find(x=>x.textContent===txt);
  if(!b)return;
  if(i===q.a){b.classList.remove('dim');b.classList.add('correct');}
  else if(i===idx){b.classList.remove('dim');b.classList.add('wrong');}
 });
 Q.score+=pts;
 document.getElementById('q-score').textContent=Q.score+' ⭐';
 setTimeout(()=>{Q.i++;if(Q.i>=Q.qs.length)endQuiz();else renderQ();},900);
}
function endQuiz(){
 clearInterval(timerInt);
 addXP(Math.round(Q.score/10)+Q.correct*5);
 award('first');
 if(Q.mode==='quiz'&&Q.correct===Q.qs.length&&Q.qs.length>=10)award('sharp');
 if(Q.mode==='quiz'||Q.mode==='daily'){saveScore(Q.mode,Q.score);}
 if(Q.mode==='daily')award('daily');
 if(Q.onDone){Q.onDone(Q);return;}
 const ratio=Q.correct/Q.qs.length;
 showResult({
  emoji:ratio>=0.8?'🏆':ratio>=0.5?'👏':'📚',
  title:ratio>=0.8?t('r_great'):ratio>=0.6?t('r_good'):ratio>=0.4?t('r_ok'):t('r_bad'),
  score:Q.score,
  detail:Q.correct+' / '+Q.qs.length+' ✅',
  xp:'+'+(Math.round(Q.score/10)+Q.correct*5)+' '+t('xp')
 });
}
function showResult(o){
 document.getElementById('r-emoji').textContent=o.emoji;
 document.getElementById('r-title').textContent=o.title;
 document.getElementById('r-score').textContent=o.score;
 document.getElementById('r-detail').innerHTML=o.detail||'';
 document.getElementById('r-xp').textContent=o.xp||'';
 const ch=document.getElementById('r-challenge');
 if(o.challengeLink){ch.classList.remove('hidden');document.getElementById('r-link').value=o.challengeLink;}
 else ch.classList.add('hidden');
 document.getElementById('r-again').onclick=()=>{if(o.again)o.again();else show('home');};
 show('result');
}
window.__z14={show,startQuiz,pickQuestions,seededRand,showResult,t,award,addXP,saveScore,store,profile,todayStr,touchStreak,getLang:function(){return lang;},setLang:function(l){lang=l;store.set('lang',l);applyLang();},applyLang:applyLang,levelOf:levelOf,levelProgress:levelProgress};
})();
