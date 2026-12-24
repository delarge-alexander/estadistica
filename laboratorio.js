// Laboratorio: aparatos para tocar y ver qué pasa. Cada uno se dibuja dentro del elemento que recibe.
const LAB=[
['moneda','Lanzar monedas','Lanza de una en una o de mil en mil y mira cómo la proporción de caras se acerca a la mitad.'],
['dados','Los 36 resultados de dos dados','Elige una suma y mira cuántos caminos llevan hasta ella.'],
['pascal','Triángulo de Pascal','Toca un número: te dice de cuántas formas se elige.'],
['datos','Media, mediana y desviación','Toca la regla para poner o quitar datos y mira cómo se mueven los tres números.'],
['bayes','Mil personas y una prueba','Mueve los controles y mira quién hay detrás de un positivo.'],
['binomial','La binomial','Cuántos aciertos salen al repetir algo varias veces.'],
['normal','La campana','Qué parte queda a cierta distancia de la media.'],
['tcl','Medias de dados','Promedia dados y mira cómo nace una campana, cada vez más estrecha.'],
['intervalos','Veinte encuestas','Veinte intervalos de confianza del 95 %. De media, uno falla.'],
['correlacion','Correlación','Mira qué aspecto tiene cada valor de r.'],
['entropia','Entropía de una moneda','Cuánta sorpresa hay según lo trucada que esté.'],
['softmax','Softmax y temperatura','De puntos a probabilidades, con el botón de la creatividad.'],
['gradiente','Descenso de gradiente','Elige el tamaño del paso y baja al valle.'],
['monty','Las tres puertas','Juega cientos de veces y compara cambiar con quedarte.'],
['paseo','Paseos al azar','Quince paseos a cara o cruz. La franja es la distancia típica: la raíz de los pasos.'],
['roc','Mover el corte de un clasificador','A la izquierda, casos normales; a la derecha, fraudes. Decide dónde salta la alarma.']];
const W={};
{
const $=(e,s)=>e.querySelector(s);
const desl=(k,t,a,b,p,v)=>`<label class="desl"><span>${t} <output data-o="${k}"></output></span><input type="range" data-k="${k}" aria-label="${t}" min="${a}" max="${b}" step="${p}" value="${v}"></label>`;
// Conecta los deslizadores: llama a fn con sus valores cada vez que cambian.
const conecta=(el,fn,fmt={})=>{const is=[...el.querySelectorAll('input[type=range]')];const go=()=>{const v={};for(const i of is){v[i.dataset.k]=+i.value;$(el,`[data-o="${i.dataset.k}"]`).textContent=(fmt[i.dataset.k]||(x=>N(x,2)))(+i.value);}fn(v);};is.forEach(i=>i.oninput=go);go();};
const barras=(v,et,on,tx)=>{const m=Math.max(...v)||1;return `<div class="cols">${v.map((x,i)=>`<div class="${on&&on(i)?'on':''}"><small>${tx?tx(x,i):''}</small><i style="height:${Math.max(x?2:0,x/m*120)}px"></i><b>${et(i)}</b></div>`).join('')}</div>`;};
const p100=x=>N(x*100,1)+' %';
const gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());

W.moneda=el=>{let c=0,n=0,h=[],u=[];
  el.innerHTML='<div class="mon"></div><svg class="lin" viewBox="0 0 300 110" role="img" aria-label="Proporción de caras según aumentan los lanzamientos"></svg><p class="dice"></p><div class="bts"><button data-n="1">Lanzar 1</button><button data-n="10">10</button><button data-n="100">100</button><button data-n="1000">1.000</button><button data-n="0" class="sec">Reiniciar</button></div>';
  const pinta=()=>{$(el,'.mon').innerHTML=(u.length?u:[1,0,1]).map(x=>`<span class="${x?'':'x'}">${x?'C':'X'}</span>`).join('');
    const p=h.length>1?h.map((y,i)=>`${10+i/(h.length-1)*280},${100-y*90}`).join(' '):'';
    $(el,'svg').innerHTML=`<line x1="10" x2="290" y1="55" y2="55" class="ref"/><text x="290" y="50" text-anchor="end">50 %</text><polyline points="${p}"/>`;
    $(el,'.dice').innerHTML=n?`<b>${N(c)}</b> ${c===1?'cara':'caras'} en <b>${N(n)}</b> ${n===1?'lanzamiento':'lanzamientos'}: <b>${p100(c/n)}</b>. Diferencia con la mitad exacta: ${N(Math.abs(c-n/2),1)}.`:'C es cara y X es cruz. Lanza la primera.';};
  el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.n;if(!k){c=n=0;h=[];u=[];}else{u=[];for(let i=0;i<k;i++){const r=R(0,1);c+=r;n++;if(k-i<=12)u.push(r);h.push(c/n);}if(h.length>400)h=h.filter((_,i)=>i%Math.ceil(h.length/300)===0||i===h.length-1);}pinta();};pinta();};

W.dados=el=>{let s=7;const cara=n=>{const m={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]}[n];return `<svg viewBox="0 0 30 30" class="d"><rect x="1" y="1" width="28" height="28" rx="6"/>${m.map(i=>`<circle cx="${8+i%3*7}" cy="${8+(i/3|0)*7}" r="2.6"/>`).join('')}</svg>`;};
  const pinta=()=>{const c=6-Math.abs(7-s);el.innerHTML=`<div class="sumas" role="group" aria-label="Suma">${Array.from({length:11},(_,i)=>`<button data-s="${i+2}" aria-pressed="${i+2===s}">${i+2}</button>`).join('')}</div><div class="g36"><span></span>${[1,2,3,4,5,6].map(cara).join('')}${[1,2,3,4,5,6].map(i=>cara(i)+[1,2,3,4,5,6].map(j=>`<i class="${i+j===s?'on':''}">${i+j}</i>`).join('')).join('')}</div><p class="dice">La suma ${s} tiene <b>${c}</b> ${c>1?'caminos':'camino'} de 36: ${T(S(c,36))}, un <b>${p100(c/36)}</b>.</p>`;};
  el.onclick=e=>{const b=e.target.closest('[data-s]');if(b){s=+b.dataset.s;pinta();$(el,`[data-s="${s}"]`).focus();}};pinta();};

W.pascal=el=>{let n=4,k=2;const pinta=()=>{const t=2**n;el.innerHTML=`<div class="pas">${Array.from({length:8},(_,i)=>`<div>${Array.from({length:i+1},(_,j)=>`<button data-c="${i},${j}" class="${i===n&&j===k?'on':i===n-1&&(j===k||j===k-1)?'pa':''}" aria-label="Fila ${i}, posición ${j}: ${comb(i,j)}">${comb(i,j)}</button>`).join('')}</div>`).join('')}</div><p class="dice">Hay <b>${comb(n,k)}</b> ${comb(n,k)>1?'formas':'forma'} de elegir ${k} de ${n}.${k&&k<n?` Es la suma de los dos de encima: ${comb(n-1,k-1)} + ${comb(n-1,k)}.`:''} Con ${n} ${n===1?'moneda':'monedas'}, sacar exactamente ${k} ${k===1?'cara':'caras'} es ${T(Q(comb(n,k),t))}, un ${p100(comb(n,k)/t)}.</p>`;};
  el.onclick=e=>{const b=e.target.closest('[data-c]');if(b){[n,k]=b.dataset.c.split(',').map(Number);pinta();$(el,`[data-c="${n},${k}"]`).focus();}};pinta();};

W.datos=el=>{let d=[3,5,6,6,10];const pinta=()=>{const o=[...d].sort((a,b)=>a-b),n=d.length,m=n?suma(d)/n:0,md=n?(o[(n-1)>>1]+o[n>>1])/2:0,sd=n?Math.sqrt(suma(d.map(x=>(x-m)**2))/n):0;const x=v=>(v+.5)/21*100;
    el.innerHTML=`<div class="reg"><div class="rango" style="left:${Math.max(0,x(m-sd))}%;width:${Math.min(100,x(m+sd))-Math.max(0,x(m-sd))}%"></div><div class="mk" style="left:${x(m)}%"></div><div class="pts">${Array.from({length:21},(_,i)=>`<button data-v="${i}" aria-label="Valor ${i}: ${d.filter(y=>y===i).length} datos. Tocar para añadir">${'<u></u>'.repeat(d.filter(y=>y===i).length)}<b>${i%5?'':i}</b></button>`).join('')}</div></div>
    <div class="tres"><span><b>${n?N(m,2):'–'}</b>media (raya)</span><span><b>${n?N(md,1):'–'}</b>mediana</span><span><b>${n?N(sd,2):'–'}</b>desviación típica (franja)</span></div><div class="bts"><button data-a="juntos">Juntos</button><button data-a="lejos">Repartidos</button><button data-a="raro">Uno exagerado</button><button data-a="quitar" class="sec">Quitar el último</button></div>`;};
  el.onclick=e=>{const v=e.target.closest('[data-v]'),a=e.target.closest('[data-a]');if(v){const x=+v.dataset.v;if(d.filter(y=>y===x).length<6)d.push(x);pinta();$(el,`[data-v="${x}"]`).focus();}else if(a){const k=a.dataset.a;if(k==='quitar')d.pop();else d={juntos:[9,10,10,10,11],lejos:[0,5,10,15,20],raro:[3,3,4,5,20]}[k];pinta();$(el,`[data-a="${k}"]`).focus();}};pinta();};

W.bayes=el=>{el.innerHTML=desl('e','Enfermos',1,50,1,1)+desl('s','Enfermos que dan positivo',50,100,1,90)+desl('f','Sanos que dan positivo por error',0,30,1,9)+'<div class="mil" role="img" aria-label="Mil personas coloreadas según enfermedad y resultado"></div><p class="ley"><i class="tp"></i>enfermo, positivo <i class="fn"></i>enfermo, negativo <i class="fp"></i>sano, positivo <i class="tn"></i>sano, negativo</p><p class="dice"></p>';
  const pc=x=>x+' %';conecta(el,v=>{const E=v.e*10,tp=Math.round(E*v.s/100),fp=Math.round((1000-E)*v.f/100);$(el,'.mil').innerHTML=['tp','fn','fp','tn'].map((c,i)=>`<i class="${c}"></i>`.repeat([tp,E-tp,fp,1000-E-fp][i])).join('');
    $(el,'.dice').innerHTML=`Dan positivo ${tp} enfermos y ${fp} sanos. Si das positivo, la probabilidad de estar enfermo es ${tp} de ${tp+fp}: <b>${p100(tp/(tp+fp))}</b>.`;},{e:pc,s:pc,f:pc});};

W.binomial=el=>{el.innerHTML=desl('n','Intentos',1,20,1,10)+desl('p','Probabilidad de acierto',5,95,5,50)+'<div class="z"></div><p class="dice"></p>';
  conecta(el,({n,p})=>{p/=100;const v=Array.from({length:n+1},(_,k)=>comb(n,k)*p**k*(1-p)**(n-k)),m=n*p,s=Math.sqrt(n*p*(1-p));$(el,'.z').innerHTML=barras(v,i=>i,i=>Math.abs(i-m)<=s,x=>n<13?N(x*100,0):'');
    $(el,'.dice').innerHTML=`Media: ${n} × ${N(p)} = <b>${N(m,2)}</b>. Desviación típica: <b>${N(s,2)}</b>. Resaltado, lo que queda a menos de una desviación.${n<13?' Encima, el porcentaje.':''}`;},{p:x=>x+' %'});};

W.normal=el=>{el.innerHTML=desl('z','Desviaciones a cada lado',0,3.5,.1,1)+'<svg class="lin" viewBox="0 0 300 120" role="img" aria-label="Campana con la zona central marcada"></svg><p class="dice"></p>';
  const X=z=>150+z*36,Y=z=>105-90*Math.exp(-z*z/2);const erf=x=>{let s=0;for(let i=0;i<400;i++){const t=(i+.5)/400*x;s+=Math.exp(-t*t/2);}return s*x/400*2/Math.sqrt(2*Math.PI);};
  const c=(a,b)=>Array.from({length:81},(_,i)=>a+(b-a)*i/80).map(z=>`${X(z)},${Y(z)}`).join(' ');
  conecta(el,({z})=>{const a=erf(z);$(el,'svg').innerHTML=`<polygon class="ar" points="${X(-z)},105 ${c(-z,z)} ${X(z)},105"/><polyline points="${c(-4,4)}"/>${[-3,-2,-1,0,1,2,3].map(i=>`<text x="${X(i)}" y="118" text-anchor="middle">${N(i)}</text>`).join('')}`;
    $(el,'.dice').innerHTML=`Dentro: <b>${p100(a)}</b>. Fuera, ${p100((1-a)/2)} por cada lado.`;});};

W.tcl=el=>{let h=[];el.innerHTML=desl('n','Dados en cada media',1,30,1,1)+'<div class="z"></div><p class="dice"></p><div class="bts"><button data-n="1">1 media</button><button data-n="100">100</button><button data-n="2000">2.000</button></div>';let n=1;
  const pinta=()=>{const v=Array(21).fill(0);h.forEach(x=>v[Math.round((x-1)*4)]++);$(el,'.z').innerHTML=barras(n===1?[1,2,3,4,5,6].map(i=>v[(i-1)*4]):v,i=>n===1?i+1:i%4?'':1+i/4);
    const m=suma(h)/h.length,s=Math.sqrt(suma(h.map(x=>(x-m)**2))/h.length);$(el,'.dice').innerHTML=`<b>${N(h.length)}</b> medias. Se reparten alrededor de <b>${N(m,2)}</b> con desviación <b>${N(s,2)}</b>. La teoría dice 1,71 ÷ √${n} ≈ ${N(1.7078/Math.sqrt(n),2)}.`;};
  const mas=k=>{for(let i=0;i<k;i++){let s=0;for(let j=0;j<n;j++)s+=R(1,6);h.push(s/n);}pinta();};
  conecta(el,v=>{n=v.n;h=[];mas(500);});el.onclick=e=>{const b=e.target.closest('button');if(b)mas(+b.dataset.n);};};

W.intervalos=el=>{const pinta=()=>{let f=0;const l=Array.from({length:20},()=>{const m=50+gauss()*5,ok=Math.abs(m-50)<=9.8;if(!ok)f++;return `<div class="${ok?'':'mal'}"><i style="left:${(m-9.8-20)/60*100}%;width:${19.6/60*100}%"></i></div>`;}).join('');
    el.innerHTML=`<div class="ints" role="img" aria-label="Veinte intervalos, ${f} no contienen el valor real">${l}<em></em></div><p class="dice">La línea es el valor real, que en la vida no verías. ${f?`<b>${f}</b> de 20 ${f>1?'intervalos no lo atrapan':'intervalo no lo atrapa'}`:'Esta vez los 20 lo atrapan'}. A la larga falla 1 de cada 20.</p><div class="bts"><button>Repetir las 20 encuestas</button></div>`;};
  el.onclick=e=>{if(e.target.closest('button')){pinta();$(el,'button').focus();}};pinta();};

W.correlacion=el=>{const z=Array.from({length:70},()=>[gauss(),gauss()]);el.innerHTML=desl('r','Correlación r',-1,1,.05,.7)+'<svg class="lin nube" viewBox="0 0 300 200" role="img" aria-label="Nube de puntos"></svg><p class="dice"></p>';
  const cl=(x,a,b)=>Math.max(a,Math.min(b,x));conecta(el,({r})=>{$(el,'svg').innerHTML=`<line class="ref" x1="${150-3*45}" x2="${150+3*45}" y1="${100+3*r*30}" y2="${100-3*r*30}"/>`+z.map(([a,b])=>`<circle cx="${cl(150+a*45,6,294)}" cy="${cl(100-(r*a+Math.sqrt(1-r*r)*b)*30,6,194)}" r="4"/>`).join('');
    $(el,'.dice').innerHTML=`r² = <b>${p100(r*r)}</b> de la variación va acompañada. ${Math.abs(r)<.15?'Sin tendencia: una nube.':r>0?'Cuando una sube, la otra suele subir.':'Cuando una sube, la otra suele bajar.'}`;});};

W.entropia=el=>{el.innerHTML=desl('p','Probabilidad de cara',0,100,1,50)+'<svg class="lin" viewBox="0 0 300 120" role="img" aria-label="Curva de entropía"></svg><p class="dice"></p>';const l=x=>x?-Math.log2(x):0,H=p=>p*l(p)+(1-p)*l(1-p);
  conecta(el,({p})=>{p/=100;$(el,'svg').innerHTML=`<polyline points="${Array.from({length:101},(_,i)=>`${10+i*2.8},${110-H(i/100)*95}`).join(' ')}"/><circle cx="${10+p*280}" cy="${110-H(p)*95}" r="7"/>`;
    $(el,'.dice').innerHTML=`Entropía: <b>${N(H(p),2)} bits</b>. ${p>0?`Si sale cara, ${N(l(p),2)} bits de sorpresa`:'La cara es imposible'}; ${p<1?`si sale cruz, ${N(l(1-p),2)}`:'la cruz es imposible'}.`;},{p:x=>x+' %'});};

W.softmax=el=>{el.innerHTML=desl('a','Puntos de «gato»',-3,5,.5,3)+desl('b','Puntos de «perro»',-3,5,.5,2)+desl('c','Puntos de «pez»',-3,5,.5,0)+desl('t','Temperatura',.1,5,.1,1)+'<div class="hb"></div>';
  conecta(el,({a,b,c,t})=>{const m=Math.max(a,b,c),e=[a,b,c].map(x=>Math.exp((x-m)/t)),s=suma(e);$(el,'.hb').innerHTML=e.map((x,i)=>`<div><span>${['gato','perro','pez'][i]}</span><i><u style="width:${x/s*100}%"></u></i><b>${p100(x/s)}</b></div>`).join('');});};

W.monty=el=>{let c=[0,0],q=[0,0];const pinta=()=>{el.innerHTML=`<div class="hb an">${[['Cambiar',c],['Quedarse',q]].map(([t,[g,n]])=>`<div><span>${t}</span><i><u style="width:${n?g/n*100:0}%"></u></i><b>${n?p100(g/n):'–'}</b></div>`).join('')}</div><p class="dice">${c[1]||q[1]?`Cambiando: ${N(c[0])} coches en ${N(c[1])} partidas. Quedándote: ${N(q[0])} en ${N(q[1])}.`:'Aún no has jugado ninguna partida.'}</p><div class="bts"><button data-m="c1">Cambiar 1 vez</button><button data-m="c100">Cambiar 100</button><button data-m="q100">Quedarse 100</button><button data-m="0" class="sec">Reiniciar</button></div>`;};
  el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const m=b.dataset.m;if(m==='0'){c=[0,0];q=[0,0];}else for(let i=0;i<+m.slice(1);i++){const acierto=R(0,2)===R(0,2);if(m[0]==='c'){c[1]++;if(!acierto)c[0]++;}else{q[1]++;if(acierto)q[0]++;}}pinta();$(el,`[data-m="${m}"]`).focus();};pinta();};

W.paseo=el=>{let n=100;el.innerHTML=desl('n','Pasos',20,400,20,100)+'<svg class="lin" viewBox="0 0 300 160" role="img" aria-label="Quince paseos aleatorios"></svg><p class="dice"></p><div class="bts"><button>Otros quince paseos</button></div>';
  const pinta=()=>{const Y=v=>80-v*25/Math.sqrt(n),X=i=>8+i/n*284,b=Array.from({length:41},(_,i)=>i*n/40);let fin=[];const l=Array.from({length:15},()=>{let s=0;const p=['8,80'],k=Math.max(1,Math.round(n/100));for(let i=1;i<=n;i++){s+=R(0,1)?1:-1;if(i%k===0||i===n)p.push(`${X(i).toFixed(1)},${Y(s)}`);}fin.push(s);return `<polyline points="${p.join(' ')}"/>`;}).join('');
    $(el,'svg').innerHTML=`<polygon class="ar" points="${b.map(i=>`${X(i)},${Y(Math.sqrt(i))}`).join(' ')} ${b.reverse().map(i=>`${X(i)},${Y(-Math.sqrt(i))}`).join(' ')}"/><g class="fino">${l}</g>`;
    $(el,'.dice').innerHTML=`Tras ${n} pasos, lo típico es acabar a unos √${n} ≈ <b>${N(Math.sqrt(n),1)}</b> del inicio. Aquí, ${fin.filter(x=>Math.abs(x)<=Math.sqrt(n)).length} de 15 han acabado dentro de la franja; a la larga son dos de cada tres.`;};
  conecta(el,v=>{n=v.n;pinta();});$(el,'button').onclick=pinta;};

W.roc=el=>{el.innerHTML=desl('s','Separación entre grupos',0,4,.1,1.5)+desl('c','Corte de la alarma',-3,6,.1,.8)+'<svg class="lin" viewBox="0 0 300 120" role="img" aria-label="Dos campanas y el corte"></svg><svg class="lin roc" viewBox="0 0 160 160" role="img" aria-label="Curva ROC con el punto actual"></svg><p class="dice"></p>';
  const F=x=>{let s=0;const h=(x+8)/300;if(h<=0)return 0;for(let i=0;i<300;i++){const t=-8+(i+.5)*h;s+=Math.exp(-t*t/2);}return Math.min(1,s*h/Math.sqrt(2*Math.PI));};
  conecta(el,({s,c})=>{const X=z=>30+(z+3)*26,g=m=>Array.from({length:91},(_,i)=>-3.8+i*.12).map(z=>`${X(z)},${110-85*Math.exp(-((z-m)**2)/2)}`).join(' '),vp=1-F(c-s),fp=1-F(c);
    const [a,b]=el.querySelectorAll('svg');a.innerHTML=`<polyline class="gris" points="${g(0)}"/><polyline points="${g(s)}"/><line x1="${X(c)}" x2="${X(c)}" y1="8" y2="114" class="cor"/>`;
    b.innerHTML=`<line class="ref" x1="10" y1="150" x2="150" y2="10"/><polyline points="${Array.from({length:61},(_,i)=>-4+i*.2).map(k=>`${10+(1-F(k))*140},${150-(1-F(k-s))*140}`).join(' ')}"/><circle cx="${10+fp*140}" cy="${150-vp*140}" r="5"/>`;
    $(el,'.dice').innerHTML=`Pillas el <b>${p100(vp)}</b> de los fraudes y acusas al <b>${p100(fp)}</b> de los normales. Área bajo la curva: <b>${N(F(s/Math.SQRT2),2)}</b>, que no cambia al mover el corte.`;});};

W.gradiente=el=>{let x=4,h=[4],l=.1;el.innerHTML=desl('l','Tasa de aprendizaje',.01,1.1,.01,.1)+'<svg class="lin" viewBox="0 0 300 140" role="img" aria-label="Valle con forma de parábola y los pasos dados"></svg><p class="dice"></p><div class="bts"><button data-g="1">Dar un paso</button><button data-g="10">10 pasos</button><button data-g="0" class="sec">Volver arriba</button></div>';
  const X=v=>150+v*24,Y=v=>128-v*v*4;const pinta=()=>{$(el,'svg').innerHTML=`<polyline points="${Array.from({length:101},(_,i)=>-5.4+i*.108).map(v=>`${X(v)},${Y(v)}`).join(' ')}"/><polyline class="ref" points="${h.map(v=>`${X(v)},${Y(v)}`).join(' ')}"/><circle cx="${X(x)}" cy="${Y(x)}" r="7"/>`;
    $(el,'.dice').innerHTML=Math.abs(x)>5.4?'¡Se ha salido del valle! Con pasos tan grandes, cada salto te deja más arriba. Vuelve arriba y baja la tasa.':`Paso ${h.length-1}. Posición ${N(x,3)}, pendiente 2x = ${N(2*x,3)}, error x² = <b>${N(x*x,3)}</b>.`;};
  conecta(el,v=>{l=v.l;pinta();});el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.g;if(!k){x=4;h=[4];}for(let i=0;i<k&&Math.abs(x)<=5.4;i++){x-=l*2*x;h.push(x);}pinta();};};
}
