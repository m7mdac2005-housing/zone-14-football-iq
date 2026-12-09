/* v50: pack (category) + level choice for solo quiz and for the 1v1 online room */
(function(){
 const Z=window.__z14;if(!Z)return;
 const en=function(){return Z.getLang()==='en';};
 const CATS=[['mixed','الكل','All'],['history','تاريخ','History'],['clubs','أندية','Clubs'],['players','لاعبين','Players'],['rules','قواعد','Rules'],['tactics','تكتيك','Tactics'],['tournaments','بطولات','Tournaments']];
 const DIFFS=[[0,'أي مستوى','Any level'],[1,'سهل','Easy'],[2,'متوسط','Medium'],[3,'صعب','Hard'],[4,'خبير','Expert']];
 window.__qcat='mixed';window.__dpack={cat:'mixed',diff:0};
 function chips(box,list,get,set){
  box.innerHTML='';
  list.forEach(function(it){
   const b=document.createElement('button');b.type='button';b.className='pchip'+(String(get())===String(it[0])?' on':'');
   b.textContent=en()?it[2]:it[1];
   b.onclick=function(){set(it[0]);chips(box,list,get,set);};
   box.appendChild(b);
  });
 }
 function toggleCat(cur,v){
  if(v==='mixed')return 'mixed';
  let set=(cur&&cur!=='mixed')?String(cur).split(','):[];
  const i=set.indexOf(v);if(i>=0)set.splice(i,1);else set.push(v);
  if(!set.length)return 'mixed';
  const order=CATS.map(function(c){return c[0];});
  set.sort(function(a,b){return order.indexOf(a)-order.indexOf(b);});
  return set.join(',');
 }
 function chipsM(box,get,set){
  box.innerHTML='';const cur=String(get());
  CATS.forEach(function(it){
   const on=it[0]==='mixed'?cur==='mixed':cur.split(',').indexOf(it[0])>=0;
   const b=document.createElement('button');b.type='button';b.className='pchip'+(on?' on':'');b.setAttribute('aria-pressed',on?'true':'false');
   b.textContent=en()?it[2]:it[1];
   b.onclick=function(){set(toggleCat(get(),it[0]));chipsM(box,get,set);};
   box.appendChild(b);
  });
 }
 function buildSolo(){
  const box=document.getElementById('qs-cats');if(!box)return;
  const t=document.getElementById('qs-cat-t');if(t)t.textContent=en()?'Packs (pick one or more)':'الباقات (اختار واحدة أو أكتر)';
  chipsM(box,function(){return window.__qcat;},function(v){window.__qcat=v;});
 }
 function buildDuel(){
  const menu=document.getElementById('d-menu');if(!menu)return;
  let box=document.getElementById('d-pack');
  if(!box){
   box=document.createElement('div');box.id='d-pack';box.style.marginBottom='14px';
   box.innerHTML='<div class="ps-l" id="d-pack-c" style="margin-top:0"></div><div class="pchips" id="d-pack-cc"></div><div class="ps-l" id="d-pack-l"></div><div class="pchips" id="d-pack-ll"></div>';
   menu.insertBefore(box,menu.firstChild);
  }
  document.getElementById('d-pack-c').textContent=en()?'Packs (pick one or more)':'الباقات (اختار واحدة أو أكتر)';
  document.getElementById('d-pack-l').textContent=en()?'Level':'المستوى';
  chipsM(document.getElementById('d-pack-cc'),function(){return window.__dpack.cat;},function(v){window.__dpack.cat=v;});
  chips(document.getElementById('d-pack-ll'),DIFFS,function(){return window.__dpack.diff;},function(v){window.__dpack.diff=v;});
 }
 document.addEventListener('click',function(e){
  const b=e.target&&e.target.closest&&e.target.closest('button');if(!b)return;
  if(b.getAttribute('data-go')==='quiz-setup'||b.id==='v-online'||b.getAttribute('data-go')==='versus'||b.id==='btn-quiz'){setTimeout(function(){buildSolo();buildDuel();},50);}
 },true);
 buildSolo();buildDuel();
 // solo quiz: start with chosen pack
 document.querySelectorAll('.diff-btn').forEach(function(b){
  b.onclick=function(){
   const d=parseInt(b.getAttribute('data-diff'),10);
   Z.startQuiz({questions:Z.pickQuestions(10,d,null,null,window.__qcat),mode:'quiz',diff:d});
  };
 });
})();
;(function(){
 var ab=document.getElementById('acct-box');
 if(ab&&window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){if(window.__z14card)window.__z14card.render();},120);}).observe(ab,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});}
 var dc=document.getElementById('d-code');if(dc&&!dc.placeholder)dc.placeholder='كود الغرفة';
})();

/* v68 English fixes: strings outside the i18n table follow the current language */
(function(){
 function L(){try{return window.__z14.getLang();}catch(e){return 'ar';}}
 var M={ar:{t:'ماتش أونلاين',s:'غرفة بكود، ضد صاحبك على موبايله',p:'غرفة جماعية (لحد 8)',c:'كود الغرفة'},
        en:{t:'Online Match',s:'Private room with a code, play a friend on their phone',p:'Group room (up to 8)',c:'Room code'}};
 function sync(){try{var m=M[L()]||M.ar;
  var a=document.getElementById('v-online-t');if(a&&a.textContent!==m.t)a.textContent=m.t;
  var b=document.getElementById('v-online-s');if(b&&b.textContent!==m.s)b.textContent=m.s;
  var p=document.getElementById('d-party');if(p&&p.textContent!==m.p)p.textContent=m.p;
  var c=document.getElementById('d-code');if(c&&c.placeholder!==m.c)c.placeholder=m.c;}catch(e){}}
 sync();setInterval(function(){if(!document.hidden)sync();},2000);
})();

/* v72 multi-pack wording: shared pool, a round may not include every selected pack */
(function(){
 function L(){try{return window.__z14.getLang();}catch(e){return 'ar';}}
 var H={ar:'الأسئلة بتتسحب من الباقات اللي اخترتها كلها مع بعض (مجموعة واحدة)، فممكن الجولة ما تجيبش سؤال من كل باقة.',
        en:'Questions are drawn from one shared pool of all selected packs, so a round may not include every selected pack.'};
 function put(id){var box=document.getElementById(id);if(!box||!box.parentNode)return;
  var hid='mph-'+id,p=document.getElementById(hid);
  if(!p){p=document.createElement('p');p.id=hid;p.className='hint';p.style.cssText='margin:6px 0 4px;font-size:12px;opacity:.85';box.parentNode.insertBefore(p,box.nextSibling);}
  var multi=String(id==='qs-cats'?window.__qcat:id==='d-pack-cc'?(window.__dpack||{}).cat:'x').indexOf(',')>=0;
  if(id==='ps-cat')multi=true;
  var t=H[L()]||H.ar;if(p.textContent!==t)p.textContent=t;}
 function sync(){try{put('qs-cats');put('d-pack-cc');put('ps-cat');}catch(e){}}
 sync();setInterval(function(){if(!document.hidden)sync();},2000);
})();
