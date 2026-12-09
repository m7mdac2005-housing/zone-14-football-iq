// ZONE 14 IQ - AI Coach (rule-based, free, no API, runs offline on the device)
(function(){
'use strict';
var Z=window.__z14;if(!Z)return;
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ar(){return Z.getLang()==='ar';}
var TIPS={
 trap:['مصيدة الضغط','Pressing trap','سيب الخصم يضغط على ناحية، وبعدين اضرب الكورة للجنب العكسي أو بين الخطوط قبل ما يقفل المساحة.','Invite the press to one side, then switch play or find the man between the lines before they close the space.'],
 cross:['العرضيات','Crosses','حدد المهاجم اللي هيهاجم القائم القريب والبعيد، وحط لاعب على حافة المنطقة للكرات المرتدة.','Assign runners to near and far post and keep a player at the edge of the box for second balls.'],
 twov1:['2 ضد 1','2v1 overloads','اسحب المدافع ناحيتك، ومرر في اللحظة اللي يلتزم فيها. اللي معاه الكورة لازم يهدد بالمرور بنفسه.','Draw the defender in and pass the moment he commits. The ball carrier must threaten to go himself.'],
 pivot:['لاعب الارتكاز','The pivot','الارتكاز يقف في المساحة بين خطوط الخصم ويفتح زاوية تمرير للمدافعين، ومايقفش ورا المهاجم مباشرة.','The pivot should occupy space between lines and offer an angle to defenders, not hide behind a striker.'],
 cover:['التغطية','Defensive cover','المدافع الأول يضغط والتاني يغطي من ورا بزاوية. لو الاتنين ضغطوا مع بعض بتتفتح مساحة ورا ضهرهم.','First defender presses, second covers from behind at an angle. If both press, space opens behind them.'],
 linedepth:['عمق الخط الدفاعي','Defensive line depth','لو خط الدفاع عالي لازم ضغط على حامل الكورة. من غير ضغط، انزل واقفل المساحة ورا ضهرك.','A high line needs pressure on the ball. Without it, drop and protect the space behind.'],
 pace:['السرعة والمساحة','Pace and space','ماتجريش بالكورة بدري. اللاعب السريع محتاج مساحة قدامه، فمرر له في الجري مش في رجله.','Do not dribble too early. A fast player needs space ahead, so pass into his run, not to his feet.'],
 counter:['الهجمة المرتدة','Counter attack','أول تمريرة بعد استخلاص الكورة تكون عمودية للأمام، وعدد قليل من اللاعبين يهاجم بسرعة قبل ما الخصم يرجع.','The first pass after winning the ball goes forward, with a few players attacking fast before they recover.'],
 corner:['الركنيات','Corners','نوّع بين الكورة القريبة والبعيدة، وسيب لاعب أو اتنين برا المنطقة للتغطية على المرتدة.','Mix near and far deliveries and keep one or two players back to cover the counter.'],
 shortcorner:['الركنية القصيرة','Short corners','الركنية القصيرة بتغير زاوية العرضية وتسحب المدافعين برا مراكزهم.','A short corner changes the crossing angle and pulls defenders out of position.'],
 backtogoal:['اللعب بالظهر للمرمى','Back-to-goal play','المهاجم يحمي الكورة بجسمه، يرتدها لزميل قادم من ورا، وبعدين يلف في المساحة.','The striker shields with his body, lays it off to a runner, then spins into space.'],
 inverted:['الظهير والجناح المقلوب','Inverted full-back / winger','الظهير المقلوب يدخل للوسط عشان يزود عدد لاعبين الوسط ويحمي من المرتدات.','An inverted full-back moves into midfield to add numbers and protect against counters.'],
 rotation:['تبديل المراكز','Positional rotation','تبديل المراكز بيربك المراقبة الفردية، بس لازم حد يفضل يغطي المساحة اللي اتساب.','Rotations break man-marking, but someone must always cover the vacated space.'],
 targetman:['المهاجم الصريح','Target man','وصّل له كرات عالية أو مباشرة، وخلي لاعبين حواليه ياخدوا الكرة الثانية.','Play direct balls to him and keep teammates close to take the second ball.'],
 aerialmark:['المراقبة في الكرات العالية','Aerial marking','راقب اللاعب مش الكورة، وخليك بين المهاجم والمرمى، وابدأ حركتك قبل لمس الكورة.','Mark the player, stay goal-side, and start moving before the ball is struck.'],
 possession:['الاستحواذ','Possession','الاستحواذ هدفه سحب الخصم وفتح مساحة. لو التمرير جانبي بس من غير اختراق، مفيش فايدة.','Possession is for pulling the opponent apart. Sideways passing without penetration is pointless.'],
 double:['ثنائي الارتكاز','Double pivot','واحد يتقدم والتاني يفضل مكانه. لو الاتنين تقدموا ظهرك الدفاع بيتكشف.','One steps up while the other stays. If both go forward, the back line is exposed.'],
 gkswitch:['تحويل الحارس','Goalkeeper switches','الحارس لاعب إضافي في البناء: ينقل الكورة للجهة الخالية لما الخصم يضغط على ناحية.','The keeper is an extra builder: switch to the free side when the press shifts.'],
 goalkick:['ضربة المرمى','Goal kicks','قصيرة لو الخصم مش بيضغط، وطويلة لمنطقة فيها تفوق عددي لو بيضغط رجل لرجل.','Short if they do not press, long to a numerical edge if they man-mark.'],
 lastman:['آخر مدافع','Last man','آخر مدافع لا يغامر بالتدخل. اتراجع وأخّر المهاجم لحد ما زميل يرجع.','The last defender should not gamble. Drop and delay until a teammate recovers.'],
 zone14:['المنطقة 14','Zone 14','المنطقة قدام منطقة الجزاء بالنص. اللاعب اللي بيستلم فيها بيقدر يمرر أو يشوت، فخليها مفتوحة وراقبها دفاعيا.','The central area just outside the box. A player receiving there can pass or shoot: use it when attacking, guard it when defending.'],
 shadow:['ظل التغطية','Cover shadow','اضغط على حامل الكورة بزاوية تقفل خط التمرير للاعب الخطر، فتضغط وتقفل في نفس الوقت.','Press at an angle that blocks the passing lane to the dangerous player, pressing and closing at once.'],
 fatigue:['الإرهاق والتبديلات','Fatigue and subs','اللاعب المرهق بيضعف في الضغط والرجوع. بدّل بدري قبل ما الخصم يستغل.','Tired players weaken in pressing and recovery. Substitute early before the opponent exploits it.'],
 channel:['القنوات بين المدافعين','Channels','القناة بين الظهير وقلب الدفاع هي أخطر مساحة. اجري فيها من الجنب للداخل.','The channel between full-back and centre-back is the most dangerous space. Run into it from wide.'],
 setpiecethrow:['رمية التماس','Throw-ins','رمية التماس بتبقى أحسن لو فيه لاعبين بيتحركوا بالتبادل، مش واقفين.','Throw-ins work best when players move in rotation, not stand still.'],
 pressresist:['مقاومة الضغط','Press resistance','استلم بجسمك نصف مواجه، وخد لمسة واحدة أو اتنين، وماتلفش ضهرك للضغط.','Receive half-turned, use one or two touches, and do not turn your back to pressure.'],
 wingbackspace:['مساحة الجناح المساند','Wing-back space','لو الخصم بيلعب بخمسة، المساحة على الأطراف. استغلها بجناح سريع واسحب الجناح المساند للداخل.','Against a back five, space is wide. Use a fast winger and pull the wing-back inside.'],
 pressheight:['ارتفاع الضغط','Pressing height','الضغط العالي محتاج الفريق كله يتحرك مع بعض. لو فيه فجوة بين الخطوط الخصم هيكسرها.','High pressing needs the whole team to move together. Any gap between lines will be broken.']
};
var CATS=['history','clubs','tournaments','players','rules','tactics'];
var CATAR={history:'تاريخ الكورة',clubs:'أندية ومنتخبات',tournaments:'بطولات ونهائيات',players:'لاعيبة ومدربين',rules:'قوانين وإحصائيات',tactics:'خطط وتشكيلات'};
var CATEN={history:'History',clubs:'Clubs & Nations',tournaments:'Tournaments',players:'Players & Coaches',rules:'Rules & Stats',tactics:'Formations'};
function load(){var c=Z.store.get('coach',null);if(!c||typeof c!=='object'||Array.isArray(c))c={};if(!c.q||typeof c.q!=='object')c.q={};if(!c.t||typeof c.t!=='object')c.t={};return c;}
function rec(kind,key,ok){
 try{
  if(!key)return;
  var c=load(),m=c[kind];if(!m[key]||!Array.isArray(m[key]))m[key]=[0,0];
  m[key][1]++;if(ok)m[key][0]++;
  Z.store.set('coach',c);
 }catch(e){}
}
function pct(a){return a&&a[1]>0?Math.round(a[0]/a[1]*100):0;}
function catLabel(k){return ar()?CATAR[k]:CATEN[k];}
function analyze(){
 var c=load(),cats=[],th=[];
 CATS.forEach(function(k){var a=c.q[k];if(a&&a[1]>=5)cats.push({k:k,p:pct(a),n:a[1]});});
 Object.keys(c.t).forEach(function(k){var a=c.t[k];if(TIPS[k]&&a&&a[1]>=2)th.push({k:k,p:pct(a),n:a[1]});});
 cats.sort(function(a,b){return a.p-b.p;});th.sort(function(a,b){return a.p-b.p;});
 return {cats:cats,th:th,total:cats.reduce(function(s,x){return s+x.n;},0)+th.reduce(function(s,x){return s+x.n;},0)};
}
function bar(p){return '<div class="co-bar"><i style="width:'+p+'%"></i></div>';}
function tip(k){var t=TIPS[k];return ar()?t[2]:t[3];}
function tname(k){var t=TIPS[k];return ar()?t[0]:t[1];}
function advice(a){
 if(a.total<10)return ar()?'العب شوية أسئلة وسيناريوهات تكتيك الأول، وبعدين هقدر أحلل مستواك وأقولك تشتغل على إيه.':'Play a few quiz and tactical rounds first, then I can analyse your level and tell you what to work on.';
 var out=[];
 if(a.cats.length){var w=a.cats[0];out.push(ar()?'أضعف فئة عندك: '+catLabel(w.k)+' ('+w.p+'%). ابدأ بيها.':'Your weakest category: '+catLabel(w.k)+' ('+w.p+'%). Start there.');}
 if(a.th.length){var t=a.th[0];out.push(ar()?'أضعف نقطة تكتيكية: '+tname(t.k)+'. '+tip(t.k):'Weakest tactical area: '+tname(t.k)+'. '+tip(t.k));}
 if(a.cats.length>1){var s=a.cats[a.cats.length-1];out.push(ar()?'أقوى فئة: '+catLabel(s.k)+' ('+s.p+'%). كمل عليها.':'Strongest category: '+catLabel(s.k)+' ('+s.p+'%). Keep it up.');}
 return out.join('\n');
}
var asked=null;
function render(){
 var box=$('coach-box');if(!box)return;
 var a=analyze(),h='';
 h+='<div class="co-msg"><b>'+(ar()?'المدرب':'Coach')+'</b><p>'+esc(advice(a)).replace(/\n/g,'<br>')+'</p></div>';
 if(a.cats.length||a.th.length){
  h+='<h3 class="co-h">'+(ar()?'مستواك في الفئات':'Your categories')+'</h3>';
  a.cats.slice().sort(function(x,y){return y.p-x.p;}).forEach(function(x){h+='<div class="co-row"><span>'+esc(catLabel(x.k))+'</span><b>'+x.p+'%</b>'+bar(x.p)+'</div>';});
  if(a.th.length){h+='<h3 class="co-h">'+(ar()?'مستواك التكتيكي':'Your tactics')+'</h3>';
   a.th.slice(0,5).forEach(function(x){h+='<div class="co-row"><span>'+esc(tname(x.k))+'</span><b>'+x.p+'%</b>'+bar(x.p)+'</div>';});}
 }
 h+='<div class="co-btns">';
 if(a.cats.length)h+='<button class="btn btn-primary" id="co-drill">'+(ar()?'تمرّن على أضعف فئة':'Train weakest category')+'</button>';
 h+='<button class="btn btn-ghost2" id="co-tact">'+(ar()?'تمرين تكتيك':'Tactical drill')+'</button></div>';
 h+='<h3 class="co-h">'+(ar()?'اسأل المدرب':'Ask the coach')+'</h3><div class="pchips" id="co-chips">';
 ['trap','pressheight','pressresist','zone14','counter','channel','corner','double'].forEach(function(k){h+='<button type="button" class="pchip'+(asked===k?' on':'')+'" data-k="'+k+'">'+esc(tname(k))+'</button>';});
 h+='</div>';
 if(asked)h+='<div class="co-msg co-ans"><b>'+esc(tname(asked))+'</b><p>'+esc(tip(asked))+'</p></div>';
 box.innerHTML=h;
 var d=$('co-drill');if(d)d.onclick=function(){var c=analyze().cats[0];if(!c)return;Z.startQuiz({questions:Z.pickQuestions(10,0,null,null,c.k),mode:'quiz',diff:0});};
 var t=$('co-tact');if(t)t.onclick=function(){window.__z14t.startTactical({});};
 var ch=$('co-chips');if(ch)ch.onclick=function(e){var b=e.target.closest&&e.target.closest('[data-k]');if(!b)return;asked=b.getAttribute('data-k');render();};
}
function openCoach(){asked=null;render();var t=document.querySelector('#scr-coach h2');if(t)t.textContent=ar()?'المدرب الذكي':'AI Coach';Z.show('coach');}
var b=$('btn-coach');
if(b){b.addEventListener('click',openCoach);
 var tt=$('co-card-t'),ss=$('co-card-s');
 function lab(){if(tt)tt.textContent=ar()?'المدرب الذكي':'AI Coach';if(ss)ss.textContent=ar()?'يحلل مستواك ويقولك تشتغل على إيه':'Analyses your level and what to train';}
 lab();var lb=$('btn-lang');if(lb)lb.addEventListener('click',function(){setTimeout(lab,0);});}

/* ---- IQ profile radar (5 axes) from coach data ---- */
var AX=[['Football Knowledge','المعرفة الكروية'],['Tactical Awareness','الوعي التكتيكي'],['Decision Making','اتخاذ القرار'],['Formation Knowledge','معرفة التشكيلات'],['Match Reading','قراءة اللعب']];
var READ=['trap','zone14','channel','shadow','pressheight','linedepth','cover','lastman'];
function sum(m,keys){var c=0,t=0;keys.forEach(function(k){var a=m[k];if(a&&a[1]){c+=a[0];t+=a[1];}});return [c,t];}
function axes(){
 var c=load(),qk=Object.keys(c.q).filter(function(k){return k!=='tactics';}),tk=Object.keys(c.t);
 var k=sum(c.q,qk),ta=sum(c.t,tk),f=sum(c.q,['tactics']),r=sum(c.t,READ);
 function v(x,min){return x[1]>=min?Math.round(x[0]/x[1]*100):null;}
 var tac=v(ta,3);
 return [v(k,5),tac,tac,v(f,3),v(r,2)];
}
function radar(vals){
 var cx=160,cy=125,R=82,n=5,SH=[['Knowledge','المعرفة'],['Tactics','التكتيك'],['Decisions','القرار'],['Formations','التشكيلات'],['Reading','قراءة اللعب']],pts=[],grid='',lab='';
 for(var g=1;g<=4;g++){var p=[];for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n;p.push((cx+Math.cos(a)*R*g/4).toFixed(1)+','+(cy+Math.sin(a)*R*g/4).toFixed(1));}grid+='<polygon points="'+p.join(' ')+'" fill="none" stroke="rgba(255,255,255,.14)"/>';}
 for(var i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n,x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;grid+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="rgba(255,255,255,.14)"/>';
  var lx=cx+Math.cos(a)*(R+16),ly=cy+Math.sin(a)*(R+16)+4,an=Math.cos(a)>.3?'start':Math.cos(a)<-.3?'end':'middle';lab+='<text x="'+lx.toFixed(1)+'" y="'+ly.toFixed(1)+'" text-anchor="'+an+'" fill="#cfe0ee" font-size="11" font-weight="700" direction="ltr">'+(ar()?(vals[i]==null?'':'\u2066'+vals[i]+'%\u2069 ')+SH[i][1]:SH[i][0]+(vals[i]==null?'':' '+vals[i]+'%'))+'</text>';
  var vv=vals[i]==null?0:vals[i];pts.push((cx+Math.cos(a)*R*vv/100).toFixed(1)+','+(cy+Math.sin(a)*R*vv/100).toFixed(1));}
 return '<svg viewBox="-30 0 380 250" class="rd-svg" aria-hidden="true">'+grid+'<polygon points="'+pts.join(' ')+'" fill="rgba(46,229,157,.28)" stroke="#2ee59d" stroke-width="2"/>'+lab+'</svg>';
}
function renderIQ(){
 var pad=document.querySelector('#scr-profile .pad');if(!pad)return;
 var w=$('iqradar');if(!w){w=document.createElement('div');w.id='iqradar';w.className='co-msg iqradar';var ref=$('iqcard-wrap');if(ref&&ref.nextSibling)pad.insertBefore(w,ref.nextSibling);else pad.insertBefore(w,pad.firstChild);}
 var vals=axes(),known=vals.filter(function(x){return x!=null;}),ov=known.length?Math.round(known.reduce(function(a,b){return a+b;},0)/known.length):null,h='';
 h+='<b>'+(ar()?'بروفايل الـ IQ الكروي':'Football IQ profile')+'</b>'+radar(vals);
 h+='<div class="rd-ov">'+(ov==null?'--':ov)+'<small>/100</small></div>';
 for(var i=0;i<5;i++)h+='<div class="co-row"><span>'+AX[i][ar()?1:0]+'</span><b>'+(vals[i]==null?'--':vals[i])+'</b>'+bar(vals[i]||0)+'</div>';
 if(known.length<5)h+='<p class="rd-note">'+(ar()?'العب أكتر (كويز وتكتيك) عشان باقي المحاور تظهر.':'Play more quiz and tactical rounds to unlock the remaining axes.')+'</p>';
 w.innerHTML=h;
}
var ps=$('scr-profile');
if(ps)new MutationObserver(function(){if(ps.classList.contains('active'))setTimeout(renderIQ,30);}).observe(ps,{attributes:true,attributeFilter:['class']});
var wb=$('btn-wwyd');
if(wb){wb.addEventListener('click',function(){window.__z14t.startTactical({count:5});});
 var wt=$('ww-t'),ws=$('ww-s');function wl(){if(wt)wt.textContent=ar()?'هتعمل إيه؟':'What Would You Do?';if(ws)ws.textContent=ar()?'5 مواقف سريعة، قرارك هو اللي بيفرق':'5 quick match situations, your call decides';}
 wl();var lb2=$('btn-lang');if(lb2)lb2.addEventListener('click',function(){setTimeout(wl,0);});}

/* ---- coach note on the result screen ---- */
var rs=$('scr-result');
if(rs)new MutationObserver(function(){
 if(!rs.classList.contains('active'))return;
 setTimeout(function(){
  var d=$('r-detail');if(!d)return;var old=$('co-note');if(old)old.remove();
  var a=analyze();if(a.total<10)return;
  var line='';
  if(a.th.length&&a.th[0].p<60)line=(ar()?'نصيحة المدرب: ':'Coach tip: ')+tname(a.th[0].k)+'. '+tip(a.th[0].k);
  else if(a.cats.length&&a.cats[0].p<70)line=(ar()?'نصيحة المدرب: اشتغل على ':'Coach tip: work on ')+catLabel(a.cats[0].k)+' ('+a.cats[0].p+'%).';
  if(!line)return;
  var n=document.createElement('div');n.id='co-note';n.className='co-msg';n.style.marginTop='12px';n.style.textAlign='start';n.innerHTML='<p>'+esc(line)+'</p>';
  d.parentNode.insertBefore(n,d.nextSibling);
 },350);
}).observe(rs,{attributes:true,attributeFilter:['class']});
window.__z14coach={rec:rec,render:render,analyze:analyze,axes:axes};
})();
