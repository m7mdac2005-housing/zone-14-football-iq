// ZONE 14 IQ - Build Your XI: choose the right player type for each line to fit a game plan
(function(){
'use strict';
var Z=window.__z14;if(!Z)return;
function $(id){return document.getElementById(id);}
function ar(){return Z.getLang()==='ar';}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var PLANS=[
 {n:['استحواذ: نسيطر على الكورة','Possession: we control the ball'],b:[0,0,0,0,0,2,0]},
 {n:['مرتدة: ندافع واطي ونضرب بسرعة','Counter: sit deep and strike fast'],b:[2,1,1,2,1,1,1]},
 {n:['ضغط عالي: نكسب الكورة بدري','High press: win it back early'],b:[0,2,2,1,1,0,2]}
];
var T=[
 {n:['الحارس','Goalkeeper'],o:[['حارس بيبدأ الهجمة بقدمه','A keeper who starts attacks with his feet'],['حارس بيتصدى ويفضل على خطه','A shot-stopper who stays on his line'],['حارس بشوطة طويلة للهجوم المباشر','A keeper with a long kick for direct play']],
  r:[['الاستحواذ محتاج حارس كأنه لاعب إضافي في البناء.','Possession needs a keeper who acts as an extra builder.'],0,['المرتدة بتبدأ بكورة طويلة سريعة من الحارس.','A counter starts with a fast long ball from the keeper.']]},
 {n:['قلبي الدفاع','Centre-backs'],o:[['مدافعين بيطلعوا بالكورة بالتمرير','Defenders who play out with passes'],['مدافعين طوال بيكسبوا الكور الهوائية','Tall defenders who win aerial duels'],['مدافعين سريعين بيضغطوا ويستعيدوا','Quick defenders who step up and recover']],
  r:[]},
 {n:['الظهيران','Full-backs'],o:[['ظهيرين بيدخلوا للوسط وقت الاستحواذ','Full-backs who tuck into midfield on the ball'],['ظهيرين بيفضلوا في الخلف يدافعوا','Full-backs who stay back and defend'],['ظهيرين بيجروا على الجنب ويعرضوا','Full-backs who run the flank and cross']],
  r:[]},
 {n:['لاعب الارتكاز','Holding midfielder'],o:[['لاعب بيظبط الإيقاع من الخلف','A deep player who sets the tempo'],['لاعب بيقطع الكورة بقوة','A ball-winner who breaks up play'],['لاعب بيحمي خط الدفاع قدامه','An anchor who shields the back line']],
  r:[]},
 {n:['لاعبي الوسط','Central midfielders'],o:[['لاعبين فنيين في التمرير القصير','Technical short passers'],['لاعبين بيجروا من الخط للخط','Box-to-box runners'],['صانعين ألعاب مبدعين','Creative playmakers']],
  r:[]},
 {n:['الجناحان','Wide players'],o:[['جناحين بيقطعوا للداخل ويسددوا','Inside forwards who cut in and shoot'],['جناحين سريعين بيجروا ورا الدفاع','Pacy wingers who run in behind'],['جناحين بيفتحوا الملعب ويبنوا اللعب','Wingers who hold width and build play']],
  r:[]},
 {n:['المهاجم','Striker'],o:[['مهاجم بينزل للوسط يربط اللعب','A striker who drops deep to link play'],['مهاجم قوي بيثبت الكورة','A strong target man who holds the ball up'],['مهاجم بيضغط على المدافعين','A striker who presses the defenders']],
  r:[]}
];
var WHY=[ // [plan][type] short reason for the best pick
 ['الاستحواذ محتاج حارس بيشارك في البناء.','قلبي دفاع بيمرروا بيكسروا ضغط الخصم.','الظهير اللي بيدخل الوسط بيدّي أفضلية عددية.','لاعب إيقاع في الخلف بيخلي الفريق يتحكم.','التمريرات القصيرة بتحافظ على الكورة.','جناح بيفتح الملعب بيوسّع دفاع الخصم.','مهاجم بينزل بيزود لاعب في الوسط.'],
 ['المرتدة بتبدأ بكورة طويلة من الحارس.','طوال الدفاع بيكسبوا الكور العالية قدام المرمى.','ظهيرين ورا بيقفلوا الأطراف قبل المرتدة.','مرتكز بيحمي الدفاع الواطي من الاختراق.','جريّ الوسط بيسبق الكورة في المرتدة.','جناح سريع بيجري في المساحة ورا الدفاع.','مهاجم قوي بيثبت الكورة لحد ما الفريق يطلع.'],
 ['الضغط العالي محتاج حارس بيغطي ورا الخط.','سرعة المدافعين بتخليهم يتقدموا ويرجعوا.','ظهير بيجري على الجنب بيضغط من الأطراف.','لاعب بيقطع الكورة بيبدأ الضغط من الوسط.','جريّ الوسط بيغطي المساحات أثناء الضغط.','جناح بيقطع للداخل بيضغط على الظهير.','مهاجم بيضغط بيجبر الدفاع على الغلطة.']
];
var WHYE=[
 ['Possession needs a keeper who joins the build-up.','Passing centre-backs break the opponent press.','Full-backs who tuck in create an extra man in midfield.','A deep tempo-setter lets the team control the game.','Short passers keep the ball safe.','Wide players stretch the defence and open gaps.','A striker who drops adds a man in midfield.'],
 ['A counter starts with a long ball from the keeper.','Tall defenders win the high balls in front of goal.','Full-backs who stay back shut the flanks before the counter.','An anchor protects a deep block from through balls.','Runners from midfield support the counter at speed.','A pacy winger attacks the space behind the defence.','A target man holds the ball until the team arrives.'],
 ['A high press needs a keeper who covers behind the line.','Quick defenders can step up and still recover.','Overlapping full-backs press from the flank.','A ball-winner starts the press from midfield.','Box-to-box runners cover the gaps while pressing.','Inside forwards press the full-back and cut the lane.','A pressing striker forces the defence into errors.']
];
var S=null;
function render(){
 var box=$('xi-box');if(!box)return;
 var h='<div class="co-msg"><b>'+(ar()?'خطة المباراة':'Game plan')+'</b><p>'+esc(PLANS[S.p].n[ar()?0:1])+'</p></div>';
 T.forEach(function(t,i){
  h+='<h3 class="co-h">'+esc(t.n[ar()?0:1])+'</h3><div class="xi-opts">';
  S.perm[i].forEach(function(k){var o=t.o[k];h+='<button type="button" class="xi-opt'+(S.pick[i]===k?' on':'')+'" data-i="'+i+'" data-k="'+k+'">'+esc(o[ar()?0:1])+'</button>';});
  h+='</div>';
 });
 var done=S.pick.every(function(x){return x!==null;});
 h+='<div class="co-btns"><button class="btn btn-primary" id="xi-go"'+(done?'':' disabled')+'>'+(ar()?'ثبّت التشكيل':'Lock in my XI')+'</button></div>';
 box.innerHTML=h;
}
function finish(){
 var ok=0,miss=[];
 T.forEach(function(t,i){
  var good=PLANS[S.p].b[i]===S.pick[i];if(good)ok++;
  else miss.push(t.n[ar()?0:1]+': '+(ar()?WHY:WHYE)[S.p][i]);
  try{if(window.__z14coach)window.__z14coach.rec('q','tactics',good);}catch(e){}
 });
 Z.addXP(ok*10);
 Z.statAdd({played:1,correct:ok,total:T.length});
 Z.showResult({verdict:ok>=5?'win':'ok',title:ar()?'تشكيلتك':'Build Your XI',score:ok*100,
  stats:[{v:ok+'/'+T.length,k:Z.t('correct_l')},{v:Math.round(ok/T.length*100)+'%',k:Z.t('acc_l')},{v:Z.levelOf(Z.profile.xp),k:Z.t('level')}],
  detail:miss.length?(ar()?'ممكن تفكر في: ':'Worth a rethink: ')+miss.join(' | '):(ar()?'كل اختياراتك مناسبة للخطة.':'Every pick fits the plan.'),xp:'+'+(ok*10)+' XP'});
}
function open(){
 var order=[0,1,2,3,4,5,6];
 S={p:Math.floor(Math.random()*PLANS.length),pick:order.map(function(){return null;}),perm:order.map(function(){var a=[0,1,2];for(var i=2;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;})};
 var h=document.querySelector('#scr-xi h2');if(h)h.textContent=ar()?'ابنِ تشكيلتك':'Build Your XI';
 render();Z.show('xi');
}
document.addEventListener('click',function(e){
 var o=e.target.closest&&e.target.closest('.xi-opt');
 if(o&&S){S.pick[+o.getAttribute('data-i')]=+o.getAttribute('data-k');var y=window.scrollY;render();window.scrollTo(0,y);return;}
 if(e.target&&e.target.id==='xi-go'&&S&&!e.target.disabled)finish();
});
var b=$('btn-xi');
if(b){b.addEventListener('click',open);
 var t=$('xi-t'),s=$('xi-s');function lab(){if(t)t.textContent=ar()?'ابنِ تشكيلتك':'Build Your XI';if(s)s.textContent=ar()?'اختار نوع اللاعبين المناسب للخطة':'Pick the right player types for the plan';}
 lab();var lb=$('btn-lang');if(lb)lb.addEventListener('click',function(){setTimeout(lab,0);});}
})();
