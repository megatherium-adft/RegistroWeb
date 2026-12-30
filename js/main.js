/* ===================== utilidades ===================== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}} };

/* ===================== PROTECCIÓN ===================== */
/* Todo bloqueado, salvo los datos de contacto (.cbox en Contacto y .sel en el menú): ahí se puede seleccionar, copiar y usar clic derecho */
const okSel=n=>{ const el=n&&(n.nodeType===1?n:n.parentElement); return !!(el&&el.closest&&el.closest('.cbox,.sel')); };
['contextmenu','dragstart','copy','cut','selectstart'].forEach(ev=>document.addEventListener(ev,e=>{ if(ev==='cut'||ev==='dragstart'||!okSel(e.target)) e.preventDefault(); }));
/* en los datos de contacto: se puede arrastrar para seleccionar sin que el enlace se abra */
$$('.cbox a').forEach(a=>{ a.draggable=false; a.addEventListener('click',e=>{ const s=getSelection(); if(s&&!s.isCollapsed&&a.contains(s.anchorNode)) e.preventDefault(); }); });
document.addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey) && ['s','p','u','c','x','a'].includes(k)){
    if(k==='c'||k==='a'){ const s=getSelection(); if(okSel(e.target)||(s&&s.rangeCount&&okSel(s.anchorNode)&&okSel(s.focusNode))) return; }
    e.preventDefault();
  }
});

/* ===================== i18n ===================== */
const I18N = {
es:{nav_home:"Inicio",nav_alb:"Álbumes",nav_video:"Video",nav_about:"Nosotros",nav_serv:"Servicios",nav_contact:"Contacto",cta_date:"Consultar fechas",menu:"Menú",close:"Cerrar",
 alb_loc:"Locación",alb_date:"Fecha",alb_couple:"Nombre de la pareja",idx_quote:"<i>Historias</i> que tuvimos<br>el <i>privilegio</i> de <i>capturar</i> e<br><i>interpretar</i>.",alb_back:"Todos los álbumes",alb_next:"Siguiente álbum",photo:"Foto",
 tagline:"Momentos interpretados<br>por <i>artistas</i>.",explore:"Explora nuestro trabajo.",
 h1a:"Registrar es observar, elegir y guardar.<br>Lo hacemos entre artistas que se complementan, cada uno con su mirada, para interpretar un día especial con atención y cuidado.",h1b:"Para que quede como una pieza <i>atemporal</i>.",
 made:"HECHO",by:"POR",humans:"HUMANOS.",artists:"ARTISTAS.",
 gal_of:"de <i>nuestro</i><br>trabajo.",video_h:"<i>en</i> movimiento",vid_back:"Todos los videos",vid_prev:"Anterior",vid_next:"Siguiente",vid_play:"Reproducir",vid_open:"Abrir proyecto",vid_close:"Cerrar video",video_p:"Aquí irá el video de la marca.",
 about_h:"Sobre nosotros<br>y <i>nuestra</i> misión",
 about_p:"<p><img class='wm-inl' src='/assets/logo/registro-sin-circulo.png?v=2' alt='registro' draggable='false'> nace en la intersección de la fotografía, el arte y el álbum familiar.</p><p>Lo que ofrecemos son momentos interpretados por artistas. Antes de fotografiar, nos interesa conocer a cada pareja: su <i>historia</i>, sus <i>vínculos</i>, su <i>complicidad</i>.</p><p>Buscamos momentos honestos. Nos conmueve la humanidad de lo que ocurre sin ser dirigido.</p>",
 about2_a:"Cada imagen es una pieza preciada, elegida y editada con <i>sensibilidad</i>. Fotografías para vivirlas hoy. Imágenes para volver a ellas después.",about2_b:"Hecho por <i>personas</i>. Hecho por <i>artistas</i>.",
 next_serv:"Siguiente · Servicios",next_home:"Volver al inicio",
 serv_h:"Servicios",
 serv_p1:"Nuestros <u>Fotogramas</u> (o <i>experiencias fotográficas</i>) comienzan <span class='nb'>desde S/&nbsp;5,500.</span>",
 serv_p2:"Lo que se construye aquí es algo que va a existir mucho <i>después</i> de la fiesta. Fotografías que los transportan otra vez a la luz de esa tarde, a la risa, al abrazo.",
 serv_p3:"Por eso cada propuesta se arma a medida, a partir de una <i>conversación</i> sobre cómo imaginan su boda y qué les gustaría tener entre las manos cuando pase el <i>tiempo</i>. Si esto se parece a lo que buscan, escríbannos. Lo demás lo vamos armando <a class='jl' href='/contacto'>juntos</a>.",
 cta:"¡Escríbenos!",
 c_h:"¡Conversemos!",c_sub:"<span class=\"l1\"><span class=\"m\">Gracias por considerar</span></span><span class=\"l2\"><span class=\"m\">hacernos parte de su</span></span><span class=\"l3\"><span class=\"m\">celebración.</span></span>",
 c_p1:"Queremos conocer su historia, saber qué están planeando y conversar sobre cómo podemos acompañarlos. Estaremos encantados de responderles.",
 c_p2:"Si lo prefieren, también podemos coordinar una videollamada para conocernos, resolver sus dudas y conversar con más calma sobre su celebración.",
 copy:"Copiar",copied:"Correo copiado",copyfail:"registro.album.pe@gmail.com",lbclose:"Cerrar",lbprev:"Anterior",lbnext:"Siguiente",ph:"Slideshow · placeholder"},
en:{nav_home:"Home",nav_alb:"Albums",nav_video:"Video",nav_about:"About",nav_serv:"Services",nav_contact:"Contact",cta_date:"Check availability",menu:"Menu",close:"Close",
 alb_loc:"Location",alb_date:"Date",alb_couple:"Couple’s name",idx_quote:"<i>Stories</i> we had the<br><i>privilege</i> of <i>capturing</i> and<br><i>interpreting</i>.",alb_back:"All albums",alb_next:"Next album",photo:"Photo",
 tagline:"Moments interpreted<br>by <i>artists</i>.",explore:"Explore our work.",
 h1a:"To register is to observe, choose and keep.<br>We do it as artists who complement each other, each with their own eye, to interpret a special day with attention and care.",h1b:"So it remains as a <i>timeless</i> piece.",
 made:"MADE",by:"BY",humans:"HUMANS.",artists:"ARTISTS.",
 gal_of:"of <i>our</i><br>work.",video_h:"<i>in</i> motion",vid_back:"All videos",vid_prev:"Previous",vid_next:"Next",vid_play:"Play",vid_open:"Open project",vid_close:"Close video",video_p:"The brand film will live here.",
 about_h:"About us<br>and <i>our</i> mission",
 about_p:"<p><img class='wm-inl' src='/assets/logo/registro-sin-circulo.png?v=2' alt='registro' draggable='false'> was born at the intersection of photography, art and the family album.</p><p>What we offer are moments interpreted by artists. Before photographing, we want to know each couple: their <i>story</i>, their <i>bonds</i>, their <i>complicity</i>.</p><p>We look for honest moments. We are moved by the humanity of what happens without being directed.</p>",
 about2_a:"Every image is a treasured piece, chosen and edited with <i>sensitivity</i>. Photographs to live today. Images to return to later.",about2_b:"Made by <i>people</i>. Made by <i>artists</i>.",
 next_serv:"Next · Services",next_home:"Back to start",
 serv_h:"Services",
 serv_p1:"Our <u>Fotogramas</u> (or <i>photographic experiences</i>) start at <span class='nb'>S/&nbsp;5,500.</span>",
 serv_p2:"What we build here will exist long <i>after</i> the party. Photographs that carry you back to the light of that afternoon, to the laughter, to the embrace.",
 serv_p3:"That is why every proposal is tailored, starting from a <i>conversation</i> about how you imagine your wedding and what you would like to hold in your hands as <i>time</i> goes by. If this sounds like what you are looking for, write to us. The rest we build <a class='jl' href='/contacto'>together</a>.",
 cta:"Write to us!",
 c_h:"Let’s talk!",c_sub:"<span class=\"l1\"><span class=\"m\">Thank you for considering</span></span><span class=\"l2\"><span class=\"m\">us as part of your</span></span><span class=\"l3\"><span class=\"m\">celebration.</span></span>",
 c_p1:"We would love to hear your story, learn what you are planning and talk about how we can accompany you. We will be happy to answer.",
 c_p2:"If you prefer, we can also set up a video call to get to know each other, answer your questions and talk more calmly about your celebration.",
 copy:"Copy",copied:"Email copied",copyfail:"registro.album.pe@gmail.com",lbclose:"Close",lbprev:"Previous",lbnext:"Next",ph:"Slideshow · placeholder"}
};
let lang = store.get('registro-lang')==='en' ? 'en' : 'es';
function splitSpread(el,text){
  el.setAttribute('aria-label',text);
  el.innerHTML=[...text].map(c=>`<span aria-hidden="true">${c}</span>`).join('');
}
function applyLang(){
  const d=I18N[lang]; document.documentElement.lang=lang;
  $$('[data-i18n]').forEach(el=>{
    const v=d[el.dataset.i18n]; if(v==null) return;
    if(el.hasAttribute('data-spread')) splitSpread(el,v); else el.innerHTML=v;
  });
  $$('#lang span,#hnLang span,#hpLang span').forEach(s=>s.classList.toggle('on',s.dataset.l===lang));
  { const hm=$('#hnMenu'); if(hm){ hm.setAttribute('aria-label',d.menu); $('#hpanel').setAttribute('aria-label',d.menu); $('#hpClose').setAttribute('aria-label',d.close+' '+d.menu.toLowerCase()); } }
  $('#lbClose').setAttribute('aria-label',d.lbclose);$('#lbPrev').setAttribute('aria-label',d.lbprev);$('#lbNext').setAttribute('aria-label',d.lbnext);
  $$('.ph-label').forEach(l=>l.textContent=d.ph);
  menuBtn.setAttribute('aria-label',d.menu); $('#drawerClose').setAttribute('aria-label',d.close+' '+d.menu.toLowerCase()); drawer.setAttribute('aria-label',d.menu);
  renderQuotes(); renderAlbumHead(); albInfoRefresh(); videoLang(); { const s2=$('#seal2'); if(s2) s2.setAttribute('aria-label',I18N[lang].cta.replace(/[¡!]/g,'')); }
  svSplit();
}
$('#lang').addEventListener('click',()=>{
  lang = lang==='es'?'en':'es'; store.set('registro-lang',lang);
  document.body.classList.add('swapping');
  setTimeout(()=>{applyLang();requestAnimationFrame(()=>document.body.classList.remove('swapping'))},reduce?0:150);
});

/* ===================== Óvalo dibujado a mano (placeholder del logo) ===================== */
function ovalPath(w,h,seed,amp){
  const pad=8, rx=w/2-pad, ry=h/2-pad, N=140, ph=[seed*1.7,seed*2.9,seed*4.3]; const pts=[];
  for(let i=0;i<=N;i++){
    const t=i/N*Math.PI*2;
    const nz=amp*(.5*Math.sin(3*t+ph[0])+.35*Math.sin(5*t+ph[1])+.2*Math.sin(9*t+ph[2]));
    pts.push((w/2+rx*Math.cos(t)*(1+nz)).toFixed(1)+' '+(h/2+ry*Math.sin(t)*(1+nz)).toFixed(1));
  }
  return 'M'+pts.join('L')+'Z';
}
$$('[data-oval]').forEach(p=>{const [w,h,s,a]=p.dataset.oval.split(',').map(Number);p.setAttribute('d',ovalPath(w,h,s,a))});

/* ===================== Tareas diferidas =====================
   Lo que no se ve al abrir la web (PNG grandes de otras páginas, sellos) se carga cuando el navegador está libre,
   o al entrar a la página que lo usa. Así la primera foto del Inicio no compite con esas descargas. */
const deferQ=[]; let deferSched=false;
function defer(fn){ deferQ.push(fn); if(deferSched) return; deferSched=true;
  const go=()=>{ const run=()=>flushDefer(); window.requestIdleCallback?requestIdleCallback(run,{timeout:2500}):setTimeout(run,600); };
  if(document.readyState==='complete') go(); else addEventListener('load',go,{once:true}); }
function flushDefer(){ while(deferQ.length) deferQ.shift()(); }

/* ===================== Slideshows ===================== */
const ssList=[];
/* Fisher-Yates: orden aleatorio distinto en cada visita */
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
/* ¿El PNG tiene zonas transparentes? (para que no se vea la foto anterior a través de él) */
function hasAlpha(img){
  try{
    const S=48, c=document.createElement('canvas'); c.width=c.height=S; const x=c.getContext('2d',{willReadFrequently:true}); x.drawImage(img,0,0,S,S);
    const d=x.getImageData(0,0,S,S).data; for(let i=3;i<d.length;i+=4) if(d[i]<250) return true;
  }catch(e){}
  return false;
}
function ssAhead(st){ [0,1,2].forEach(d=>{ const s=st.slides[(st.i+d)%st.slides.length]; if(s&&s.dataset&&s.dataset.src){ s.src=s.dataset.src; delete s.dataset.src; } }); }
function buildSS(el){
  const key=el.dataset.ss, tones=TONES[el.dataset.tone||'clay'];
  const list=(SLIDES[key]||[]).slice();
  if(el.hasAttribute('data-shuffle')) shuffle(list);
  if(el.dataset.fade) el.style.setProperty('--fade',el.dataset.fade+'ms');
  if(el.dataset.zoom) el.style.setProperty('--zoom',el.dataset.zoom+'ms');
  const single=el.hasAttribute('data-single');
  const n=list.length||(single?1:tones.length);
  let st=null; const shuf=el.hasAttribute('data-shuffle');
  for(let i=0;i<n;i++){
    let s;
    if(list[i]){ s=document.createElement('img'); const isPng=/\.png$/i.test(list[i]); s.loading=((key==='hero'&&i===0)||isPng)?'eager':'lazy'; if(i>0) s.fetchPriority='low'; else if(key==='hero') s.fetchPriority='high'; if(isPng) s.addEventListener('load',()=>{ if(hasAlpha(s)) s.classList.add('alpha'); }); s.alt=''; s.draggable=false; s.decoding='async';
      /* solo la 1.ª foto se pide al abrir; las demás se piden de a una o dos por delante (ssAhead) cuando el slideshow está a la vista */
      if(isPng){ const u=list[i]; defer(()=>{ s.src=u; }); } else if(i===0) s.src=list[i]; else s.dataset.src=list[i];
      /* si una imagen no existe, se saca de la rotación en vez de dejar un marco vacío */
      s.addEventListener('error',()=>{ if(!st||st.slides.length<2) return; const k=st.slides.indexOf(s); if(k<0) return; st.slides.splice(k,1); s.remove(); if(st.i>=st.slides.length) st.i=0; st.slides[st.i].classList.add('on'); }); }
    else { s=document.createElement('div'); s.className='ph'; const t=tones[i%tones.length]; s.style.cssText=`--a:${t[0]};--b:${t[1]};--c:${t[2]}`; }
    s.classList.add('slide'); el.append(s);
  }
  const sh=document.createElement('div'); sh.className='shield'; el.append(sh);
  if(!list.length && !el.hasAttribute('data-nolabel')){const l=document.createElement('span');l.className='ph-label';el.append(l);}
  st={el,i:0,slides:$$('.slide',el),vis:false,timer:null};
  st.slides[0].classList.add('on');
  ssList.push(st);
  if(st.slides.length>1){
    const delay=+el.dataset.interval||(4800+Math.round(Math.random()*900));
    st.timer=setInterval(()=>{
      if(!st.vis||document.hidden||st.slides.length<2) return;
      ssAhead(st);
      { const nx=st.slides[(st.i+1)%st.slides.length]; if(el.hasAttribute('data-cut')&&nx.tagName==='IMG'&&(nx.dataset.src||!nx.complete)) return; }  /* en corte directo, espera a que la siguiente foto esté cargada para no mostrar un marco vacío */
      el.classList.add('cycled'); st.slides[st.i].classList.remove('on'); st.i++;
      if(st.i>=st.slides.length){            /* terminó la vuelta: nuevo orden al azar, sin repetir la última foto como primera */
        st.i=0;
        if(shuf){ const last=st.slides[st.slides.length-1]; shuffle(st.slides);
          if(st.slides[0]===last){ const j=1+Math.floor(Math.random()*(st.slides.length-1)); [st.slides[0],st.slides[j]]=[st.slides[j],st.slides[0]]; } }
      }
      st.slides[st.i].classList.add('on');
    },delay);
  }
}
/* Contacto: sello de papel (PNG cuadrado de 1832 × 1832 px en assets/logo/sello-papel.png).
   Mientras no exista se ve el placeholder. Al cargar, mide el óvalo dentro del PNG y lo ajusta al tamaño del diseño (sin importar cuánto margen transparente tenga). */
function initSeal(seal,src){
  if(!seal) return;
  const SEAL_AR=143/302;                       /* proporción del óvalo en el diseño de referencia */
  const im=new Image(); im.alt=''; im.draggable=false; im.decoding='async';
  im.onload=()=>{
    let box=null;
    try{
      const S=360, c=document.createElement('canvas'); c.width=c.height=S;
      const x=c.getContext('2d',{willReadFrequently:true}); x.drawImage(im,0,0,S,S);
      const d=x.getImageData(0,0,S,S).data; let x0=S,y0=S,x1=-1,y1=-1;
      for(let y=0;y<S;y++)for(let u=0;u<S;u++){ if(d[(y*S+u)*4+3]>40){ if(u<x0)x0=u; if(u>x1)x1=u; if(y<y0)y0=y; if(y>y1)y1=y; } }
      if(x1>x0&&y1>y0) box={x:x0/S,y:y0/S,w:(x1-x0+1)/S,h:(y1-y0+1)/S};
    }catch(e){}
    if(box){
      const ar=im.naturalHeight/im.naturalWidth;
      im.style.width=(100/box.w).toFixed(3)+'%';
      im.style.left=(-box.x/box.w*100).toFixed(3)+'%';
      im.style.top=(50-(box.y+box.h/2)*ar/(box.w*SEAL_AR)*100).toFixed(3)+'%';
    } else im.className='fit';
    seal.append(im); seal.classList.add('has-img');
  };
  im.src=src;
}
defer(()=>{ initSeal($('#seal'),'/assets/logo/sello-papel.png?v=1'); initSeal($('#seal2'),'/assets/logo/Sello%20Escribenos.png?v=1'); });
/* ===================== Servicios · Carta =====================
   · Tres marcos de foto comparten un solo "director": cambia UNA foto a la vez (fundido de 1,5 s cada ~3,4 s) y nunca se repite una foto entre marcos.
   · El primer marco siempre arranca con Servicios-6, 9 u 8 (al azar).
   · La declaración de la 2.ª pantalla se enciende palabra por palabra con el scroll; las dos fotos laterales se desplazan en sentido contrario. */
var svTicking=false, svTimer=null, svBusy=false, svTick_=0, svSlots=[], svAge=[];
var SV_FADE=1500, SV_GAP=3400;
const svCache={};
function svLoad(src){ return svCache[src]||(svCache[src]=new Promise(res=>{ const im=new Image(); im.onload=()=>{ if(im.decode) im.decode().then(()=>res(true),()=>res(true)); else res(true); }; im.onerror=()=>res(false); im.src=src; })); }
var svBad=new Set();
function svSeen(el){ const r=el.getBoundingClientRect(), vh=innerHeight, h=Math.max(1,r.height); return Math.min(r.bottom,vh)-Math.max(r.top,0) > h*.35 && r.right>0 && r.left<innerWidth; }   /* ¿se ve al menos un 35 % del marco? */
function svSplit(){                      /* envuelve cada palabra de la declaración en un <span class="w"> (conserva las cursivas) */
  const el=document.getElementById('svSt'); if(!el) return;
  const walk=n=>{ [...n.childNodes].forEach(c=>{
    if(c.nodeType===3){
      const parts=c.nodeValue.split(/(\s+)/); const f=document.createDocumentFragment();
      parts.forEach(p=>{ if(!p) return; if(/^\s+$/.test(p)) f.append(p); else { const s=document.createElement('span'); s.className='w'; s.textContent=p; f.append(s); } });
      c.replaceWith(f);
    } else if(c.nodeType===1) walk(c);
  }); };
  walk(el); el.classList.add('st-on');
  requestAnimationFrame(()=>{ if(typeof svTick==='function') svTick(); });
}
function svPick(list){
  const inUse=new Set(svSlots.map(s=>s.cur)); let c=[];
  for(let k=0;k<list.length;k++) if(!inUse.has(k)&&!svBad.has(k)) c.push(k);
  c.sort((a,b)=>svAge[a]-svAge[b]); c=c.slice(0,4);
  return c.length?c[Math.floor(Math.random()*c.length)]:null;
}
function svSetNow(s,k,list){
  const l=s.layers[s.front], o=s.layers[1-s.front];
  l.src=list[k]; l.style.transition='none'; l.style.opacity=1; l.style.transform='none'; l.style.zIndex=2;
  o.style.transition='none'; o.style.opacity=0; o.style.zIndex=1;
  s.cur=k; svAge[k]=++svTick_;
}
async function svStep(){
  if(svBusy||document.hidden||current!=='servicios') return;
  const list=SLIDES.servicios||[]; const v=svSlots.filter(s=>svSeen(s.el)).sort((a,b)=>a.last-b.last);
  if(!v.length) return;
  const s=v[0], k=svPick(list); if(k==null) return;
  svBusy=true;
  const ok=await svLoad(list[k]);        /* nunca se funde hacia un marco vacío */
  if(!ok){ svBad.add(k); svBusy=false; return; }
  if(current!=='servicios'){ svBusy=false; return; }
  const inc=s.layers[1-s.front], out=s.layers[s.front];
  inc.src=list[k]; inc.style.transition='none'; inc.style.opacity=0; inc.style.transform=reduce?'none':'scale(1.045)'; inc.style.zIndex=3; out.style.zIndex=2;
  void inc.offsetWidth;
  inc.style.transition=`opacity ${SV_FADE}ms cubic-bezier(.45,0,.2,1),transform ${SV_FADE}ms cubic-bezier(.16,1,.3,1)`;
  inc.style.opacity=1; inc.style.transform='none';
  s.cur=k; s.last=++svTick_; svAge[k]=++svTick_;
  setTimeout(()=>{ out.style.transition='none'; out.style.opacity=0; inc.style.zIndex=2; s.front=1-s.front; svBusy=false; },SV_FADE+60);
}
function svStart(){
  const list=SLIDES.servicios||[]; if(!list.length) return;
  const els=$$('.sv2-sl'); if(!els.length) return;
  if(!svSlots.length){
    svSlots=els.map((el,i)=>{ const layers=[0,1].map(()=>{ const im=document.createElement('img'); im.alt=''; im.draggable=false; im.decoding='async'; el.append(im); return im; });
      return {el,i,cur:-1,last:0,front:0,layers}; });
  }
  svAge=list.map(()=>0); svBusy=false;
  svBad=new Set();
  const firsts=list.map((p,i)=>/Servicios-(6|8|9)\./i.test(p)?i:-1).filter(i=>i>=0);
  const first=firsts[Math.floor(Math.random()*firsts.length)];
  const rest=list.map((_,i)=>i).filter(i=>i!==first);
  for(let i=rest.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [rest[i],rest[j]]=[rest[j],rest[i]]; }
  svSlots.forEach(s=>{ s.front=0; s.last=0; s.cur=-1; });
  svSetNow(svSlots[0],first,list); if(svSlots[1]) svSetNow(svSlots[1],rest[0],list); if(svSlots[2]) svSetNow(svSlots[2],rest[1],list);
  clearInterval(svTimer); svTimer=setInterval(svStep,SV_GAP);
  list.forEach(src=>defer(()=>svLoad(src)));        /* el resto de fotos se pide cuando el navegador está libre */
  svTick();
}
function svStop(){ clearInterval(svTimer); svTimer=null; }
function svTick(){
  svTicking=false; if(current!=='servicios') return;
  const sec=$('.sv2-2'); if(!sec) return;
  const vh=innerHeight, r=sec.getBoundingClientRect();
  if(r.bottom<-60||r.top>vh+60) return;
  const st=$('#svSt'), words=st?st.querySelectorAll('.w'):[];
  if(!reduce&&words.length){
    const p=Math.max(0,Math.min(1,(vh*.72-r.top)/r.height)), n=words.length;
    words.forEach((w,i)=>{ const t=Math.max(0,Math.min(1,p*1.12*(n+3)-i)); w.style.opacity=(.14+.86*t).toFixed(3); });
  }
  const L=$('.sv2-ml'), R=$('.sv2-mr');
  if(L&&R){
    if(reduce||innerWidth<=860){ L.style.transform=R.style.transform=''; }
    else { const prog=Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height)));
      L.style.transform=`translate3d(0,${(30-60*prog).toFixed(2)}%,0)`; R.style.transform=`translate3d(0,${(-30+60*prog).toFixed(2)}%,0)`; }
  }
}
addEventListener('scroll',()=>{ if(!svTicking){svTicking=true;requestAnimationFrame(svTick)} },{passive:true});
addEventListener('resize',()=>{ if(!svTicking){svTicking=true;requestAnimationFrame(svTick)} });

/* Nosotros, 2.ª pantalla: si existe la imagen compuesta (PNG con las 3 fotos), reemplaza a los 3 marcos sueltos */
defer(function(){
  const src=(SLIDES.retratos||[])[0]; const pols=$('.polaroids'); if(!src||!pols) return;
  const im=new Image(); im.alt=''; im.draggable=false;
  im.onload=()=>{
    const r=im.naturalWidth/im.naturalHeight;   /* ~1.6 = lienzo completo 2000x1250 · ~2.4 = grupo recortado · otro = se ajusta dentro de la zona */
    const wrap=document.createElement('div'); wrap.className='retratos-wrap'+(r>=1.45&&r<=1.8?' full':(r>=2&&r<=2.9?'':' fit')); wrap.setAttribute('data-reveal','');
    const sh=document.createElement('div'); sh.className='shield'; wrap.append(im,sh); pols.replaceWith(wrap); revIO.observe(wrap);
  };
  im.src=src;
});
$$('.ss').forEach(buildSS);
const ssIO=new IntersectionObserver(es=>es.forEach(e=>{const s=ssList.find(x=>x.el===e.target);if(s){ s.vis=e.isIntersecting; if(s.vis) ssAhead(s); }}),{threshold:.05});
ssList.forEach(s=>ssIO.observe(s.el));

/* ===================== Parallax muy sutil ===================== */
const parallax=[]; let ticking=false;
$$('[data-overlap]').forEach(sec=>parallax.push({sec,ins:$$('.txt-in',sec),vis:false}));
const pIO=new IntersectionObserver(es=>es.forEach(e=>{const p=parallax.find(x=>x.sec===e.target);if(p)p.vis=e.isIntersecting;}),{threshold:0});
parallax.forEach(p=>pIO.observe(p.sec));
function tickParallax(){
  ticking=false; if(reduce||innerWidth<860) return;
  const vh=innerHeight;
  const vis=parallax.filter(p=>p.vis);
  const ys=vis.map(p=>{ const r=p.sec.getBoundingClientRect(); const prog=Math.max(-1,Math.min(1,(r.top+r.height/2-vh/2)/vh)); return (prog*-26).toFixed(2); });   /* todas las lecturas juntas… */
  vis.forEach((p,k)=>p.ins.forEach(n=>n.style.transform=`translate3d(0,${ys[k]}px,0)`));                                                                          /* …y luego todas las escrituras */
}
addEventListener('scroll',()=>{ if(!ticking){ticking=true;requestAnimationFrame(tickParallax)} },{passive:true});

/* ===================== Reveal ===================== */
const revIO=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); revIO.unobserve(e.target);} }),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
function observeReveals(root){ $$('[data-reveal]',root).forEach(el=>{el.classList.remove('in');revIO.observe(el)}); }

/* ===================== Contactos: wiggle ===================== */
const team=$('#team'); let teamVis=false;
new IntersectionObserver(es=>es.forEach(e=>{teamVis=e.isIntersecting; if(e.isIntersecting) team.classList.add('in');}),{threshold:.25}).observe(team);
if(!reduce){
  let k=0; const turb=['w1','w2','w3'].map(id=>$('#'+id+' feTurbulence'));
  setInterval(()=>{ if(!teamVis||document.hidden) return; k++; turb.forEach((t,i)=>t.setAttribute('seed',((k*3+i*5)%40)+1)); },150);
}

/* Citas */
function renderQuotes(){
  const wrap=$('#quotes'); if(!wrap) return;
  wrap.innerHTML=QUOTES.map((q,i)=>`<div class="quote-item${i===0?' on':''}"><blockquote class="quote"><q>${q[lang]}</q></blockquote><div class="quote-by">${q.by}</div></div>`).join('');
  wrap._i=0;
}
setInterval(()=>{ const w=$('#quotes'); if(!w||QUOTES.length<2||document.hidden) return; const it=$$('.quote-item',w); it[w._i].classList.remove('on'); w._i=(w._i+1)%it.length; it[w._i].classList.add('on'); },7000);


/* ===================== Álbumes (hub): grilla de covers + recuadro de info + texto que se desenfoca ===================== */
var albReady=false;                       /* var: applyLang puede llamarlo antes de que esto se ejecute */
const pgAlb=$('[data-page="albumes"]'), albumsEl=$('#albums'), boxEl=$('#ibBox'), quoteEl=$('#idxQuote');
const ibRows=boxEl?$$('.ir',boxEl):[], albCards=[], reduceMo=matchMedia('(prefers-reduced-motion:reduce)'), canHover=matchMedia('(hover:hover)');
const EASE_O='cubic-bezier(.23,1,.32,1)';
let albActive=-1, albHover=-1;

function albTexts(i){ const a=ALBUMS[i], t=I18N[lang]; return [a.loc||t.alb_loc, a.couple||t.alb_couple, (lang==='en'&&a.dateEn)||a.date||t.alb_date]; }

/* ancho del recuadro = texto más largo + aire; se anima con CSS */
const ibMs=document.createElement('span'); ibMs.className='ib-ms'; ibMs.setAttribute('aria-hidden','true'); if(boxEl) boxEl.parentNode.append(ibMs);
function ibWidth(txts){
  let w=0; txts.forEach(s=>{ ibMs.textContent=s; w=Math.max(w,ibMs.getBoundingClientRect().width); });
  const fs=parseFloat(getComputedStyle(ibMs).fontSize)||16; return Math.round(Math.max(fs*10.8,w+fs*2.3));
}

/* cambia el contenido: cada fila sale/entra por separado, recortada por su propia línea.
   dir>0: el nuevo contenido llega desde abajo; dir<0: desde arriba */
let ibShown=!canHover.matches, ibHideT=0, ibDir=1;      /* con mouse, el recuadro solo existe mientras el cursor está sobre un cover */
function rowOut(row,k,dir){
  const old=row._cur; if(!old) return; row._cur=null;
  if(old._a){ try{ old._a.commitStyles(); old._a.cancel(); }catch(e){} }
  old.classList.add('lv');
  const out=old.animate([{transform:`translateY(${-dir*72}%)`,opacity:0}],{duration:260,delay:(dir>0?k:ibRows.length-1-k)*36,easing:EASE_O,fill:'forwards'});
  out.onfinish=()=>old.remove();
}
function setInfo(i,dir,instant){
  if(!boxEl) return; const txts=albTexts(i); boxEl.style.width=ibWidth(txts)+'px';
  ibRows.forEach((row,k)=>{
    const old=row._cur; if(instant||reduceMo.matches){ $$('.iv',row).forEach(s=>s.remove()); }
    const nu=document.createElement('span'); nu.className='iv'; nu.textContent=txts[k]; row.append(nu); row._cur=nu;
    if(instant||reduceMo.matches) return;
    const d=(dir>0?k:ibRows.length-1-k)*36;
    if(old) rowOut({_cur:old},k,dir);
    nu._a=nu.animate([{transform:`translateY(${dir*72}%)`,opacity:0},{transform:'none',opacity:1}],{duration:440,delay:d+(old?70:0),easing:EASE_O,fill:'backwards'});
  });
}
function showInfo(i,dir){ clearTimeout(ibHideT); if(ibShown) return; ibShown=true; boxEl.classList.remove('off'); setInfo(i,dir,false); }
function hideInfo(){
  clearTimeout(ibHideT);
  ibHideT=setTimeout(()=>{ if(!ibShown||!canHover.matches) return; ibShown=false; boxEl.classList.add('off');
    if(reduceMo.matches) $$('.iv',boxEl).forEach(s=>s.remove()); else ibRows.forEach((r,k)=>rowOut(r,k,ibDir)); },90);
}
function albInfoRefresh(){ if(albReady&&albActive>=0&&ibShown) setInfo(albActive,1,true); }

function setAlbum(i){ clearTimeout(ibHideT);
  if(i<0||(i===albActive&&ibShown)) return; const prev=albActive; albActive=i; let dir=1;
  if(prev>=0&&prev!==i){ const a=albCards[prev].getBoundingClientRect(), b=albCards[i].getBoundingClientRect(), dy=(b.top+b.height/2)-(a.top+a.height/2); dir=Math.abs(dy)>6?Math.sign(dy):(i>prev?1:-1); }
  ibDir=dir; albCards.forEach((c,k)=>c.classList.toggle('on',k===i));
  if(!ibShown){ showInfo(i,1); return; }
  if(prev!==i) setInfo(i,dir,false);
}

function buildAlbums(){
  if(!albumsEl||!boxEl) return; const T=['clay','sage','dusk','sand'];
  ALBUMS.forEach((a,i)=>{
    const cd=document.createElement('a'); cd.className='cd'; cd.href='/album/'+a.slug; cd.setAttribute('data-reveal',''); cd.style.setProperty('--d',(i%2)*.09+'s');
    const setR=r=>{ cd.style.setProperty('--r',r); cd.style.setProperty('--k',Math.min(1,r)); };
    setR(a.r||1.3333);
    const cv=document.createElement('div'); cv.className='cv';
    const ph=document.createElement('div'); ph.className='ph'; const t=TONES[T[i%4]][i%4]; ph.style.cssText=`--a:${t[0]};--b:${t[1]};--c:${t[2]}`; cv.append(ph);
    if(a.cover){ const im=new Image(); im.alt=''; im.draggable=false; im.decoding='async';
      im.onload=()=>{ setR((im.naturalWidth/im.naturalHeight).toFixed(4)); cv.append(im); ph.remove(); albMeasure(); };
      defer(()=>{ im.src=a.cover; }); }     /* las portadas se piden al quedar libre el navegador o al entrar a Álbumes */
    const cl=document.createElement('span'); cl.className='cl'; if(a.loc) cl.textContent=a.loc; else cl.dataset.i18n='alb_loc';
    const cn=document.createElement('span'); cn.className='cn'; if(a.couple) cn.textContent=a.couple; else cn.dataset.i18n='alb_couple';
    cd.append(cv,cl,cn);
    cd.addEventListener('focus',()=>{ albHover=i; setAlbum(i); }); cd.addEventListener('blur',()=>{ if(albHover===i){ albHover=-1; hideInfo(); } });
    if(canHover.matches){
      cd.addEventListener('pointerenter',()=>{ albHover=i; setAlbum(i); });
      cd.addEventListener('pointerleave',()=>{ if(albHover===i){ albHover=-1; hideInfo(); } });
    }
    albumsEl.append(cd); albCards.push(cd);
  });
  albReady=true; albActive=0; albCards[0].classList.add('on'); if(ibShown){ albActive=-1; setAlbum(0); } else boxEl.classList.add('off'); albMeasure();
}

/* --- el activo sigue al scroll cuando el cursor no está sobre un cover (el más cercano al centro, con histéresis) --- */
let albNavH=0;
function pickByScroll(){
  if(albHover>=0||!albCards.length||canHover.matches) return;
  const vh=innerHeight, nav=albNavH||(albNavH=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'))||64), probe=nav+(vh-nav)*.5;
  const dist=c=>{ const r=c.getBoundingClientRect(); return Math.abs(r.top+r.height/2-probe); };
  let best=0,bd=Infinity; albCards.forEach((c,k)=>{ const d=dist(c); if(d<bd-0.5){bd=d;best=k;} });
  if(albActive<0||(best!==albActive&&dist(albCards[albActive])-bd>48)) setAlbum(best);
}

/* --- texto "Historias…": se desenfoca con ruido y desaparece al bajar más allá de la 2.ª fila; vuelve a foco al parar --- */
const fxTurb=$('#qfxT'), fxDisp=$('#qfxD');
let row2Bottom=Infinity, lastY=scrollY, idleT=0, fxV=0, fxT=0, fxRaf=0, fxLast=0, fxF=0, scrTick=false;
function albMeasure(){
  const rows=[]; albCards.forEach(c=>{ const r=c.getBoundingClientRect(), top=r.top+scrollY; let row=rows.find(x=>Math.abs(x.top-top)<24); if(!row){row={top,bottom:0};rows.push(row);} row.bottom=Math.max(row.bottom,r.bottom+scrollY); });
  rows.sort((a,b)=>a.top-b.top); row2Bottom=rows.length>2?rows[1].bottom:Infinity;
}
function applyFx(v){
  if(!quoteEl) return;
  if(v<=0){ quoteEl.classList.remove('fx'); quoteEl.style.removeProperty('--qb'); quoteEl.style.removeProperty('opacity'); return; }
  quoteEl.classList.add('fx'); quoteEl.style.setProperty('--qb',(v*13).toFixed(2)+'px'); quoteEl.style.opacity=(1-v).toFixed(3);
  if(fxDisp) fxDisp.setAttribute('scale',(v*34).toFixed(1));
  if(fxTurb&&++fxF%3===0) fxTurb.setAttribute('seed',String(1+(fxF/3)%9));
}
function fxStep(t){
  const dt=Math.min(48,t-fxLast); fxLast=t; const tau=fxT>fxV?70:100;      /* entra rápido, vuelve a foco aún más rápido */
  fxV+=(fxT-fxV)*(1-Math.exp(-dt/tau)); if(Math.abs(fxT-fxV)<.004) fxV=fxT;
  applyFx(fxV); fxRaf=fxV!==fxT?requestAnimationFrame(fxStep):0;
}
function fxKick(){ if(!fxRaf){ fxLast=performance.now(); fxRaf=requestAnimationFrame(fxStep); } }
function albScroll(){
  if(!albReady||pgAlb.hidden) return;
  const y=scrollY, dy=y-lastY; lastY=y;
  if(!scrTick){ scrTick=true; requestAnimationFrame(()=>{ scrTick=false; pickByScroll(); }); }
  if(reduceMo.matches||!quoteEl) return;
  const past=row2Bottom-y<innerHeight*.5;
  if(dy>0&&past) fxT=1; else if(dy!==0) fxT=0;
  clearTimeout(idleT); idleT=setTimeout(()=>{ fxT=0; fxKick(); },140);
  fxKick();
}
addEventListener('scroll',albScroll,{passive:true});
addEventListener('resize',()=>{ albNavH=0; if(!albReady) return; albMeasure(); albInfoRefresh(); });
buildAlbums();

/* ===================== Galería de un álbum (cuadrícula con proporción nativa) ===================== */
const PH_RATIOS=[1.39,.77,.96,1.62,.68,1.5,1,.8,1.33,.75,1.78,.66,1.0,1.5];
let galItems=[], figs=[], curAlbum=null;
const gridEl=$('#grid');
let lgRaf=0; function scheduleLayout(){ cancelAnimationFrame(lgRaf); lgRaf=requestAnimationFrame(layoutGallery); }
let galGen=0;
function buildGallery(album){
  const photos=album.photos||[]; const gen=++galGen, queue=[]; let active=0; lbImgs.clear();
  /* Las fotos se piden en orden, de a 4: las primeras filas (las que se ven) llegan primero y no compiten con las de abajo */
  const pump=()=>{ if(gen!==galGen) return; while(active<4&&queue.length){ const q=queue.shift(); active++; const fin=()=>{ active--; pump(); }; q.im.addEventListener('load',fin,{once:true}); q.im.addEventListener('error',fin,{once:true}); q.im.src=q.src; } };
  galItems=(photos.length?photos.map(p=>typeof p==='string'?{src:p}:{...p}):PH_RATIOS.map((r,i)=>({r,tone:['clay','sage','dusk','sand'][i%4],ti:i})));
  figs=galItems.map((g,i)=>{
    const b=document.createElement('button'); b.type='button'; b.className='g-item'; b.setAttribute('aria-label',I18N[lang].photo+' '+(i+1));
    if(g.src){ const im=new Image(); im.alt=g.alt||album.couple||''; im.draggable=false; im.decoding='async'; im.onload=()=>{g.r=im.naturalWidth/im.naturalHeight;scheduleLayout()}; queue.push({im,src:g.src}); g.r=g.r||1.5; b.append(im); }
    else { const p=document.createElement('div'); p.className='ph'; const t=TONES[g.tone][g.ti%4]; p.style.cssText=`--a:${t[0]};--b:${t[1]};--c:${t[2]}`; b.append(p); }
    b.addEventListener('click',()=>openLB(i)); revIO.observe(b); return b;
  });
  layoutGallery(); pump();
}
function layoutGallery(){
  if(!galItems.length) return;
  const gcs=getComputedStyle(gridEl); const W=gridEl.clientWidth-parseFloat(gcs.paddingLeft)-parseFloat(gcs.paddingRight);
  if(W<=0) return;
  const gap=Math.max(10,Math.min(30,innerWidth*.015)); gridEl.style.setProperty('--gap',gap+'px');
  const target=innerWidth<700?W*.62:W*.4;
  const rows=[]; let row=[],sum=0;
  galItems.forEach((g,i)=>{ row.push(i); sum+=g.r; if(sum*target+gap*(row.length-1)>=W){rows.push({row,sum,full:true});row=[];sum=0;} });
  if(row.length) rows.push({row,sum,full:false});
  const inner=document.createElement('div'); inner.className='grid-in';
  rows.forEach(({row,sum,full})=>{
    const avail=W-gap*(row.length-1); let h=avail/sum; if(!full) h=Math.min(h,target);
    const r=document.createElement('div'); r.className='g-row';
    row.forEach(i=>{ const f=figs[i]; f.style.width=(galItems[i].r*h)+'px'; f.style.height=h+'px'; r.append(f); });
    inner.append(r);
  });
  gridEl.replaceChildren(inner);
}
function renderAlbumHead(){
  if(!curAlbum) return; const d=I18N[lang], a=curAlbum;
  $('#albLoc').textContent=a.loc||d.alb_loc; $('#albCouple').textContent=a.couple||d.alb_couple;
  const nx=ALBUMS[(ALBUMS.indexOf(a)+1)%ALBUMS.length], nl=$('#albNext'); nl.href='/album/'+nx.slug; nl.hidden=ALBUMS.length<2;
  document.title=(a.couple||d.alb_couple)+' · Registro';
  figs.forEach((f,i)=>f.setAttribute('aria-label',d.photo+' '+(i+1)));
}
let rsT; addEventListener('resize',()=>{cancelAnimationFrame(rsT);rsT=requestAnimationFrame(()=>{ if(curAlbum) layoutGallery(); })});

/* ===================== Lightbox con FLIP ===================== */
const lb=$('#lb'), stage=$('#lbStage'); let lbI=0, lastFocus=null;
const lbImgs=new Map();      /* src → <img> ya cargada; se decodifica la actual y las vecinas antes de mostrarlas */
function lbImg(i){ const g=galItems[i]; if(!g||!g.src) return null; let im=lbImgs.get(g.src); if(!im){ im=new Image(); im.src=g.src; lbImgs.set(g.src,im); } im.alt=g.alt||''; return im; }
function lbWarm(i){ const n=galItems.length; [i,i+1,i-1].forEach(k=>{ const im=lbImg((k+n)%n); if(im&&im.decode) im.decode().catch(()=>{}); }); }
function fillStage(i){
  const g=galItems[i]; stage.replaceChildren();
  stage.style.setProperty('--r',g.r||1);
  if(g.src){ stage.append(lbImg(i)); }
  else { const p=document.createElement('div'); p.className='ph'; const t=TONES[g.tone][g.ti%4]; p.style.cssText=`--a:${t[0]};--b:${t[1]};--c:${t[2]}`; stage.append(p); }
  const sh=document.createElement('div'); sh.className='shield'; stage.append(sh);
  $('#lbCount').textContent=(i+1)+' / '+galItems.length;
  lbWarm(i);
}
function flip(from,to,dur){
  if(reduce||!from) return;
  const dx=from.left-to.left, dy=from.top-to.top, sx=from.width/to.width, sy=from.height/to.height;
  stage.animate([{transform:`translate(${dx}px,${dy}px) scale(${sx},${sy})`},{transform:'none'}],{duration:dur,easing:'cubic-bezier(0.23,1,0.32,1)'});
}
function openLB(i){
  lastFocus=document.activeElement; lbI=i; fillStage(i);
  lb.classList.add('open'); lb.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
  const from=figs[i].getBoundingClientRect(); const to=stage.getBoundingClientRect(); flip(from,to,380);
  if(!reduce) stage.animate([{opacity:.0},{opacity:1}],{duration:200,easing:'ease-out'});
  $('#lbClose').focus({preventScroll:true});
}
function closeLB(){
  const from=stage.getBoundingClientRect(); const t=figs[lbI]&&figs[lbI].getBoundingClientRect();
  lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); document.body.style.overflow='';
  if(!reduce && t && t.bottom>0 && t.top<innerHeight){ stage.animate([{transform:'none'},{transform:`translate(${t.left-from.left}px,${t.top-from.top}px) scale(${t.width/from.width},${t.height/from.height})`}],{duration:300,easing:'cubic-bezier(0.23,1,0.32,1)',fill:'forwards'}).finished.then(()=>{stage.getAnimations().forEach(a=>a.cancel())}).catch(()=>{}); }
  if(lastFocus) lastFocus.focus({preventScroll:true});
}
function stepLB(d){
  lbI=(lbI+d+galItems.length)%galItems.length;
  if(reduce){fillStage(lbI);return}
  stage.animate([{opacity:1},{opacity:0}],{duration:120,easing:'ease-out',fill:'forwards'}).finished.then(()=>{fillStage(lbI);stage.getAnimations().forEach(a=>a.cancel());stage.animate([{opacity:0,transform:`translateX(${d*14}px)`},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(0.23,1,0.32,1)'})}).catch(()=>{});
}
$('#lbClose').addEventListener('click',closeLB);
$('#lbPrev').addEventListener('click',()=>stepLB(-1));
$('#lbNext').addEventListener('click',()=>stepLB(1));
lb.addEventListener('click',e=>{ if(e.target===lb) closeLB(); });
addEventListener('keydown',e=>{ if(!lb.classList.contains('open')) return; if(e.key==='Escape')closeLB(); if(e.key==='ArrowRight')stepLB(1); if(e.key==='ArrowLeft')stepLB(-1); });
let tx=null; lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{ if(tx==null)return; const dx=e.changedTouches[0].clientX-tx; if(Math.abs(dx)>50) stepLB(dx<0?1:-1); tx=null; });

/* ===================== Panel de navegación (botón de la izquierda) ===================== */
const drawer=$('#drawer'), catcher=$('#drawerCatch'), menuBtn=$('#menuBtn');
function setDrawer(o){
  if(o===drawer.classList.contains('open')) return;
  drawer.classList.toggle('open',o); catcher.classList.toggle('open',o);
  drawer.setAttribute('aria-hidden',!o); drawer.inert=!o; menuBtn.setAttribute('aria-expanded',o);
  if(o) $('#drawerClose').focus({preventScroll:true}); else if(drawer.contains(document.activeElement)) menuBtn.focus({preventScroll:true});
}
menuBtn.addEventListener('click',()=>setDrawer(!drawer.classList.contains('open')));
$('#drawerClose').addEventListener('click',()=>setDrawer(false));
catcher.addEventListener('click',()=>setDrawer(false));
addEventListener('keydown',e=>{ if(e.key==='Escape'&&drawer.classList.contains('open')&&!lb.classList.contains('open')) setDrawer(false); });

/* ===================== Barra superior: sólida arriba, translúcida al hacer scroll ===================== */
const navEl=$('#nav');
function tickNav(){ navEl.classList.toggle('scrolled',scrollY>4); }
addEventListener('scroll',tickNav,{passive:true});


/* ===================== Video · carrusel (hub principal + sub‑hub) ===================== */
const ytThumbs=id=>['maxresdefault','sddefault','hqdefault'].map(n=>`https://i.ytimg.com/vi/${id}/${n}.jpg`);
function ytImg(img,id){            /* maxres → sd → hq; YouTube devuelve un placeholder de 120px si no existe maxres */
  const list=ytThumbs(id); let i=0;
  const next=()=>{ if(i<list.length) img.src=list[i++]; };
  img.addEventListener('error',next);
  img.addEventListener('load',()=>{ if(img.naturalWidth<=120&&i<list.length) next(); });
  next();
}
/* Vimeo: miniatura vía oEmbed (cualquier privacidad que permita incrustar), con respaldo vumbnail */
function thumb(img,it){
  if(it.yt) return ytImg(img,it.yt);
  const fb=()=>{ img.src='https://vumbnail.com/'+it.vm+'.jpg'; };
  const K='registro-vmt-'+it.vm;      /* miniatura guardada 7 días: en la siguiente visita aparece al instante, sin consultar a Vimeo */
  try{ const c=JSON.parse(localStorage.getItem(K)||'null'); if(c&&c.u&&Date.now()-c.t<6048e5){ img.src=c.u; return; } }catch(e){}
  fetch('https://vimeo.com/api/oembed.json?width=1280&url='+encodeURIComponent('https://vimeo.com/'+it.vm))
    .then(r=>r.ok?r.json():Promise.reject()).then(j=>{ if(j.thumbnail_url){ img.src=j.thumbnail_url; try{ localStorage.setItem(K,JSON.stringify({u:j.thumbnail_url,t:Date.now()})); }catch(e){} } else fb(); }).catch(fb);
}
const clamp01=v=>Math.max(0,Math.min(1,v));
function createCarousel(vs,items,onOpenHub){
  const N=items.length, wrap=N>=3, track=$('.vtrack',vs), bar=vs.parentElement.querySelector('.vbar');
  const cnt=$('.vcount',bar), bp=$('[data-vp]',bar), bn=$('[data-vn]',bar);
  let pos=0,vel=0,tgt=0,W=0,step=0,raf=0,last=0,dragging=false,playing=-1;
  const mod=(a,n)=>((a%n)+n)%n;
  const act=()=>wrap?mod(Math.round(tgt),N):Math.max(0,Math.min(N-1,Math.round(tgt)));
  const cards=items.map((it,i)=>{
    const el=document.createElement('article'); el.className='vc'; el.dataset.i=i; el.style.setProperty('--o',Math.min(i,3));
    el.innerHTML='<div class="vc-in"><div class="vc-f"><img class="vc-img" alt="" draggable="false"><button type="button" class="vc-hit"><span class="vc-play" aria-hidden="true"></span></button></div><div class="vc-t"><div class="vc-h"></div><div class="vc-s"></div></div></div>';
    $('.vc-h',el).textContent=it.title; $('.vc-s',el).textContent=it.sub||'';
    $('.vc-play',el).innerHTML=it.hub
      ?'<svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      :'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
    const img=$('.vc-img',el); img.decoding='async';
    if(it.cover){ img.src=it.cover; if(it.hub) img.addEventListener('error',()=>thumb(img,it.hub[0]),{once:true}); }
    else thumb(img,it);
    track.appendChild(el);
    return {el,inner:$('.vc-in',el),f:$('.vc-f',el),hit:$('.vc-hit',el)};
  });
  function labels(){
    const d=I18N[lang];
    cards.forEach((c,i)=>c.hit.setAttribute('aria-label',(items[i].hub?d.vid_open:d.vid_play)+' · '+items[i].title));
    bp.setAttribute('aria-label',d.vid_prev); bn.setAttribute('aria-label',d.vid_next);
    const x=$('.vc-x',vs); if(x) x.setAttribute('aria-label',d.vid_close);
  }
  function measure(){ W=cards[0].el.offsetWidth; step=W*1.025+innerWidth*.01; }
  function render(){
    const a=act();
    for(let i=0;i<N;i++){
      let d=i-pos; if(wrap) d=mod(d+N/2,N)-N/2;
      const k=Math.max(0,1-Math.abs(d)), c=cards[i];
      c.el.style.transform=`translate3d(${(d*step).toFixed(2)}px,0,0)`;
      c.el.style.setProperty('--k',k.toFixed(3));
      if(N===3) c.inner.style.opacity=clamp01((1.5-Math.abs(d))/.35).toFixed(3);   /* con 3 el que salta de lado se desvanece */
      c.el.classList.toggle('on',i===a);
    }
  }
  function ui(){
    const a=act(); cnt.textContent=String(a+1).padStart(2,'0')+' / '+String(N).padStart(2,'0');
    bp.disabled=!wrap&&tgt<=0; bn.disabled=!wrap&&tgt>=N-1;
  }
  function tick(t){
    const dt=Math.min(.032,(t-last)/1000||.016); last=t;
    if(reduce){ pos=tgt; vel=0; }
    else if(!dragging){
      const w=2*Math.PI/.34, z=.85, n=Math.ceil(dt/.004), h=dt/n;
      for(let i=0;i<n;i++){ vel+=(-w*w*(pos-tgt)-2*z*w*vel)*h; pos+=vel*h; }
    }
    render();
    if(!dragging&&Math.abs(pos-tgt)<.0005&&Math.abs(vel)<.005){ pos=tgt; vel=0; render(); raf=0; return; }
    raf=requestAnimationFrame(tick);
  }
  const wake=()=>{ if(!raf){ last=performance.now(); raf=requestAnimationFrame(tick); } };
  function stop(){
    if(playing<0) return;
    const c=cards[playing]; $('.vc-yt',c.f)?.remove(); $('.vc-x',c.f)?.remove(); c.el.classList.remove('playing'); playing=-1;
  }
  function play(i){
    stop(); const c=cards[i], it=items[i];
    const ifr=document.createElement('iframe'); ifr.className='vc-yt';
    ifr.src=it.vm?`https://player.vimeo.com/video/${it.vm}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`:`https://www.youtube-nocookie.com/embed/${it.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
    ifr.referrerPolicy='strict-origin-when-cross-origin';
    ifr.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; ifr.allowFullscreen=true; ifr.title=it.title;
    const x=document.createElement('button'); x.type='button'; x.className='vc-x'; x.textContent='✕'; x.setAttribute('aria-label',I18N[lang].vid_close);
    c.f.append(ifr,x); c.el.classList.add('playing'); playing=i;
  }
  function setTarget(t){
    t=wrap?t:Math.max(0,Math.min(N-1,t));
    if(t!==tgt){ stop(); tgt=t; ui(); } wake();
  }
  const go=dl=>setTarget(Math.round(tgt)+dl);
  function goIndex(i){ const cur=Math.round(tgt); setTarget(wrap?cur+(mod(i-cur+N/2,N)-N/2):i); }
  function open(i){ const it=items[i]; if(it.hub) onOpenHub(it); else if(it.vm||it.yt) play(i); }
  const rubber=o=>(o*.55)/(1+.55*Math.abs(o));
  /* — arrastre con velocidad y proyección de inercia — */
  let down=false,moved=false,sx=0,spos=0,pid=null,smp=[];
  vs.addEventListener('pointerdown',e=>{
    if(e.button>0||e.target.closest('.vc-yt,.vc-x')) return;
    down=true; moved=false; sx=e.clientX; spos=pos; pid=e.pointerId; smp=[[e.timeStamp,e.clientX]];
  });
  vs.addEventListener('pointermove',e=>{
    if(!down||e.pointerId!==pid) return;
    const dx=e.clientX-sx;
    if(!moved&&Math.abs(dx)>6){ moved=true; dragging=true; vel=0; try{vs.setPointerCapture(pid);}catch(_){} vs.classList.add('drag'); stop(); wake(); }
    if(!moved) return;
    let p=spos-dx/step;
    if(!wrap){ if(p<0) p=-rubber(-p); else if(p>N-1) p=N-1+rubber(p-(N-1)); }
    pos=p; smp.push([e.timeStamp,e.clientX]); while(smp.length>2&&e.timeStamp-smp[0][0]>100) smp.shift();
  });
  function release(e,fling){
    if(!down||(e&&e.pointerId!==pid)) return; down=false;
    if(!moved) return;
    dragging=false; vs.classList.remove('drag'); try{vs.releasePointerCapture(pid);}catch(_){}
    let v=0; const a=smp[0], b=smp[smp.length-1];
    if(fling&&b[0]>a[0]&&(e.timeStamp-b[0])<80) v=(b[1]-a[1])/(b[0]-a[0])*1000;
    const vu=-v/step, proj=pos+vu*.499, base=Math.round(spos);
    let t=Math.round(proj); t=Math.max(base-2,Math.min(base+2,t));
    t=wrap?t:Math.max(0,Math.min(N-1,t));
    vel=vu; if(t!==tgt){ tgt=t; ui(); } wake();
  }
  vs.addEventListener('pointerup',e=>release(e,true));
  vs.addEventListener('pointercancel',e=>release(e,false));
  vs.addEventListener('click',e=>{
    if(moved){ e.preventDefault(); e.stopPropagation(); moved=false; return; }
    if(e.target.closest('.vc-x')){ stop(); return; }
    const hit=e.target.closest('.vc-hit'); if(!hit) return;
    const i=+hit.closest('.vc').dataset.i;
    if(i===act()) open(i); else goIndex(i);
  },true);
  /* — rueda: un paso por gesto, ignorando la cola de inercia del trackpad — */
  let acc=0,lockUntil=0,lastAbs=0,lastT=0;
  vs.addEventListener('wheel',e=>{
    e.preventDefault();
    const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY, ab=Math.abs(d), now=performance.now();
    if(now<lockUntil){ if(ab<=lastAbs) lockUntil=Math.max(lockUntil,now+130); lastAbs=ab; return; }
    if(now-lastT>160) acc=0; lastT=now; acc+=d;
    if(Math.abs(acc)>=40){ go(acc>0?1:-1); acc=0; lockUntil=now+380; lastAbs=ab; }
  },{passive:false});
  bp.addEventListener('click',()=>go(-1)); bn.addEventListener('click',()=>go(1));
  new ResizeObserver(()=>{ if(vs.offsetWidth){ measure(); render(); } }).observe(vs);
  return {
    go, stop, labels,
    layout(){ measure(); render(); ui(); labels(); },
    reset(){ stop(); pos=tgt=0; vel=0; render(); ui(); }
  };
}
let carMain=null,carSub=null,subSlug=null;
function videoLang(){ carMain&&carMain.labels(); carSub&&carSub.labels(); }
let vmWarm=false;
function videoShow(sub){
  if(!vmWarm){ vmWarm=true; ['https://player.vimeo.com','https://i.vimeocdn.com','https://f.vimeocdn.com'].forEach(h=>{ const l=document.createElement('link'); l.rel='preconnect'; l.href=h; l.crossOrigin=''; document.head.append(l); }); }   /* conexión lista antes del primer play */
  const hm=$('#vhMain'), hs=$('#vhSub');
  if(!carMain) carMain=createCarousel($('#vsMain'),VIDEOS,it=>{ go('/video/'+it.slug); });
  const proj=sub&&VIDEOS.find(v=>v.slug===sub&&v.hub);
  if(proj){
    if(subSlug!==sub){ $('#vsSub .vtrack').innerHTML=''; carSub=createCarousel($('#vsSub'),proj.hub,()=>{}); subSlug=sub; }
    carMain.stop(); hm.hidden=true; hs.hidden=false; carSub.reset(); carSub.layout();
  } else {
    carSub&&carSub.stop(); hs.hidden=true; hm.hidden=false; carMain.layout();
  }
}
function videoLeave(){ carMain&&carMain.stop(); carSub&&carSub.stop(); }
addEventListener('keydown',e=>{
  if(!current||current.split('/')[0]!=='video') return;
  if(lb.classList.contains('open')||drawer.classList.contains('open')) return;
  const sub=!$('#vhSub').hidden, car=sub?carSub:carMain; if(!car) return;
  if(e.key==='ArrowRight'){ car.go(1); e.preventDefault(); }
  else if(e.key==='ArrowLeft'){ car.go(-1); e.preventDefault(); }
  else if(e.key==='Escape'&&sub){ go('/video'); }
});

/* ===================== Router (rutas limpias · History API) ===================== */
const ROUTES=['home','albumes','video','nosotros','servicios','contacto'];
let current=null, dotIO=null;
/* Al recargar (o volver con el botón del navegador) se queda donde estabas */
history.scrollRestoration='manual';
const SCROLL_KEY='registro-scroll';
let restoreY=null, firstRoute=true;
try{
  const nt=(performance.getEntriesByType('navigation')[0]||{}).type, sv=JSON.parse(sessionStorage.getItem(SCROLL_KEY)||'null');
  if((nt==='reload'||nt==='back_forward')&&sv&&sv.p===location.pathname&&sv.y>0) restoreY=sv.y;
}catch(e){}
let svT=0;
function saveScroll(){ try{ sessionStorage.setItem(SCROLL_KEY,JSON.stringify({p:location.pathname,y:Math.round(scrollY)})); }catch(e){} }
addEventListener('scroll',()=>{ if(!svT) svT=setTimeout(()=>{ svT=0; if(restoreY===null) saveScroll(); },150); },{passive:true});
addEventListener('pagehide',()=>{ if(restoreY===null) saveScroll(); });
function startRestore(){
  const y=restoreY; if(y==null) return;
  const apply=()=>{ if(restoreY!=null) scrollTo(0,y); };
  const stop=()=>{ restoreY=null; ['wheel','touchstart','keydown','mousedown'].forEach(t=>removeEventListener(t,stop)); };
  ['wheel','touchstart','keydown','mousedown'].forEach(t=>addEventListener(t,stop,{passive:true}));
  apply(); [150,500,1000,1800].forEach(ms=>setTimeout(apply,ms));
  addEventListener('load',apply,{once:true}); document.fonts&&document.fonts.ready.then(apply);
  setTimeout(stop,2200);
}
const SITE='https://www.registroalbum.com';
const CLEAN=/^\/(albumes|video|nosotros|servicios|contacto)?$|^\/(album|video)\/[^/]+$/;
function go(p){ if(p===location.pathname) return; history.pushState(null,'',p); route(); }
/* enlaces antiguos con # (…/#album/darinka-rudy, …/#contacto, #portafolio) → ruta limpia */
function legacyHash(){
  const h=decodeURIComponent(location.hash.replace(/^#\/?/,''));
  if(!h) return false;
  const r=h.split('/')[0];
  if(!(h==='portafolio'||r==='album'||ROUTES.includes(r))) return false;
  const p=h==='portafolio'?'/albumes':h==='home'?'/':'/'+h;
  history.replaceState(null,'',p); return true;
}
function parsePath(){
  let h=decodeURIComponent(location.pathname).replace(/^\/+|\/+$/g,'')||'home';
  if(h==='portafolio'){ h='albumes'; history.replaceState(null,'','/albumes'); }
  const [r,arg]=h.split('/');
  if(r==='album'){
    const a=ALBUMS.find(x=>x.slug===arg);
    if(a) return {key:'album/'+a.slug,page:'album',album:a};
    history.replaceState(null,'','/albumes'); return {key:'albumes',page:'albumes'};
  }
  if(r==='video'){
    const p=arg&&VIDEOS.find(v=>v.slug===arg&&v.hub);
    if(p) return {key:'video/'+p.slug,page:'video',sub:p.slug};
    if(arg) history.replaceState(null,'','/video');
    return {key:'video',page:'video'};
  }
  return ROUTES.includes(r)?{key:r,page:r}:{key:'home',page:'home'};
}
/* los enlaces internos navegan sin recargar; Ctrl/⌘/clic central/_blank siguen funcionando normal */
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
  const a=e.target.closest&&e.target.closest('a[href]');
  if(!a||a.target||a.hasAttribute('download')) return;
  const u=new URL(a.href,location.href);
  if(u.origin!==location.origin) return;
  const p=u.pathname.replace(/\/+$/,'')||'/';
  if(!CLEAN.test(p)) return;
  e.preventDefault(); go(p);
});
function route(){
  const R=parsePath();
  if(R.key===current) return;
  current=R.key; curAlbum=R.album||null;
  { const cn=$('link[rel="canonical"]'); if(cn) cn.href=SITE+(R.key==='home'?'/':'/'+R.key); }
  if(lb.classList.contains('open')){ lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }
  setDrawer(false);
  document.documentElement.setAttribute('data-route',R.page);
  $$('.page').forEach(p=>p.hidden=p.dataset.page!==R.page);
  const page=$(`.page[data-page="${R.page}"]`);
  page.style.animation='none'; void page.offsetWidth; page.style.animation='';
  if(firstRoute&&restoreY!=null){ firstRoute=false; setTimeout(startRestore,0); } else { firstRoute=false; window.scrollTo(0,0); }
  document.documentElement.classList.toggle('snap',page.hasAttribute('data-snap'));
  const navKey=R.page==='album'?'albumes':R.page;
  $$('[data-route]').forEach(a=>{ if(a.dataset.route===navKey) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  if(R.page!=='album') document.title='Registro · Fotografía de bodas en Lima';
  if(R.page==='album'){ buildGallery(R.album); renderAlbumHead(); }
  observeReveals(page);
  if(R.page==='servicios') svStart(); else svStop();
  if(R.page==='video') videoShow(R.sub); else videoLeave();
  if(R.page!=='album') galGen++;
  if(['albumes','nosotros','servicios','contacto'].includes(R.page)) flushDefer();
  if(R.page==='home'){ const hero=$('.hero'); hero.classList.remove('go'); void hero.offsetWidth; hero.classList.add('go'); }
  buildDots(page);
  tickParallax(); tickNav();
  dispatchEvent(new Event('registro:route'));
}
function buildDots(page){
  const dots=$('#dots'); const screens=$$('[data-screen]',page);
  if(dotIO) dotIO.disconnect();
  dots.innerHTML=''; dots.hidden=screens.length<2; if(screens.length<2) return;
  const btns=screens.map((s,i)=>{ const b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Sección '+(i+1)); b.addEventListener('click',()=>s.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})); dots.append(b); return b; });
  btns[0].setAttribute('aria-current','true');
  dotIO=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ btns.forEach((b,i)=>b.setAttribute('aria-current',screens[i]===e.target)); } }),{threshold:.55});
  screens.forEach(s=>dotIO.observe(s));
}
$$('[data-down]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const n=a.closest('.screen').nextElementSibling;if(n)n.scrollIntoView({behavior:reduce?'auto':'smooth'})}));
addEventListener('popstate',route);
addEventListener('hashchange',()=>{ if(legacyHash()) route(); });



applyLang();
legacyHash();
route();
document.fonts&&document.fonts.ready.then(()=>{ if(curAlbum) layoutGallery(); });


/* ===================== HOME v2 (Mockup 3) · KILLSWITCH: <html data-home="v2"> ===================== */
/* Con data-home="classic" este bloque no hace nada y el Home es el original. Escritorio y celular. */
(function(){
  const root=document.documentElement;
  if(root.getAttribute('data-home')!=='v2') return;
  const mq=matchMedia('(min-width:861px)');
  const hnav=$('#hnav'), hpanel=$('#hpanel'), btn=$('#hnMenu'), closeB=$('#hpClose'), scrim=$('#hscrim'), logo=$('#hnLogo');
  if(!hnav||!hpanel) return;
  let lastFocus=null;

  /* ---- panel derecho ---- */
  function panel(o){
    if(o===root.classList.contains('hp-open')) return;
    root.classList.toggle('hp-open',o);
    hpanel.setAttribute('aria-hidden',String(!o));
    if(o) hpanel.removeAttribute('inert'); else hpanel.setAttribute('inert','');
    btn.setAttribute('aria-expanded',String(o));
    if(o){ lastFocus=document.activeElement; setTimeout(()=>closeB.focus({preventScroll:true}),60); }
    else if(lastFocus&&lastFocus.focus){ lastFocus.focus({preventScroll:true}); lastFocus=null; }
  }
  btn.addEventListener('click',()=>panel(!root.classList.contains('hp-open')));
  closeB.addEventListener('click',()=>panel(false));
  scrim.addEventListener('click',()=>panel(false));
  scrim.addEventListener('wheel',e=>e.preventDefault(),{passive:false});
    /* mirror each link's text into data-t so CSS can crossfade roman -> italic */
  { const nav=hpanel.querySelector('.hp-links'); if(nav){ const sync=()=>nav.querySelectorAll('a').forEach(a=>{ const t=a.textContent.trim(); if(a.dataset.t!==t) a.dataset.t=t; });
      sync(); new MutationObserver(sync).observe(nav,{childList:true,characterData:true,subtree:true}); } }
hpanel.addEventListener('click',e=>{ if(e.target.closest('a')) panel(false); });
  addEventListener('keydown',e=>{
    if(!root.classList.contains('hp-open')) return;
    if(e.key==='Escape'){ panel(false); return; }
    if(e.key==='Tab'){
      const f=[...hpanel.querySelectorAll('a[href],button')]; if(!f.length) return;
      const first=f[0], last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); }
    }
  });
  mq.addEventListener&&mq.addEventListener('change',()=>panel(false));

  /* ---- idioma (reusa el botón original) ---- */
  $('#hnLang').addEventListener('click',()=>$('#lang').click());
  { const hl=$('#hpLang'); if(hl) hl.addEventListener('click',()=>$('#lang').click()); }

  /* ---- celular: deslizar el panel hacia la derecha lo cierra ---- */
  { let sx=0,sy=0,t0=0,on=false;
    hpanel.addEventListener('touchstart',e=>{ if(e.touches.length!==1) return; sx=e.touches[0].clientX; sy=e.touches[0].clientY; t0=Date.now(); on=true; },{passive:true});
    hpanel.addEventListener('touchend',e=>{ if(!on) return; on=false; const t=e.changedTouches[0], dx=t.clientX-sx, dy=Math.abs(t.clientY-sy); if(dx>60&&dx>dy*1.6&&Date.now()-t0<700) panel(false); },{passive:true}); }

  /* ---- texto de la barra: blanco sobre foto / tinta sobre papel ---- */
  let tk=0;
  function tone(){
    tk=0;
    if(root.getAttribute('data-route')!=='home'){ hnav.classList.add('ink'); hnav.classList.toggle('scrolled',scrollY>4); return; }
    hnav.classList.remove('scrolled');
    const page=$('.page[data-page="home"]'); let ink=false;
    for(const s of $$('.screen',page)){
      const r=s.getBoundingClientRect();
      if(r.top<=40&&r.bottom>40){
        if(s.classList.contains('hero')) ink=false;
        else{ const m=(getComputedStyle(s).backgroundColor.match(/[\d.]+/g)||[]).map(Number); ink=m.length<3||m[3]===0||(m[0]*.299+m[1]*.587+m[2]*.114)>140; }
        break;
      }
    }
    hnav.classList.toggle('ink',ink);
  }
  const qTone=()=>{ if(!tk) tk=requestAnimationFrame(tone); };
  addEventListener('scroll',qTone,{passive:true});
  addEventListener('resize',qTone);
  addEventListener('registro:route',()=>{ panel(false); qTone(); });

  /* ---- pantalla de carga: el logo viaja del centro a la esquina ---- */
  if(root.classList.contains('hl-run')){
    const cw=root.clientWidth, ch=root.clientHeight;
    const cx=logo.offsetLeft+logo.offsetWidth/2, cy=logo.offsetTop+logo.offsetHeight/2;
    const sc=Math.min(360,cw*.5)/logo.offsetWidth;
    root.style.setProperty('--ldx',(cw/2-cx)+'px'); root.style.setProperty('--ldy',(ch/2-cy)+'px'); root.style.setProperty('--lds',sc);
    let done=false;
    const fly=()=>{ if(done) return; done=true; root.classList.add('hl-fly'); setTimeout(()=>{ root.classList.remove('hl-run','hl-fly'); qTone(); },2900); };
    /* el logo se queda de "loading": viaja solo cuando (1) el trazo y las letras terminaron + una pausa,
       y (2) la página cargó por completo y el Home lleva al menos 1 s con el logo a la vista. Tope de seguridad: 9 s. */
    const MIN_DRAW=2500, HOLD_AFTER_LOAD=1000, CAP=9000;
    let loadedAt=null;
    const heroReady=()=>{ const im=document.querySelector('.hero .ss img'); return !!im&&im.complete&&im.naturalWidth>0; };
    const check=()=>{
      if(done) return;
      const now=performance.now();
      if(loadedAt===null&&document.readyState==='complete'&&heroReady()) loadedAt=now;
      if(now>=CAP||(loadedAt!==null&&now>=MIN_DRAW&&now-loadedAt>=HOLD_AFTER_LOAD)){ fly(); return; }
      setTimeout(check,80);
    };
    check();
  }
  qTone();
})();


/* ===================== INTRO DE TEXTO · máscara de línea (Nosotros y Álbumes) · <html data-textfx="line"> ===================== */
(function(){
  const root=document.documentElement;
  if(root.getAttribute('data-textfx')!=='line'||matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window)) return;
  const MAP={albumes:['.idx-h .rest','.idx-h .wm-img','.idx-quote'],album:['#albLoc','#albCouple'],nosotros:['.n1-text h1','.n1-text .body p','.n2-text .lead']};
  let io=null;
  function split(el){
    if(el.querySelector('.w')) return;
    (function walk(n){
      [...n.childNodes].forEach(c=>{
        if(c.nodeType===3){
          const f=document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(t=>{
            if(!t) return;
            if(/^\s+$/.test(t)){ f.appendChild(document.createTextNode(' ')); return; }
            const w=document.createElement('span'); w.className='w'; const wi=document.createElement('span'); wi.className='wi'; wi.textContent=t; w.appendChild(wi); f.appendChild(w);
          });
          c.parentNode.replaceChild(f,c);
        }else if(c.nodeType===1&&c.tagName==='IMG'){ const w=document.createElement('span'); w.className='w'; const wi=document.createElement('span'); wi.className='wi'; c.parentNode.insertBefore(w,c); wi.appendChild(c); w.appendChild(wi);
        }else if(c.nodeType===1&&c.tagName!=='BR') walk(c);
      });
    })(el);
  }
  function lines(el){
    let last=null,l=-1;
    el.querySelectorAll('.w').forEach(w=>{ const t=w.offsetTop; if(last===null||Math.abs(t-last)>4){ l++; last=t; } w.style.setProperty('--l',l); });
  }
  function run(){
    if(io){ io.disconnect(); io=null; }
    const key=root.getAttribute('data-route'), sels=MAP[key]; if(!sels) return;
    const page=document.querySelector('.page[data-page="'+key+'"]'); if(!page||page.hidden) return;
    const els=[]; sels.forEach(s=>page.querySelectorAll(s).forEach(e=>els.push(e)));
    const grp=new Map();
    els.forEach(el=>{
      const host=el.closest('.screen')||page, b=grp.get(host)||0; grp.set(host,b+1);
      el.style.setProperty('--b',b);
      const rv=el.closest('[data-reveal]'); if(rv) rv.classList.add('tf-nor');
      if(el.tagName==='IMG'){
        if(!el.parentNode.classList.contains('tf-img')){ const w=document.createElement('span'); w.className='tf-img'; el.parentNode.insertBefore(w,el); w.appendChild(el); }
        el.classList.add('tf-i');
      }else{ split(el); el.classList.add('tf'); lines(el); }
      el.classList.remove('tf-in');
    });
    void page.offsetWidth;
    io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ (e.target.classList.contains('tf-img')?e.target.firstElementChild:e.target).classList.add('tf-in'); io.unobserve(e.target); } }),{threshold:.2,rootMargin:'0px 0px -6% 0px'});
    els.forEach(el=>io.observe(el.tagName==='IMG'?el.parentNode:el));
  }
  function relines(){ document.querySelectorAll('.tf').forEach(lines); }
  let rt; addEventListener('resize',()=>{ clearTimeout(rt); rt=setTimeout(relines,200); });
  document.fonts&&document.fonts.ready.then(relines);
  addEventListener('registro:route',run);
  run();
})();
