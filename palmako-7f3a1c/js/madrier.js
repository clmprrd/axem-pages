(()=>{const d=document,Q=s=>d.querySelector(s),A=s=>[...d.querySelectorAll(s)],cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,pr=(t,a,b)=>cl((t-a)/(b-a)),eo=k=>k>=1?1:k<=0?0:1-2**(-10*k),io=k=>k*k*(3-2*k);
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* force : choix fait à la main (ou par la vidéo) */
const force={teinte:null,piece:null};
const P=id=>{const r=Q(id).getBoundingClientRect();return{p:cl(-r.top/Math.max(1,r.height-innerHeight)),e:cl((innerHeight-r.top)/innerHeight),vu:r.bottom>0&&r.top<innerHeight}};
const mur=A('#mur .mad'),titre=Q('#titre'),leg=Q('#legende1'),coin=Q('#coinimg'),pts=A('#coin .pt'),lame=Q('#lame'),mmv=Q('#mmv'),dit=Q('#dit'),comp=A('#compar div'),
 couches=A('#teinte .couche'),boutons=A('#choix button'),bains=A('#cuve img'),noms=A('#bainnom button'),figs=A('#pieces figure'),envies=A('#envies button'),vues=A('#vues figure'),chif=A('#chiffres .mad'),emp=A('#empile>*');
const EP=[[19,'Les chalets de loisir en madriers commencent à 19 mm de paroi.'],[34,'À partir de 34 mm : double languette, un abri plus chaud.'],[44,'44 mm : le pavillon Hanna et l\'Andrea.'],[70,'Jusqu\'à 70 mm pour les chalets en madriers.'],[160,'160 mm : l\'élément de mur de la tiny house Johanna.']];
/* sept lames de madrier : la nouvelle image entre en quinconce */
function lames(k){const n=7,s=[];for(let q=0;q<n;q++){const y0=q*100/n,y1=(q+1)*100/n,u=eo(pr(k,q*.04,.5+q*.04))*100;s.push(...(q%2?[`${100-u}% ${y0}%`,`100% ${y0}%`,`100% ${y1}%`,`${100-u}% ${y1}%`,`100% ${y1}%`]:[`0% ${y0}%`,`${u}% ${y0}%`,`${u}% ${y1}%`,`0% ${y1}%`,`0% ${y1}%`]))}return`polygon(${s.join(',')})`}
function maj(){const W=innerWidth,H=innerHeight,tel=W<=820;
 /* 1 : le mur s'ouvre, une lame à gauche, une à droite */
 {const{p}=P('#accueil');const ouvre=[.10,.0,.20,.04,.14,.02,.08];const depart=tel?[0,0,0,0,-112,-112,-112]:[-42,-47,-43,-48,-45,-68,-96];mur.forEach((m,i)=>{const k=io(pr(p,.03+ouvre[i]*1.4,.42+ouvre[i]*1.4));m.style.transform=`translateX(${mix(depart[i],-112,k)}%)`});
  const t=io(pr(p,.02,.3));titre.style.transform=`translateY(${-t*H*.9}px)`;titre.style.visibility=t<1?'visible':'hidden';leg.style.visibility=p>.55?'visible':'hidden';leg.style.transform=`translateY(${(1-eo(pr(p,.55,.75)))*220}px)`;
  const pl=Q('#accueil .plein');pl.style.transform=`scale(${1.09-.09*io(pr(p,0,.9))})`;/* téléphone : la photo monte avec le titre, jamais de vide au-dessus */const u=io(pr(p,0,.06));pl.style.top=tel?`calc(${59*(1-u)}% + ${72*u}px)`:"";pl.style.height=tel?"41%":""}
 /* 2 : le coin avance */
 {const{p,e}=P('#coin');coin.style.transform=`translate(${(1-eo(e))*30}vw,0) scale(${1+.22*io(p)})`;pts.forEach((x,i)=>{const k=eo(pr(p,.04+i*.2,.3+i*.2));x.style.transform=`translateX(${(k-1)*60}px)`;x.style.opacity=k})}
 /* 3 : la lame grossit à l'échelle */
 {const{p}=P('#epais');const n=EP.length,x=cl(p*1.12-.02)*(n-1),i=Math.min(n-2,Math.floor(x)),f=io(pr(x-i,.45,1)),v=mix(EP[i][0],EP[i+1][0],f),j=f>.5?i+1:i;
  const hj=Q('#jauge').clientHeight||300;lame.style.height=Math.max(20,v/160*Math.min(hj*.94,H*.4))+'px';mmv.textContent=EP[j][0];dit.textContent=EP[j][1];comp.forEach(c=>c.classList.toggle('on',+c.style.getPropertyValue('--h')===EP[j][0]))}
 /* 4 : la teinte, balayée par un madrier debout */
 {const{p}=P('#teinte');let a,b,k;if(force.teinte){[a,b,k]=force.teinte}else{const x=cl(p*1.14-.04)*3,i=Math.min(2,Math.floor(x));a=i;b=i+1;k=io(pr(x-i,.3,.85))}
  couches.forEach((c,i)=>{const z=i===b&&k>0?2:i===a?1:0;c.style.zIndex=z;c.style.visibility=z?'visible':'hidden';c.style.clipPath=z===2&&k<1?lames(k):'none'});
  const sel=k>.08?b:a;boutons.forEach((x,i)=>{x.classList.toggle('on',i===sel);x.setAttribute('aria-pressed',i===sel)})}
 /* 5 : le bain monte */
 {const{p}=P('#bains');const x=cl(p*1.12-.02)*3,i=Math.min(2,Math.floor(x)),k=io(pr(x-i,.25,.9));bains.forEach((m,j)=>{m.style.visibility=j===i||(j===i+1&&k>0)?'visible':'hidden';m.style.clipPath=j===i+1?`inset(${(1-k)*100}% 0 0 0)`:j===i?`inset(0 0 ${k*100}% 0)`:'none'});
 const sel=k>.5?i+1:i;noms.forEach((n,j)=>n.classList.toggle('on',j===sel))}
 /* 6 : la pièce */
 {const{p}=P('#pieces');let a,b,k;if(force.piece){[a,b,k]=force.piece}else{const x=cl(p*1.12-.02)*3,i=Math.min(2,Math.floor(x));a=i;b=i+1;k=io(pr(x-i,.4,.9))}
  figs.forEach((f,j)=>{const z=j===b&&k>0?2:j===a?1:0;f.style.zIndex=z;f.style.visibility=z?'visible':'hidden';
   /* sept lames : la nouvelle pièce entre en lames */
   if(z===2&&k<1)f.style.clipPath=lames(k);else f.style.clipPath='none';
   f.firstElementChild.style.transform=`scale(${1.1-.1*cl(p*1.1)})`;});
  const sel=k>.08?b:a;A('#pieces .leg').forEach((c,j)=>c.style.visibility=j===sel?'visible':'hidden');envies.forEach((x,i)=>{x.classList.toggle('on',i===sel);x.setAttribute('aria-pressed',i===sel)})}
 /* 7 : les trois plans se posent */
 {const{p,e}=P('#kit');vues.forEach((v,i)=>{const k=eo(pr(e*.5+p*.8,.1+i*.12,.7+i*.12));v.style.transform=`translateY(${(1-k)*70}vh) rotate(${(1-k)*(i-1)*14}deg)`})}
 /* 8 : les chiffres s'emboîtent */
 {const{p,e}=P('#preuves');chif.forEach((c,i)=>{const k=eo(pr(e*.45+p*.9,.12+i*.1,.62+i*.1));c.style.transform=`translateX(${(1-k)*(i%2?1:-1)*110}vw)`});Q('#usine').style.transform=`scale(${1.18-.18*cl(e*.4+p*.8)})`}
 {const r=Q('#empile').getBoundingClientRect(),e=cl((H-r.top)/(H*.7));emp.forEach((c,i)=>{const k=eo(pr(e,i*.12,.6+i*.12));c.style.transform=`translateX(${(1-k)*(i%2?1:-1)*105}%)`})}
}
/* gestes : choisir sa teinte, choisir sa pièce */
let anim={};function choisir(cle,i,list){const de=list.findIndex(x=>x.classList.contains('on'));if(i===de)return;const t0=performance.now();anim[cle]=t0;(function q(t){if(anim[cle]!==t0)return;const k=calme?1:cl((t-t0)/600);force[cle]=[de,i,Math.max(.001,io(k))];maj();if(k<1)requestAnimationFrame(q)})(t0)}
boutons.forEach(b=>b.addEventListener('click',()=>choisir('teinte',+b.dataset.i,boutons)));envies.forEach(b=>b.addEventListener('click',()=>choisir('piece',+b.dataset.i,envies)));
/* dès qu'on refait défiler d'un écran, le défilement reprend la main */
let dernier=scrollY,att=false;addEventListener('scroll',()=>{if(Math.abs(scrollY-dernier)>innerHeight*.35){force.teinte=force.piece=null;dernier=scrollY}if(!att){att=true;requestAnimationFrame(()=>{att=false;maj()})}},{passive:true});
['click'].forEach(ev=>addEventListener(ev,()=>dernier=scrollY,true));
/* les teintes du bain et le menu mènent au bon moment de la section */
function aller(id,p){const s=Q(id);scrollTo({top:s.getBoundingClientRect().top+scrollY+p*(s.offsetHeight-innerHeight),behavior:calme?'auto':'smooth'})}
noms.forEach((n,i)=>n.addEventListener('click',()=>aller('#bains',i<3?(i/3+.035)/1.12:.95)));
A('a[href="#coin"],a[href="#preuves"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();aller(a.getAttribute('href'),.8)}));
addEventListener('resize',maj);
window.__maj=maj;window.__force=(c,v)=>{force[c]=v;maj()};
maj();d.fonts.ready.then(maj);
})();
