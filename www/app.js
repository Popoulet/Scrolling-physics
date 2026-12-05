const $=s=>document.querySelector(s),S=JSON.parse(localStorage.u||'{"seen":{},"fav":{},"w":{},"sc":{},"done":{}}'),sv=()=>localStorage.u=JSON.stringify(S);
let D,ch;const M=e=>renderMathInElement(e,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}]});
if(+localStorage.th)document.body.classList.add('l');
const th=()=>{localStorage.th=document.body.classList.toggle('l')?1:0};
const st=q=>q.q.replace(/\s*\?$/,'')+' '+q.c[0];
fetch('data/questions.json').then(r=>r.json()).then(j=>{D=j.chapitres;home()});
function home(){ch=null;$('#app').innerHTML=`<header><h1>Révisions UNIGE</h1><button onclick=th()>◐</button></header><main>`+D.map((c,i)=>{const n=Object.keys(S.seen).filter(k=>k.startsWith(i+':')).length,s=S.sc[i];return`<div class=card onclick="op(${i})"><b>${c.n}. ${c.titre}</b>${S.done[i]?' ✓':''}<small>${c.q.length} énoncés · vus ${n} · QCM ${s?Math.round(100*s[0]/s[1]):0} %</small></div>`}).join('')+'</main>'}
function op(i,t='scroll'){ch=i;const c=D[i];$('#app').innerHTML=`<header><button onclick=home()>←</button><h2>${c.n}. ${c.titre}</h2><button onclick=th()>◐</button></header><div id=v></div><nav><button class="${t=='scroll'?'on':''}" onclick="op(${i},'scroll')">Scroll</button><button class="${t=='qcm'?'on':''}" onclick="op(${i},'qcm')">QCM</button></nav>`;t=='scroll'?scroll():qcm()}
function fav(j,b){const k=ch+':'+j;S.fav[k]?delete S.fav[k]:S.fav[k]=1;b.textContent=S.fav[k]?'⭐':'☆';sv()}
function scroll(){const c=D[ch],v=$('#v'),L=c.q;v.className='sn';
v.innerHTML=L.map((q,j)=>`<section data-j=${j}><span class=b>${q.ty}</span><div class=f>${st(q)}</div><button class=s onclick="fav(${j},this)">${S.fav[ch+':'+j]?'⭐':'☆'}</button><small>${j+1} / ${L.length}</small></section>`).join('')+`<section class=end><h2>Chapitre ${c.n} terminé : ${L.length} énoncés vus</h2>`+(ch<D.length-1?`<button class=p onclick="op(${ch+1})">Chapitre suivant →</button>`:'<p>Fin du cours 🎓</p>')+`<button onclick="op(${ch},'qcm')">Faire le QCM de ce chapitre</button><button onclick=home()>Accueil</button></section>`;M(v);
const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const j=e.target.dataset.j;if(j!=null)S.seen[ch+':'+j]=1;else S.done[ch]=1;sv()}}),{root:v,threshold:.6});v.querySelectorAll('section').forEach(s=>o.observe(s))}
function qcm(){const c=D[ch],v=$('#v');v.className='';const w=j=>S.w[ch+':'+j]||1;let k=0,ok=0,o=c.q.map((_,j)=>j).sort((a,b)=>Math.random()*w(b)-Math.random()*w(a));
(function nx(){if(k>=o.length){S.sc[ch]=[ok,o.length];sv();v.innerHTML=`<div class=pad><h2>Score : ${ok} / ${o.length}</h2>`+(ch<D.length-1?`<button class=p onclick="op(${ch+1},'qcm')">Chapitre suivant →</button>`:'')+`<button onclick="op(${ch},'qcm')">Recommencer</button><button onclick=home()>Accueil</button></div>`;return}
const j=o[k],q=c.q[j];
v.innerHTML=`<div class=pad><small>${k+1} / ${o.length}</small><p class=q>${q.q}</p>`+q.c.map((t,i)=>[t,i]).sort(()=>Math.random()-.5).map(([t,i])=>`<button class=a data-i=${i}>${t}</button>`).join('')+`<button id=h>💡 Indice</button><div id=x></div></div>`;M(v);
$('#h').onclick=()=>{$('#x').textContent=q.h;$('#h').remove()};
v.querySelectorAll('.a').forEach(b=>b.onclick=()=>{const g=b.dataset.i==0;if(g)ok++;S.w[ch+':'+j]=g?Math.max(1,w(j)-1):w(j)+2;sv();
v.querySelectorAll('.a').forEach(e=>{e.disabled=1;e.className+=e.dataset.i==0?' g':e===b?' r':''});
$('#x').innerHTML=`<p>${g?'✅ Bonne réponse':'❌ Raté'}</p><div class=f>${st(q)}</div><button class=p id=n>Suivant →</button>`;M($('#x'));$('#n').onclick=()=>{k++;nx()}})})()}
