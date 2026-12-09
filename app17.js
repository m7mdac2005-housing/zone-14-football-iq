// ZONE 14 IQ - Formation Battle: pick the formation that answers the opponent's setup
(function(){
'use strict';
var Z=window.__z14;if(!Z)return;
function $(id){return document.getElementById(id);}
function ar(){return Z.getLang()==='ar';}
function Q(d,aq,ao,eq,eo,ae,ee){return {c:'tactics',d:d,ar:{q:aq,o:ao},en:{q:eq,o:eo},a:0,e:ae,f:ee,s:'Zone 14 IQ'};}
var BANK=[
Q(2,'الخصم بيلعب 4-3-3 بجناحين سريعين على الأطراف، وفريقك بيعاني من العرضيات. أنسب تشكيل؟',
 ['5-3-2 بظهيرين بينزلوا ورا خالص','4-2-4 بمهاجمين لاصقين في الخط الجانبي','3-4-3 بجناحين متقدمين طول الوقت','4-4-2 بخط وسط مفتوح على الآخر'],
 'The opponent plays 4-3-3 with quick wingers and your side keeps conceding crosses. Best shape?',
 ['5-3-2 with wing-backs dropping deep','4-2-4 with two forwards hugging the touchline','3-4-3 with wingers staying high up the pitch','4-4-2 with a wide open midfield line'],
 'خمسة في الخلف بيغطوا الأطراف ويقفلوا مساحة العرضيات.','Five at the back covers the flanks and shuts the crossing lanes.'),
Q(2,'عايز تسيطر على الاستحواذ ضد فريق متكتل بـ 4-4-2. أنسب تشكيل؟',
 ['4-3-3 بمثلث وسط وجناحين','4-4-2 بنفس شكل الخصم بالظبط','5-4-1 بدفاع متأخر وانتظار الأخطاء','3-5-2 بخمسة لاعبين في العمق بس'],
 'You want to dominate possession against a compact 4-4-2. Best shape?',
 ['4-3-3 with a triangle and wide wingers','4-4-2 copying the opponent shape exactly','5-4-1 sitting deep and waiting for mistakes','3-5-2 with all five players central'],
 'المثلث في الوسط والجناحين بيمدوا الخصم عرضياً ويفتحوا ثغرات.','The midfield triangle and wide wingers stretch the block and open gaps.'),
Q(3,'الخصم بيلعب بمهاجم وحيد صريح ومعاه لاعب خلفه، وإنت عايز ضغط من غير ما تخسر التوازن. أنسب تشكيل؟',
 ['3-5-2 بثلاثة مدافعين في الخلف','4-4-2 بمهاجمين متقدمين جداً قدام','4-3-3 بجناحين بيضغطوا عالي','4-2-3-1 بمهاجم واحد ولاعبين ارتكاز'],
 'The opponent plays one pure striker with a runner behind him, and you want to press without losing balance. Best shape?',
 ['3-5-2 with three at the back v one','4-4-2 with both strikers pushed very high','4-3-3 with the wingers pressing very high','4-2-3-1 with one striker and two holders'],
 'تلاتة مدافعين ضد مهاجم واحد بيسيبوا لاعب زيادة يضغط من غير مخاطرة.','Three defenders against one striker leave a spare man to step out and press safely.'),
Q(3,'فريقك متقدم بهدف في آخر 15 دقيقة، والخصم بيرمي كور طويلة. إيه التغيير الأنسب؟',
 ['5-4-1 بمدافع ثالث','4-2-4 بإخراج لاعب وسط ودخول مهاجم','3-4-3 بجناحين متقدمين طول الوقت','4-3-3 بخط ضغط عالي مستمر'],
 'Your team leads by a goal with 15 minutes left and the opponent is going long. Best change?',
 ['5-4-1 with a third centre-back added in','4-2-4 by taking off a midfielder for a striker','3-4-3 with wingers staying high up the pitch','4-3-3 keeping a high pressing line'],
 'مدافع زيادة بيكسب الكور الهوائية ويحمي النتيجة.','An extra centre-back wins the aerial balls and protects the lead.'),
Q(3,'الخصم بيلعب 3-5-2 وأجنحته المتأخرة بتتقدم كتير. فين الثغرة اللي تستهدفها؟',
 ['خلف الأجنحة بجناحين سريعين','في عمق الدفاع بمهاجم وحيد صريح','وسط الملعب بإضافة لاعب وسط زيادة','بالكور الطويلة على قلب الدفاع'],
 'The opponent plays 3-5-2 and its wing-backs push up a lot. Where is the gap to attack?',
 ['Behind the wing-backs with quick wingers','Straight through the middle with a lone striker','In midfield by adding an extra midfielder','Long balls aimed at their centre-back'],
 'لما الأجنحة تتقدم بتسيب مساحة وراها على الأطراف.','When the wing-backs push up they leave space behind them on the flanks.'),
Q(2,'عايز تلعب هجمات مرتدة سريعة ضد فريق بيستحوذ كتير. أنسب تشكيل؟',
 ['4-4-2 بخطين متقاربين','4-3-3 بضغط عالي وأجنحة عريضة','3-4-3 بدفاع متقدم لفوق','4-2-3-1 بعشرة بيرجع كتير'],
 'You want fast counter-attacks against a team that has most of the ball. Best shape?',
 ['4-4-2 with two compact lines and quick strikers','4-3-3 with a high press and wide forwards','3-4-3 with the back three pushed up high','4-2-3-1 with a ten who drops deep'],
 'خطين متقاربين بيقفلوا المساحات، والمهاجمين السريعين يستغلوا أول كورة.','Two tight lines close the space and the quick strikers use the first ball won.'),
Q(3,'فريقك بيلعب 4-3-3 والخصم بيعمل علينا ضغط على الظهير الأيسر وبيضيع الكورة. إيه الحل؟',
 ['لاعب وسط ينزل جنب الظهير','الجناح يرجع يدافع طول المباراة','المهاجم الوحيد ينزل للوسط يساعد','الحارس يشوط طويل في كل مرة'],
 'Your 4-3-3 keeps losing the ball under pressure on the left-back. What is the fix?',
 ['A midfielder drops next to the full-back','The winger tracks back and defends all game','The lone striker drops into midfield to help','The goalkeeper kicks it long every time'],
 'لاعب وسط ينزل بيدي خيار تمرير أمان ويكسر الضغط.','A dropping midfielder gives a safe passing option and breaks the press.'),
Q(2,'الخصم ماسك خط وسط من خمسة لاعبين وإنت عايز تغلبه في المساحات خلف الخط. أنسب تشكيل؟',
 ['4-2-3-1 بعشرة بين الخطوط','5-3-2 بدفاع متأخر جداً','4-4-2 بخطين مسطحين من أربعة','3-5-2 بتكدس في الوسط بلاعبين زيادة'],
 'The opponent packs five in midfield and you want to hurt them in the space between the lines. Best shape?',
 ['4-2-3-1 with a ten between the lines','5-3-2 with a very deep defensive line','4-4-2 with two flat banks of four only','3-5-2 crowding the middle with extra bodies'],
 'لاعب بين الخطوط بيستلم في مساحة الخصم الضيقة ويدور بسرعة.','A player between the lines receives in the pocket and turns quickly.')
];
function fx(t){return t.replace(/\d(?:-\d)+/g,function(m){return '\u2066'+m+'\u2069';});}
function start(){
 var arr=BANK.slice();
 for(var i=arr.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=arr[i];arr[i]=arr[j];arr[j]=t;}
 arr=arr.slice(0,6).map(function(q){
  var idx=[0,1,2,3];for(var i=3;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=idx[i];idx[i]=idx[j];idx[j]=t;}
  return {c:q.c,d:q.d,s:q.s,e:q.e,f:q.f,a:idx.indexOf(0),
   ar:{q:fx(q.ar.q),o:idx.map(function(k){return fx(q.ar.o[k]);})},en:{q:q.en.q,o:idx.map(function(k){return q.en.o[k];})}};});
 Z.startQuiz({questions:arr,mode:'quiz',diff:0,timePer:30});
}
var b=$('btn-form');
if(b){b.addEventListener('click',start);
 var t=$('fb-t'),s=$('fb-s');function lab(){if(t)t.textContent=ar()?'معركة التشكيلات':'Formation Battle';if(s)s.textContent=ar()?'6 مواقف، اختار التشكيل الأنسب':'6 setups, pick the right formation';}
 lab();var lb=$('btn-lang');if(lb)lb.addEventListener('click',function(){setTimeout(lab,0);});}
})();
