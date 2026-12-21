// ZONE 14 IQ - Supabase: cloud accounts, server-side scoring, global leaderboard, question reports
(function(){
'use strict';
const SB_URL='https://xgzqsbzknqmgwilpvipa.supabase.co';
const SB_KEY='sb_publishable_SDZmS3qbnI4CBUW3Y_xrBw_Cw-WRypd';
let sb=null,acct=null;
let sbLoading=null;
function initSb(){if(sb)return;try{if(window.supabase)sb=window.supabase.createClient(SB_URL,SB_KEY);}catch(e){sb=null;}}
function ensureSb(){
 if(sb)return Promise.resolve(sb);
 if(sbLoading)return sbLoading;
 sbLoading=new Promise(function(res){
  if(window.supabase){initSb();res(sb);return;}
  var s=document.createElement('script');
  s.src='vendor-supabase.js?v='+(window.__z14v||'1');
  s.async=true;
  s.onload=function(){initSb();res(sb);};
  s.onerror=function(){sbLoading=null;res(null);};
  document.head.appendChild(s);
 });
 return sbLoading;
}
let device=null;
try{device=localStorage.getItem('z14iq_dev');}catch(e){}
if(!device){try{device='d'+Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('z14iq_dev',device);}catch(e){device='d0';}}
const TOKEN_SAME={challenge_create:1,challenge_new:1,challenge_submit:1};
const TOKEN_FNS={submit_quiz:1,submit_daily:1,seen_sync:1,get_missions:1,claim_mission:1,daily_status:1,create_duel:1,create_duel_ex:1,create_bot_duel:1,join_duel:1,duel_state:1,duel_answer:1,party_create:1,party_join:1,party_state:1,party_answer:1,party_start:1,league_create:1,league_join:1,league_board:1,league_my:1,league_leave:1};
function badNameMsg(){var Z=window.__z14;return Z&&Z.isAr&&Z.isAr()?'الاسم ده مش مسموح. جرّب اسم تاني من غير ألفاظ ولا أرقام تليفون ولا لينكات':'That name is not allowed. Pick another one without bad words, phone numbers or links';}
function weakPinMsg(){var Z=window.__z14;return Z&&Z.isAr&&Z.isAr()?'الرقم السري ضعيف. استخدم 4 أرقام مش متكررة ومش متسلسلة':'Weak PIN. Use 4 digits, not repeated and not in sequence';}
function needLoginMsg(){var Z=window.__z14;return Z&&Z.isAr&&Z.isAr()?'الجلسة انتهت. سجّل دخول تاني بنفس الاسم والـPIN':'Session ended. Sign in again with your name and PIN';}
function needLogin(){if(acct&&acct.token){acct.token=null;saveAcct();}renderAcct();}
function staleClient(r){
 if(!r||!r.error)return false;
 const c=String(r.error.code||''),m=String(r.error.message||'');
 return c==='PGRST202'||/does not exist|Could not find the function|schema cache/i.test(m);
}
function reloadMsg(){var Z=window.__z14;return Z&&Z.isAr&&Z.isAr()?'في تحديث للعبة. اقفل الصفحة وافتحها تاني':'There is an update. Close and reopen the page';}
function authFail(r){
 if(r&&r.error&&/auth/.test(String(r.error.message||r.error))){needLogin();toast2(needLoginMsg());}
 return r;
}
async function rpcCall(n,x){
 if(!sb)await ensureSb();
 if(!sb)return {error:{message:'offline'}};
 const a=Object.assign({},x||{});
 if(TOKEN_FNS[n]){
  if(a.p_player!==undefined)delete a.p_player;
  const t=acct&&acct.token;
  if(!t){needLogin();return {error:{message:'auth'}};}
  a.p_token=t;
  try{const r=await sb.rpc(n+'_v2',a);if(staleClient(r))toast2(reloadMsg());return authFail(r);}catch(e){return {error:e};}
 }
 if(TOKEN_SAME[n]){
  if(a.p_player!==undefined)delete a.p_player;
  const t2=acct&&acct.token;
  if(!t2){needLogin();return {error:{message:'auth'}};}
  a.p_token=t2;
  try{const r2=await sb.rpc(n,a);return authFail(r2);}catch(e){return {error:e};}
 }
 try{const r=await sb.rpc(n,a);if(staleClient(r))toast2(reloadMsg());return r;}catch(e){return {error:e};}
}
try{if(window.supabase)sb=window.supabase.createClient(SB_URL,SB_KEY);}catch(e){sb=null;}
try{acct=JSON.parse(localStorage.getItem('z14iq_acct')||'null');}catch(e){acct=null;}
function Z(){return window.__z14;}
function tt(k){return (Z()&&Z().t)?Z().t(k):k;}
function toast2(m){if(Z()&&Z().toast)Z().toast(m);}
function esc(s){return window.__z14.esc(s);}
function saveAcct(){if(acct)localStorage.setItem('z14iq_acct',JSON.stringify(acct));else localStorage.removeItem('z14iq_acct');}

async function signup(u,pin){
 if(!sb)await ensureSb();
 if(!sb)return{err:'offline'};
 u=(u||'').trim();
 if(/@|:\/\/|www\./i.test(u)||(u.replace(/[^0-9]/g,'').length>=7))return{err:'bad_name'};
 const r=await sb.rpc('signup_v2',{p_username:u,p_pin:String(pin||''),p_device:device});
 if(r.error){const m=String(r.error.message||'');return{err:/bad_name/.test(m)?'bad_name':/username_taken/.test(m)?'taken':/weak_pin/.test(m)?'weak':'err'};}
 const d=r.data||null,row=(d&&d.row)||null;
 if(!row||!d.token)return{err:'err'};
 acct=row;acct.token=d.token;saveAcct();renderAcct();
 toast2((tt('hello')||'')+' '+row.username);
 return{ok:1,row:row};
}
async function login(u,pin){
 if(!sb)await ensureSb();
 if(!sb)return{err:'offline'};
 const r=await sb.rpc('login_v2',{p_username:(u||'').trim(),p_pin:String(pin||''),p_device:device});
 if(r.error)return{err:/too_many_attempts/.test(r.error.message)?'locked':'err'};
 const d=r.data||null,row=(d&&d.row)||null;
 if(!row||!d.token)return{err:'wrong'};
 acct=row;acct.token=d.token;saveAcct();renderAcct();
 toast2((tt('hello')||'')+' '+row.username+'');
 return{ok:1,row:row};
}
function logout(){acct=null;saveAcct();renderAcct();}

function closeDeleteDialog(){
 const w=document.getElementById('del-dlg');if(!w)return;
 w.classList.add('hidden');
 const pin=document.getElementById('del-pin');if(pin)pin.value='';
 const e=document.getElementById('del-err');if(e)e.classList.add('hidden');
 const g=document.getElementById('del-go');if(g){g.disabled=true;g.textContent=tt('del_go');}
}
function openDeleteDialog(){
 const w=document.getElementById('del-dlg');if(!w)return;
 document.getElementById('del-title').textContent=tt('del_title');
 document.getElementById('del-warn').textContent=tt('del_warn');
 const pin=document.getElementById('del-pin');
 pin.placeholder=tt('del_pin');pin.value='';
 document.getElementById('del-cancel').textContent=tt('del_cancel');
 document.getElementById('del-go').textContent=tt('del_go');
 document.getElementById('del-go').disabled=true;
 document.getElementById('del-err').classList.add('hidden');
 w.classList.remove('hidden');
 setTimeout(function(){try{pin.focus();}catch(e){}},80);
}
async function confirmDelete(){
 const pin=document.getElementById('del-pin');
 const err=document.getElementById('del-err');
 const go=document.getElementById('del-go');
 const v=(pin&&pin.value||'').trim();
 if(v.length<4){if(err){err.textContent=tt('del_pin');err.classList.remove('hidden');}return;}
 go.disabled=true;go.textContent=tt('del_go')+'...';
 const r=await deleteAccount(v);
 if(!r.ok){
  go.disabled=false;go.textContent=tt('del_go');
  if(err){err.textContent=r.err==='bad_pin'?tt('del_err_pin'):tt('del_err');err.classList.remove('hidden');}
  return;
 }
 closeDeleteDialog();
 logout();
 try{Object.keys(localStorage).filter(function(k){return k.indexOf('z14iq_')===0;}).forEach(function(k){localStorage.removeItem(k);});}catch(e){}
 toast2(tt('del_done'));
 setTimeout(function(){location.reload();},900);
}

async function deleteAccount(pin){
 if(!sb)await ensureSb();
 if(!sb||!acct||!acct.token)return{err:'auth'};
 const r=await sb.rpc('delete_account_v2',{p_token:acct.token,p_pin:String(pin||'')});
 if(r.error){const m=String(r.error.message||'');return{err:/bad_pin/.test(m)?'bad_pin':/auth/.test(m)?'auth':'err'};}
 return{ok:1};
}

async function syncResult(mode,ans){
 if(!sb)await ensureSb();
 if(!sb||!acct||!ans)return;
 const keys=Object.keys(ans);if(!keys.length)return;
 try{
  const r=await rpcCall('submit_quiz',{p_mode:mode,p_answers:ans});
  if(!r.error&&typeof r.data==='number'&&r.data>0){
   acct.xp=(acct.xp||0)+r.data;acct.level=1+Math.floor(acct.xp/100);saveAcct();
   toast2('+'+r.data+' XP · '+tt('xp_synced'));
   try{const q=await sb.from('players').select('rating').eq('id',acct.id).single();if(q.data){acct.rating=q.data.rating;saveAcct();}}catch(e){}
  }
 }catch(e){}
}
async function leaderboard(){
 if(!sb)await ensureSb();
 if(!sb)return null;
 const r=await sb.from('players').select('username,xp,level,wins,rating').gt('total_answers',0).order('rating',{ascending:false}).limit(50);
 if(r.error)return null;
 return {rows:r.data,me:acct?acct.username:null};
}
async function report(qid){
 if(!sb)await ensureSb();
 if(!sb){toast2('offline');return;}
 if(!qid)return;
 const reason=window.prompt(tt('report_ask'));
 if(reason===null)return;
 try{
  const rr=await sb.from('question_reports').insert({question_id:qid,reason:String(reason||'').slice(0,500),reporter:acct?acct.username:'guest'});
  if(rr&&rr.error){toast2(tt('error'));return;}
  toast2(tt('report_sent'));
 }catch(e){toast2('error');}
}

/* ---------- account UI (profile screen) ---------- */
function renderAcct(){
 const out=document.getElementById('acct-out'),inn=document.getElementById('acct-in');
 if(!out||!inn)return;
 const u=document.getElementById('acct-user'),p=document.getElementById('acct-pin');
 if(u)u.placeholder=tt('acct_user');
 if(p)p.placeholder=tt('acct_pin');
 const lt=document.getElementById('acct-title');if(lt)lt.textContent=tt('acct_title');
 const lb=document.getElementById('acct-login');if(lb)lb.textContent=tt('acct_login');
 const sb2=document.getElementById('acct-signup');if(sb2)sb2.textContent=tt('acct_signup');
 const hb=document.getElementById('acct-hint');if(hb)hb.textContent=tt('acct_hint');
 const lo=document.getElementById('acct-logout');if(lo)lo.textContent=tt('acct_logout');
 const dl=document.getElementById('acct-delete');if(dl)dl.textContent=tt('acct_delete');
 if(acct&&!acct.token){
  out.classList.remove('hidden');inn.classList.add('hidden');
  const uu=document.getElementById('acct-user');if(uu&&!uu.value)uu.value=acct.username||'';
  const hb2=document.getElementById('acct-hint');
  if(hb2)hb2.textContent=(window.__z14&&window.__z14.isAr&&window.__z14.isAr())?'سجّل دخول تاني بنفس الاسم والـPIN عشان الجلسة القديمة انتهت':'Sign in again with the same name and PIN: the old session ended';
 }else if(acct){
  out.classList.add('hidden');inn.classList.remove('hidden');
  const nm=document.getElementById('acct-name');if(nm)nm.textContent=acct.username;
  const st=document.getElementById('acct-stats');
  if(st)st.textContent='Lv '+acct.level+' · '+acct.xp+' XP · '+(acct.rating||1000)+' IQ';
 }else{
  out.classList.remove('hidden');inn.classList.add('hidden');
 }
}
function wire(){
 const lb=document.getElementById('acct-login');
 if(lb)lb.onclick=async function(){
  const u=document.getElementById('acct-user').value,p=document.getElementById('acct-pin').value;
  lb.disabled=true;const r=await login(u,p);lb.disabled=false;
  if(!r.ok)toast2(tt(r.err==='wrong'?'acct_err_wrong':r.err==='locked'?'acct_err_locked':'acct_err'));
 };
 const sgn=document.getElementById('acct-signup');
 if(sgn)sgn.onclick=async function(){
  const u=document.getElementById('acct-user').value,p=document.getElementById('acct-pin').value;
  sgn.disabled=true;const r=await signup(u,p);sgn.disabled=false;
  if(!r.ok)toast2(r.err==='weak'?weakPinMsg():r.err==='bad_name'?badNameMsg():tt(r.err==='taken'?'acct_err_taken':'acct_err'));
 };
 const lo=document.getElementById('acct-logout');if(lo)lo.onclick=logout;
 const dl=document.getElementById('acct-delete');
 if(dl)dl.onclick=openDeleteDialog;
 const dc=document.getElementById('del-cancel');if(dc)dc.onclick=closeDeleteDialog;
 const dg=document.getElementById('del-go');if(dg)dg.onclick=confirmDelete;
 const dp=document.getElementById('del-pin');
 if(dp)dp.oninput=function(){const g=document.getElementById('del-go');if(g)g.disabled=(dp.value||'').trim().length<4;};
 const dw=document.getElementById('del-dlg');
 if(dw)dw.onclick=function(e){if(e.target===dw)closeDeleteDialog();};
 document.addEventListener('click',function(e){
  if(e.target&&e.target.closest&&(e.target.closest('#q-flag')||e.target.closest('#t-flag'))){
   report(window.__z14cur||'');
  }
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){wire();renderAcct();});
else{wire();renderAcct();}
window.__z14s={rpc:function(n,x){return rpcCall(n,x);},login:login,signup:signup,logout:logout,deleteAccount:deleteAccount,syncResult:syncResult,leaderboard:leaderboard,report:report,acct:function(){return acct;},online:function(){return !!sb;}};
})();
