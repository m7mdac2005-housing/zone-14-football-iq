// ZONE 14 IQ - tactical mode (uses window.__z14 from app.js)
(function(){
'use strict';
const Z=window.__z14;

/* ---------- pitch drawing ---------- */
function drawPitch(svg,sc){
 svg.innerHTML='';
 const NS='http://www.w3.org/2000/svg';
 function el(tag,attrs){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);svg.appendChild(e);return e;}
 // defs: grass gradient + glow filter
 const defs=el('defs',{});
 defs.innerHTML='<linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e7a3e"/><stop offset="1" stop-color="#0a5c2e"/></linearGradient>'
  +'<marker id="ah" markerWidth="4" markerHeight="4" refX="3" refY="1.5" orient="auto"><path d="M0,0 L3,1.5 L0,3 z" fill="#ffd166"/></marker>'
  +'<filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.1" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
 el('rect',{x:0,y:0,width:105,height:68,fill:'url(#grass)'});
 for(let i=1;i<10;i++)el('rect',{x:i*10.5-5.25,y:0,width:5.25,height:68,fill:i%2?'#ffffff':'#000000',opacity:i%2?.045:.05});
 // ZONE 14 highlight (central lane just outside the box, attacking right)
 if(sc.zone14!==false){el('rect',{x:71,y:24.84,width:16.5,height:18.32,fill:'#ffd166',opacity:.13});el('rect',{x:71,y:24.84,width:16.5,height:18.32,fill:'none',stroke:'#ffd166','stroke-width':.5,'stroke-dasharray':'1.6 1.4',opacity:.55});
 const zt=el('text',{x:79.2,y:55.5,'text-anchor':'middle','font-size':3.4,fill:'#ffd166',opacity:.8,'font-family':'Rajdhani, sans-serif','font-weight':'700'});zt.textContent='ZONE 14';}
 el('rect',{x:1,y:1,width:103,height:66,fill:'none',stroke:'#ffffff','stroke-width':.6,opacity:.85});
 el('line',{x1:52.5,y1:1,x2:52.5,y2:67,stroke:'#fff','stroke-width':.6,opacity:.85});
 el('circle',{cx:52.5,cy:34,r:9.15,fill:'none',stroke:'#fff','stroke-width':.6,opacity:.85});
 el('circle',{cx:52.5,cy:34,r:.5,fill:'#fff',opacity:.85});
 el('rect',{x:1,y:13.84,width:16.5,height:40.32,fill:'none',stroke:'#fff','stroke-width':.6,opacity:.85});
 el('rect',{x:87.5,y:13.84,width:16.5,height:40.32,fill:'none',stroke:'#fff','stroke-width':.6,opacity:.85});
 el('rect',{x:1,y:24.84,width:5.5,height:18.32,fill:'none',stroke:'#fff','stroke-width':.6,opacity:.85});
 el('rect',{x:98.5,y:24.84,width:5.5,height:18.32,fill:'none',stroke:'#fff','stroke-width':.6,opacity:.85});
 el('circle',{cx:12,y:34,r:.45,fill:'#fff',opacity:.85});el('circle',{cx:93,y:34,r:.45,fill:'#fff',opacity:.85});
 function arc(cx,cy,r,large){el('path',{d:'M '+cx+' '+(cy-r)+' A '+r+' '+r+' 0 0 '+(large?1:0)+' '+cx+' '+(cy+r),fill:'none',stroke:'#fff','stroke-width':.6,opacity:.85});}
 arc(12,34,9.15,1);arc(93,34,9.15,0);
 function player(p,color,num,shadow){
  const g=el('g',{filter:'url(#glow)'});
  el('circle',{cx:p[0],cy:p[1]+.35,r:1.95,fill:'#000',opacity:.35});
  const c=el('circle',{cx:p[0],cy:p[1],r:1.9,fill:color,stroke:'#fff','stroke-width':.5});
  g.appendChild(c);
  if(num!==undefined){const t=document.createElementNS(NS,'text');t.setAttribute('x',p[0]);t.setAttribute('y',p[1]+1.05);t.setAttribute('text-anchor','middle');t.setAttribute('font-size','2.5');t.setAttribute('fill','#fff');t.setAttribute('font-weight','700');t.setAttribute('font-family','Rajdhani, sans-serif');t.textContent=num;g.appendChild(t);}
  return g;
 }
 (sc.blue||[]).forEach((p,i)=>player(p,'#3a86ff',sc.bnums?sc.bnums[i]:undefined));
 (sc.red||[]).forEach((p,i)=>player(p,'#e63946',sc.rnums?sc.rnums[i]:undefined));
 if(sc.arrow){
  const a=sc.arrow;
  const line=el('line',{x1:a[0],y1:a[1],x2:a[2],y2:a[3],stroke:'#ffd166','stroke-width':1.5,'stroke-linecap':'round','stroke-dasharray':'3 2.2',opacity:0,'marker-end':'url(#ah)',filter:'url(#glow)'});
  line.style.transition='opacity .5s';
  requestAnimationFrame(()=>{line.style.opacity=1;
   const anim=document.createElementNS(NS,'animate');anim.setAttribute('attributeName','stroke-dashoffset');anim.setAttribute('from','10');anim.setAttribute('to','0');anim.setAttribute('dur','.6s');anim.setAttribute('repeatCount','indefinite');line.appendChild(anim);
  });
  const mh=el('circle',{cx:a[0],cy:a[1],r:2.6,fill:'none',stroke:'#ffd166','stroke-width':.7,opacity:.7});
  mh.style.transition='opacity .5s';requestAnimationFrame(()=>{mh.style.opacity=.7;});
 }
 if(sc.focus){
  const fr=el('circle',{cx:sc.focus[0],cy:sc.focus[1],r:3.2,fill:'none',stroke:'#ffd166','stroke-width':.6,opacity:.9});
  const fa=document.createElementNS(NS,'animate');fa.setAttribute('attributeName','r');fa.setAttribute('from','2.6');fa.setAttribute('to','4.4');fa.setAttribute('dur','1s');fa.setAttribute('repeatCount','indefinite');fr.appendChild(fa);
  const fa2=document.createElementNS(NS,'animate');fa2.setAttribute('attributeName','opacity');fa2.setAttribute('from','.9');fa2.setAttribute('to','.2');fa2.setAttribute('dur','1s');fa2.setAttribute('repeatCount','indefinite');fr.appendChild(fa2);
 }
 if(sc.ball){
  const b=el('circle',{cx:sc.ball[0],cy:sc.ball[1],r:1.15,fill:'#fff',stroke:'#222','stroke-width':.35});
  const halo=el('circle',{cx:sc.ball[0],cy:sc.ball[1],r:1.15,fill:'none',stroke:'#fff','stroke-width':.4,opacity:.8});
  const an=document.createElementNS(NS,'animate');an.setAttribute('attributeName','r');an.setAttribute('from','1.2');an.setAttribute('to','3');an.setAttribute('dur','1.2s');an.setAttribute('repeatCount','indefinite');halo.appendChild(an);
  const an2=document.createElementNS(NS,'animate');an2.setAttribute('attributeName','opacity');an2.setAttribute('from','.8');an2.setAttribute('to','0');an2.setAttribute('dur','1.2s');an2.setAttribute('repeatCount','indefinite');halo.appendChild(an2);
 }
}

/* ---------- tactical mode ---------- */
let T=null;
function startTactical(opts){
 opts=opts||{};
 let arr=TACTICAL.slice();
 const r=Z.seededRand(opts.seed||('t'+Date.now()+Math.random()));
 for(let i=arr.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const tmp=arr[i];arr[i]=arr[j];arr[j]=tmp;}
 const need=opts.count||Math.min(8,arr.length);const picked=[],gs={};
 arr.forEach(function(s){if(picked.length<need&&!gs[s.g||('i'+TACTICAL.indexOf(s))]){gs[s.g||('i'+TACTICAL.indexOf(s))]=1;picked.push(s);}});
 arr.forEach(function(s){if(picked.length<need&&picked.indexOf(s)<0)picked.push(s);});
 T={salt:opts.seed||Math.random().toString(36).slice(2),list:picked,i:0,correct:0,score:0,onDone:opts.onDone,ans:{}};
 Z.show('tactical');renderT();
}
function renderT(){
 const lang=Z.getLang();
 const sc=T.list[T.i];
 window.__z14cur='t'+TACTICAL.indexOf(sc);
 document.getElementById('t-bar').style.width=(T.i/T.list.length*100)+'%';
 document.getElementById('t-count').textContent=(T.i+1)+' / '+T.list.length;
 document.getElementById('t-score').textContent=T.score+' pts';
 document.getElementById('t-title').textContent=sc[lang].t;
 document.getElementById('t-desc').textContent=sc[lang].d;
 document.getElementById('t-explain').classList.add('hidden');
 drawPitch(document.getElementById('t-pitch'),{red:sc.red,blue:sc.blue,ball:sc.ball,focus:sc.focus,rnums:sc.rnums,bnums:sc.bnums});
 const box=document.getElementById('t-opts');box.innerHTML='';
 const opts=sc[lang].o.map((txt,idx)=>({txt,idx}));
 const r=Z.seededRand(T.salt+'|'+T.i);for(let i=opts.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const tmp=opts[i];opts[i]=opts[j];opts[j]=tmp;}
 T.locked=false;
 const letters=(lang==='ar')?['أ','ب','ج','د']:['A','B','C','D'];
 opts.forEach((o,oi)=>{
  const b=document.createElement('button');b.className='opt';
  const lt=document.createElement('span');lt.className='opt-letter';lt.textContent=letters[oi]||'';
  const tx=document.createElement('span');tx.textContent=o.txt;
  b.appendChild(lt);b.appendChild(tx);
  b.onclick=()=>answerT(o.idx,sc);
  box.appendChild(b);
 });
}
function answerT(idx,sc){
 if(T.locked)return;T.locked=true;
 T.ans['t'+TACTICAL.indexOf(sc)]=String(idx);
 const lang=Z.getLang();
 const box=document.getElementById('t-opts');
 const btns=box.querySelectorAll('.opt');
 const ok=(idx===sc.a);
 try{if(window.__z14coach)window.__z14coach.rec('t',(sc.g&&!/^b\d+$/.test(sc.g))?sc.g:'',ok);}catch(e){}
 if(ok){
  T.correct++;T.score+=150;Z.buzz(30);
  const row=(Z.store.get('tactrow',0))+1;Z.store.set('tactrow',row);
  if(row>=5)Z.award('tact');
 }else{Z.store.set('tactrow',0);Z.buzz([60,40,60]);}
 if(window.__z14fx)window.__z14fx.result(ok);
 btns.forEach(b=>b.classList.add('dim'));
 sc[lang].o.forEach((txt,i)=>{
  const b=Array.from(btns).find(x=>x.lastChild&&x.lastChild.textContent===txt);
  if(!b)return;
  if(i===sc.a){b.classList.remove('dim');b.classList.add('correct');}
  else if(i===idx){b.classList.remove('dim');b.classList.add('wrong');}
 });
 drawPitch(document.getElementById('t-pitch'),{red:sc.red,blue:sc.blue,ball:sc.ball,arrow:ok?sc.arrow:null,focus:sc.focus,rnums:sc.rnums,bnums:sc.bnums});
 document.getElementById('t-explain-text').textContent=sc[lang].x;
 document.getElementById('t-explain').classList.remove('hidden');
}
document.addEventListener('click',function(e){
 if(e.target&&e.target.id==='t-next'){
  T.i++;
  if(T.i>=T.list.length){
   Z.addXP(T.correct*15);
   Z.award('first');
   if(window.__z14s)window.__z14s.syncResult('tactical',T.ans);
   if(T.onDone){T.onDone(T);return;}
   Z.statAdd({played:1,correct:T.correct,total:T.list.length,tact:T.correct});
   Z.showResult({verdict:T.correct>=T.list.length*0.7?'win':'ok',title:'Tactical Master',score:T.score,stats:[{v:T.correct+'/'+T.list.length,k:Z.t('correct_l')},{v:Math.round(T.correct/T.list.length*100)+'%',k:Z.t('acc_l')},{v:Z.levelOf(Z.profile.xp),k:Z.t('level')}],detail:'',xp:'+'+(T.correct*15)+' XP'});
  }else renderT();
 }
});
window.__z14t={startTactical,drawPitch};
})();
