// Pantallas, ejercicios y progreso.
{
const CL='estadistica.v1',box=document.getElementById('v'),DIA=864e5,ESPERA=[1,3,7,16,35,80];
const LEC={},ORDEN=[];CURSO.forEach(n=>n.l.forEach(l=>{l.n=n;LEC[l.id]=l;ORDEN.push(l);}));
let G={l:{},d:{},r:{}};
const limpia=x=>{const r={l:{},d:{},r:{}};for(const t of RETOS)if(x?.r?.[t.id])r.r[t.id]=1;for(const [k,v] of Object.entries(x?.l||{}))if(LEC[k]&&v)r.l[k]={n:+v.n||0,ok:+v.ok||0,p:Math.min(5,+v.p||0),m:v.m?1:0,iv:Math.min(5,+v.iv||0),due:+v.due||0};for(const [k,v] of Object.entries(x?.d||{}))if(/^\d{4}-\d\d-\d\d$/.test(k))r.d[k]=+v||0;return r;};
try{G=limpia(JSON.parse(localStorage.getItem(CL)));}catch{}
const guarda=()=>{try{localStorage.setItem(CL,JSON.stringify(G));}catch{}};
const est=id=>G.l[id]||{n:0,ok:0,p:0,m:0,iv:0,due:0};
const hoy=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const manana=n=>{const d=new Date();d.setHours(4,0,0,0);return +d+n*DIA;};
const pend=()=>ORDEN.filter(l=>est(l.id).m&&est(l.id).due<=Date.now());
const sig=()=>ORDEN.find(l=>est(l.id).n&&!est(l.id).m)||ORDEN.find(l=>!est(l.id).m);
const racha=()=>{let n=0;const d=new Date();if(!G.d[hoy(d)])d.setDate(d.getDate()-1);while(G.d[hoy(d)]){n++;d.setDate(d.getDate()-1);}return n;};
// Anota una respuesta: 5 puntos dominan la lección; después vuelve a salir cada vez más espaciada.
function anota(id,ok){const e=G.l[id]={...est(id)};e.n++;if(ok)e.ok++;
  if(!e.m){e.p=ok?e.p+1:Math.max(0,e.p-1);if(e.p>=5){e.p=5;e.m=1;e.iv=0;e.due=manana(ESPERA[0]);}}
  else if(!ok){e.iv=0;e.due=manana(1);}
  else if(e.due<=Date.now()){e.iv=Math.min(5,e.iv+1);e.due=manana(ESPERA[e.iv]);}
  G.d[hoy()]=(G.d[hoy()]||0)+1;guarda();}
// Dificultad: 0 = subiendo sola según los puntos; 1, 2 y 3 fijas.
const NOM=['Subiendo sola','Fácil','Media','Difícil'];let dif=0;try{dif=+localStorage.getItem(CL+'.dif')||0;if(!NOM[dif])dif=0;}catch{}
const ponDif=d=>{dif=d;try{localStorage.setItem(CL+'.dif',d);}catch{}};
const vuelta={};
const elige=(l,d)=>{if(!d){const e=est(l.id);d=e.m?P([2,3,3]):[1,1,2,2,3][e.p]||3;}const c=l.g.filter(g=>g.d===d),k=l.id+d;vuelta[k]=(vuelta[k]??R(0,9))+1;return[l,c[vuelta[k]%c.length]];};
const selDif=id=>`<fieldset class="dif"><legend>Dificultad</legend>${NOM.map((n,i)=>`<label><input type="radio" name="${id}" id="${id}-${i}" value="${i}" ${i===dif?'checked':''}><span>${n}</span></label>`).join('')}</fieldset>`;
const puntos=p=>`<span class="pts5" role="img" aria-label="${p} de 5 puntos">${'<i class="on"></i>'.repeat(p)}${'<i></i>'.repeat(5-p)}</span>`;
const pasos=p=>`<ol class="pasos">${p.map(x=>`<li>${T(x)}</li>`).join('')}</ol>`;

const VISTAS={
aprender(){const s=sig(),e=pend().length,dom=ORDEN.filter(l=>est(l.id).m).length;
  box.innerHTML=`<section class="hero"><div><h1>Estadística de cabeza</h1><p>De la moneda a la inteligencia artificial, paso a paso y sin dar nada por sabido.</p>
  ${s?`<a class="btn" href="#l-${s.id}">${est(ORDEN[0].id).n?'Seguir':'Empezar'}: ${s.t}</a>`:'<a class="btn" href="#practicar">Curso completo: a repasar</a>'}
  <p class="mini">${dom} de ${ORDEN.length} lecciones dominadas${racha()>1?` · ${racha()} días seguidos`:''}${e?` · <a href="#practicar">${e} para repasar</a>`:''}</p></div>
  <svg viewBox="0 0 320 260" aria-hidden="true"><ellipse cx="170" cy="232" rx="140" ry="16" fill="#0003"/>
  <g transform="translate(24 74) rotate(-9 74 74)"><rect width="122" height="148" rx="20" fill="#c9b3ac"/><rect width="122" height="140" rx="20" fill="#fff"/><g fill="#1d1216"><circle cx="32" cy="34" r="12"/><circle cx="90" cy="34" r="12"/><circle cx="32" cy="106" r="12"/><circle cx="90" cy="106" r="12"/></g><circle cx="61" cy="70" r="12" fill="#c8102e"/></g>
  <g transform="translate(186 118) rotate(12 50 50)"><rect width="100" height="106" rx="17" fill="#c9b3ac"/><rect width="100" height="99" rx="17" fill="#fff"/><g fill="#1d1216"><circle cx="27" cy="26" r="9.5"/><circle cx="73" cy="73" r="9.5"/></g></g>
  <g transform="translate(222 62)"><ellipse cy="7" rx="50" ry="47" fill="#b97f00"/><ellipse rx="50" ry="47" fill="#ffc52e"/><ellipse rx="39" ry="36.500" fill="none" stroke="#b97f00" stroke-width="3"/><path d="M-17 12C-9-26 9-26 17 12M-26 12H26" fill="none" stroke="#7a5200" stroke-width="6" stroke-linecap="round"/></g></svg></section>
  <div class="hoja">${CURSO.map((n,i)=>{const d=n.l.filter(l=>est(l.id).m).length;return `<section class="niv"><header><h2>${n.t}</h2><span>${d} de ${n.l.length}</span></header><p>${n.d}</p><ul>${n.l.map(l=>{const e=est(l.id);return `<li><a href="#l-${l.id}" class="${e.m?'ya':''}"><b>${l.t}</b><small>${l.s}</small>${e.m?'<em>Dominada</em>':e.n?puntos(e.p):''}</a></li>`;}).join('')}</ul></section>`;}).join('')}</div>`;},

leccion(l){const i=ORDEN.indexOf(l),a=ORDEN[i-1],b=ORDEN[i+1],e=est(l.id);
  box.innerHTML=`<div class="hoja lec"><a class="volver" href="#aprender">Todas las lecciones</a><h1>${l.t}</h1><p class="sub">${l.s}</p>
  <div class="txt">${l.c.map(p=>`<p>${T(p)}</p>`).join('')}</div>
  <section class="ej"><h2>Un ejemplo, paso a paso</h2><p class="enun">${T(l.e.q)}</p>${pasos(l.e.p)}</section>
  <section class="truco"><h2>Para hacerlo de cabeza</h2><p>${T(l.k)}</p></section>
  ${l.x?`<section class="ojo"><h2>Cuidado con esto</h2><p>${T(l.x)}</p></section>`:''}
  <div class="accion"><a class="btn" href="#p-${l.id}">Ahora tú: ${e.m?'seguir practicando':'hacer ejercicios'}</a>${puntos(e.p)}</div>
  ${l.v?`<section class="lab"><h2>${LAB.find(x=>x[0]===l.v)[1]}</h2><p>${LAB.find(x=>x[0]===l.v)[2]}</p><div class="w w-${l.v}"></div></section>`:''}
  <nav class="ant" aria-label="Lecciones vecinas">${a?`<a href="#l-${a.id}"><small>Anterior</small>${a.t}</a>`:'<span></span>'}${b?`<a href="#l-${b.id}"><small>Siguiente</small>${b.t}</a>`:''}</nav></div>`;
  if(l.v)W[l.v](box.querySelector('.w'));},

ejercicio(l){
  sesion({t:l.t,volver:`#l-${l.id}`,vt:'Volver a la explicación',dif:1,saca:()=>elige(l,dif),cab:()=>puntos(est(l.id).p),lec:l});},

practicar(){const p=pend(),emp=CURSO.filter(n=>n.l.some(l=>est(l.id).n)),tot=suma(Object.values(G.l).map(e=>e.n)),ok=suma(Object.values(G.l).map(e=>e.ok));
  let el;try{el=JSON.parse(localStorage.getItem(CL+'.niv'));}catch{}if(!Array.isArray(el)||!el.length)el=(emp.length?emp:CURSO.slice(0,2)).map(n=>n.id);
  box.innerHTML=`<div class="hoja"><h1>Practicar</h1>
  <section class="bl"><h2>Repaso de hoy</h2><p>${p.length?`Tienes ${p.length} ${p.length>1?'lecciones dominadas que toca refrescar':'lección dominada que toca refrescar'} antes de que se te ${p.length>1?'olviden':'olvide'}.`:'Nada pendiente. Las lecciones que domines volverán a salir aquí al cabo de 1, 3, 7, 16 y 35 días, para que no se olviden.'}</p>${p.length?'<button class="btn" id="b-rep">Repasar ahora</button>':''}</section>
  <section class="bl"><h2>Problemas mezclados</h2><p>Elige temas. Salen preguntas de todos ellos sin decirte de cuál es cada una, y más de lo que peor llevas.</p><div class="temas">${CURSO.map(n=>`<label><input type="checkbox" id="t-${n.id}" value="${n.id}" ${el.includes(n.id)?'checked':''}><span>${n.t}</span></label>`).join('')}</div>${selDif('dm')}<button class="btn" id="b-mez">Empezar</button><p class="aviso" role="status"></p></section>
  <section class="bl"><h2>Retos</h2><p>${RETOS.length} problemas largos que juntan varios temas, con pistas que se piden de una en una. Resueltos: ${Object.keys(G.r).length}.</p><a class="btn" href="#retos">Ver los retos</a></section>
  <section class="bl"><h2>Examen de un tema</h2><p>Diez preguntas que van de fácil a difícil, sin pistas y con nota al final.</p><div class="exs">${CURSO.map(n=>`<button class="lin2" data-ex="${n.id}">${n.t}</button>`).join('')}</div></section>
  <section class="bl"><h2>Tu progreso</h2><div class="tres"><span><b>${N(tot)}</b>preguntas</span><span><b>${tot?N(ok/tot*100,0)+' %':'–'}</b>aciertos</span><span><b>${G.d[hoy()]||0}</b>hoy</span></div>
  <p>Se guarda solo en este navegador. Para llevarlo a otro móvil u ordenador, copia este código allí.</p><div class="bts"><button id="b-cop">Copiar mi código</button><button id="b-pon" class="sec">Tengo un código</button></div><div id="cod" hidden><label for="codigo">Código de progreso</label><textarea id="codigo" rows="4" spellcheck="false"></textarea><button class="btn" id="b-car">Cargar</button></div><p class="aviso2" role="status"></p></section></div>`;
  const q=s=>box.querySelector(s),av=t=>q('.aviso2').textContent=t;
  const rep=q('#b-rep');if(rep)rep.onclick=()=>{const l=barajar(p).flatMap(x=>[x]);const c=l.slice(0,15);let i=0;sesion({t:'Repaso',volver:'#practicar',vt:'Salir',max:c.length,saca:()=>{const x=c[i++];return elige(x,0);}});};
  box.querySelectorAll('[name=dm]').forEach(i=>i.onchange=()=>ponDif(+i.value));
  q('#b-mez').onclick=()=>{const s=[...box.querySelectorAll('.temas input:checked')].map(x=>x.value);if(!s.length){q('.aviso').textContent='Elige al menos un tema.';return;}
    try{localStorage.setItem(CL+'.niv',JSON.stringify(s));}catch{}
    const ls=ORDEN.filter(l=>s.includes(l.n.id));let ult;const saca=()=>{const w=ls.map(l=>{const e=est(l.id);return l===ult&&ls.length>1?0:1+3*(e.n?1-e.ok/e.n:.3);});let r=Math.random()*suma(w),j=0;while((r-=w[j])>0&&j<ls.length-1)j++;ult=ls[j];return elige(ult,dif);};
    sesion({t:'Problemas mezclados',volver:'#practicar',vt:'Terminar',saca,resumen:true});};
  box.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{const n=CURSO.find(x=>x.id===b.dataset.ex);let c=barajar(n.l);while(c.length<10)c=c.concat(barajar(n.l));let i=0;sesion({t:'Examen: '+n.t,volver:'#practicar',vt:'Abandonar',max:10,examen:n,saca:()=>elige(c[i++],i<=3?1:i<=7?2:3)});});
  const cod=()=>btoa(JSON.stringify(G));
  q('#b-cop').onclick=async()=>{q('#cod').hidden=false;q('#codigo').value=cod();q('#b-car').hidden=true;try{await navigator.clipboard.writeText(cod());av('Copiado. Pégalo en el otro aparato, en «Tengo un código».');}catch{q('#codigo').select();av('Selecciona el código y cópialo a mano.');}};
  q('#b-pon').onclick=()=>{q('#cod').hidden=false;q('#b-car').hidden=false;q('#codigo').value='';q('#codigo').focus();av('');};
  q('#b-car').onclick=()=>{try{const x=JSON.parse(atob(q('#codigo').value.trim()));if(!x.l)throw 0;const n=limpia(x);for(const [k,v] of Object.entries(n.l))if(v.n>=est(k).n)G.l[k]=v;for(const [k,v] of Object.entries(n.d))G.d[k]=Math.max(G.d[k]||0,v);G.r={...G.r,...n.r};guarda();VISTAS.practicar();box.querySelector('.aviso2').textContent='Progreso cargado.';}catch{av('Ese código no está completo. Cópialo entero e inténtalo otra vez.');}};},

retos(){box.innerHTML=`<div class="hoja"><h1>Retos</h1><p class="sub">Aquí la intuición suele fallar. Tómate tu tiempo, pide pistas si te atascas y lee la explicación aunque aciertes.</p><div class="dic">${RETOS.map(r=>`<a href="#r-${r.id}"><b>${r.t}</b><span>${r.s}</span>${G.r[r.id]?'<em>Resuelto</em>':''}</a>`).join('')}</div></div>`;},
reto(r){sesion({t:'Reto: '+r.t,volver:'#retos',vt:'Todos los retos',reto:r,cab:()=>`<span>${G.r[r.id]?'Resuelto':r.s}</span>`,saca:()=>[LEC[r.l],r.g]});},

laboratorio(){box.innerHTML=`<div class="hoja"><h1>Laboratorio</h1><p class="sub">${LAB.length} aparatos para tocar. Cambia algo y mira qué pasa: así se entiende antes que con fórmulas.</p>${LAB.map(([id,t,d])=>`<section class="lab" id="x-${id}"><h2>${t}</h2><p>${d}</p><div class="w w-${id}"></div></section>`).join('')}</div>`;LAB.forEach(([id])=>W[id](box.querySelector('.w-'+id)));},

diccionario(){const nor=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');box.innerHTML=`<div class="hoja"><h1>Diccionario</h1><p class="sub">Las palabras raras, dichas en cristiano. Toca una para ir a su lección.</p><label class="ocu" for="busca">Buscar un término</label><input id="busca" type="search" placeholder="Buscar: varianza, Bayes…" autocomplete="off"><div class="dic"></div></div>`;
  const i=box.querySelector('#busca'),f=()=>{const s=nor(i.value.trim()),r=DICC.filter(d=>nor(d[0]+' '+d[1]).includes(s));box.querySelector('.dic').innerHTML=r.map(d=>`<a href="#l-${d[2]}"><b>${d[0]}</b><span>${d[1]}</span></a>`).join('')||'<p>No hay ningún término así. Prueba con una sola palabra.</p>';};i.oninput=f;f();}};

// Una tanda de preguntas: lección, repaso, mezcla o examen.
function sesion(o){let n=0,bien=0,q,l,hecho=false;let ng=0;const fallos=[],teclas=['7','8','9','/','4','5','6','%','1','2','3','−','0',',','⌫'];
  const fin=()=>{const nota=n?bien/n*10:0,ids=[...new Set(fallos)];box.innerHTML=`<div class="hoja fin"><h1>${o.examen?`${N(nota,1)} de 10`:'Tanda terminada'}</h1><p class="sub">${n?`${bien} de ${n} bien. ${nota>=9?'Lo tienes dominado.':nota>=7?'Muy bien; quedan un par de detalles.':nota>=5?'Vas por buen camino. Repasa lo de abajo.':'Todavía verde. Vuelve a las explicaciones: para eso están.'}`:'No has contestado ninguna.'}</p>
    ${ids.length?`<h2>Repasa esto</h2><div class="dic">${ids.map(i=>`<a href="#l-${i}"><b>${LEC[i].t}</b><span>${LEC[i].s}</span></a>`).join('')}</div>`:''}<div class="accion"><a class="btn" href="#practicar" id="b-fin">Volver a practicar</a></div></div>`;box.querySelector('#b-fin').onclick=()=>pinta();window.scrollTo(0,0);};
  const nueva=()=>{if(o.max&&n>=o.max)return fin();hecho=false;let g,ant=q?.q,i=0;[l,g]=o.saca();ng=0;do q=preparar(g());while(q.q===ant&&i++<8);
    const op=q.o&&barajar(q.o.map((t,j)=>({t,j})));
    box.innerHTML=`<div class="hoja ses"><div class="cab"><a class="volver" href="${o.volver}">${o.vt}</a><span>${o.cab?o.cab():o.max?`${n+1} de ${o.max}`:`${bien} de ${n} bien`}</span></div>${o.dif?selDif('de'):''}<p class="de">${o.t}${g.d&&!o.reto?` · ${NOM[g.d].toLowerCase()}`:''}</p>
    <h1 class="preg">${T(q.q)}</h1><div class="resp">${op?`<div class="ops">${op.map(x=>`<button data-j="${x.j}">${T(x.t)}</button>`).join('')}</div>`:`<form><label class="ocu" for="r">Tu respuesta</label><input id="r" inputmode="none" autocomplete="off" placeholder="${q.enPc?'Un porcentaje':q.prob?'1/6, 0,17 o 17 %':'Tu respuesta'}"><div class="tec">${teclas.map(t=>`<button type="button" data-t="${t}" ${t==='⌫'?'aria-label="Borrar"':''}>${t}</button>`).join('')}<button class="ok" aria-label="Comprobar">OK</button></div></form>`}
    <p class="aviso" role="status"></p><div class="bts">${o.examen?'':'<button class="sec" id="b-pis">Una pista</button>'}<button class="sec" id="b-nos">No lo sé</button></div></div><div class="sol" aria-live="polite"></div></div>`;
    const av=box.querySelector('.aviso'),f=box.querySelector('form'),r=box.querySelector('#r');
    const pis=box.querySelector('#b-pis');if(pis)pis.onclick=()=>{const hs=[].concat(q.h);ng++;av.innerHTML=hs.slice(0,ng).map(h=>`<p><b>Pista.</b> ${T(h)}</p>`).join('');pis.textContent='Otra pista';pis.disabled=ng>=hs.length;r?.focus({preventScroll:true});};
    box.querySelectorAll('[name=de]').forEach(i=>i.onchange=()=>{ponDif(+i.value);nueva();box.querySelector('[name=de]:checked').focus({preventScroll:true});});
    box.querySelector('#b-nos').onclick=()=>cierra(false,'',true);
    if(op)box.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{if(hecho)return;b.classList.add(b.dataset.j==='0'?'si':'no');box.querySelector('[data-j="0"]').classList.add('si');cierra(b.dataset.j==='0','',false);});
    else{r.focus({preventScroll:true});box.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const a=r.selectionStart??r.value.length,z=r.selectionEnd??a;if(b.dataset.t==='⌫'){const d=a===z?Math.max(0,a-1):a;r.setRangeText('',d,z,'end');}else r.setRangeText(b.dataset.t,a,z,'end');r.focus({preventScroll:true});});
      f.onsubmit=e=>{e.preventDefault();if(hecho)return;if(!r.value.trim()){av.textContent='Escribe tu respuesta, o pulsa «No lo sé» y te lo explico.';return;}const c=corregir(q,r.value);if(c.r==='nada'){av.textContent='No lo entiendo como número. Vale 1/6, 0,17, 17 % o −3.';return;}r.readOnly=true;r.classList.add(c.r==='ok'?'si':'no');cierra(c.r==='ok',c.nota||c.pista||'',false);};}
    window.scrollTo(0,0);};
  const cierra=(ok,msg,nose)=>{if(hecho)return;hecho=true;n++;const antes=est(l.id).m;if(o.reto){if(ok)G.r[o.reto.id]=1;G.d[hoy()]=(G.d[hoy()]||0)+1;guarda();}else anota(l.id,ok);if(ok)bien++;else fallos.push(l.id);const dom=!antes&&est(l.id).m;
    box.querySelectorAll('.resp .tec,.resp .bts,.resp .aviso').forEach(x=>x.remove());box.querySelectorAll('.ops button').forEach(b=>b.disabled=true);if(nose)box.querySelector('[data-j="0"]')?.classList.add('si');
    if(o.cab)box.querySelector('.cab span').outerHTML=o.cab();
    const s=box.querySelector('.sol'),sg=o.lec&&ORDEN[ORDEN.indexOf(l)+1];
    s.innerHTML=`<div class="ver ${ok?'bien':'mal'}"><h2>${ok?'Correcto':nose?'Vamos a verlo':'No es eso'}</h2>${ok?'':`<p class="res">La respuesta es <b>${T(solucion(q))}</b></p>`}${msg?`<p>${T(msg)}</p>`:''}</div><h3>Por qué</h3>${pasos(q.p)}${ok&&!q.o?`<p class="res">Resultado: <b>${T(solucion(q))}</b></p>`:''}
    ${o.reto?.v?`<section class="lab"><h2>Compruébalo</h2><p>${LAB.find(x=>x[0]===o.reto.v)[2]}</p><div class="w w-${o.reto.v}"></div></section>`:''}${dom?`<p class="dom"><b>Lección dominada.</b> Volverá a salir mañana en el repaso para que no se te olvide.${o.lec&&sg?` <a href="#l-${sg.id}">Pasar a: ${sg.t}</a>`:''}</p>`:''}
    <div class="accion"><button class="btn" id="b-sig">${o.max&&n>=o.max?'Ver resultado':o.reto?ok?'Más retos':'Intentarlo otra vez':ok?'Siguiente':'Probar otro'}</button>${o.lec?'':`<a href="#l-${l.id}" class="mas">Ver la lección: ${l.t}</a>`}</div>`;
    const b=s.querySelector('#b-sig');if(o.reto?.v)W[o.reto.v](s.querySelector('.w'));b.onclick=o.reto&&ok?()=>location.hash='#retos':nueva;b.focus({preventScroll:true});s.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});};
  if(o.resumen)box.onclick=null;
  nueva();if(o.resumen)box.addEventListener('click',box._f=e=>{const a=e.target.closest('.ses .cab .volver');if(a&&n){e.preventDefault();e.stopPropagation();fin();}});}

function pinta(){if(box._f){box.removeEventListener('click',box._f);box._f=null;}
  const h=decodeURIComponent(location.hash.slice(1)),m=h.match(/^([lpr])-(.+)$/),rt=m&&m[1]==='r'&&RETOS.find(x=>x.id===m[2]),l=m&&m[1]!=='r'&&LEC[m[2]],v=rt?'retos':l?'aprender':VISTAS[h]&&!['leccion','ejercicio','reto'].includes(h)?h:'aprender';
  document.querySelectorAll('#menu a').forEach(a=>{const s=a.hash==='#'+(v==='retos'?'practicar':v);a.toggleAttribute('data-on',s);s?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');});
  document.body.classList.toggle('casa',v==='aprender'&&!l);
  if(rt)VISTAS.reto(rt);else if(l)VISTAS[m[1]==='l'?'leccion':'ejercicio'](l);else VISTAS[v]();window.scrollTo(0,0);}
addEventListener('hashchange',pinta);pinta();
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)&&!/claude/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
