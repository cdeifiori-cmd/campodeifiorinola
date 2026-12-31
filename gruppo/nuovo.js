const fermo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hero=document.getElementById('hero'),prato=document.getElementById('prato'),NS='http://www.w3.org/2000/svg';
const tinte=['#c2412d','#d9577c','#fbfaf1','#e2852b'];let conta=0;
// Un fiore disegnato a mano: gambo storto, foglia, petali irregolari
function pianta(x,h,ritardo=0){
  const H=hero.clientHeight,r=h*.13+9,y=H-h,k=(Math.random()-.5)*26,c=tinte[conta++%tinte.length];
  let p='';const n=5+conta%3;
  for(let i=0;i<n;i++){const a=360/n*i+Math.random()*10;p+=`<ellipse cx="0" cy="${-r*.95}" rx="${r*(.5+Math.random()*.14)}" ry="${r*(.78+Math.random()*.2)}" transform="rotate(${a})" fill="${c}" stroke="#7c2415" stroke-width="3"/>`}
  const g=document.createElementNS(NS,'g');g.setAttribute('class','fiore');g.style.animationDelay=ritardo+'s';
  g.innerHTML=`<path d="M${x} ${H+6}q${k} ${-h*.5} 0 ${-h}" fill="none" stroke="#2f6b46" stroke-width="6" stroke-linecap="round"/><path d="M${x+k*.4} ${H-h*.36}q26 -26 40 -8q-14 20 -40 8" fill="#5d9a63" stroke="#2f6b46" stroke-width="3"/><g transform="translate(${x} ${y})">${p}<circle r="${r*.46}" fill="#f2c21d" stroke="#7c2415" stroke-width="3"/></g>`;
  prato.append(g);if(prato.children.length>60)prato.firstChild.remove();
}
function semina(){prato.innerHTML='';conta=0;const w=hero.clientWidth;
  (hero.classList.contains('pag')?(w<760?[[.06,54],[.2,84],[.36,60]]:[[.55,86],[.605,130],[.655,68],[.955,104]]):w<760?[[.42,62],[.9,88],[.98,54]]:w<1081?[[.46,92],[.53,130],[.59,70],[.93,112]]:[[.40,92],[.455,150],[.50,74],[.545,112],[.795,96],[.975,64]]).forEach(([a,h],i)=>pianta(w*a,h,.9+i*.09))}
semina();let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;semina()}});
hero.addEventListener('click',e=>{if(e.target.closest('a,button,details'))return;const b=hero.getBoundingClientRect();
  pianta(e.clientX-b.left,Math.min(Math.max(b.bottom-e.clientY,55),innerWidth<760?190:300))});

// Il pupazzetto dondola verso il cursore
if(!fermo&&matchMedia('(hover:hover)').matches){const o=document.getElementById('omino');let t=0,v=0,on=false;
  const giro=()=>{v+=(t-v)*.07;o.style.transform=`rotate(${v}deg)`;Math.abs(t-v)>.01?requestAnimationFrame(giro):on=false};
  hero.addEventListener('pointermove',e=>{t=(e.clientX/innerWidth-(hero.classList.contains('pag')?.82:.68))*9;if(!on){on=true;requestAnimationFrame(giro)}})}

// La frase si accende parola per parola
if(!fermo)document.querySelectorAll('[data-luce]').forEach(f=>{f.innerHTML=f.textContent.split(' ').map(w=>`<i>${w}</i>`).join(' ');const ww=[...f.children];
  const luce=()=>{const b=f.getBoundingClientRect(),h=innerHeight,p=(h*.82-b.top)/(b.height+h*.28)*(ww.length+4);
    ww.forEach((w,i)=>w.style.setProperty('--o',Math.min(1,Math.max(.26,(p-i)/4))))};
  addEventListener('scroll',luce,{passive:true});addEventListener('resize',luce);luce()});

document.querySelectorAll('[data-copia]').forEach(b=>{const testo=b.textContent;b.setAttribute('aria-live','polite');
  b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copia);b.textContent='Copiato'}catch{b.textContent='Seleziona e copia a mano'}setTimeout(()=>b.textContent=testo,2000)}});

// Il menu del telefono si chiude con Esc o toccando fuori
const m=document.querySelector('.tel-menu');
if(m){addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;m.firstElementChild.focus()}});document.addEventListener('click',e=>{if(!m.contains(e.target)||e.target.closest('.tel-menu a'))m.open=false})}

// La barra in alto resta sempre visibile: si compatta appena si scorre
const barra=document.getElementById('barra'),scorri=()=>barra.classList.toggle('giu',scrollY>30);
addEventListener('scroll',scorri,{passive:true});scorri();
