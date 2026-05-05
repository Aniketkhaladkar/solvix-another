/* ═══════════════════════════════════════
   Solvix Strategies — Shared JS
   Three.js BG, cursor, nav, reveals
═══════════════════════════════════════ */

/* ── NAV SCROLL ── */
window.addEventListener('scroll', () => {
  document.getElementById('nav')?.classList.toggle('scrolled', scrollY > 60);
});

/* ── HAMBURGER ── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
}
function closeMobileNav() {
  hamburger?.classList.remove('open');
  mobileNav?.classList.remove('open');
}
document.querySelectorAll('.mobile-nav a').forEach(a => {
  a.addEventListener('click', closeMobileNav);
});

/* ── CUSTOM CURSOR (desktop only) ── */
const isMobileDevice = window.matchMedia('(hover:none) and (pointer:coarse)').matches || window.innerWidth < 768;
if (!isMobileDevice) {
  const cur = document.getElementById('cur');
  const ring = document.getElementById('cur-ring');
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove', e => {
    mx=e.clientX; my=e.clientY;
    document.body.style.setProperty('--cx',mx+'px');
    document.body.style.setProperty('--cy',my+'px');
  });
  (function cursorLoop(){
    rx+=(mx-rx)*.15; ry+=(my-ry)*.15;
    if(cur){cur.style.left=mx+'px';cur.style.top=my+'px';}
    if(ring){ring.style.left=rx+'px';ring.style.top=ry+'px';}
    requestAnimationFrame(cursorLoop);
  })();
  document.querySelectorAll('a,button,.svc-card,.why-feat,.stat-cell,.service-full-card,.blog-card,.team-card,.testi-card,.svc-work-thumb').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('up'); revealObserver.unobserve(e.target); }});
}, {threshold:.1});
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── ANIMATED COUNTERS ── */
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){ animateCounter(e.target); counterObserver.unobserve(e.target); }});
}, {threshold:.5});
document.querySelectorAll('.stat-num[data-target]').forEach(el => { el.textContent='0'; counterObserver.observe(el); });
function animateCounter(el){
  const target=+el.dataset.target, suffix=el.dataset.suffix||'', dur=1800, start=performance.now();
  function update(now){
    const p=Math.min((now-start)/dur,1), eased=1-Math.pow(1-p,3);
    el.textContent=Math.round(eased*target)+suffix;
    if(p<1)requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* ── SERVICE CARD TILT ── */
try{
document.querySelectorAll('.svc-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    card.style.transition='transform .08s ease';
    card.style.transform=`translateY(-6px) rotateX(${-y*5}deg) rotateY(${x*5}deg)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transition='transform .4s ease'; card.style.transform=''; });
});
}catch(e){}

/* ── SERVICE FULL CARD — CURSOR GLOW + TILT ── */
try{
document.querySelectorAll('.service-full-card').forEach(card => {
  const glow = card.querySelector('::before') ? card : card;
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const px = (x / r.width - .5);
    const py = (y / r.height - .5);
    card.style.setProperty('--gx', x + 'px');
    card.style.setProperty('--gy', y + 'px');
    card.style.transform = `translateY(-8px) rotateX(${-py * 6}deg) rotateY(${px * 6}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
}catch(e){}

/* ── ORG CHART BRANCH HOVER GLOW ── */
try{
document.querySelectorAll('.org-branch').forEach((branch, i) => {
  branch.style.animationDelay = (i * 0.15) + 's';
  const subs = branch.querySelector('.org-subs');
  if(subs){
    subs.addEventListener('mousemove', e => {
      const r = subs.getBoundingClientRect();
      subs.style.background = `radial-gradient(circle at ${e.clientX-r.left}px ${e.clientY-r.top}px, rgba(201,168,124,.06), transparent 60%), linear-gradient(145deg,rgba(30,45,77,.5),rgba(36,53,86,.4))`;
    });
    subs.addEventListener('mouseleave', () => {
      subs.style.background = '';
    });
  }
});
}catch(e){}

/* ── PARALLAX BADGES ── */
try{
document.querySelectorAll('.hbadge').forEach((b,i) => {
  document.addEventListener('mousemove', e => {
    const x=(e.clientX/window.innerWidth-.5)*(i===0?-14:14);
    const y=(e.clientY/window.innerHeight-.5)*(i===0?-9:9);
    b.style.transform=`translate(${x}px,${y}px)`;
  });
});
}catch(e){}

/* ── WHY FEAT RIPPLE ── */
document.querySelectorAll('.why-feat').forEach(f => {
  f.addEventListener('click', e => {
    const r=document.createElement('span');
    r.style.cssText=`position:absolute;border-radius:50%;background:rgba(37,99,235,.15);width:10px;height:10px;left:${e.offsetX}px;top:${e.offsetY}px;transform:translate(-50%,-50%) scale(0);animation:ripple .6s ease forwards;pointer-events:none;`;
    f.appendChild(r); setTimeout(()=>r.remove(),600);
  });
});

/* ── THREE.JS PARTICLE BACKGROUND ── */
try{
(function(){
  const canvas=document.getElementById('global3D');
  if(!canvas||typeof THREE==='undefined')return;
  /* Disable on mobile / touch devices to save performance & battery */
  const isMobile=window.matchMedia('(hover:none) and (pointer:coarse)').matches||window.innerWidth<768;
  if(isMobile){canvas.style.display='none';return;}
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000);
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false});
  renderer.setSize(window.innerWidth,window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));

  const count=1800, positions=new Float32Array(count*3), colors=new Float32Array(count*3);
  const origY=new Float32Array(count); // store original Y for drift-free oscillation
  const palette=[[.102,.227,.42],[.051,.133,.25],[.29,.565,.85],[.173,.373,.62]];
  for(let i=0;i<count;i++){
    positions[i*3]=(Math.random()-.5)*22; positions[i*3+1]=(Math.random()-.5)*22; positions[i*3+2]=(Math.random()-.5)*22;
    origY[i]=positions[i*3+1];
    const c=palette[Math.floor(Math.random()*palette.length)];
    colors[i*3]=c[0];colors[i*3+1]=c[1];colors[i*3+2]=c[2];
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.BufferAttribute(colors,3));
  const mat=new THREE.PointsMaterial({size:.022,vertexColors:true,transparent:true,opacity:.35});
  const particles=new THREE.Points(geo,mat);
  scene.add(particles);

  const tk=new THREE.Mesh(new THREE.TorusKnotGeometry(1.2,.35,100,16),new THREE.MeshBasicMaterial({color:0x1A3A6B,wireframe:true,transparent:true,opacity:.05}));
  tk.position.set(6,2,-8); scene.add(tk);
  const ico=new THREE.Mesh(new THREE.IcosahedronGeometry(1.8,1),new THREE.MeshBasicMaterial({color:0x2C5F9E,wireframe:true,transparent:true,opacity:.04}));
  ico.position.set(-7,-3,-10); scene.add(ico);
  const oct=new THREE.Mesh(new THREE.OctahedronGeometry(1.4,0),new THREE.MeshBasicMaterial({color:0x4A90D9,wireframe:true,transparent:true,opacity:.05}));
  oct.position.set(-4,4,-6); scene.add(oct);

  camera.position.z=5;
  let tMX=0,tMY=0,cMX=0,cMY=0;
  document.addEventListener('mousemove',e=>{tMX=(e.clientX/window.innerWidth-.5)*.5;tMY=(e.clientY/window.innerHeight-.5)*.5;});
  window.addEventListener('resize',()=>{camera.aspect=window.innerWidth/window.innerHeight;camera.updateProjectionMatrix();renderer.setSize(window.innerWidth,window.innerHeight);});

  function animate(){
    requestAnimationFrame(animate);
    cMX+=(tMX-cMX)*.02; cMY+=(tMY-cMY)*.02;
    const t=performance.now()*.001;
    particles.rotation.y+=.0004; particles.rotation.x+=.0001;
    camera.position.x+=(cMX-camera.position.x)*.03;
    camera.position.y+=(-cMY-camera.position.y)*.03;
    const p=geo.attributes.position.array;
    for(let i=0;i<count;i++) p[i*3+1]=origY[i]+Math.sin(t+p[i*3]*.5)*.15;
    geo.attributes.position.needsUpdate=true;
    tk.rotation.x=t*.15; tk.rotation.y=t*.1; tk.position.y=2+Math.sin(t*.4)*.8;
    ico.rotation.x=t*.12; ico.rotation.z=t*.08;
    oct.rotation.y=t*.2; oct.rotation.z=t*.15;
    mat.opacity=.35-Math.min(window.scrollY/2000,1)*.2;
    renderer.render(scene,camera);
  }
  animate();
})();
}catch(e){console.warn('Three.js:',e.message);}

/* ── GSAP SCROLL ── */
try{
  if(typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined'&&document.querySelector('#hero')){
    gsap.registerPlugin(ScrollTrigger);
    gsap.to('.hero-h1',{scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:1},y:-60,opacity:.3});
    gsap.to('.hero-sub',{scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:1},y:-40,opacity:0});
  }
}catch(e){}

/* ── DYNAMIC COPYRIGHT YEAR ── */
document.querySelectorAll('.f-copy').forEach(el=>{
  el.textContent=el.textContent.replace(/© \d{4}/,'© '+new Date().getFullYear());
});

/* ── PAGE TRANSITIONS ── */
(function(){
  const overlay=document.getElementById('page-transition');
  if(!overlay)return;
  /* Exit animation on internal link click */
  document.querySelectorAll('a[href]').forEach(a=>{
    const href=a.getAttribute('href');
    if(!href||href.startsWith('#')||href.startsWith('mailto:')||href.startsWith('tel:')||a.target==='_blank')return;
    a.addEventListener('click',function(e){
      e.preventDefault();
      overlay.classList.add('enter');
      setTimeout(()=>{window.location.href=href;},450);
    });
  });
  /* Enter animation on page load */
  window.addEventListener('pageshow',function(){
    overlay.classList.remove('enter');
    overlay.classList.add('exit');
    setTimeout(()=>{overlay.classList.remove('exit');},500);
  });
})();
