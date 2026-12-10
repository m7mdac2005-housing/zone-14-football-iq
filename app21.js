// ZONE 14 IQ - What Would You Do: 10 in-match decisions, played through the solo quiz engine
(function(){
'use strict';
var Z=window.__z14;if(!Z)return;
var $=Z.$;
var ar=Z.isAr;
function Q(d,aq,ao,t,a,eq,eo,ae,ee){return {c:'tactics',d:d,ar:{q:aq,o:ao},en:{q:eq,o:eo},a:a,e:ae,f:ee,s:'Zone 14 IQ',t:t};}
var BANK=[
Q(2,'متقدم 1-0، فاضل 10 دقايق، والخصم طالع بظهيرين عاليين. عندك جناح سريع على الدكة وتبديل واحد.',
 ['انزل الجناح السريع في المساحة','اسحب الفريق كله للدفاع واقفل على المرمى خالص','بدّل مهاجم بمهاجم تاني عشان تكسب وقت من الحكم','طلّع لاعب وسط دفاعي واقفل وسط الملعب تماماً'],
 [2,1,0,0],
 0,'Winning 1-0 with 10 minutes left, the opponent pushes both full-backs high. You have a fast winger on the bench and one substitution left.',
 ['Send the fast winger into the space','Drop the whole team back and defend the box','Swap one striker for another to waste time','Bring on a holding midfielder and shut the middle'],
 'متقدم بالنتيجة والخصم سايب مساحة كبيرة وراه: أسرع طريق للهدف التاني هو الجناح اللي بيجري في المساحة دي.',
 'Ahead on the score and the opponent is leaving a big space behind: the quickest route to a second goal is the winger running into it.'),
Q(3,'بتضغط عالي، الدقيقة 70، واللاعيبة تعبانة، والخصم بيوصّل كورة سهلة لوسط الملعب كل مرة.',
 ['اسحب الخط 5 متر','كمّل بنفس الضغط لحد آخر دقيقة في الماتش','بدّل المهاجم بجناح سريع على الطرف','خلّي قلبي الدفاع يطلعوا لوحدهم للضغط'],
 [2,0,1,0],
 0,'You press high, it is the 70th minute, legs are heavy, and the opponent keeps finding the easy pass into midfield.',
 ['Drop the line five metres','Keep the same press to the final whistle','Swap the striker for a quick winger','Send the centre-backs forward alone'],
 'الضغط العالي مش نافع لما الرجل مش قادرة، والسحب 5 متر بيسد التمريرة اللي بتوجعك من غير ما تسيب المبادرة.',
 'A high press stops working when the legs go, and dropping five metres shuts the pass that hurts without giving up the initiative.'),
Q(2,'الحارس معاه الكورة، الخصم بضغط بثلاثة، وقلبي الدفاع ملزوقين. الظهير الشمال فاضي تماماً.',
 ['العبه على الظهير الشمال','اضربها طويلة على المهاجم في النص','دحرجها لقلب الدفاع الأقرب منك','استنى لحد ما الضغط يقرّب منك أكتر'],
 [2,0,1,0],
 0,'Your keeper has the ball, the opponent presses with three, both centre-backs are marked. The left full-back is completely free.',
 ['Play it to the free left-back','Hit a long ball up to the striker','Roll it to the nearest centre-back','Wait until the press gets closer'],
 'الظهير الفاضي هو الخروج النضيف من الضغط، لأنه بيسحب الضغط لبره وبيفتح الملعب.',
 'The free full-back is the clean way out of the press: it pulls the pressure wide and opens the pitch.'),
Q(3,'خدت هدفين من ركنيات في نفس الماتش، والخصم بيرسل على نفس المكان كل مرة.',
 ['غيّر التغطية على الزون 6','شيل كل اللاعيبة جوه منطقة الجزاء','خلّي الحارس يخرج على كل كورة','حط أقصر لاعب على القايم القريب'],
 [2,1,0,0],
 0,'You have conceded twice from corners in the same match, and the opponent keeps aiming at the same spot.',
 ['Change the marking at zone six','Pull every player back inside the box','Send the keeper out for every ball','Put the shortest player on the near post'],
 'اللي بيتكرر مش صدفة: تعديل التغطية على الزون 6 بيقفل المساحة اللي بيتسجل منها.',
 'A repeat is not luck: adjusting the marking at the zone six spot closes the area the goals come from.'),
Q(4,'صانع ألعاب الخصم بيستلم بين خطوطك في كل هجمة، وقلبي الدفاع مش عارفين يطلعوا له.',
 ['الارتكاز يلزق فيه','خلّي قلبي الدفاع يطلعوا له في كل مرة','اسحب الفريق كله ورا الكورة واقفل','غيّر الظهيرين مكان بعض'],
 [2,0,1,0],
 0,'The opponent playmaker receives between your lines every attack, and the centre-backs cannot step out to him.',
 ['Stick the pivot on him','Move both centre-backs out to him','Drop the whole team behind the ball','Swap the two full-backs around'],
 'الارتكاز هو اللي بيقفل المساحة بين الخطوط، وقلبي الدفاع لو طلعوا بيسيبوا المهاجم لوحده.',
 'The holding midfielder is the one who closes the space between the lines; the centre-backs stepping out would leave the striker alone.'),
Q(3,'متأخر 1-0، الدقيقة 80، والخصم قافل بعشرة ورا الكورة.',
 ['اكسب ركنيات وابعت الدفاع','سدد من برا المنطقة كل ما تلاقي فرصة','بدّل ظهير بمهاجم إضافي','العب تمريرات قصيرة في النص'],
 [2,1,0,0],
 0,'You are 1-0 down in the 80th minute and the opponent has ten players behind the ball.',
 ['Win corners, send the CBs up','Shoot from outside the box at every chance','Swap a full-back for a striker','Play short passes through the middle'],
 'القافل بيتعب في الهوا والكرات الثابتة، والركنيات أسرع طريق لجسم زيادة في المنطقة.',
 'A packed defence suffers in the air and from set pieces, and corners are the fastest way to add a body in the box.'),
Q(4,'المهاجم لوحده قدام، والوسط مش قادر يوصّله الكورة خالص.',
 ['قرّب الوسط وابني بثلاثية','ابعت كرات طويلة عليه في كل هجمة','انزل مهاجم تاني جنبه','خلّي الجناحين يلعبوا في النص'],
 [2,0,1,0],
 0,'Your striker is isolated up front and the midfield cannot reach him at all.',
 ['Push the midfield up in a triangle','Send long balls at him every time','Bring a second striker on next to him','Move both wingers into the middle'],
 'المشكلة مش في المهاجم، المشكلة في المسافة: تقريب الوسط بيخلق مثلث توصيل حواليه.',
 'The problem is not the striker, it is the distance: pushing the midfield up creates a passing triangle around him.'),
Q(2,'اتطرد لك لاعب، فاضل 25 دقيقة، وأنت متقدم 1-0.',
 ['شيل المهاجم وانزل مدافع','كمّل بنفس الشكل والخطة زي ما هي','طلّع جناح وانزل مهاجم تاني','خلّي الحارس يشارك في البناء'],
 [2,1,0,0],
 0,'You have a man sent off, 25 minutes left, and you lead 1-0.',
 ['Striker off, defender on','Keep the same shape and plan','Bring a winger on for a striker','Ask the keeper to join the build-up'],
 'بلاعب أقل الأولوية تقفيل المساحة، فسحب مهاجم مقابل مدافع بيحافظ على الشكل ورا.',
 'A man down, the priority is closing space, so a striker off for a defender keeps the shape at the back.'),
Q(3,'جناح الخصم بيكسب ظهيرك واحد ضد واحد كل مرة، والظهير لوحده.',
 ['خلّي الجناح يرجع يساعده','بدّل الظهير فوراً وريّحه','خلّي قلب الدفاع يخرج له','اسحب الفريق كله للجنب ده'],
 [2,0,1,0],
 0,'The opponent winger beats your full-back one against one every time, and the full-back is alone.',
 ['Drop your winger back to help','Substitute the full-back immediately','Send the centre-back out to him','Shift the whole team to that side'],
 'مساعدة الجناح بترجّع الظهير لموقف 2 ضد 1، وده أرخص تعديل من غير ما تفتح ثغرة تانية.',
 'The winger helping turns it into a two against one, the cheapest fix that does not open a hole somewhere else.'),
Q(4,'آخر دقيقة، ضربة حرة على 25 متر، والخصم كله جوه المنطقة، وفريقك مش أقوى حاجة في الهوا.',
 ['العبها قصيرة وحرّك الدفاع','ارفعها على أطول لاعب عندك في المنطقة','سددها على طول في الحيطة','العبها عرضية على القايم البعيد'],
 [2,0,0,1],
 0,'Last minute, a free kick 25 metres out, the opponent is fully packed in the box, and your team is not strong in the air.',
 ['Play it short and move them','Float it to your tallest player','Shoot it straight into the wall','Cross it to the far post'],
 'لما مش أقوى في الهوا، القصيرة بتسحب الدفاع وتفتح تسديدة من مسافة أقرب.',
 'When you are not strong in the air, the short option drags the defence out and opens a shot from closer in.')
];
function start(){
 var arr=BANK.slice();
 for(var i=arr.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=arr[i];arr[i]=arr[j];arr[j]=t;}
 arr=arr.slice(0,7);
 arr.forEach(function(q){
  var o=q.ar.o.slice(),ox=q.en.o.slice(),a=q.a;
  var idx=[0,1,2,3];
  for(var i=3;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=idx[i];idx[i]=idx[j];idx[j]=t;}
  q.ar={q:q.ar.q,o:idx.map(function(k){return o[k];})};
  q.en={q:q.en.q,o:idx.map(function(k){return ox[k];})};
  q.a=idx.indexOf(a);
 });
 Z.startQuiz({questions:arr,mode:'quiz',diff:0,timePer:30});
}
var b=$('btn-wwyd');
if(b){
 b.addEventListener('click',start);
 var wt=$('ww-t'),ws=$('ww-s');
 function wl(){
  if(wt)wt.textContent=ar()?'هتعمل إيه؟':'What Would You Do?';
  if(ws)ws.textContent=ar()?'7 مواقف في الماتش، اختار القرار الصح':'7 in-match situations, pick the right call';
 }
 Z.onLang(wl);
}
window.__z14wwyd={BANK:BANK,start:start};
})();
