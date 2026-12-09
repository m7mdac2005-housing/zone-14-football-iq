// ZONE 14 IQ - update bar: when a new service worker takes over, offer a refresh
(function(){
'use strict';
if(!('serviceWorker' in navigator))return;
var had=!!navigator.serviceWorker.controller,shown=false;
function ar(){var Z=window.__z14;return Z&&Z.getLang&&Z.getLang()==='ar';}
function show(){
 if(shown)return;shown=true;
 var d=document.createElement('div');d.id='upd-bar';d.setAttribute('role','status');
 d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:14px;z-index:9999;max-width:92vw;display:flex;gap:10px;align-items:center;padding:10px 14px;border-radius:14px;background:#0f2a1f;border:1px solid #2ee59d;color:#fff;font:600 14px system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.5)';
 var t=document.createElement('span');t.textContent=ar()?'في نسخة جديدة من اللعبة':'A new version is ready';
 var b=document.createElement('button');b.textContent=ar()?'تحديث':'Refresh';
 b.style.cssText='border:0;border-radius:10px;padding:8px 14px;background:#2ee59d;color:#052013;font:700 14px system-ui,sans-serif;cursor:pointer';
 b.onclick=function(){location.reload();};
 var x=document.createElement('button');x.textContent='\u00d7';x.setAttribute('aria-label','close');
 x.style.cssText='border:0;background:none;color:#9fb8ac;font-size:20px;cursor:pointer;padding:0 4px';
 x.onclick=function(){d.remove();};
 d.appendChild(t);d.appendChild(b);d.appendChild(x);document.body.appendChild(d);
}
navigator.serviceWorker.addEventListener('controllerchange',function(){if(had)show();});
})();
