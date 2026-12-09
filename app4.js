// ZONE 14 IQ - Supabase: cloud accounts, server-side scoring, global leaderboard, question reports
(function(){
'use strict';
const SB_URL='https://xgzqsbzknqmgwilpvipa.supabase.co';
const SB_KEY='sb_publishable_SDZmS3qbnI4CBUW3Y_xrBw_Cw-WRypd';
let sb=null,acct=null;
try{if(window.supabase)sb=window.supabase.createClient(SB_URL,SB_KEY);}catch(e){sb=null;}
try{acct=JSON.parse(localStorage.getItem('z14iq_acct')||'null');}catch(e){acct=null;}
function Z(){return window.__z14;}
function tt(k){return (Z()&&Z().t)?Z().t(k):k;}
function toast2(m){if(Z()&&Z().toast)Z().toast(m);}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function saveAcct(){if(acct)localStorage.setItem('z14iq_acct',JSON.stringify(acct));else localStorage.removeItem('z14iq_acct');}

async function signup(u,pin){
 if(!sb)return{err:'offline'};
 u=(u||'').trim();
 const r=await sb.rpc('signup',{p_username:u,p_pin:String(pin||'')});
 if(r.error)return{err:/username_taken/.test(r.error.message)?'taken':'err'};
 return login(u,pin);
}
async function login(u,pin){
 if(!sb)return{err:'offline'};
 const r=await sb.rpc('login',{p_username:(u||'').trim(),p_pin:String(pin||'')});
 if(r.error)return{err:/too_many_attempts/.test(r.error.message)?'locked':'err'};
 const row=(r.data&&r.data[0])||null;
 if(!row)return{err:'wrong'};
 acct=row;saveAcct();renderAcct();
 toast2((tt('hello')||'')+' '+row.username+'');
 return{ok:1,row:row};
}
function logout(){acct=null;saveAcct();renderAcct();}

async function syncResult(mode,ans){
 if(!sb||!acct||!ans)return;
 const keys=Object.keys(ans);if(!keys.length)return;
 try{
  const r=await sb.rpc('submit_quiz',{p_player:acct.id,p_mode:mode,p_answers:ans});
  if(!r.error&&typeof r.data==='number'&&r.data>0){
   acct.xp=(acct.xp||0)+r.data;acct.level=1+Math.floor(acct.xp/100);saveAcct();
   toast2('+'+r.data+' XP · '+tt('xp_synced'));
   try{const q=await sb.from('players').select('rating').eq('id',acct.id).single();if(q.data){acct.rating=q.data.rating;saveAcct();}}catch(e){}
  }
 }catch(e){}
}
async function leaderboard(){
 if(!sb)return null;
 const r=await sb.from('players').select('username,xp,level,wins,rating').gt('total_answers',0).order('rating',{ascending:false}).limit(50);
 if(r.error)return null;
 return {rows:r.data,me:acct?acct.username:null};
}
async function report(qid){
 if(!sb){toast2('offline');return;}
 if(!qid)return;
 const reason=window.prompt(tt('report_ask'));
 if(reason===null)return;
 try{
  await sb.from('question_reports').insert({question_id:qid,reason:String(reason||'').slice(0,500),reporter:acct?acct.username:'guest'});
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
 if(acct){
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
  if(!r.ok)toast2(tt(r.err==='taken'?'acct_err_taken':'acct_err'));
 };
 const lo=document.getElementById('acct-logout');if(lo)lo.onclick=logout;
 document.addEventListener('click',function(e){
  if(e.target&&e.target.closest&&(e.target.closest('#q-flag')||e.target.closest('#t-flag'))){
   report(window.__z14cur||'');
  }
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){wire();renderAcct();});
else{wire();renderAcct();}
window.__z14s={rpc:function(n,x){return sb.rpc(n,x);},login:login,signup:signup,logout:logout,syncResult:syncResult,leaderboard:leaderboard,report:report,acct:function(){return acct;},online:function(){return !!sb;}};
})();
