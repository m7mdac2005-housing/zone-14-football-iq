// ZONE 14 IQ - Spot The Mistake: 10 hand-written situations, played through the solo quiz engine
(function(){
'use strict';
var Z=window.__z14;if(!Z)return;
function $(id){return document.getElementById(id);}
function ar(){return Z.getLang()==='ar';}
function Q(d,aq,ao,eq,eo,a,ae,ee){return {c:'tactics',d:d,ar:{q:aq,o:ao},en:{q:eq,o:eo},a:a,e:ae,f:ee,s:'Zone 14 IQ'};}
var BANK=[
Q(2,'فريق بيدافع بخط دفاع عالي، وحامل الكورة عند الخصم واقف براحته من غير أي ضغط. إيه الغلطة؟',
 ['حامل الكورة من غير ضغط على خط عالي','الظهيرين واقفين على نفس خط قلبي الدفاع بالضبط','الحارس واقف متقدم شوية عن خط المرمى للتغطية','المدافعين بيتحركوا كخط واحد ويتكلموا مع بعض'],
 'A team defends with a high line while the opponent on the ball has no pressure at all. What is the mistake?',
 ['Unpressed ball carrier against a high line','Both full-backs hold exactly the centre-backs line','The goalkeeper stands a little off his line to sweep','The defenders move as one unit and talk constantly'],
 0,'الخط العالي لازم يتحمى بضغط على الكورة، وإلا الخصم يلعب ورا الدفاع.','A high line needs pressure on the ball, otherwise the opponent plays in behind.'),
Q(2,'فريقك كسب الكورة والخصم مفتوح وفيه مساحة ضخمة قدام. لاعب الوسط لف ومرر عرضي بطيء للخلف. إيه الغلطة؟',
 ['مرر للخلف وضيّع إيقاع الهجمة المرتدة','كسب الكورة في وسط الملعب قدام مساحة فاضية','لف بجسمه كله قبل ما يعمل التمريرة','استخدم قدمه الأقوى في التمريرة العرضية'],
 'Your team wins the ball, the opponent is stretched and there is huge space ahead. The midfielder turns and plays a slow pass backwards. What is the mistake?',
 ['He passed back and killed the counter','He won the ball in midfield facing open space','He turned his whole body before making the pass','He used his stronger foot for the sideways pass'],
 0,'في المرتدة أول تمريرة بتكون للأمام وبسرعة قبل ما الخصم يرجع.','On the counter the first pass goes forward and fast, before the opponent recovers.'),
Q(3,'مهاجم بيستلم الكورة بضهره للمرمى، وزميله القريب منه واقف ثابت ورا خط الكورة. إيه الغلطة؟',
 ['الزميل القريب واقف ثابت ومش بيفتح زاوية','المهاجم حمى الكورة بجسمه ضد المدافع اللي على ضهره','المهاجم بص على موقع المدافع قبل ما يستلم','المهاجم طلب الكورة في القدم مش في المساحة'],
 'A striker receives with his back to goal while his nearby teammate stands still behind the ball. What is the mistake?',
 ['A teammate stands still, no angle','The striker shielded the ball from the defender on his back','The striker checked where the defender was before receiving','The striker asked for the ball to feet, not into space'],
 0,'اللاعب القريب لازم يتحرك ويوفر زاوية تمرير، الوقوف بيخلي المهاجم معزول.','The nearby player must move and offer an angle; standing still isolates the striker.'),
Q(3,'في ركنية ضد فريقك، كل مدافعيك واقفين على خط المرمى وما فيش حد بره المنطقة. إيه الغلطة؟',
 ['مفيش حد بره المنطقة للكورة الثانية والمرتدة','المدافعين على خط المرمى جاهزين لأي تسديدة','الحارس بينادي على الكورة العالية بصوت عالي','لاعب واقف عند القائم القريب بيحرس الزاوية'],
 'Defending a corner, all your defenders stand on the goal line and nobody is outside the box. What is the mistake?',
 ['Nobody outside the box to cover the counter','The goal-line defenders are ready for any shot','The goalkeeper calls loudly for the high ball','One player stands on the near post guarding that corner'],
 0,'لازم لاعب أو اتنين برا المنطقة للكورة المرتدة من الدفاع وللمرتدات.','One or two players should stay outside the box for clearances and counters.'),
Q(3,'الخصم بيضغط عالي رجل لرجل، وفريقك بيبني من الحارس. الحارس ضرب كورة طويلة عشوائية لمنتصف الملعب. إيه الغلطة؟',
 ['كورة طويلة من غير هدف','الحارس بدأ البناء بدري من ضربة المرمى','الحارس استعمل الباب الواسع في ضربة المرمى','الحارس نادى على الظهير قبل الضربة'],
 'The opponent presses man to man high, and your team builds from the keeper. He launches a random long ball to midfield. What is the mistake?',
 ['A long ball with no target','The keeper started the build-up early from the goal kick','The keeper took the goal kick from the wide side','The keeper called to a full-back before the kick'],
 0,'ضد الضغط رجل لرجل الكورة الطويلة لازم تكون لهدف محدد في مساحة فاضية.','Against man-to-man pressing, a long ball needs a clear target in free space.'),
Q(3,'مدافعين بيضغطوا على حامل الكورة في نفس الوقت، من غير حد يغطي من ورا. إيه الغلطة؟',
 ['الاتنين ضغطوا مع بعض ومفيش تغطية من ورا','المدافع الأول قرّب من حامل الكورة بسرعة','المدافع التاني بص على المهاجم قبل الضغط','المدافعين غلقوا طريق التمرير للأمام بجسمهم'],
 'Two defenders press the ball carrier at the same time with nobody covering behind. What is the mistake?',
 ['Both pressed with no cover behind','The first defender closed the ball carrier down quickly','The second defender watched the striker before pressing','The defenders blocked the forward lane with their bodies'],
 0,'الأول يضغط والتاني يغطي من ورا بزاوية.','The first defender presses and the second covers from behind at an angle.'),
Q(4,'فريق بيلعب بثنائي ارتكاز، وفي الهجوم الاتنين تقدموا لحد حافة منطقة الخصم وخسروا الكورة. إيه الغلطة؟',
 ['الاتنين تقدموا مع بعض وسابوا الدفاع مكشوف','واحد منهم مرر للجناح في الوقت المناسب','واحد منهم سدد من برا المنطقة بعد الدخول','الاتنين كانوا بيراقبوا حامل الكورة'],
 'A team plays a double pivot. In attack both advance to the edge of the opponent box and lose the ball. What is the mistake?',
 ['Both went forward and exposed the defence','One of them passed to the winger at the right time','One of them shot from outside the box after entering','Both were watching the opposing ball carrier'],
 0,'واحد يتقدم والتاني يفضل مكانه عشان تأمين المرتدة.','One steps up while the other stays to secure against the counter.'),
Q(4,'الخصم بيلعب بخمسة في الدفاع، وفريقك كل هجماته من النص ومفيش حد بيستغل الأطراف. إيه الغلطة؟',
 ['كل الهجمات من النص وبدون أطراف','فريقه بيلعب بثلاثة لاعبين في وسط الملعب','المهاجم بيتحرك بين المدافعين كل شوية','فريقه بيستحوذ على الكورة أغلب الوقت'],
 'The opponent defends with five at the back, and all your attacks go through the middle with nobody using the flanks. What is the mistake?',
 ['Every attack goes through the crowded middle','Your team plays three players in midfield','The striker keeps moving between the defenders','Your team keeps most of the possession'],
 0,'ضد خمسة في الدفاع المساحة على الأطراف، فاسحب الجناح المساند وانفذ منه.','Against a back five the space is wide, so pull the wing-back out and attack there.'),
Q(4,'مدافع هو آخر رجل، المهاجم سريع ومعاه الكورة، وزميله بيرجع. المدافع نزل بتدخل منزلق بعيد. إيه الغلطة؟',
 ['غامر بالتدخل بدل ما يأخر المهاجم','المدافع كان بيراقب المهاجم طول الوقت','المدافع نادى على الحارس قبل التدخل','زميله كان بيرجع بأقصى سرعة'],
 'A defender is the last man, a fast striker has the ball and his teammate is recovering. The defender dives into a sliding tackle far from the ball. What is the mistake?',
 ['He gambled instead of delaying the striker','The defender was watching the striker the whole time','The defender called to the goalkeeper before the tackle','His teammate was recovering at full speed'],
 0,'آخر مدافع بيتراجع ويأخر ومابيغامرش بالتدخل.','The last defender drops and delays, he does not gamble on a tackle.'),
Q(4,'فريق عايز يكسر ضغط الخصم، ولاعب الارتكاز واقف ورا المهاجم مباشرة داخل ظله. إيه الغلطة؟',
 ['الارتكاز مختبئ في ظل المهاجم ومش بيفتح زاوية','الارتكاز كان قريب من المدافعين في الخط التاني','الارتكاز كان واقف بنص جسمه ناحية الكورة','الارتكاز طلب الكورة بإيده من زميله'],
 'A team wants to beat the press, but the pivot stands directly behind the opposing striker, in his cover shadow. What is the mistake?',
 ['The pivot hides in the striker shadow and offers no angle','The pivot stayed close to the defenders in the second line','The pivot stood half-turned toward the ball','The pivot asked for the ball with his hand raised'],
 0,'الارتكاز لازم يقف في مساحة حرة بين الخطوط وبزاوية تمريرة.','The pivot should stand in free space between the lines with a passing angle.')
];
var LEVELNOTE=null;
function start(){
 var arr=BANK.slice();for(var i=arr.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=arr[i];arr[i]=arr[j];arr[j]=t;}
 arr=arr.slice(0,7);
 arr.forEach(function(q){var o=q.ar.o.slice(),ox=q.en.o.slice(),a=q.a;var idx=[0,1,2,3];for(var i=3;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=idx[i];idx[i]=idx[j];idx[j]=t;}
  q.ar={q:q.ar.q,o:idx.map(function(k){return o[k];})};q.en={q:q.en.q,o:idx.map(function(k){return ox[k];})};q.a=idx.indexOf(a);});
 Z.startQuiz({questions:arr,mode:'quiz',diff:0,timePer:25});
}
var b=$('btn-smis');
if(b){b.addEventListener('click',start);
 var t=$('sm-t'),s=$('sm-s');function lab(){if(t)t.textContent=ar()?'اكتشف الغلطة':'Spot The Mistake';if(s)s.textContent=ar()?'7 مواقف، لاقي الخطأ التكتيكي':'7 situations, find the tactical error';}
 lab();var lb=$('btn-lang');if(lb)lb.addEventListener('click',function(){setTimeout(lab,0);});}
})();
