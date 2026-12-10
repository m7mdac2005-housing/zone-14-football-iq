const CACHE='z14iq-v135';
const ASSETS=['fonts.css','vendor-supabase.js','fonts/cairo-arabic.woff2','fonts/cairo-latin.woff2','fonts/montserrat-latin-800.woff2','fonts/rajdhani-latin-500.woff2','fonts/rajdhani-latin-600.woff2','fonts/rajdhani-latin-700.woff2','./','index.html','img/c_coach.svg','style.css','style2.css','app.js','fx.js','app2.js','app3.js','app4.js','app5.js','app6.js','app7.js','app8.js','app9.js','app10.js','app11.js','app12.js','app13.js','app14.js','app15.js','app16.js','app17.js','app18.js','app19.js','app20.js','app21.js','app22.js','app23.js','app24.js','data-quiz.js','data-tactical.js','logo.svg','logo-sm.svg','privacy.html','img/bg_ai.webp','img/hero_ai.webp','img/c_tactical_ai.webp','img/c_versus_ai.webp','img/c_daily_ai.webp','img/c_daily2_ai.webp','img/c_board_ai.webp','img/c_badges_ai.webp','img/c_profile_ai.webp','img/bg.webp','img/hero.webp','img/c_tactical.webp','img/c_versus.webp','img/c_daily.webp','img/c_mission.webp','img/c_board.webp','img/c_badges.webp','img/c_profile.webp','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()).catch(()=>{}));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const sameOrigin=new URL(e.request.url).origin===location.origin;
 if(sameOrigin){
  // network-first: fresh copy when online, cache fallback when offline
  e.respondWith(fetch(e.request).then(res=>{
   if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});}
   return res;
  }).catch(()=>caches.match(e.request).then(hit=>hit||caches.match('index.html'))));
 }else{
  // fonts/CDN: stale-while-revalidate
  e.respondWith(caches.match(e.request).then(hit=>{
   const net=fetch(e.request).then(res=>{
    if(res&&(res.ok||res.type==='opaque')){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});}
    return res;
   }).catch(()=>hit);
   return hit||net;
  }));
 }
});
