// ZONE 14 IQ - FUT-style IQ card (profile): tier by rating, six stats, shareable PNG
(function(){
'use strict';
const Z=window.__z14;
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
const TIERS=[
 {min:0,name:'BRONZE',a:'#7a4a2a',b:'#c98b5a',c:'#f0c9a0',ink:'#2b160a'},
 {min:1000,name:'SILVER',a:'#6b7683',b:'#c5ced8',c:'#f2f6fa',ink:'#18202a'},
 {min:1200,name:'GOLD',a:'#a8741a',b:'#f5c451',c:'#fff1b8',ink:'#2e2006'},
 {min:1400,name:'ICON',a:'#0c5c8a',b:'#39d0ff',c:'#d9f6ff',ink:'#051a2a'}
];
function tierOf(r){let t=TIERS[0];TIERS.forEach(function(x){if(r>=x.min)t=x;});return t;}
function data(){
 const ar=Z.getLang()==='ar';
 const a=window.__z14s&&window.__z14s.acct&&window.__z14s.acct();
 const st=Z.profile.stats||{};
 const acc=st.total>0?Math.round(st.correct/st.total*100):0;
 const streak=(Z.store.get('streak',{count:0})||{}).count||0;
 const lvl=Z.levelOf(Z.profile.xp);
 const stats=[
  [ar?'دقة':'ACC',Math.min(99,acc)],
  [ar?'تكتيك':'TAC',Math.min(99,(st.tact||0)*3)],
  [ar?'فوز':'WIN',Math.min(99,(st.wins||0)*8)],
  [ar?'سلسلة':'STR',Math.min(99,streak*10)],
  [ar?'كاملة':'PRF',Math.min(99,(st.perfect||0)*15)],
  [ar?'مستوى':'LVL',Math.min(99,lvl*3)]
 ];
 const avg=stats.reduce(function(s,x){return s+x[1];},0)/6;
 const rating=a&&a.rating?a.rating:Math.round(800+avg*4);
 const name=(a&&a.username)||Z.profile.name||(ar?'لاعب':'PLAYER');
 return {name:name,rating:rating,stats:stats,cloud:!!a};
}
function svg(d){
 const t=tierOf(d.rating);
 const nm=esc(d.name.toUpperCase()).slice(0,16);
 let rows='';
 d.stats.forEach(function(s,i){
  const col=i%2,row=Math.floor(i/2),x=col?172:52,y=282+row*34;
  rows+='<text x="'+x+'" y="'+y+'" font-size="22" font-weight="800" fill="'+t.ink+'" font-family="Arial,sans-serif">'+s[1]+'</text><text x="'+(x+38)+'" y="'+y+'" font-size="15" font-weight="700" fill="'+t.ink+'" opacity=".78" font-family="Arial,sans-serif">'+esc(s[0])+'</text>';
 });
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" width="300" height="420" id="iqcard-svg" direction="ltr" style="direction:ltr;unicode-bidi:isolate">'
 +'<defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+t.c+'"/><stop offset=".45" stop-color="'+t.b+'"/><stop offset="1" stop-color="'+t.a+'"/></linearGradient>'
 +'<linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
 +'<clipPath id="cp"><path d="M40 10h220l30 30v300q0 40-40 60l-70 18q-30 8-60 0l-70-18q-40-20-40-60V40z"/></clipPath></defs>'
 +'<path d="M40 10h220l30 30v300q0 40-40 60l-70 18q-30 8-60 0l-70-18q-40-20-40-60V40z" fill="url(#cg)" stroke="'+t.c+'" stroke-width="3"/>'
 +'<g clip-path="url(#cp)"><path d="M-20 120L120 -20M30 200L220 10M80 280L300 60M140 350L320 170" stroke="#fff" stroke-opacity=".16" stroke-width="22"/><rect x="-100" y="0" width="90" height="420" fill="url(#sh)" transform="skewX(-18)"><animate attributeName="x" from="-120" to="420" dur="3.6s" repeatCount="indefinite"/></rect></g>'
 +'<text x="52" y="82" font-size="52" font-weight="900" fill="'+t.ink+'" font-family="Arial Black,Arial,sans-serif">'+d.rating+'</text>'
 +'<text x="54" y="106" font-size="18" font-weight="800" fill="'+t.ink+'" font-family="Arial,sans-serif" letter-spacing="2">IQ</text>'
 +'<text x="54" y="130" font-size="12" font-weight="800" fill="'+t.ink+'" opacity=".75" font-family="Arial,sans-serif" letter-spacing="2">'+t.name+'</text>'
 +'<g transform="translate(150 150)" fill="'+t.ink+'" opacity=".92"><circle cx="30" cy="-52" r="0"/><path d="M0 -20c26 0 46 14 54 40l-10 6c-8-18-22-26-44-26s-36 8-44 26l-10-6c8-26 28-40 54-40z" opacity=".25"/><circle cx="0" cy="-22" r="26"/><path d="M-52 78c0-36 22-58 52-58s52 22 52 58z"/></g>'
 +'<line x1="52" y1="232" x2="248" y2="232" stroke="'+t.ink+'" stroke-opacity=".35" stroke-width="2"/>'
 +'<text x="150" y="258" font-size="24" font-weight="900" fill="'+t.ink+'" text-anchor="middle" font-family="Arial,sans-serif" direction="rtl" style="direction:rtl" letter-spacing="2">'+nm+'</text>'
 +rows
 +'<text x="150" y="394" font-size="12" font-weight="800" fill="'+t.ink+'" opacity=".7" text-anchor="middle" font-family="Arial,sans-serif" letter-spacing="3">ZONE 14 IQ</text>'
 +'</svg>';
}
function ensure(){
 let w=$('iqcard-wrap');
 if(!w){
  const pad=document.querySelector('#scr-profile .pad');if(!pad)return null;
  w=document.createElement('div');w.id='iqcard-wrap';w.className='iqcard-wrap';
  w.innerHTML='<div id="iqcard-box"></div><button class="btn btn-ghost2" id="iqcard-share" style="margin-top:10px"></button>';
  pad.insertBefore(w,pad.firstChild);
 }
 return w;
}
function render(){
 const w=ensure();if(!w)return;
 $('iqcard-box').innerHTML=svg(data());
 $('iqcard-share').textContent=Z.getLang()==='ar'?'شارك كارت الـ IQ بتاعك':'Share your IQ card';
}
function toPng(cb){
 const s=$('iqcard-svg');if(!s)return;
 const xml=new XMLSerializer().serializeToString(s).replace('<animate','<!--').replace(/\/>(?=<\/rect>)/,'-->');
 const img=new Image();
 img.onload=function(){const c=document.createElement('canvas');c.width=600;c.height=840;const g=c.getContext('2d');g.drawImage(img,0,0,600,840);c.toBlob(cb,'image/png');};
 img.onerror=function(){cb(null);};
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml);
}
document.addEventListener('click',function(e){
 const b=e.target&&e.target.closest&&e.target.closest('#iqcard-share');if(!b)return;
 toPng(function(blob){
  if(!blob){Z.toast('error');return;}
  const f=new File([blob],'zone14-iq-card.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'ZONE 14 IQ',text:'ZONE 14 IQ '+location.href}).catch(function(){});}
  else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='zone14-iq-card.png';document.body.appendChild(a);a.click();a.remove();}
 });
});
const sec=$('scr-profile');
if(sec){new MutationObserver(function(){if(sec.classList.contains('active'))render();}).observe(sec,{attributes:true,attributeFilter:['class']});}
window.__z14card={render:render};
})();
