// ZONE 14 FOOTBALL IQ - game feel: GOAL celebration, combo streak, red-card flash, crowd sound
(function(){
'use strict';
let combo=0,best=0,ac=null;
function soundOn(){try{return localStorage.getItem('z14iq_sound')!=='off';}catch(e){return true;}}
function ctx(){try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac;}catch(e){return null;}}
function note(f,d,t,v,when){const c=ctx();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=t||'sine';o.frequency.value=f;const s=c.currentTime+(when||0);
 g.gain.setValueAtTime(0.0001,s);g.gain.exponentialRampToValueAtTime(v||.12,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+d+.05);}
function crowd(dur,vol){const c=ctx();if(!c)return;const n=c.sampleRate*dur,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<n;i++){d[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);}
 const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=.6;const g=c.createGain();g.gain.value=vol;
 s.connect(f);f.connect(g);g.connect(c.destination);s.start();}
function layer(){let l=document.getElementById('fx-layer');if(!l){l=document.createElement('div');l.id='fx-layer';document.body.appendChild(l);}return l;}
function comboChip(){let c=document.getElementById('fx-combo');if(!c){c=document.createElement('div');c.id='fx-combo';document.body.appendChild(c);}return c;}
const FLAME='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2c.9 2.6-1.9 4-1.9 6.6a4.7 4.7 0 0 0 9.4.2c.1-2-1-3.6-2.1-4.6-.4 1.4-1.3 2-2.3 2.1.6-1.9-.9-3.7-3.1-4.3z"/></svg>';
const BALL='<svg class="g-ball" viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#fff" stroke="#0b1220" stroke-width="2.4"/><path d="M24 14l8 5.8-3 9.4h-10l-3-9.4z" fill="#0b1220"/><path d="M24 14V6M32 19.8l7-3M29 29.2l5 6.6M19 29.2l-5 6.6M16 19.8l-7-3" stroke="#0b1220" stroke-width="2.2" stroke-linecap="round"/></svg>';
function lang(){return (window.__z14&&window.__z14.getLang&&window.__z14.getLang())||'ar';}
function sparks(l,n){for(let i=0;i<n;i++){const s=document.createElement('i');s.className='fx-spark';const a=Math.random()*Math.PI*2,r=90+Math.random()*120;
 s.style.left='50%';s.style.top='30%';s.style.setProperty('--dx',Math.cos(a)*r+'px');s.style.setProperty('--dy',Math.sin(a)*r+'px');s.style.background=['#ffd166','#3ee6a8','#fff','#ff6a00'][i%4];l.appendChild(s);setTimeout(function(){s.remove();},950);}}
function goal(){
 const l=layer(),ar=lang()==='ar';
 const fl=document.createElement('div');fl.className='fx-flash gold';l.appendChild(fl);
 const g=document.createElement('div');g.className='fx-goal';
 const sub=combo>=5?(ar?'أداء أسطوري':'Unstoppable'):combo>=3?(ar?'ماتش مولّع':'On fire'):combo===2?(ar?'كمّل':'Keep going'):'';
 g.innerHTML=BALL+'<div class="g-txt">'+(ar?'جووول':'GOAL')+'</div>'+(combo>=2?'<div class="g-combo">'+FLAME+'x'+combo+'</div>':'')+(sub?'<div class="g-sub">'+sub+'</div>':'');
 l.appendChild(g);sparks(l,combo>=3?26:14);
 setTimeout(function(){fl.remove();g.remove();},1050);
 if(soundOn()){const base=523*Math.pow(1.06,Math.min(combo,8));note(base,.14,'triangle',.13);note(base*1.26,.14,'triangle',.13,.09);note(base*1.5,.3,'triangle',.14,.18);crowd(.9,combo>=3?.22:.14);}
}
function redCard(){
 const l=layer();const fl=document.createElement('div');fl.className='fx-flash red';l.appendChild(fl);
 const c=document.createElement('div');c.className='fx-card';l.appendChild(c);
 setTimeout(function(){fl.remove();c.remove();},800);
 const a=document.querySelector('.screen.active .pad');if(a){a.classList.remove('fx-shake');void a.offsetWidth;a.classList.add('fx-shake');}
 if(soundOn()){note(180,.25,'sawtooth',.09);note(120,.35,'sawtooth',.09,.12);}
}
function chip(){const c=comboChip();if(combo>=2){c.innerHTML=FLAME+'x'+combo;c.classList.remove('on');void c.offsetWidth;c.classList.add('on');}else c.classList.remove('on');}
function result(ok){
 if(ok){combo++;if(combo>best)best=combo;goal();}else{combo=0;redCard();}
 chip();
}
function reset(){combo=0;chip();}
// hide combo chip when leaving play screens
setInterval(function(){const a=document.querySelector('.screen.active');const id=a?a.id:'';if(!/scr-(quiz|tactical|duel-play|versus-play)$/.test(id)){const c=document.getElementById('fx-combo');if(c)c.classList.remove('on');if(combo&&!/scr-result$/.test(id))combo=0;}},800);
window.__z14fx={result:result,reset:reset,best:function(){return best;},combo:function(){return combo;}};
})();
