// Herramientas comunes: azar, formato de números y corrección de respuestas.
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));          // entero al azar entre a y b
const P=a=>a[Math.floor(Math.random()*a.length)];            // un elemento al azar
const barajar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const mcd=(a,b)=>b?mcd(b,a%b):Math.abs(a);
const fact=n=>n<2?1:n*fact(n-1);
const comb=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r);};
const suma=a=>a.reduce((x,y)=>x+y,0);
// Número con coma decimal y puntos de millar, como se escribe en España.
const N=(x,d=4)=>{let s=Math.abs(+x.toFixed(d)).toFixed(d);if(d)s=s.replace(/\.?0+$/,'');let [e,m]=s.split('.');e=e.replace(/\B(?=(\d{3})+(?!\d))/g,'.');return (x<0&&+x.toFixed(d)!==0?'−':'')+e+(m?','+m:'');};
const Q=(n,d)=>`{${N(n)}/${N(d)}}`;                          // fracción tal cual
const f=(n,d)=>{const g=mcd(n,d);n/=g;d/=g;return d===1?N(n):Q(n,d);}; // simplificada
const S=(n,d)=>mcd(n,d)>1?`${Q(n,d)} = ${f(n,d)}`:Q(n,d);     // tal cual = simplificada
const casi=(x,d)=>Math.abs(+x.toFixed(d)-x)<1e-9;
const E=(x,d=2)=>(casi(x,d)?'= ':'≈ ')+N(x,d);                // «= 0,5» o «≈ 0,33»
const pc=(n,d=1)=>{const x=n/d*100;return (casi(x,1)?'= ':'≈ ')+N(x,1)+' %';};

// De texto con marcas a HTML: {1/6} es una fracción, 2^5 una potencia, **x** negrita.
const T=s=>String(s)
  .replace(/\{([^{}\/]+)\/([^{}]+)\}/g,(m,a,b)=>`<span class="fr"><span>${a}</span><span class="v">/</span><span>${b}</span></span>`)
  .replace(/\^(\([^)]+\)|[\wáéíóú−]+)/g,(m,a)=>`<sup>${a.replace(/^\(|\)$/g,'')}</sup>`)
  .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
  .replace(/(\d) %/g,'$1&nbsp;%').replace(/(\d) €/g,'$1&nbsp;€');

// Deja una pregunta en forma estándar: v = valor correcto, prob = si admite porcentajes.
function preparar(q){
  if(q.o)return q;
  if(Array.isArray(q.a)){q.v=q.a[0]/q.a[1];q.prob=q.k!=='n';}
  else if(q.pc!==undefined){q.v=q.pc/100;q.prob=true;q.enPc=true;}
  else{q.v=q.a;q.prob=q.k==='p';}
  return q;
}
// Cómo se enseña la solución.
function solucion(q){
  if(q.o)return q.o[0];
  const u=q.u?' '+q.u:'';
  if(q.enPc)return `${N(q.pc,2)} %`;
  if(Array.isArray(q.a)){
    const s=f(...q.a);
    if(q.prob)return q.v===0||q.v===1?`${s} (${N(q.v*100)} %)`:`${s} ${pc(...q.a)}`;
    return s.includes('/')?`${s} ${E(q.v,3)}${u}`:s+u;
  }
  return (q.tol?'≈ ':'')+N(q.v,4)+u;
}
// Lee lo que escribe la persona. Devuelve las lecturas posibles o null si no es un número.
function leer(txt){
  let t=String(txt).trim().replace(/[−–—]/g,'-').replace(/\s+/g,' ').replace(/€|euros?|bits?|puntos?/gi,'').trim();
  let pct=false;if(/%$/.test(t)){pct=true;t=t.slice(0,-1).trim();}
  const uno=s=>{ // un número suelto: «1.000» puede ser mil o uno
    s=s.trim();const r=[];
    if(/^[-+]?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)){const y=s.replace(/\./g,'').replace(',','.');r.push([+y,(y.split('.')[1]||'').length]);}
    if(/^[-+]?(\d+([.,]\d*)?|[.,]\d+)$/.test(s)){const y=s.replace(',','.');r.push([+y,(y.split('.')[1]||'').length]);}
    return r;
  };
  let m,out=[];
  if(m=t.match(/^(-?)(\d+) (\d+) ?\/ ?(\d+)$/)){if(+m[4])out.push({v:(m[1]?-1:1)*(+m[2]+m[3]/m[4]),dec:99,frac:true});}
  else if(m=t.match(/^([^\/:]+)[\/:]([^\/:]+)$/)){const a=uno(m[1]),b=uno(m[2]);for(const x of a)for(const y of b)if(y[0])out.push({v:x[0]/y[0],dec:99,frac:true});}
  else for(const x of uno(t))out.push({v:x[0],dec:x[1]});
  if(!out.length)return null;
  if(pct)out=out.map(o=>({v:o.v/100,dec:o.dec+2,pct:true}));
  return out;
}
const cifras=v=>v===0?0:Math.abs(v).toPrecision(12).replace(/e.*/,'').replace('.','').replace(/^0+/,'').replace(/0+$/,'').length;
// Corrige. r: 'ok' | 'mal' | 'nada' (no se entiende). nota: aclaración. pista: por qué falla.
function corregir(q,txt){
  const l=leer(txt);if(!l)return{r:'nada'};
  const eps=1e-9*Math.max(1,Math.abs(q.v));
  const ley=[...l];
  if(q.prob)for(const o of l)if(!o.pct&&!o.frac&&Math.abs(o.v)>=(q.enPc&&q.v<.01-1e-9?0:1))ley.push({v:o.v/100,dec:o.dec+2,falta:!q.enPc});
  for(const o of ley){
    const e=Math.abs(o.v-q.v);
    if(e<=eps)return{r:'ok',nota:o.falta?'Te ha faltado el signo %. Sin él, estarías diciendo un número mayor que 1, y una probabilidad nunca pasa de 1.':''};
    if(q.tol&&e<=q.tol+eps)return{r:'ok',nota:e>1e-6?'Tu aproximación es buena.':''};
    if(!o.frac&&o.dec>=(q.prob?2:1)&&cifras(o.v)>=2&&e<0.5*10**-o.dec+(o.dec>=(q.prob?3:2)?1e-9:-1e-9))return{r:'ok',nota:'Has redondeado bien.'};
  }
  for(const [v,msg] of q.w||[])if(Math.abs(v-q.v)>1e-9)for(const o of ley)if(Math.abs(o.v-v)<=eps||(!o.frac&&o.dec>=2&&Math.abs(o.v-v)<0.5*10**-o.dec))return{r:'mal',pista:msg};
  if(ley.some(o=>q.v&&Math.abs(o.v-q.v)/Math.abs(q.v)<.06))return{r:'mal',pista:'Te has quedado muy cerca: seguramente la idea es buena y se ha escapado una cuenta.'};
  if(q.prob&&!q.libre&&l.every(o=>o.v<0||(o.v>1&&(o.pct||o.frac))))return{r:'mal',pista:'Una probabilidad siempre está entre 0 (imposible) y 1 (seguro). Si sale fuera, hay que repasar las cuentas.'};
  return{r:'mal'};
}
const CURSO=[];
const nivel=(id,t,d,l)=>CURSO.push({id,t,d,l});

