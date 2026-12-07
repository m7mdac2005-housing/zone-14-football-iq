// ZONE 14 FOOTBALL IQ - tactical scenarios (pitch coords: x 0-105 attack left->right, y 0-68)
const TACTICAL = [
{
 ar:{t:'كسر الضغط العالي',d:'فريقك بيبني اللعب من الخلف والخصم بيضغط عالي رجل لرجل. الحارس معاه الكورة وتحت ضغط، وكل قريبينك مراقبين.',
   o:['تمريرات قصيرة متتالية جوه منطقتك','كورة مباشرة في المساحة ورا خط الضغط','ترجع للحارس يشوتها من غير هدف','تمريرة عرضية للظهير المضغوط عليه'],
   x:'الضغط العالي بيسيب مساحة كبيرة ورا خط الضغط. الكورة المباشرة المتقنة في العمق (أو للرجل الحر) بتعدي 4-5 لاعيبة مرة واحدة وبتخلي الضغط سلاح ضد صاحبه.'},
 en:{t:'Breaking the high press',d:'Your team is building from the back and the opponent presses high, man to man. Your keeper has the ball under pressure and everyone near him is marked.',
   o:['Short passes inside your own box','A direct ball into the space behind the press','Give it back to the keeper to clear randomly','A sideways pass to the pressed fullback'],
   x:'A high press leaves big space behind the pressing line. A well-weighted direct ball in behind (or to the free man) bypasses 4-5 players at once and turns the press against its owner.'},
 a:1,
 red:[[4,34],[14,20],[14,48],[20,8],[20,60],[24,34],[46,14],[46,54],[52,34]],blue:[[9,30],[9,38],[17,18],[17,50],[27,33],[31,22],[31,46],[40,34]],ball:[4,34],arrow:[6,32,50,34]
},
{
 ar:{t:'استغلال المساحة خلف الدفاع',d:'خط دفاع الخصم واقف عالي قوي قرب نص الملعب، والمهاجم بتاعك جاهز للانطلاقة.',
   o:['كورة عرضية من نص الملعب','تمريرة بينية في العمق مع انطلاقة متوقتة','تمرير جانبي مستمر في الوسط','محاولة اختراق بالمهارة من الثبات'],
   x:'الدفاع العالي بيستدعي الكورة في المساحة وراه. التمريرة البينية المتوقتة مع انطلاقة على كتف آخر مدافع بتحول الموقف لانفراد خلال ثانيتين.'},
 en:{t:'Exploiting space behind the defence',d:'The opponent\'s defensive line is standing very high near the halfway line, and your striker is ready to run.',
   o:['A cross from midfield','A through ball in behind with a timed run','Endless sideways passes in midfield','Trying to dribble through from a standstill'],
   x:'A high line invites the ball in behind. A timed through ball with a run on the last defender\'s shoulder turns this into a one-on-one within two seconds.'},
 a:1,
 red:[[30,20],[30,48],[38,34],[44,12],[44,56],[50,30]],blue:[[52,14],[52,30],[52,44],[52,58],[60,26],[60,42]],ball:[38,34],arrow:[40,33,72,26]
},
{
 ar:{t:'التعامل مع لاعب بين الخطوط',d:'صانع ألعاب الخصم (رقم 10) واقف حر بين خط وسطك وخط دفاعك وبيستنى الكورة.',
   o:['محدش يتحرك، الرقابة مسؤولية الحظ','الارتكاز يراقبه ويقفل زاوية التمرير ليه','قلب الدفاع يطلع عليه لوحده من غير تغطية','الفريق كله يرجع لمنطقة الجزاء'],
   x:'الحل الجماعي: الارتكاز يقفل خط التمرير ليه ويراقبه، مع تغطية من قلب الدفاع لو عدى. تركه حر بين الخطوط = أخطر منطقة في الملعب.'},
 en:{t:'Dealing with a player between the lines',d:'The opponent\'s number 10 is standing free between your midfield and defensive lines, waiting for the ball.',
   o:['Nobody moves, marking is luck','The holding midfielder marks him and blocks the passing lane','A centre-back steps out alone with no cover','The whole team drops into the box'],
   x:'The collective solution: the pivot blocks the passing lane and tracks him, with a centre-back ready to cover if he turns. Leaving him free between the lines is the most dangerous zone on the pitch.'},
 a:1,
 red:[[40,20],[40,48],[46,34],[30,34],[22,22],[22,46]],blue:[[52,34],[60,20],[60,48],[70,12],[70,56],[55,10]],ball:[60,20],arrow:null
},
{
 ar:{t:'امتى تستخدم الظهير المقلوب؟',d:'فريقك مش قادر يطلع الكورة من الوسط، والجناح بتاعك ماسك الخط وفاتح الملعب.',
   o:['الظهير يدخل جوه نص الملعب كمحور زيادة وقت الاستحواذ','الظهير يفضل يطلع عرضيات على طول','الظهير يقف مكانه جنب قلب الدفاع طول الماتش','تبديل عشوائي بين الظهير والجناح'],
   x:'الظهير المقلوب (Inverted Fullback) بيدخل جوه ليعمل زيادة عددية في الوسط، فيسهل التمرير ويأمن المرتدات. ده اشتهر بيه جوارديولا مع لاعيبة زي لابورت وكانسيلو وستونز.'},
 en:{t:'When to use an inverted fullback',d:'Your team cannot progress through midfield, and your winger is holding the width on the touchline.',
   o:['The fullback steps inside as an extra midfielder in possession','The fullback just keeps crossing early','The fullback stays next to the centre-backs all match','Random swapping between fullback and winger'],
   x:'An inverted fullback steps inside to create a numerical overload in midfield, making progression easier and protecting against counters. Guardiola popularised it with players like Laporte, Cancelo and Stones.'},
 a:0,
 red:[[30,8],[30,60],[24,34],[36,30],[44,12],[44,56],[52,34]],blue:[[50,20],[50,34],[50,48],[40,20],[40,48]],ball:[24,34],arrow:[31,9,36,28]
},
{
 ar:{t:'الضغط العكسي بعد فقدان الكورة',d:'فريقك خسر الكورة في ثلث ملعب الخصم، وعندك 4 لاعيبة قريبين من حامل الكورة.',
   o:['الكل يرجع يجري ورا بسرعة','ضغط فوري جماعي على الكورة لمدة 5-6 ثواني','فاول تكتيكي على طول','الوقوف في مكانك ومشاهدة الهجمة'],
   x:'أفضل لحظة لاسترجاع الكورة هي أول 5-6 ثواني بعد فقدانها، لأن الخصم لسه بيلملم شكله. الضغط العكسي الجماعي على حامل الكورة وقطع خطوط التمرير بيسترجع الكورة عالي وبيصنع فرص. دي فلسفة كلوب الأساسية.'},
 en:{t:'Counter-pressing after losing the ball',d:'Your team just lost the ball in the opponent\'s third, with 4 players near the ball carrier.',
   o:['Everyone sprints back immediately','Immediate collective pressing for 5-6 seconds','A tactical foul right away','Stand still and watch the attack'],
   x:'The best moment to win the ball back is the first 5-6 seconds after losing it, while the opponent is still reorganising. Collective counter-pressing on the carrier and the passing lanes wins it high up and creates chances. This is Klopp\'s core philosophy.'},
 a:1,
 red:[[58,26],[58,42],[64,34],[52,34],[46,20],[46,48]],blue:[[66,34],[74,30],[74,40],[82,34],[90,20],[90,48]],ball:[66,34],arrow:[60,32,65,34]
},
{
 ar:{t:'فك التكتل الدفاعي (اللو بلوك)',d:'الخصم متكتل بـ5-4-1 جوه منطقته ومفيش أي مساحات في العمق.',
   o:['عرضيات هوائية كتير على قلوب الدفاع','صبر وتدوير سريع من جنب لجنب واستغلال الكورة المقطوعة','تسديدات بعيدة من أول لمسة كل مرة','اختراق فردي وسط 6 مدافعين'],
   x:'ضد اللو بلوك، الصبر سلاح. التدوير السريع من جنب لجنب بيحرك الكتلة لحد ما يفتح ثغرة، والكورة المقطوعة (Cutback) من الخط للوراء أخطر من العرضية الهوائية على دفاع جاهز.'},
 en:{t:'Unlocking a low block',d:'The opponent is parked in a 5-4-1 inside their own box and there is no space in behind.',
   o:['Lots of aerial crosses onto the centre-backs','Patience, quick side-to-side circulation and cutbacks','Long shots first touch every time','Dribbling alone into six defenders'],
   x:'Against a low block, patience is the weapon. Quick side-to-side circulation moves the block until a gap opens, and the cutback from the byline backwards is far more dangerous than hopeful crosses onto set defenders.'},
 a:1,
 red:[[52,10],[52,58],[58,24],[58,44],[64,34],[46,34]],blue:[[76,8],[76,26],[76,42],[76,58],[84,18],[84,34],[84,50],[92,26],[92,42]],ball:[64,34],arrow:null
},
{
 ar:{t:'مواجهة الـ3-5-2',d:'الخصم بيلعب 3-5-2 وأظهرتهم (Wing-backs) متقدمين هجوميا طول الوقت.',
   o:['اختراق مستمر من العمق المزدحم','كرات في القنوات ورا الأظهرة المتقدمة','عرضيات على 3 قلوب دفاع جاهزين','لعب طويل على مهاجم محاصر بالتلاتة'],
   x:'نقطة ضعف الـ3-5-2 هي المساحة ورا الأظهرة لما يتقدموا. كورات القنوات (Channels) بين الظهير المتقدم وقلب الدفاع الجانبي بتخلي التلاتة مدافعين يتشتتوا على عرض الملعب.'},
 en:{t:'Playing against a 3-5-2',d:'The opponent plays 3-5-2 and their wing-backs push high up the pitch all the time.',
   o:['Constantly attacking the crowded centre','Balls into the channels behind the advanced wing-backs','Crosses onto three set centre-backs','Long balls to a striker marked by all three'],
   x:'The weakness of a 3-5-2 is the space behind the wing-backs when they push on. Channel balls between the advanced wing-back and the outside centre-back stretch the back three across the full width.'},
 a:1,
 red:[[40,34],[46,20],[46,48],[54,12],[54,56],[60,30]],blue:[[66,20],[66,34],[66,48],[74,6],[74,62],[80,26],[80,42]],ball:[46,20],arrow:[48,19,70,10]
},
{
 ar:{t:'حماية تقدم في آخر الماتش',d:'فريقك متقدم 1-0 في الدقيقة 85 والخصم دافع بكل لاعيبته.',
   o:['ضغط عالي هجومي بحثا عن هدف تاني','تنظيم دفاعي متوسط، لعب هادي في الأطراف، من غير مخاطرة','تمريرات خطرة في العمق للحفاظ على الاستحواذ','كل الفريق يقف على خط منطقة الجزاء من غير تنظيم'],
   x:'حماية النتيجة مش رعب، ده تنظيم: بلوك متوسط مترابط، إبطاء الإيقاع، كورات للأطراف والأعلام، واستبدال المخاطرة بالتمركز الصح. الهدف إن الخصم يلعب قدامك مش وراك.'},
 en:{t:'Protecting a late lead',d:'Your team is 1-0 up in the 85th minute and the opponent is throwing everyone forward.',
   o:['High attacking pressing to chase a second goal','An organised mid-block, calm play wide, no risks','Risky passes through the middle to keep possession','The whole team standing on the box line with no shape'],
   x:'Protecting a lead is organisation, not panic: a compact mid-block, slowing the tempo, playing to the corners, and replacing risk with good positioning. The goal is to make the opponent play in front of you, not behind you.'},
 a:1,
 red:[[40,18],[40,34],[40,50],[50,26],[50,42],[58,34],[66,8]],blue:[[70,20],[70,34],[70,48],[80,26],[80,42],[90,34]],ball:[66,8],arrow:null
}
];
