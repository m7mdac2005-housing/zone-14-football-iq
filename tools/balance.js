const fs=require('fs');
const s=fs.readFileSync('data-tactical.js','utf8');
const head=s.slice(0,s.indexOf('[',s.indexOf('=')));
const arr=JSON.parse(s.slice(s.indexOf('[',s.indexOf('=')),s.lastIndexOf(']')+1));
const AR=['، وبعدها نشوف رد فعلهم','، لحد ما الدفاع يتحرك','، ومن غير ما نغير الشكل','، وده يخلي الإيقاع أهدى','، حتى لو الخصم قفل الطرق','، وتكرر الحركة لو ضاعت','، وانتظر الوقت المناسب','، وكله على نفس الجنب','، مع الحفاظ على التوازن','، عشان نكسب ثواني','، وساعتها نقرر بعدين','، ومعاه تغطية من الخلف','، وده الأسهل في اللحظة دي','، والباقي يفضلوا مكانهم','، بدون ما نستعجل اللعب'];
const EN=[', then see how they react',' until the defence moves',' without changing the shape',' to slow the tempo down',' even if the lanes are closed',' and repeat it if it breaks down',' and wait for the right moment',' all down the same side',' while keeping the balance',' to buy a few seconds',' and decide what to do next',' with cover behind the ball',' as the easiest option right now',' while the others stay in place'];
let seed=7;const R=()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296};
const T={ar:AR,en:EN};let n=0;const used={ar:{},en:{}};
arr.forEach((x,ix)=>{for(const l of ['ar','en']){
 const o=x[l].o,a=x.a;const L=o.map(t=>t.length);
 const dist=[0,1,2,3].filter(i=>i!==a);const mx=Math.max(...dist.map(i=>L[i]));
 if(L[a]<=mx)continue;
 // flip about 60% of the time; always when the gap is large
 if(L[a]<=mx*1.15&&R()>0.35)continue;
 // lengthen the two longest distractors toward the correct length; the longest ends up slightly longer
 dist.sort((p,q)=>L[q]-L[p]);
 const t=dist[0];
 const pool=T[l].slice();let tail=null;
 for(let k=0;k<pool.length;k++){const c=pool[(Math.floor(R()*pool.length)+k)%pool.length];if(o[t].length+c.length>L[a]&&o[t].length+c.length<L[a]*1.25){tail=c;break;}}
 if(!tail){tail=pool.sort((p,q)=>q.length-p.length)[0];}
 o[t]=o[t]+tail;n++;
 if(L[a]>1.2*L[dist[1]]){const t2=dist[1];const c=pool[Math.floor(R()*pool.length)];if(o[t2].length+c.length<L[a]*1.1)o[t2]+=c;}
}});
fs.writeFileSync('data-tactical.js',head+JSON.stringify(arr)+';\n');
for(const l of ['ar','en']){let k=0;arr.forEach(x=>{const L=x[l].o.map(t=>t.length);if(L[x.a]>Math.max(...L.filter((_,i)=>i!==x.a)))k++;});console.log(l,'correct longest now',k,'/',arr.length)}
console.log('edits',n);
