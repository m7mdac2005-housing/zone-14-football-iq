// ZONE 14 IQ - What Would You Do: 10 in-match decisions, played through the solo quiz engine
(function(){
'use strict';
var Z=window.__z14;if(!Z)return;
var $=Z.$;
var ar=Z.isAr;
function Q(d,aq,ao,t,a,eq,eo,ae,ee,x){return {c:'tactics',d:d,ar:{q:aq,o:ao},en:{q:eq,o:eo},a:a,e:ae,f:ee,s:'Zone 14 IQ',t:t,x:x||null};}
var BANK=[
Q(2,'متقدم 1-0، فاضل 10 دقايق، والخصم طالع بظهيرين عاليين. عندك جناح سريع على الدكة وتبديل واحد.',
 ['انزل الجناح السريع في المساحة','اسحب الفريق كله للدفاع واقفل على المرمى خالص','بدّل مهاجم بمهاجم تاني عشان تكسب وقت من الحكم','طلّع لاعب وسط دفاعي واقفل وسط الملعب تماماً'],
 [2,1,0,0],
 0,'Winning 1-0 with 10 minutes left, the opponent pushes both full-backs high. You have a fast winger on the bench and one substitution left.',
 ['Send the fast winger into the space','Drop the whole team back and defend the box','Swap one striker for another to waste time','Bring on a holding midfielder and shut the middle'],
 'متقدم بالنتيجة والخصم سايب مساحة كبيرة وراه: أسرع طريق للهدف التاني هو الجناح اللي بيجري في المساحة دي.',
 'Ahead on the score and the opponent is leaving a big space behind: the quickest route to a second goal is the winger running into it.',{ar:{0:"الخصم سايب مساحة وراه وانت مش بتستخدمها.",1:"الرجوع للدفاع بيحافظ على النتيجة، بس بيسلّم المبادرة."},en:{0:"The opponent leaves space behind and you do not use it.",1:"Dropping back protects the lead but hands over the initiative."}}),
Q(3,'بتضغط عالي، الدقيقة 70، واللاعيبة تعبانة، والخصم بيوصّل كورة سهلة لوسط الملعب كل مرة.',
 ['اسحب الخط 5 متر','كمّل بنفس الضغط لحد آخر دقيقة في الماتش','بدّل المهاجم بجناح سريع على الطرف','خلّي قلبي الدفاع يطلعوا لوحدهم للضغط'],
 [2,0,1,0],
 0,'You press high, it is the 70th minute, legs are heavy, and the opponent keeps finding the easy pass into midfield.',
 ['Drop the line five metres','Keep the same press to the final whistle','Swap the striker for a quick winger','Send the centre-backs forward alone'],
 'الضغط العالي مش نافع لما الرجل مش قادرة، والسحب 5 متر بيسد التمريرة اللي بتوجعك من غير ما تسيب المبادرة.',
 'A high press stops working when the legs go, and dropping five metres shuts the pass that hurts without giving up the initiative.',{ar:{0:"الضغط محتاج رجل، ومفيش رجل في الدقيقة 70.",1:"تبديل المهاجم مش بيحل التمريرة اللي بتوجعك."},en:{0:"A press needs legs, and there are none at minute 70.",1:"Swapping the striker does not stop the pass that hurts."}}),
Q(2,'الحارس معاه الكورة، الخصم بضغط بثلاثة، وقلبي الدفاع ملزوقين. الظهير الشمال فاضي تماماً.',
 ['العبه على الظهير الشمال','اضربها طويلة على المهاجم في النص','دحرجها لقلب الدفاع الأقرب منك','استنى لحد ما الضغط يقرّب منك أكتر'],
 [2,0,1,0],
 0,'Your keeper has the ball, the opponent presses with three, both centre-backs are marked. The left full-back is completely free.',
 ['Play it to the free left-back','Hit a long ball up to the striker','Roll it to the nearest centre-back','Wait until the press gets closer'],
 'الظهير الفاضي هو الخروج النضيف من الضغط، لأنه بيسحب الضغط لبره وبيفتح الملعب.',
 'The free full-back is the clean way out of the press: it pulls the pressure wide and opens the pitch.',{ar:{0:"بتبعت الكورة لمكان مزدحم وبتخسرها.",1:"التمرير لقلب دفاع ملزوق بيرجّع الضغط عليك."},en:{0:"You play into the crowded area and lose it.",1:"Passing to a marked centre-back brings the press back on you."}}),
Q(3,'خدت هدفين من ركنيات في نفس الماتش، والخصم بيرسل على نفس المكان كل مرة.',
 ['غيّر التغطية على الزون 6','شيل كل اللاعيبة جوه منطقة الجزاء','خلّي الحارس يخرج على كل كورة','حط أقصر لاعب على القايم القريب'],
 [2,1,0,0],
 0,'You have conceded twice from corners in the same match, and the opponent keeps aiming at the same spot.',
 ['Change the marking at zone six','Pull every player back inside the box','Send the keeper out for every ball','Put the shortest player on the near post'],
 'اللي بيتكرر مش صدفة: تعديل التغطية على الزون 6 بيقفل المساحة اللي بيتسجل منها.',
 'A repeat is not luck: adjusting the marking at the zone six spot closes the area the goals come from.',{ar:{0:"نفس المساحة بتتكرر ومفيش تعديل.",1:"الدفاع العميق بيسيب الزون 6 فاضي."},en:{0:"The same space repeats and nothing changes.",1:"A deep defence leaves the zone six spot empty."}}),
Q(4,'صانع ألعاب الخصم بيستلم بين خطوطك في كل هجمة، وقلبي الدفاع مش عارفين يطلعوا له.',
 ['الارتكاز يلزق فيه','خلّي قلبي الدفاع يطلعوا له في كل مرة','اسحب الفريق كله ورا الكورة واقفل','غيّر الظهيرين مكان بعض'],
 [2,0,1,0],
 0,'The opponent playmaker receives between your lines every attack, and the centre-backs cannot step out to him.',
 ['Stick the pivot on him','Move both centre-backs out to him','Drop the whole team behind the ball','Swap the two full-backs around'],
 'الارتكاز هو اللي بيقفل المساحة بين الخطوط، وقلبي الدفاع لو طلعوا بيسيبوا المهاجم لوحده.',
 'The holding midfielder is the one who closes the space between the lines; the centre-backs stepping out would leave the striker alone.',{ar:{0:"قلبي الدفاع لو طلعوا، المهاجم بيفضل لوحده.",1:"الرجوع الكامل بيدّي صانع الألعاب وقت ومساحة."},en:{0:"If the centre-backs step out, the striker is alone.",1:"Dropping everyone gives the playmaker time and space."}}),
Q(3,'متأخر 1-0، الدقيقة 80، والخصم قافل بعشرة ورا الكورة.',
 ['اكسب ركنيات وابعت الدفاع','سدد من برا المنطقة كل ما تلاقي فرصة','بدّل ظهير بمهاجم إضافي','العب تمريرات قصيرة في النص'],
 [2,1,0,0],
 0,'You are 1-0 down in the 80th minute and the opponent has ten players behind the ball.',
 ['Win corners, send the CBs up','Shoot from outside the box at every chance','Swap a full-back for a striker','Play short passes through the middle'],
 'القافل بيتعب في الهوا والكرات الثابتة، والركنيات أسرع طريق لجسم زيادة في المنطقة.',
 'A packed defence suffers in the air and from set pieces, and corners are the fastest way to add a body in the box.',{ar:{0:"التسديد من بعيد ضد قافل بيعطي كرات مرتدة.",1:"مهاجم زيادة مش بيخلق مساحة لو الكورة مش واصلة."},en:{0:"Long shots against a block just give the ball back.",1:"An extra striker creates nothing if the ball never arrives."}}),
Q(4,'المهاجم لوحده قدام، والوسط مش قادر يوصّله الكورة خالص.',
 ['قرّب الوسط وابني بثلاثية','ابعت كرات طويلة عليه في كل هجمة','انزل مهاجم تاني جنبه','خلّي الجناحين يلعبوا في النص'],
 [2,0,1,0],
 0,'Your striker is isolated up front and the midfield cannot reach him at all.',
 ['Push the midfield up in a triangle','Send long balls at him every time','Bring a second striker on next to him','Move both wingers into the middle'],
 'المشكلة مش في المهاجم، المشكلة في المسافة: تقريب الوسط بيخلق مثلث توصيل حواليه.',
 'The problem is not the striker, it is the distance: pushing the midfield up creates a passing triangle around him.',{ar:{0:"الكرات الطويلة على مهاجم لوحده بتضيع.",1:"مهاجم تاني جنبه بيسد المساحة اللي هو محتاجها."},en:{0:"Long balls to an isolated striker go to nobody.",1:"A second striker blocks the space he needs."}}),
Q(2,'اتطرد لك لاعب، فاضل 25 دقيقة، وأنت متقدم 1-0.',
 ['شيل المهاجم وانزل مدافع','كمّل بنفس الشكل والخطة زي ما هي','طلّع جناح وانزل مهاجم تاني','خلّي الحارس يشارك في البناء'],
 [2,1,0,0],
 0,'You have a man sent off, 25 minutes left, and you lead 1-0.',
 ['Striker off, defender on','Keep the same shape and plan','Bring a winger on for a striker','Ask the keeper to join the build-up'],
 'بلاعب أقل الأولوية تقفيل المساحة، فسحب مهاجم مقابل مدافع بيحافظ على الشكل ورا.',
 'A man down, the priority is closing space, so a striker off for a defender keeps the shape at the back.',{ar:{0:"نفس الشكل بلاعب أقل بيسيب مساحة في النص.",1:"جناح بدل مهاجم بيقلل الحماية قدام الدفاع."},en:{0:"The same shape a man down leaves gaps in midfield.",1:"A winger for a striker weakens the shield in front of the defence."}}),
Q(3,'جناح الخصم بيكسب ظهيرك واحد ضد واحد كل مرة، والظهير لوحده.',
 ['خلّي الجناح يرجع يساعده','بدّل الظهير فوراً وريّحه','خلّي قلب الدفاع يخرج له','اسحب الفريق كله للجنب ده'],
 [2,0,1,0],
 0,'The opponent winger beats your full-back one against one every time, and the full-back is alone.',
 ['Drop your winger back to help','Substitute the full-back immediately','Send the centre-back out to him','Shift the whole team to that side'],
 'مساعدة الجناح بترجّع الظهير لموقف 2 ضد 1، وده أرخص تعديل من غير ما تفتح ثغرة تانية.',
 'The winger helping turns it into a two against one, the cheapest fix that does not open a hole somewhere else.',{ar:{0:"الظهير لوحده ومفيش مساعدة.",1:"بديل جديد بيواجه نفس المشكلة من غير مساعدة."},en:{0:"The full-back is alone with no help.",1:"A new full-back meets the same problem alone."}}),
Q(4,'آخر دقيقة، ضربة حرة على 25 متر، والخصم كله جوه المنطقة، وفريقك مش أقوى حاجة في الهوا.',
 ['العبها قصيرة وحرّك الدفاع','ارفعها على أطول لاعب عندك في المنطقة','سددها على طول في الحيطة','العبها عرضية على القايم البعيد'],
 [2,0,0,1],
 0,'Last minute, a free kick 25 metres out, the opponent is fully packed in the box, and your team is not strong in the air.',
 ['Play it short and move them','Float it to your tallest player','Shoot it straight into the wall','Cross it to the far post'],
 'لما مش أقوى في الهوا، القصيرة بتسحب الدفاع وتفتح تسديدة من مسافة أقرب.',
 'When you are not strong in the air, the short option drags the defence out and opens a shot from closer in.',{ar:{0:"الرفع على فريق ضعيف في الهوا بيدّي الكورة للخصم.",1:"التسديد في الحيطة بيفقدك الكورة."},en:{0:"Floating it at a team weak in the air gives the ball away.",1:"Shooting into the wall loses the ball."}}),
Q(2,"الظهير الشمال للخصم عليه إنذار وبيتدخل متسرع كل مرة. عندك جناح بيلعب واحد ضد واحد.",["هاجمه بالجناح واحد ضد واحد","ارفع عرضية مبكرة على القايم البعيد من أول لمسة","حوّل اللعب للناحية التانية وابعد عنه","سدد من برا المنطقة كل ما توصلك"],[2,1,0,0],0,"The opponent left-back is on a yellow and dives into tackles. You have a winger who wins one against one.",["Run at him with the winger","Cross early to the far post at the first touch","Switch the play to the other side","Shoot from distance whenever you can"],"لاعب عليه إنذار بيخاف يدخل تاني، فالمواجهة المباشرة بتجبره يختار بين الغلط والخوف.","A booked defender is scared of a second card, so running at him forces him to choose between a mistake and backing off.",{ar:{0:"بتسيب أشهر حل قدام لاعب عليه إنذار: المواجهة.",1:"عرضية بدري مش وحشة، بس مش بتستغل الإنذار."},en:{0:"Against a booked defender you leave his biggest weakness alone.",1:"An early cross is fine, but it ignores the card."}}),
Q(2,"متقدم 2-0 في نص الماتش، والخصم نزل الشوط التاني بـ3-5-2 وظهيرين عاليين جداً.",["استغل المساحة ورا الظهيرين","اقفل النص بخمسة لاعبين وارتاح","اضغط عالي عليهم من أول ما يستلموا","بدّل مهاجم بمدافع وتحفظ"],[2,1,0,0],0,"You lead 2-0 at half-time and the opponent comes out 3-5-2 with both wing-backs very high.",["Attack the space they leave","Pack the middle with five and sit","Press them high from the first touch","Swap a striker for a defender"],"لما الظهيرين يطلعوا عالي، المساحة وراهم أرخص هدف، ومتقدم أصلاً مش محتاج مخاطرة.","With both wing-backs high the space behind them is the cheapest goal, and two up you do not need to gamble.",{ar:{0:"ده أهم مساحة في الماتش، وانت سايبها.",1:"القفل أأمن، بس بيسيب الخصم يطلع براحته."},en:{0:"That is the biggest space in the match and you leave it.",1:"Sitting is safer, but it lets them come forward for free."}}),
Q(3,"الحارس بيتضغط وبيضرب طولي، والوسط بتاعك قصير ومش بيكسب الكرات التانية.",["قرّب لاعب وسط ينزل يستلم","خلّي المهاجم ينزل يستلم الطويلة","كمّل طولي على نفس الطريقة","ابدأ البناء من قلب الدفاع بالعرض"],[2,1,0,0],0,"Your keeper is being pressed and keeps going long, and your midfield is too short to win the second ball.",["Drop a midfielder to receive","Ask the striker to drop for the long ball","Keep hitting the same long ball","Build from the centre-back with width"],"مخرج قريب من الحارس بيخلي الطويلة اختيار مش اضطرار.","A short outlet near the keeper turns the long ball into a choice instead of a necessity.",{ar:{0:"الطويلة بقت الحل الوحيد لأن مفيش مخرج قريب.",1:"المهاجم بعيد عن الكرة التانية."},en:{0:"The long ball is your only option because nobody offers close.",1:"The striker is too far from the second ball."}}),
Q(3,"بتجري ورا هدف، فاضل 10 دقايق، والخصم بيضيّع وقت ومعاه مهاجم لوحده قدام.",["سيب مدافع وابعت التاني","طلّع كل الفريق فوق واغامر","كمّل بنفس الشكل لحد النهاية","اضرب الكرات الثابتة بس"],[2,1,0,0],0,"You are chasing a goal with 10 minutes left, the opponent is time-wasting and has one striker up.",["Leave one CB back, send the other up","Push every player forward and gamble on it","Keep the same shape right to the end","Only attack from set pieces now"],"مهاجم واحد عندهم يعني مدافع واحد كفاية ورا، والباقي في المنطقة.","One striker up means one defender is enough behind, and the rest belong in the box.",{ar:{0:"مهاجم واحد عندهم مش محتاج مدافعين اتنين.",1:"المخاطرة بكل حاجة بتفتح مرتدة سهلة."},en:{0:"One striker up does not need two defenders.",1:"Gambling everything opens an easy counter."}}),
Q(4,"أحسن لاعب عندك في التمرير ملزوق فيه واحد رجل لرجل وبيشيله من الماتش.",["حرّكه بين الخطوط وبدّل مركزه","خلّي زميله يفتح له مساحة بالحركة","ابعت له كرات طويلة دايماً","شيله وبدّله بلاعب تاني"],[2,1,0,0],0,"Your best passer is being man-marked and has been taken out of the game.",["Move him between the lines","Have a teammate block his marker","Keep hitting long balls at him","Take him off for a substitute"],"الملزوق بيخسر لما اللاعب يغيّر مركزه، لأن الرجل بتلف معاه وتسيب مساحة وراها.","A man-marker loses when the player changes zone, because the marker follows and leaves space behind.",{ar:{0:"التمرير مش هيبان لو واقف في نفس المكان.",1:"الحل في مكان تاني، مش في نفس الدور."},en:{0:"Passing does not show from a standing position.",1:"The answer is in another zone, not the same role."}}),
Q(4,"الخصم بيحوّل اللعب لجناحك البعيد، وجناحك في الناحية التانية مش بيرجع يدافع.",["خلّي الجناح يرجع يدافع","اسحب الظهير جوه واقفل النص","كمّل بنفس الشكل واصبر","بدّل الجناح بلاعب دفاعي"],[2,1,0,0],0,"The opponent keeps switching play to your far winger's side, and that winger does not track back.",["Tuck the far winger in and track back","Pull the full-back inside and close the middle","Keep the shape and wait","Swap the winger for a defensive player"],"التحويل بيتعاقب عليه الجناح البعيد اللي بيرجع، مش الظهير اللي لوحده.","A switch punishes the far winger who does not track, not the full-back left alone.",{ar:{0:"الحل في الجناح، مش في الظهير.",1:"سحب الظهير بيسيب الطرف فاضي تماماً."},en:{0:"The fix is the winger, not the full-back.",1:"Pulling the full-back leaves the flank empty."}}),
Q(2,"آخر دقيقة، ركنية ليك، ومحتاج الفوز مش التعادل.",["طلّع الحارس وكل الفريق جوه","ابعت قلبي الدفاع وخلّي الظهيرين","العبها قصيرة على أقرب لاعب","ارجع للخلف وأمّن التعادل"],[2,0,1,0],0,"Last minute, a corner for you, and you need the win, not the draw.",["Send the keeper and everyone in","Send only the centre-backs up","Play it short to the nearest man","Play it back and settle for a draw"],"محتاج الفوز، فالجسم الزيادة في المنطقة بيفرق، والحارس مش هيدافع في الدقيقة الأخيرة.","You need the win, so an extra body in the box matters, and the keeper is not defending a last-minute corner anyway.",{ar:{0:"محتاج الفوز ومش محتاج حارس في المرمى دلوقتي.",1:"القصيرة ممكن تفتح كورة أحسن، بس مش بتضغط على المرمى."},en:{0:"You need the win, and you do not need a keeper right now.",1:"Short can open a better ball, but it does not pressure the goal."}}),
Q(3,"متقدم 1-0، والخصم عنده ضربة حرة على 30 متر في النص.",["ثبّت الخط وماتطلعش","حط حيطة ب5 لاعبين وخلاص","اطلع بالخط كله عشان التسلسل","خلّي الحارس يخرج على الكورة"],[2,1,0,0],0,"You lead 1-0 and the opponent has a free kick 30 metres out, central.",["Hold the line, do not step out","Set a five-man wall and nothing else","Push the whole line up for offside","Send the keeper out for the ball"],"من 30 متر الخطر الحقيقي في الحركة ورا الحيطة، فالخط الثابت بيمنع التسلل السهل.","From 30 metres the real danger is movement behind the wall, so a fixed line stops the easy runner.",{ar:{0:"الخط اللي بيطلع بيسيب مساحة ورا الحيطة.",1:"الحيطة لوحدها مش كفاية من غير خط منظم."},en:{0:"A line that steps out leaves space behind the wall.",1:"A wall alone is not enough without an organised line."}}),
Q(3,"حارس الخصم بيصدّ أي تسديدة، لكنه ضعيف جداً في الكرات العالية.",["ارفع على الست يارد","سدد من برا المنطقة كتير","العب في عمق الدفاع بالتمرير","العب عرضيات من لمسة واحدة"],[2,0,0,1],0,"The opponent keeper saves everything low, but he is very weak in the air.",["Cross into the six-yard box","Shoot from distance often","Play through the middle with passes","Cross early from the first touch"],"ضعفه في الهوا بيبان في الست يارد، مش في التسديد من بعيد.","His weakness in the air shows in the six-yard box, not from long shots.",{ar:{0:"بتسدد على أقوى حاجة عنده وتسيب أضعف حاجة.",1:"العرضيات بدري أقل دقة من كورة على الست يارد."},en:{0:"You shoot at his strength and ignore his weakness.",1:"Early crosses are less precise than a ball into the six-yard box."}}),
Q(4,"لاعب الارتكاز عندك عليه إنذار، وبيتدخل في كل كورة وبيخاف يخسر.",["بدّله بارتكاز جديد فوراً","خلّيه يلعب ورا وابعد عن التدخل","حوّله لقلب دفاع مؤقت","سيبه يكمّل وربنا يسهّل"],[2,1,0,0],0,"Your holding midfielder is on a yellow, keeps diving into tackles, and is now playing scared.",["Swap him for a fresh pivot now","Keep him deep and off the tackles","Push him to centre-back for now","Leave him on and hope"],"ارتكاز خايف بيلعب نص اللعبة، والتبديل أرخص من طرد في نص الملعب.","A scared pivot plays half a game, and a substitution is cheaper than a red card in midfield.",{ar:{0:"لاعب خايف بيسيب مساحة في أخطر مكان.",1:"الإبقاء عليه ممكن يظبط، بس الخطر لسه قايم."},en:{0:"A scared player leaves space in the worst place.",1:"Keeping him might work, but the risk stays."}}),
Q(4,"متأخر 1-0، الخصم قافل، ومهاجمك بينزل يستلم الكورة بعيد عن المنطقة.",["خلّيه عالي بين المدافعين","انزل مهاجم تاني جنبه","خلّيه ينزل وابعت جناح في العمق","كمّل بنفس الطريقة"],[2,0,1,0],0,"You are 1-0 down against a low block, and your striker keeps dropping deep to get the ball.",["Keep him high on the last line","Bring a second striker on next to him","Let him drop and send a winger inside","Keep doing the same thing"],"ضد القافل لازم حد يثبت قلبي الدفاع جوه، والنزول بيسحبك لبره.","Against a low block someone has to pin the centre-backs, and dropping deep pulls you away from goal.",{ar:{0:"مفيش حد بيثبت قلبي الدفاع، فالمنطقة فاضية.",1:"الجناح في العمق ممكن يعوّض، بس المهاجم لسه بره."},en:{0:"Nobody pins the centre-backs, so the box stays empty.",1:"A winger inside can help, but the striker is still outside."}}),
Q(4,"قلبي دفاع الخصم بطيئين، وخطهم عالي على طول.",["كورة ورا الخط للاعب سريع","العب في القدمين لحد ما يطلعوا","ابعت عرضيات من الأطراف","اسحبهم للنص وبعدين اعمق"],[2,1,0,0],0,"Both opponent centre-backs are slow and their line sits high all game.",["Ball over the top, fast runner","Play into feet until they step out","Send crosses in from the flanks","Drag them inside then go through"],"خط عالي ودفاع بطيء = كورة ورا الخط، ودي أسرع طريق لهدف.","A high line with slow defenders means the ball over the top, the quickest route to a goal.",{ar:{0:"بتلعب في المكان اللي بيوجعهم أقل.",1:"اللعب في القدمين محتاج وقت، والمساحة موجودة دلوقتي."},en:{0:"You play into the area that hurts them least.",1:"Feet takes time, and the space is there now."}}),
Q(3,"ناحيتك اليمين بتتضغط 3 ضد 2، والظهير والجناح مش قادرين.",["انزل الارتكاز على الناحية دي","بدّل الجناح بلاعب بيرجع","اسحب الفريق كله للناحية التانية","كمّل واتحمل لحد نص الماتش"],[2,1,0,0],0,"Your right side is being overloaded three against two, and the full-back and winger cannot cope.",["Shift the pivot across to that side","Swap the winger for one who tracks","Pull the whole team to the other side","Hold on until half-time"],"3 ضد 2 بتتحل بلاعب زيادة في الناحية، والارتكاز هو أقرب واحد.","Three against two is solved by adding a body on that side, and the pivot is the nearest one.",{ar:{0:"سايب الناحية 3 ضد 2 وبتستنى الهدف.",1:"الجناح اللي بيرجع بيساعد، بس مش بيدخل في العمق."},en:{0:"You leave it three against two and wait for the goal.",1:"A tracking winger helps, but he does not cover inside."}}),
Q(3,"الملعب مبلول والأرض زلقة، متقدم 1-0 وفاضل 20 دقيقة.",["امسك الكورة بتمرير قصير","ابعد عن الباسّات الطويلة والعرضية","ارجع للدفاع وابعد الكورة","كمّل بنفس الخطة بدون تغيير"],[2,1,0,0],0,"The pitch is wet and slippery, you lead 1-0 with 20 minutes left.",["Keep the ball with short passes","Avoid long and backward passes","Drop deep and clear the ball","Keep the same plan with no change"],"الأرض الزلقة بتعاقب الكورة الطويلة والعرضية، والاستحواذ القصير بيقلل المخاطرة.","A wet pitch punishes long and square passes, and short possession cuts the risk.",{ar:{0:"الكورة الطويلة على أرض زلقة بتدي فرص سهلة.",1:"الرجوع لبره بيسلّم الكورة في منطقة الخطر."},en:{0:"Long balls on a wet pitch hand over easy chances.",1:"Dropping deep gives the ball away near your box."}}),
Q(3,"متقدم 1-0، الخصم نزّل مهاجم طويل في الدقيقة 85 وبيرسل عرضيات على القايم البعيد.",["نزّل مدافع طويل يراقبه","اسحب الجناح يحرس القايم البعيد","طلّع الحارس على العرضيات","بدّل مهاجم بمدافع"],[2,1,0,0],0,"You lead 1-0, the opponent brings on a tall striker at 85 minutes and keeps crossing to the far post.",["Bring on a tall defender to mark him","Drop the winger back to guard the far post","Send the keeper out for crosses","Swap a striker for a defender"],"الهدف في الدقيقة 85 هو الرأس الطويل، فلازم رجل بنفس الطول عليه.","The threat at 85 minutes is the tall header, so it needs a defender of the same size on him.",{ar:{0:"محدش بيعمل حاجة على المهاجم الطويل.",1:"حراسة القايم البعيد مفيدة، بس الرجل نفسه سايب."},en:{0:"Nobody deals with the tall striker at all.",1:"Guarding the far post helps, but the man himself is free."}})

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
