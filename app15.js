// ZONE 14 IQ - Who Am I?: three clues, hard to easy, played through the solo quiz engine
(function(){
'use strict';
var Z=window.__z14;if(!Z)return;
function $(id){return document.getElementById(id);}
function ar(){return Z.getLang()==='ar';}
var P=[
 {n:['ميسي','Messi'],c:[['اتولد في روزاريو وجه أوروبا وهو عنده 13 سنة','Born in Rosario and moved to Europe at 13'],['سابق برشلونة سنة 2021 بعد ما طلع من أكاديمية لاماسيا','Left Barcelona in 2021 after coming through La Masia'],['رفع كأس العالم مع الأرجنتين سنة 2022','Lifted the 2022 World Cup with Argentina']],e:['ميسي رفع كأس العالم 2022 مع الأرجنتين.','Messi won the 2022 World Cup with Argentina.']},
 {n:['رونالدو','Ronaldo'],c:[['اتولد في جزيرة ماديرا','Born on the island of Madeira'],['لعب لسبورتنج لشبونة ومانشستر يونايتد وريال مدريد ويوفنتوس','Played for Sporting, Manchester United, Real Madrid and Juventus'],['كسب يورو 2016 مع منتخب بلاده','Won Euro 2016 with his national team']],e:['كريستيانو رونالدو كسب يورو 2016 مع البرتغال.','Cristiano Ronaldo won Euro 2016 with Portugal.']},
 {n:['زيدان','Zidane'],c:[['اتولد في مرسيليا لأسرة من أصول جزائرية','Born in Marseille to a family of Algerian origin'],['سجل هدفين بالراس في نهائي كأس العالم 1998','Scored two headers in the 1998 World Cup final'],['دَرّب ريال مدريد وكسب دوري الأبطال 3 مرات ورا بعض','Coached Real Madrid to three straight Champions League titles']],e:['زين الدين زيدان.','Zinedine Zidane.']},
 {n:['مارادونا','Maradona'],c:[['لعب لبوكا جونيورز وبرشلونة','Played for Boca Juniors and Barcelona'],['قاد نابولي لأول لقب دوري إيطالي في تاريخه','Led Napoli to its first Italian league title'],['سجل هدف "يد الله" في كأس العالم 1986','Scored the "Hand of God" goal at the 1986 World Cup']],e:['دييجو مارادونا.','Diego Maradona.']},
 {n:['بيليه','Pelé'],c:[['لعب معظم مسيرته في سانتوس','Spent most of his career at Santos'],['اتولد في مدينة تري كوراسويس البرازيلية','Born in Três Corações, Brazil'],['الوحيد اللي كسب كأس العالم 3 مرات كلاعب','The only player to win three World Cups']],e:['بيليه كسب كأس العالم 1958 و1962 و1970.','Pelé won the World Cup in 1958, 1962 and 1970.']},
 {n:['صلاح','Salah'],c:[['لعب لروما وتشيلسي وفيورنتينا في أوروبا','Played in Europe for Roma, Chelsea and Fiorentina'],['اتولد في قرية نجريج في الغربية','Born in the village of Nagrig, Gharbia'],['لاعب مصري في ليفربول وهداف الدوري الإنجليزي','An Egyptian at Liverpool and a Premier League top scorer']],e:['محمد صلاح.','Mohamed Salah.']},
 {n:['رونالدينيو','Ronaldinho'],c:[['لعب لباريس سان جيرمان وميلان','Played for Paris Saint-Germain and AC Milan'],['كسب الكرة الذهبية سنة 2005','Won the Ballon d\'Or in 2005'],['كسب كأس العالم 2002 مع البرازيل','Won the 2002 World Cup with Brazil']],e:['رونالدينيو كسب الكرة الذهبية 2005.','Ronaldinho won the 2005 Ballon d\'Or.']},
 {n:['كرويف','Cruyff'],c:[['لعب بقميص رقم 14 وده بقى مشهور بيه','Wore the number 14 shirt that became famous'],['قاد أياكس لـ 3 ألقاب أوروبية ورا بعض','Led Ajax to three straight European Cups'],['مدرب برشلونة اللي بنى فريق الأحلام','The Barcelona coach who built the Dream Team']],e:['يوهان كرويف.','Johan Cruyff.']},
 {n:['إنييستا','Iniesta'],c:[['قضى معظم مسيرته في أكاديمية وفريق برشلونة','Spent most of his career in Barcelona academy and first team'],['لعب في اليابان مع فيسل كوبي','Later played in Japan for Vissel Kobe'],['سجل هدف الفوز في نهائي كأس العالم 2010','Scored the winner in the 2010 World Cup final']],e:['أندريس إنييستا.','Andrés Iniesta.']},
 {n:['نوير','Neuer'],c:[['حارس مرمى ألماني لعب لشالكه','A German goalkeeper who played for Schalke'],['مشهور بالخروج بره منطقته كأنه مدافع أخير','Famous for playing outside his box like a sweeper'],['رفع كأس العالم 2014 مع ألمانيا','Lifted the 2014 World Cup with Germany']],e:['مانويل نوير.','Manuel Neuer.']},
 {n:['مودريتش','Modrić'],c:[['لعب لتوتنهام قبل ريال مدريد','Played for Tottenham before Real Madrid'],['قاد كرواتيا لنهائي كأس العالم 2018','Led Croatia to the 2018 World Cup final'],['كسب الكرة الذهبية سنة 2018','Won the Ballon d\'Or in 2018']],e:['لوكا مودريتش.','Luka Modrić.']}
];
function start(){
 var idx=P.map(function(_,i){return i;});
 for(var i=idx.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=idx[i];idx[i]=idx[j];idx[j]=t;}
 var qs=idx.slice(0,6).map(function(pi){
  var p=P[pi],others=idx.filter(function(x){return x!==pi;});
  for(var i=others.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=others[i];others[i]=others[j];others[j]=t;}
  var ids=[pi,others[0],others[1],others[2]];
  for(var k=3;k>0;k--){var m=Math.floor(Math.random()*(k+1));var tt=ids[k];ids[k]=ids[m];ids[m]=tt;}
  function build(l){return p.c.map(function(c,n){return (n+1)+'. '+c[l];}).join('\n');}
  return {c:'players',d:2,
   ar:{q:'مين اللاعب ده؟\n'+build(0),o:ids.map(function(x){return P[x].n[0];})},
   en:{q:'Who is this player?\n'+build(1),o:ids.map(function(x){return P[x].n[1];})},
   a:ids.indexOf(pi),e:p.e[0],f:p.e[1],s:'Zone 14 IQ'};
 });
 Z.startQuiz({questions:qs,mode:'quiz',diff:0,timePer:25});
}
var b=$('btn-who');
if(b){b.addEventListener('click',start);
 var t=$('wh-t'),s=$('wh-s');function lab(){if(t)t.textContent=ar()?'مين اللاعب؟':'Who Am I?';if(s)s.textContent=ar()?'3 تلميحات، خمّن اللاعب':'3 clues, guess the player';}
 lab();var lb=$('btn-lang');if(lb)lb.addEventListener('click',function(){setTimeout(lab,0);});}
})();
