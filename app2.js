// ZONE 14 FOOTBALL IQ - tactical mode (uses window.__z14 from app.js)
(function(){
'use strict';
const Z=window.__z14;

/* ---------- pitch drawing ---------- */
function drawPitch(svg,sc){
 svg.innerHTML='';
 const NS='http://www.w3.org/2000/svg';
 function el(tag,attrs){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);svg.appendChild(e);return e;}
 el('rect',{x:0,y:0,width:105,height:68,fill:'#0a5c2e'});
 for(let i=1;i<10;i++)el('rect',{x:i*10.5-5.25,y:0,width:5.25,height:68,fill:i%2?'#0b6634':'#0a5c2e',opacity:.5});
 el('rect',{x:1,y:1,width:103,height:66,fill:'none',stroke:'#ffffff','stroke-width':.6,opacity:.85});
 el('line',{x1:52.5,y1:1,x2:52.5,y2:67,stroke:'#fff','stroke-width':.6,opacity:.85});
 el('circle',{cx:52.5,cy:34,r:9.15,fill:'none',stroke:'#fff','stroke-width':.6,opacity:.85});
 el('rect',{x:1,y:13.84,width:16.5,height:40.32,fill:'none',stroke:'#fff','stroke-width':.6,opacity:.85});
 el('rect',{x:87.5,y:13.84,width:16.5,height:40.32,fill:'none',stroke:'#fff','stroke-width':.6,opacity:.85});
 el('rect',{x:1,y:24.84,width:5.5,height:18.32,fill:'none',stroke:'#fff','stroke-width':.6,opacity:.85});
 el('rect',{x:98.5,y:24.84,width:5.5,height:18.32,fill:'none',stroke:'#fff','stroke-width':.6,opacity:.85});
 (sc.blue||[]).forEach(p=>{el('circle',{cx:p[0],cy:p[1],r:1.9,fill:'#3a86ff',stroke:'#fff','stroke-width':.45});});
 (sc.red||[]).forEach(p=>{el('circle',{cx:p[0],cy:p[1],r:1.9,fill:'#e63946',stroke:'#fff','stroke-width':.45});});
 if(sc.arrow){
  const a=sc.arrow;
  const defs=el('defs',{});
  defs.innerHTML='<marker id="ah" markerWidth="4" markerHeight="4" refX="3" refY="1.5" orient="auto"><path d="M0,0 L3,1.5 L0,3 z" fill="#ffd166"/></marker>';
  const line=el('line',{x1:a[0],y1:a[1],x2:a[2],y2:a[3],stroke:'#ffd166','stroke-width':1.4,'stroke-dasharray':'2.4 1.6',opacity:0,'marker-end':'url(#ah)'});
  line.style.transition='opacity .6s';
  requestAnimationFrame(()=>{line.style.opacity=1;});
 }
 if(sc.ball)el('circle',{cx:sc.ball[0],cy:sc.ball[1],r:1.1,fill:'#fff',stroke:'#333','stroke-width':.3});
}

/* ---------- tactical mode ---------- */
let T=null;
function startTactical(opts){
 opts=opts||{};
 let arr=TACTICAL.slice();
 if(opts.seed){const r=Z.seededRand(opts.seed);for(let i=arr.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const tmp=arr[i];arr[i]=arr[j];arr[j]=tmp;}}
 T={list:arr.slice(0,opts.count||arr.length),i:0,correct:0,score:0,onDone:opts.onDone};
 Z.show('tactical');renderT();
}
function renderT(){
 const lang=Z.getLang();
 const sc=T.list[T.i];
 document.getElementById('t-bar').style.width=(T.i/T.list.length*100)+'%';
 document.getElementById('t-count').textContent=(T.i+1)+' / '+T.list.length;
 document.getElementById('t-score').textContent=T.score+' ⭐';
 document.getElementById('t-title').textContent=sc[lang].t;
 document.getElementById('t-desc').textContent=sc[lang].d;
 document.getElementById('t-explain').classList.add('hidden');
 drawPitch(document.getElementById('t-pitch'),{red:sc.red,blue:sc.blue,ball:sc.ball});
 const box=document.getElementById('t-opts');box.innerHTML='';
 const opts=sc[lang].o.map((txt,idx)=>({txt,idx}));
 const r=Z.seededRand(T.i+'t'+T.list.length);for(let i=opts.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const tmp=opts[i];opts[i]=opts[j];opts[j]=tmp;}
 T.locked=false;
 opts.forEach(o=>{
  const b=document.createElement('button');b.className='opt';b.textContent=o.txt;
  b.onclick=()=>answerT(o.idx,sc);
  box.appendChild(b);
 });
}
function answerT(idx,sc){
 if(T.locked)return;T.locked=true;
 const lang=Z.getLang();
 const box=document.getElementById('t-opts');
 const btns=box.querySelectorAll('.opt');
 const ok=(idx===sc.a);
 if(ok){
  T.correct++;T.score+=150;
  const row=(Z.store.get('tactrow',0))+1;Z.store.set('tactrow',row);
  if(row>=5)Z.award('tact');
 }else{Z.store.set('tactrow',0);}
 btns.forEach(b=>b.classList.add('dim'));
 sc[lang].o.forEach((txt,i)=>{
  const b=Array.from(btns).find(x=>x.textContent===txt);
  if(!b)return;
  if(i===sc.a){b.classList.remove('dim');b.classList.add('correct');}
  else if(i===idx){b.classList.remove('dim');b.classList.add('wrong');}
 });
 drawPitch(document.getElementById('t-pitch'),{red:sc.red,blue:sc.blue,ball:sc.ball,arrow:ok?sc.arrow:null});
 document.getElementById('t-explain-text').textContent=sc[lang].x;
 document.getElementById('t-explain').classList.remove('hidden');
}
document.addEventListener('click',function(e){
 if(e.target&&e.target.id==='t-next'){
  T.i++;
  if(T.i>=T.list.length){
   Z.addXP(T.correct*15);
   Z.award('first');
   if(T.onDone){T.onDone(T);return;}
   Z.showResult({emoji:T.correct>=T.list.length*0.7?'🧠':'📋',title:'Tactical Master',score:T.score,detail:T.correct+' / '+T.list.length+' ✅',xp:'+'+(T.correct*15)+' XP'});
  }else renderT();
 }
});
window.__z14t={startTactical,drawPitch};
})();
