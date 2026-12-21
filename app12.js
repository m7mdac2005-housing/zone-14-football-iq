// ZONE 14 IQ - settings + privacy
(function(){
'use strict';
var Z=window.__z14;if(!Z)return;
var $=Z.$;
var ar=Z.isAr;
var esc=Z.esc;
var armed=false;
function soundOn(){return localStorage.getItem('z14iq_sound')!=='off';}
function render(){
 var A=ar(),b=$('settings-box');if(!b)return;
 $('st-title').textContent=A?'الإعدادات':'Settings';
 var h='';
 h+='<div class="st-row"><span>'+(A?'الصوت':'Sound')+'</span><button class="pchip'+(soundOn()?' on':'')+'" id="st-sound">'+(soundOn()?(A?'شغال':'On'):(A?'مقفول':'Off'))+'</button></div>';
 var lt=window.__z14lite&&window.__z14lite.isOn();
 h+='<div class="st-row"><span>'+(A?'الوضع السلس':'Smooth mode')+'<small>'+(A?'يقلل المؤثرات لو موبايلك تقيل.':'Fewer effects if your phone feels slow.')+'</small></span><button class="pchip'+(lt?' on':'')+'" id="st-lite">'+(lt?(A?'شغال':'On'):(A?'مقفول':'Off'))+'</button></div>';
 h+='<div class="st-row"><span>'+(A?'اللغة':'Language')+'</span><button class="pchip" id="st-lang">'+(A?'English':'العربية')+'</button></div>';
 h+='<div class="st-row"><span>'+(A?'سياسة الخصوصية':'Privacy policy')+'</span><button class="pchip" id="st-priv">'+(A?'افتح':'Open')+'</button></div>';
 h+='<div class="st-row st-danger"><span>'+(A?'مسح بياناتك على الجهاز':'Erase data on this device')+'<small>'+(A?'النقاط والإحصائيات والمدرب. الحساب السحابي لا يتأثر.':'Points, stats and coach data. Your cloud account is not affected.')+'</small></span><button class="pchip" id="st-reset">'+(armed?(A?'اضغط تاني للتأكيد':'Tap again to confirm'):(A?'مسح':'Erase'))+'</button></div>';
 h+='<p class="rd-note">ZONE 14 IQ v'+esc(window.__z14v||'')+'</p>';
 b.innerHTML=h;
}
function open(){armed=false;render();Z.show('settings');}
function privacy(){
 var A=ar(),p=$('privacy-box');
 $('pv-title').textContent=A?'الخصوصية':'Privacy';
 var L=A?[
 'ZONE 14 IQ لعبة كورة بتشتغل في المتصفح.',
 'على جهازك: النقاط والمستوى والإحصائيات والإعدادات بتتحفظ محليا في المتصفح بس.',
 'لو عملت حساب سحابي (اختياري): بنحفظ اسم اللاعب، الرمز السري كـ hash مشفر (مش بنشوفه)، تقييمك، ونتائج مبارياتك أونلاين عشان الترتيب والمباريات.',
 'لو بلّغت عن سؤال، بنحفظ نص البلاغ واسم اللاعب عشان نراجع السؤال.',
 'مفيش إيميل ولا رقم تليفون ولا موقع، ومفيش إعلانات أو تتبع.',
 'تقدر تمسح بيانات الجهاز من الإعدادات في أي وقت، وتمسح الحساب السحابي وكل نتائجه وبلاغاتك عن الأسئلة من شاشة حسابك.',
 'الصفحة الكاملة: m7mdac2005-housing.github.io/zone-14-football-iq/privacy.html'
 ]:[
 'ZONE 14 IQ is a football game that runs in your browser.',
 'On your device: points, level, stats and settings are stored locally in the browser only.',
 'If you create a cloud account (optional) we store your player name, your PIN as an encrypted hash (we cannot read it), your rating and your online match results, to power the leaderboard and online matches.',
 'If you report a question, we store the report text and your player name to review it.',
 'No email, phone number or location is collected, and there are no ads or trackers.',
 'You can erase this device\'s data from Settings at any time, and delete your cloud account, all its results and your question reports from your account screen.',
 'Full policy: m7mdac2005-housing.github.io/zone-14-football-iq/privacy.html'
 ];
 p.innerHTML=L.map(function(x){var h='<p style="margin:0 0 10px;line-height:1.7;font-size:14.5px">'+esc(x)+'</p>';if(x.indexOf('privacy.html')>=0){h='<p style="margin:0 0 10px;line-height:1.7;font-size:14.5px"><a href="privacy.html" target="_blank" rel="noopener" style="color:var(--grn)">'+esc(x)+'</a></p>';}return h;}).join('');
 Z.show('privacy');
}
document.addEventListener('click',function(e){
 var t=e.target&&e.target.closest?e.target.closest('#btn-settings,#st-sound,#st-lite,#st-lang,#st-priv,#st-reset,#pv-back'):null;if(!t)return;
 var id=t.id;
 if(id==='btn-settings')open();
 else if(id==='st-sound'){var s=$('btn-sound');if(s)s.click();setTimeout(render,0);}
 else if(id==='st-lite'){window.__z14lite.set(!window.__z14lite.isOn());render();}
 else if(id==='st-lang'){Z.setLang(ar()?'en':'ar');render();}
 else if(id==='st-priv')privacy();
 else if(id==='pv-back'){render();Z.show('settings');}
 else if(id==='st-reset'){
  if(!armed){armed=true;render();return;}
  try{Object.keys(localStorage).filter(function(k){return k.indexOf('z14iq_')===0&&k!=='z14iq_lang'&&k!=='z14iq_acct'&&k!=='z14iq_sound';}).forEach(function(k){localStorage.removeItem(k);});}catch(x){}
  location.reload();
 }
});
})();
