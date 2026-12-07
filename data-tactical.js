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
 red:[[4,34],[14,20],[14,48],[20,8],[20,60],[24,34],[46,14],[46,54],[52,34]],blue:[[9,30],[9,38],[17,18],[17,50],[27,33],[31,22],[31,46],[40,34]],ball:[4,34],arrow:[6,32,50,34],rnums:[1,2,3,4,5,6,7,11,9],bnums:[9,7,11,8,10,2,3,5]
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

,
{
 ar:{t:'ضربة ركنية في آخر دقيقة وانت متأخر',d:'كورنر ليك في الدقيقة 90+2 وانت خسران 1-0. مهاجمك الطويل واقف عند القائم البعيد، والخصم بيراقب رجل لرجل.',
   o:['كورة عالية على القائم البعيد زي أي كورنر عادية','لعبة قصيرة تجبر الدفاع يتحرك وتغير زاوية العرضة','شوتة مباشرة من زاوية مستحيلة','إرسال الحارس للأمام من غير ترتيب'],
   x:'الكورنر القصير بيغير زاوية العرضية وبيخلي المدافعين يتحركوا من مراكزهم. مع رقابة رجل لرجل، حركة صغيرة بتفتح المساحة للكورة العالية.'},
 en:{t:'Last-minute corner while trailing',d:'A corner for you in the 92nd minute, losing 1-0. Your tall striker waits at the far post, and the opponent marks man to man.',
   o:['A high ball to the far post like any corner','A short routine that forces the defence to move and changes the cross angle','A direct shot from an impossible angle','Send the keeper up without a plan'],
   x:'The short corner changes the crossing angle and pulls markers out of their zones. Against man-marking, one small movement opens the lane for the high ball.'},
 a:1,
 red:[[3,6],[30,30],[33,40],[38,34],[88,30],[90,38],[86,26]],blue:[[82,30],[84,36],[86,42],[88,34],[80,38],[92,30],[98,34]],ball:[3,6],arrow:[5,8,34,36]
},
{
 ar:{t:'مطاردة النتيجة في آخر 10 دقايق',d:'خسران 1-0 في الدقيقة 80 والخصم بيدافع ببلوك منخفض منظم. إيه أذكى تعديل؟',
   o:['تزيد مهاجم وتدفع الظهيرين للأمام وترفع خط الوسط','تشوت من أي مكان فورًا','تفضل تمرر في الوسط من غير عمق','تطلع كل الفريق في منطقة الجزاء من أول دقيقة'],
   x:'المطاردة المنظمة: زيادة عددية هجومية (مهاجم إضافي + ظهيرين عاليين) مع باقي الفريق مؤمّن المرتدة. الشوت العشوائي بيهدي اللعب والاندفاع الكامل بياكلك مرتدة قاتلة.'},
 en:{t:'Chasing the game in the last 10 minutes',d:'You are 1-0 down in the 80th minute and the opponent defends in an organised low block. What is the smartest adjustment?',
   o:['Add a striker, push both fullbacks high and lift the midfield line','Shoot from anywhere immediately','Keep passing sideways in midfield with no depth','Throw everyone into the box from the first minute'],
   x:'Organised chasing: attacking overload (extra striker + high fullbacks) while the rest secure the counter. Random shooting settles the game down; full kamikaze gets you killed on the break.'},
 a:0,
 red:[[20,34],[30,20],[30,48],[38,12],[38,56],[46,34],[58,30],[58,38],[70,34],[80,34]],blue:[[78,20],[78,34],[78,48],[84,12],[84,56],[84,26],[84,42],[90,20],[90,34],[90,48],[98,34]],ball:[46,34],arrow:[48,34,82,34]
},
{
 ar:{t:'الدفاع عن التقدم في الدقايق الأخيرة',d:'كسبان 1-0 في الدقيقة 88 والخصم رمى كل حاجة للأمام. إيه الترتيب الصح؟',
   o:['بلوك منخفض مضغوط، كورات للكورنر، وتبديلات تمتص الوقت قانونيًا','تفضل هاجم عشان تجيب التاني','توقف خط دفاع عالي زي أول الماتش','تفتح الملعب وتلعب عادي'],
   x:'إدارة الماتش: بلوك منخفض مضغوط يقفل العمق، إخراج الكورة للأطراف والكورنر بعيد عن مرماك، وتبديلات تكسر إيقاع الخصم. الفتح بيديهم المساحات اللي بيدوروا عليها.'},
 en:{t:'Protecting a lead in the final minutes',d:'You are 1-0 up in the 88th minute and the opponent has thrown everything forward. What is the right setup?',
   o:['A compact low block, balls to the corner, and legal time-managing substitutions','Keep attacking to score the second','Hold a high line like the first half','Open up and play normally'],
   x:'Game management: a compact low block shutting the centre, playing the ball wide and to the corners away from your goal, and subs that break their rhythm. Opening up gives them exactly the spaces they want.'},
 a:0,
 red:[[20,34],[30,20],[30,34],[30,48],[40,26],[40,42],[50,34],[58,28],[58,40]],blue:[[78,20],[78,34],[78,48],[86,26],[86,42],[92,34],[98,34]],ball:[20,34],arrow:[18,32,10,62]
},
{
 ar:{t:'اللعب بعشر لاعيبة',d:'اتطرد لاعب منك في الدقيقة 60 والنتيجة 1-1. إيه أنسب خطة؟',
   o:['بلوك مضغوط 4-4-1 وكرات مباشرة للمهاجم يمسكها','تكمل بنفس الخطة وكأنك كامل','تطلع مهاجم وحط مدافع','تفتح الأطراف أكتر'],
   x:'النقص العددي بيستدعي تقصير المسافات: خطين متراصين، تقليل مساحة اللعب، وكرات مباشرة لمهاجم يمسك الكورة ويجيبلك فاولات وريحت وقت.'},
 en:{t:'Playing with ten men',d:'You had a player sent off in the 60th minute at 1-1. What is the best plan?',
   o:['A compact 4-4-1 block with direct balls to a striker who can hold it up','Carry on with the same plan as if you were eleven','Take off a striker for a defender','Open the flanks even more'],
   x:'A numerical disadvantage calls for shorter distances: two tight lines, a smaller playing area, and direct balls to a striker who holds it up and wins fouls and breathing time.'},
 a:0,
 red:[[20,34],[30,22],[30,34],[30,46],[42,26],[42,42],[54,34],[66,34]],blue:[[40,20],[40,48],[50,34],[60,26],[60,42],[70,20],[70,48],[80,34],[90,30],[90,38],[98,34]],ball:[20,34],arrow:[22,34,68,34]
},
{
 ar:{t:'لحظة الاسترداد في نص الملعب',d:'فريقك قطع الكورة في نص الملعب والخصم لسه مندفع للأمام، 3 مدافعين بس ورا الكورة. عندك ثانيتين.',
   o:['أول تمريرة عمودية في المساحة للمهاجم الجاهز','تأمن الكورة وتمرر ورا','تستنى زمايلك يوصلوا','تروح على الخط وتلعب عرضية'],
   x:'المرتدة بتعيش على أول تمريرة بعد الاسترداد. ثانيتين من العمودية في المساحة قبل ما الخصم يستعيد شكله بتحول الاسترداد لانفراد.'},
 en:{t:'The moment of winning it in midfield',d:'Your team intercepted the ball in midfield while the opponent is still committed forward, only 3 defenders behind the ball. You have two seconds.',
   o:['First pass vertical into the space for the ready striker','Secure the ball and pass backwards','Wait for your teammates to arrive','Go wide and cross'],
   x:'The counter lives off the first pass after the regain. Two seconds of verticality into the space, before the opponent regains shape, turns the interception into a one-on-one.'},
 a:0,
 red:[[40,34],[48,26],[48,42],[56,34],[62,30]],blue:[[60,34],[68,24],[68,44],[76,34],[86,30],[86,38],[98,34]],ball:[48,34],arrow:[50,34,84,32]
},
{
 ar:{t:'فخ التسلل',d:'خط دفاعك عالي ومهاجم الخصم بيتحرك على كتف آخر مدافع. صانع اللعب رفع راسه للتمريرة في العمق.',
   o:['الخط كله يقدم خطوة مع إشارة واضحة قبل التمريرة','المدافع ينزل ورا المهاجم يجري وراه','الحارس يطلع من مرماه فورًا','محدش يعمل حاجة'],
   x:'فخ التسلل لعبة توقيت جماعي: الخط كله يقدم خطوة واحدة لحظة رفع الراس قبل التمريرة، مش بعدها. نزول مدافع واحد بيكسر الخط ويخلّي المهاجم في موقف صح.'},
 en:{t:'The offside trap',d:'Your line is high and their striker is moving on the last defender\u2019s shoulder. The playmaker has lifted his head for the ball in behind.',
   o:['The whole line steps up together on a clear signal before the pass','The defender drops and chases the striker','The keeper rushes out immediately','Nobody does anything'],
   x:'The offside trap is collective timing: the whole line steps up together the moment the passer lifts his head, not after. One defender dropping breaks the line and plays the striker onside.'},
 a:0,
 red:[[20,34],[30,24],[30,44],[40,20],[40,48],[52,34]],blue:[[60,30],[60,38],[62,26],[62,42],[70,34],[80,32],[98,34]],ball:[40,20],arrow:[42,21,58,29],focus:[80,32],rnums:[1,2,3,5,6,8],bnums:[4,5,6,2,3,9,1]
},
{
 ar:{t:'الزيادة العددية على الجناح',d:'الجناح بتاعك معزول مع ظهير الخصم 1ضد1، وظهيرك جاي من الخلف بسرعة والمساحة قدامه فاضية.',
   o:['تمريرة في مساحة الظهير المتقدم (أوفرلاب) تعمل 2ضد1','الجناح ياخدها لوحده مهما كان','ترجع الكورة للدفاع','تمريرة طولية للجهة التانية'],
   x:'الأوفرلاب بيحوّل الـ1ضد1 لـ2ضد1: الخصم يا يتبع الظهير فيسيب الجناح، يا يفضل مع الجناح فيسيب الخط النهائي للعرضية.'},
 en:{t:'Creating the wide overload',d:'Your winger is isolated 1v1 with their fullback, and your fullback is arriving from behind at speed with open space ahead.',
   o:['A pass into the overlapping fullback\u2019s path to make it 2v1','The winger takes on his man no matter what','Play it back to the defence','A long switch to the other side'],
   x:'The overlap turns 1v1 into 2v1: the defender either tracks the fullback and frees the winger, or stays with the winger and gives up the byline cross.'},
 a:0,
 red:[[30,34],[44,20],[52,12],[58,16],[62,34]],blue:[[54,14],[58,22],[62,30],[68,40],[78,34],[86,30],[86,38],[98,34]],ball:[52,12],arrow:[53,13,64,8]
},
{
 ar:{t:'الكاتباك من الخط النهائي',d:'جناحك وصل للخط النهائي جوه منطقة الجزاء، ومهاجمينك واحد على القائم القريب والتاني واقف عند نقطة الجزاء حر.',
   o:['كورة أرضية راجعة لنقطة الجزاء (كاتباك)','عرضية عالية على القائم البعيد المزدحم','شوتة من زاوية ضيقة','تمريرة في الزحمة للقائم القريب'],
   x:'الكاتباك أخطر عرضيات الكورة: الدفاع بيواجه مرماه وبيجري للخلف، والمهاجم القادم من الخلف بيستقبل على حرف منطقة الجزاء من غير رقابة حقيقية.'},
 en:{t:'The cutback from the byline',d:'Your winger reached the byline inside the box; one striker is at the near post and the other is free at the penalty spot.',
   o:['A low ball back to the penalty spot (the cutback)','A high cross to the crowded far post','A shot from a tight angle','A pass into the near-post traffic'],
   x:'The cutback is football\u2019s deadliest cross: the defence faces its own goal running backwards, and the striker arriving from behind meets it at the edge of the area unmarked.'},
 a:0,
 red:[[30,34],[44,28],[58,32],[88,58],[82,44],[78,40]],blue:[[84,48],[86,40],[88,52],[90,34],[94,44],[98,34]],ball:[88,58],arrow:[88,56,80,41],focus:[78,40]
},
{
 ar:{t:'كسر البلوك المنخفض',d:'الخصم قافل منطقة جزائه بخطين متراصين (5-4) ومفيش أي مساحة في العمق من ربع ساعة.',
   o:['صبر وتدوير سريع بين الجهتين مع دخول من النصف مساحات','كرات طويلة متكررة على الزحمة','شوتات بعيدة من أول لمسة','إجبار على الاختراق الفردي من النص'],
   x:'البلوك المنخفض بيتكسر بالتدوير السريع اللي بيحرك الخطين يمين وشمال لحد ما تتفتح ثغرة، واستلام بين الخطوط في النصف مساحات، مش بالكرات الطويلة على الزحمة.'},
 en:{t:'Breaking the low block',d:'The opponent has locked their box with two tight lines (5-4) and there has been no central space for 15 minutes.',
   o:['Patience and quick side-to-side circulation with entries from the half-spaces','Repeated long balls into the crowd','Long shots on the first touch','Forcing individual dribbles through the middle'],
   x:'The low block is broken by fast circulation that drags the two lines side to side until a gap appears, and by receiving between the lines in the half-spaces, not by long balls into the crowd.'},
 a:0,
 red:[[30,34],[38,22],[38,46],[46,12],[46,56],[54,30],[54,38],[62,34]],blue:[[70,20],[70,34],[70,48],[76,12],[76,56],[78,26],[78,42],[84,20],[84,34],[84,48],[98,34]],ball:[54,30],arrow:[52,30,56,38]
},
{
 ar:{t:'الكورة الثانية',d:'حارسك هيلعب كورة طويلة على مهاجمك الطويل اللي بيكسب 70% من العالية. فين يكون باقي الفريق؟',
   o:['تتمركز حوالين نقطة نزول الكورة تستنى الساقطة','تفضل مكانك زي ما انت','الكل يجري في العمق ورا المهاجم','الدفاع يرجع والهجوم يتفرج'],
   x:'الكورة الطويلة مباراة جوه ماتش: المكسب الحقيقي في الكورة الثانية. اللي بيتمركزوا حوالين نقطة النزول بياخدوا الساقطة ويبدأوا هجمة من قلب الملعب.'},
 en:{t:'The second ball',d:'Your keeper is about to go long to your tall striker, who wins 70% of aerial duels. Where should the rest of the team be?',
   o:['Positioned around the dropping zone, ready for the knockdown','Stay exactly where they are','Everyone runs in behind the striker','Defence drops, attack watches'],
   x:'The long ball is a game within the game: the real prize is the second ball. Whoever positions around the dropping zone collects the knockdown and starts an attack from the middle of the pitch.'},
 a:0,
 red:[[6,34],[40,34],[48,28],[48,40],[56,30],[56,38],[70,34]],blue:[[60,26],[60,42],[68,34],[76,28],[76,40],[86,34],[98,34]],ball:[6,34],arrow:[8,34,66,34]
},
{
 ar:{t:'الدفاع أثناء الهجوم (Rest Defence)',d:'فريقك مهاجم بـ7 لاعيبة قدام الكورة، والخصم عنده مهاجم سريع واقف عند نص الملعب مستنى المرتدة.',
   o:['2+1 يفضلوا ورا: قلبين وارتكاز يأمنوا المرتدة','الكل يكمل هجوم والمرتدة مش مشكلتنا','الحارس بس اللي يستنى','الظهيرين ينزلوا خط الدفاع'],
   x:'الريست ديفينس: حتى في أقوى هجوم، 2+1 ورا الكورة بيأمنوا المرتدة. من غيرهم، أي كورة مقطوعة بتتحول لانفراد للمهاجم المستنى.'},
 en:{t:'Rest defence',d:'Your team attacks with 7 players ahead of the ball, and the opponent has a fast striker waiting at halfway for the counter.',
   o:['Keep a 2+1 behind: two centre-backs and a pivot securing the counter','Everyone joins the attack, the counter is not our problem','Only the keeper stays back','Both fullbacks drop into the back line'],
   x:'Rest defence: even in the heaviest attack, a 2+1 stays behind the ball to secure the counter. Without them, any interception becomes a breakaway for the waiting striker.'},
 a:0,
 red:[[40,30],[40,38],[48,34],[56,24],[56,44],[62,30],[62,38],[70,34],[80,34]],blue:[[70,20],[70,48],[78,34],[52,34],[84,28],[84,40],[92,34],[98,34]],ball:[70,34],arrow:null,focus:[52,34]
},
{
 ar:{t:'ضربة حرة من 25 متر',d:'ضربة حرة مباشرة من 25 متر قدام منطقة الجزاء، والحائط 4 لاعيبة. الحارس واقف ناحية القائم البعيد شوية.',
   o:['شوتة فوق الحائط في الزاوية القريبة اللي الحارس سايبها','شوتة أرضية في الحائط','عرضية على القائم البعيد','تمريرة قصيرة وإعادة تدوير'],
   x:'قراءة وقفة الحارس أول حاجة: لو سايب القريبة، الشوتة فوق الحائط فيها أسهل من لفّها البعيدة. وفيه فرق بين اللي بيشوت واللي بيتفرج على الحائط.'},
 en:{t:'Free kick from 25 metres',d:'A direct free kick 25 metres out, central. The wall has 4 players and the keeper is standing slightly towards the far post.',
   o:['A shot over the wall into the near-side corner the keeper left open','A low drive into the wall','A cross to the far post','A short pass and recirculation'],
   x:'Reading the keeper\u2019s stance comes first: if he leaves the near side, the shot over the wall into it is easier than bending it far. There is a difference between the shooter and the one just watching the wall.'},
 a:0,
 red:[[62,34],[58,30],[58,38],[70,40]],blue:[[80,30],[80,34],[80,38],[80,42],[90,34],[98,33]],ball:[62,34],arrow:[63,33,94,30]
},
{
 ar:{t:'الحارس الليبرو',d:'الخصم بيضغط على مدافعيك رجل لرجل في بناء اللعب، وحارسك رجله كويسة. إيه الحل؟',
   o:['الحارس يطلع يعمل زيادة عددية (3 ضد 2) في البناء','الحارس يفضل على خطه ويشوت طويل كل مرة','قبلب الدفاع ينزلوا منطقة الجزاء يستلموا','تمريرات خطر بين المدافعين المراقبين'],
   x:'الحارس في البناء بيحوّل الضغط 2ضد2 لـ3ضد2: لاعب زيادة حر دايمًا. دي فكرة الحارس الليبرو اللي أساس الكورة الحديثة من الخلف.'},
 en:{t:'The sweeper-keeper',d:'The opponent presses your centre-backs man to man in the build-up, and your keeper is good with his feet. What is the answer?',
   o:['The keeper steps out to create a 3v2 overload in the build-up','The keeper stays on his line and goes long every time','Centre-backs drop into the box to receive','Risky passes between marked defenders'],
   x:'The keeper in the build-up turns their 2v2 press into a 3v2: there is always a free man. That is the sweeper-keeper idea at the heart of modern build-up play.'},
 a:0,
 red:[[6,34],[20,26],[20,42],[30,20],[30,48],[44,34]],blue:[[26,28],[26,40],[34,22],[34,46],[48,30],[48,38],[56,34]],ball:[6,34],arrow:[7,33,19,25]
},
{
 ar:{t:'التدوير لكسر التكتل',d:'الخصم متكتل كله على الجهة اليمين وجناحك الشمال لوحده في مساحة فاضية تمامًا.',
   o:['تبديلة سريعة طويلة للجهة الفاضية (سويتش)','إصرار على اللعب في الزحمة اليمين','كورة طولية في العمق من غير معنى','إضاعة وقت في الوسط'],
   x:'لما الخصم يتكتل على جهة، الجهة التانية بتبقى هدية. السويتش السريع بيخلي الملعب 105 متر مش 30، والجناح الحر بيستقبل والدفاع لسه بيلف.'},
 en:{t:'Switching to break the tilt',d:'The opponent has tilted everyone to the right side and your left winger is completely alone in space.',
   o:['A quick long switch to the empty side','Insisting on playing into the right-side crowd','A pointless long ball in behind','Wasting time in midfield'],
   x:'When the opponent tilts to one side, the other side is a gift. The quick switch makes the pitch 105 metres instead of 30, and the free winger receives while the defence is still turning.'},
 a:0,
 red:[[30,40],[38,44],[46,42],[54,46],[40,16],[58,50]],blue:[[44,42],[52,44],[58,48],[50,40],[62,44],[70,42],[78,38],[86,34],[98,34]],ball:[46,42],arrow:[46,40,42,18]
}
];
