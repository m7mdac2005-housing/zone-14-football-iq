// ZONE 14 IQ - smooth mode: fewer effects on slow phones (auto) or when the player turns it on in Settings
(function(){
'use strict';
var K='z14iq_lite',root=document.documentElement;
function pref(){try{return localStorage.getItem(K);}catch(e){return null;}}
function apply(on){root.classList.toggle('lite',!!on);}
function isOn(){return root.classList.contains('lite');}
function set(v){try{if(v===null)localStorage.removeItem(K);else localStorage.setItem(K,v?'on':'off');}catch(e){}apply(v===null?autoGuess():v);}
function autoGuess(){var m=navigator.deviceMemory,c=navigator.hardwareConcurrency;return (m&&m<=4)||(c&&c<=4)||false;}
var p=pref();
apply(p==='on'?true:p==='off'?false:autoGuess());
// frame check once after load: if the phone is clearly struggling, turn smooth mode on (only when the player has not chosen)
if(p===null&&!isOn()){
 window.addEventListener('load',function(){setTimeout(function(){
  var n=0,t0=0,last=0,slow=0;
  function f(t){if(!t0){t0=t;last=t;}n++;if(t-last>34)slow++;last=t;if(n<60&&!document.hidden)requestAnimationFrame(f);else if(n>=30&&slow/n>0.25&&pref()===null)apply(true);}
  requestAnimationFrame(f);
 },2500);});
}
window.__z14lite={isOn:isOn,set:set,pref:pref};
})();
