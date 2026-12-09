// ZONE 14 IQ - Friends League: private leagues (join code), ranked by weekly or monthly XP
(function(){
'use strict';
var Z=window.__z14,S=window.__z14s;if(!Z)return;
function $(id){return document.getElementById(id);}
function ar(){return Z.getLang()==='ar';}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function acct(){var s=window.__z14s;return s&&s.acct?s.acct():null;}
function rpc(n,a){var s=window.__z14s;if(!s||!s.rpc)return Promise.resolve({error:'offline'});return Promise.resolve(s.rpc(n,a)).catch(function(e){return {error:e};});}
var cur=null,period='week';
var ERR={no_league:['مفيش دوري بالكود ده','No league with that code'],too_many:['أقصى حد 5 دوريات','Maximum 5 leagues'],full:['الدوري ده اكتمل (30 لاعب)','This league is full (30 players)'],bad_name:['الاسم من حرفين لـ 24 حرف','Name must be 2 to 24 characters'],not_member:['انت مش عضو في الدوري ده','You are not a member of this league']};
function errMsg(e){var m=(e&&e.message)||String(e||'');for(var k in ERR)if(m.indexOf(k)>=0)return ERR[k][ar()?0:1];return ar()?'حصلت مشكلة، جرب تاني':'Something went wrong, try again';}
function box(){return $('league-box');}
function T(a,b){return ar()?a:b;}
function needLogin(){
 box().innerHTML='<div class="co-msg"><p>'+esc(T('الدوريات محتاجة حساب سحابي (اسم + PIN). سجّل من الملف الشخصي.','Leagues need a cloud account (name + PIN). Create one from your profile.'))+'</p></div>';
}
async function list(){
 var a=acct();if(!a){needLogin();return;}
 cur=null;
 box().innerHTML='<p class="rd-note">...</p>';
 var r=await rpc('league_my',{p_player:a.id});
 var rows=(r&&r.data)||[];
 var h='<h3 class="co-h">'+T('دورياتي','My leagues')+'</h3>';
 if(!rows.length)h+='<p class="rd-note">'+T('لسه مش في أي دوري. اعمل دوري وابعت الكود لأصحابك.','You are not in a league yet. Create one and send the code to friends.')+'</p>';
 rows.forEach(function(l){h+='<button type="button" class="st-row lg-open" data-c="'+esc(l.code)+'"><span>'+esc(l.name)+'<small>'+esc(l.code)+' · '+l.members+' '+T('لاعب','players')+'</small></span><b>›</b></button>';});
 h+='<h3 class="co-h">'+T('اعمل دوري','Create a league')+'</h3><input id="lg-name" class="lg-in" maxlength="24" placeholder="'+T('اسم الدوري','League name')+'"><button class="btn btn-primary" id="lg-create" style="width:100%;margin-top:8px">'+T('إنشاء','Create')+'</button>';
 h+='<h3 class="co-h">'+T('ادخل دوري','Join a league')+'</h3><input id="lg-code" class="lg-in" dir="ltr" maxlength="6" placeholder="CODE" style="text-transform:uppercase;letter-spacing:4px;text-align:center"><button class="btn btn-ghost2" id="lg-join" style="width:100%;margin-top:8px">'+T('دخول','Join')+'</button>';
 box().innerHTML=h;
}
async function board(code){
 var a=acct();if(!a)return;cur=code;
 var r=await rpc('league_board',{p_player:a.id,p_code:code,p_period:period});
 if(r.error||!r.data){Z.toast(errMsg(r.error));list();return;}
 var d=r.data,h='<div class="co-msg"><b>'+esc(d.name)+'</b><p dir="ltr" style="letter-spacing:3px;font-weight:800">'+esc(d.code)+'</p><p class="rd-note">'+T('ابعت الكود لأصحابك عشان يدخلوا','Send this code to friends so they can join')+'</p></div>';
 h+='<div class="pchips" style="margin-bottom:12px"><button type="button" class="pchip'+(period==='week'?' on':'')+'" data-p="week">'+T('الأسبوع ده','This week')+'</button><button type="button" class="pchip'+(period==='month'?' on':'')+'" data-p="month">'+T('الشهر ده','This month')+'</button></div>';
 var me=a.username;
 (d.rows||[]).forEach(function(x,i){h+='<div class="st-row'+(x.username===me?' lg-me':'')+'"><span>'+(i+1)+'. '+esc(x.username)+'</span><b>'+x.xp+' XP</b></div>';});
 h+='<button class="btn btn-ghost2" id="lg-leave" style="width:100%;margin-top:10px">'+T('اخرج من الدوري','Leave league')+'</button>';
 box().innerHTML=h;
}
function open(){var t=document.querySelector('#scr-league h2');if(t)t.textContent=T('دوري الأصحاب','Friends League');list();Z.show('league');}
document.addEventListener('click',async function(e){
 var t=e.target&&e.target.closest?e.target.closest('#btn-league,.lg-open,#lg-create,#lg-join,[data-p],#lg-leave'):null;if(!t)return;
 var a=acct();
 if(t.id==='btn-league')open();
 else if(t.classList.contains('lg-open'))board(t.getAttribute('data-c'));
 else if(t.hasAttribute('data-p')&&cur){period=t.getAttribute('data-p');board(cur);}
 else if(t.id==='lg-create'&&a){if(t.disabled)return;t.disabled=true;t.textContent='...';var n=($('lg-name').value||'').trim();var r=await rpc('league_create',{p_player:a.id,p_name:n});if(r.error||!r.data){Z.toast(errMsg(r.error));t.disabled=false;t.textContent=T('إنشاء','Create');return;}board(r.data);}
 else if(t.id==='lg-join'&&a){var c=($('lg-code').value||'').trim().toUpperCase();if(c.length<4||t.disabled)return;t.disabled=true;t.textContent='...';var r2=await rpc('league_join',{p_player:a.id,p_code:c});if(r2.error||!r2.data){Z.toast(errMsg(r2.error));t.disabled=false;t.textContent=T('دخول','Join');return;}board(r2.data.code);}
 else if(t.id==='lg-leave'&&a&&cur){await rpc('league_leave',{p_player:a.id,p_code:cur});list();}
});
var b=$('btn-league');
if(b){var tt=$('lg-card-t'),ss=$('lg-card-s');function lab(){if(tt)tt.textContent=T('دوري الأصحاب','Friends League');if(ss)ss.textContent=T('دوري خاص بكود، ترتيب أسبوعي وشهري','Private league by code, weekly and monthly ranking');}
 lab();var lb=$('btn-lang');if(lb)lb.addEventListener('click',function(){setTimeout(lab,0);});}
})();
