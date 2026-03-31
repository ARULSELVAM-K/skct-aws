'use strict';
/* ═══════════════════════════════════════════════════
   SKCT CINEMATIC — FIXED COMPLETE SCRIPT
   All IDs match index.html exactly
═══════════════════════════════════════════════════ */

/* ── LOADER ── */
(function(){
  const loader  = document.getElementById('loader');
  const barEl   = document.getElementById('loaderBar');
  const pctEl   = document.getElementById('loaderPct');
  const canvas  = document.getElementById('loaderCanvas');
  const ctx     = canvas.getContext('2d');
  let pct = 0;

  function resizeLoader(){
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeLoader();
  window.addEventListener('resize', resizeLoader);

  // Animated starfield on loader canvas
  const ldStars = Array.from({length:120}, () => ({
    x: Math.random()*2000, y: Math.random()*1200,
    r: Math.random()*1.5+.3, a: Math.random()*.8+.2,
    vx:(Math.random()-.5)*.2, vy:(Math.random()-.5)*.2
  }));

  function drawLoader(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // Dark gradient bg
    const bg = ctx.createRadialGradient(canvas.width/2,canvas.height/2,0,canvas.width/2,canvas.height/2,canvas.width*.7);
    bg.addColorStop(0,'rgba(8,8,36,1)');
    bg.addColorStop(1,'rgba(2,2,14,1)');
    ctx.fillStyle = bg; ctx.fillRect(0,0,canvas.width,canvas.height);
    // Nebula
    const nb = ctx.createRadialGradient(canvas.width/2,canvas.height/2,0,canvas.width/2,canvas.height/2,400);
    nb.addColorStop(0,'rgba(108,99,255,0.12)');
    nb.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle = nb; ctx.fillRect(0,0,canvas.width,canvas.height);
    // Stars
    ldStars.forEach(s=>{
      s.x+=s.vx; s.y+=s.vy;
      if(s.x<0)s.x=canvas.width; if(s.x>canvas.width)s.x=0;
      if(s.y<0)s.y=canvas.height; if(s.y>canvas.height)s.y=0;
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(200,200,255,${s.a})`; ctx.fill();
    });
    requestAnimationFrame(drawLoader);
  }
  drawLoader();

  const iv = setInterval(()=>{
    pct += Math.random()*12 + 3;
    if(pct >= 100){
      pct = 100; clearInterval(iv);
      setTimeout(()=>{
        loader.classList.add('out');
        document.body.style.overflow = 'auto';
        boot();
      }, 500);
    }
    barEl.style.width = pct + '%';
    pctEl.textContent = Math.floor(pct) + '%';
  }, 70);

  document.body.style.overflow = 'hidden';
})();

/* ── BOOT ── */
function boot(){
  initBgCanvas();
  initCursor();
  initNav();
  initScrollProgress();
  initScrollTop();
  initHeroCanvas();
  initReveal();
  initCounters();
  initTilt();
  initAboutTilt();
  initMagnetic();
  initRipple();
  initThree();
  initCoverflow();
  initGallery();
  initForm();
}

/* ── GLOBAL BG CANVAS ── */
function initBgCanvas(){
  const canvas = document.getElementById('bgCanvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, mouse = {x:-9999, y:-9999};

  function resize(){ W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
  resize(); window.addEventListener('resize', resize);
  document.addEventListener('mousemove', e=>{ mouse.x=e.clientX; mouse.y=e.clientY; });

  const stars = Array.from({length:150}, ()=>({
    x:Math.random()*2000, y:Math.random()*1200,
    r:Math.random()*.8+.2, vx:(Math.random()-.5)*.15, vy:-(Math.random()*.1+.05),
    a:Math.random()*.5+.2, pulse:Math.random()*Math.PI*2
  }));
  const meds = Array.from({length:55}, ()=>({
    x:Math.random()*2000, y:Math.random()*1200,
    r:Math.random()*2+1, vx:(Math.random()-.5)*.3, vy:-(Math.random()*.3+.1),
    a:Math.random()*.6+.3, color:Math.random()>.5?'108,99,255':'0,212,255',
    pulse:Math.random()*Math.PI*2
  }));
  const bubbles = Array.from({length:16}, ()=>({
    x:Math.random()*2000, y:Math.random()*1200+1200,
    r:Math.random()*28+12, vy:-(Math.random()*.4+.2),
    a:Math.random()*.12+.04, wobble:Math.random()*Math.PI*2, ws:Math.random()*.02+.01
  }));

  function drawConns(pts, maxD, alpha){
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
      const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.sqrt(dx*dx+dy*dy);
      if(d<maxD){ ctx.strokeStyle=`rgba(108,99,255,${(1-d/maxD)*alpha})`; ctx.lineWidth=.4;
        ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.stroke(); }
    }
  }

  function animate(){
    ctx.clearRect(0,0,W,H);
    [{x:.2,y:.3,r:350,c:'108,99,255',a:.05},{x:.8,y:.7,r:280,c:'0,212,255',a:.04},{x:.5,y:.5,r:200,c:'139,92,246',a:.03}].forEach(o=>{
      const g=ctx.createRadialGradient(o.x*W,o.y*H,0,o.x*W,o.y*H,o.r);
      g.addColorStop(0,`rgba(${o.c},${o.a})`); g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    });
    ctx.strokeStyle='rgba(108,99,255,0.03)'; ctx.lineWidth=1;
    const sp=65, oy=(Date.now()*.012)%sp;
    for(let x=0;x<W;x+=sp){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(let y=-sp+oy;y<H+sp;y+=sp){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
    drawConns(stars,80,.07);
    stars.forEach(p=>{
      const dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.sqrt(dx*dx+dy*dy);
      if(d<100){p.vx+=(dx/d)*.3; p.vy+=(dy/d)*.3;}
      p.vx*=.97; p.vy*=.97; p.vy-=.002; p.x+=p.vx; p.y+=p.vy; p.pulse+=.02;
      if(p.y<-5){p.y=H+5; p.x=Math.random()*W;}
      if(p.x<-5)p.x=W+5; if(p.x>W+5)p.x=-5;
      const a=p.a*(.7+.3*Math.sin(p.pulse));
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(200,200,255,${a})`; ctx.fill();
    });
    drawConns(meds,110,.11);
    meds.forEach(p=>{
      const dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.sqrt(dx*dx+dy*dy);
      if(d<130){p.vx+=(dx/d)*.6; p.vy+=(dy/d)*.6;}
      p.vx*=.97; p.vy*=.97; p.vy-=.004; p.x+=p.vx; p.y+=p.vy; p.pulse+=.025;
      if(p.y<-10){p.y=H+10; p.x=Math.random()*W;}
      if(p.x<-10)p.x=W+10; if(p.x>W+10)p.x=-10;
      const a=p.a*(.7+.3*Math.sin(p.pulse)), r=p.r*(.9+.1*Math.sin(p.pulse));
      const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r*5);
      g.addColorStop(0,`rgba(${p.color},${a*.6})`); g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.beginPath(); ctx.arc(p.x,p.y,r*5,0,Math.PI*2); ctx.fillStyle=g; ctx.fill();
      ctx.beginPath(); ctx.arc(p.x,p.y,r,0,Math.PI*2); ctx.fillStyle=`rgba(${p.color},${a})`; ctx.fill();
    });
    bubbles.forEach(b=>{
      b.y+=b.vy; b.wobble+=b.ws; b.x+=Math.sin(b.wobble)*.5;
      if(b.y<-b.r*2){b.y=H+b.r; b.x=Math.random()*W;}
      const g=ctx.createRadialGradient(b.x-b.r*.3,b.y-b.r*.3,b.r*.1,b.x,b.y,b.r);
      g.addColorStop(0,`rgba(255,255,255,${b.a*.8})`);
      g.addColorStop(.4,`rgba(108,99,255,${b.a*.3})`);
      g.addColorStop(1,`rgba(0,212,255,${b.a*.1})`);
      ctx.beginPath(); ctx.arc(b.x,b.y,b.r,0,Math.PI*2); ctx.fillStyle=g; ctx.fill();
      ctx.strokeStyle=`rgba(255,255,255,${b.a*.4})`; ctx.lineWidth=.8; ctx.stroke();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* ── CURSOR ── */
function initCursor(){
  const ring   = document.getElementById('cursorRing');
  const dot    = document.getElementById('cursorDot');
  const canvas = document.getElementById('trailCanvas');
  if(!ring||!dot||!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = innerWidth; canvas.height = innerHeight;
  window.addEventListener('resize',()=>{ canvas.width=innerWidth; canvas.height=innerHeight; });

  let mx=0, my=0, rx=0, ry=0;
  const trail = [];

  document.addEventListener('mousemove', e=>{
    mx=e.clientX; my=e.clientY;
    dot.style.left = mx+'px'; dot.style.top = my+'px';
    trail.push({x:mx, y:my, a:1, r:Math.random()*3+1, c:Math.random()>.5?'108,99,255':'0,212,255'});
    if(trail.length>40) trail.shift();
  });

  (function animRing(){
    rx += (mx-rx)*.12; ry += (my-ry)*.12;
    ring.style.left = rx+'px'; ring.style.top = ry+'px';
    requestAnimationFrame(animRing);
  })();

  document.addEventListener('mousedown', ()=>ring.classList.add('big'));
  document.addEventListener('mouseup',   ()=>ring.classList.remove('big'));

  document.querySelectorAll('a,button,.c-card,.d-card,.lm-chip,.cf-item,.t-card,.ps').forEach(el=>{
    el.addEventListener('mouseenter', ()=>ring.classList.add('big'));
    el.addEventListener('mouseleave', ()=>ring.classList.remove('big'));
  });

  (function drawTrail(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(let i=trail.length-1;i>=0;i--){
      const p=trail[i];
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(${p.c},${p.a*.35})`; ctx.fill();
      p.a-=.05; p.r*=.93;
      if(p.a<=0) trail.splice(i,1);
    }
    requestAnimationFrame(drawTrail);
  })();
}

/* ── NAVBAR ── */
function initNav(){
  const nav    = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const links  = document.getElementById('navLinks');
  if(!nav||!burger||!links) return;

  window.addEventListener('scroll', ()=>{
    nav.classList.toggle('scrolled', scrollY>60);
    updateActiveNav();
  }, {passive:true});

  burger.addEventListener('click', ()=>{
    burger.classList.toggle('open');
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{
    burger.classList.remove('open'); links.classList.remove('open');
  }));
}
function updateActiveNav(){
  let cur='';
  document.querySelectorAll('section[id]').forEach(s=>{ if(scrollY>=s.offsetTop-160) cur=s.id; });
  document.querySelectorAll('.nl').forEach(a=>a.classList.toggle('active', a.getAttribute('href')==='#'+cur));
}

/* ── SCROLL PROGRESS ── */
function initScrollProgress(){
  const bar = document.getElementById('scrollBar');
  if(!bar) return;
  window.addEventListener('scroll', ()=>{
    bar.style.width = (scrollY/(document.body.scrollHeight-innerHeight)*100)+'%';
  }, {passive:true});
}

/* ── SCROLL TOP ── */
function initScrollTop(){
  const btn = document.getElementById('scrollTop');
  if(!btn) return;
  window.addEventListener('scroll', ()=>btn.classList.toggle('show', scrollY>500), {passive:true});
  btn.addEventListener('click', ()=>window.scrollTo({top:0, behavior:'smooth'}));
}

/* ── HERO CANVAS ── */
function initHeroCanvas(){
  const canvas = document.getElementById('heroCanvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, mouse = {x:-9999, y:-9999};

  function resize(){ W=canvas.width=canvas.offsetWidth; H=canvas.height=canvas.offsetHeight; }
  resize(); window.addEventListener('resize', resize);
  canvas.addEventListener('mousemove', e=>{ const r=canvas.getBoundingClientRect(); mouse.x=e.clientX-r.left; mouse.y=e.clientY-r.top; });
  canvas.addEventListener('mouseleave', ()=>{ mouse.x=-9999; mouse.y=-9999; });

  const pts = Array.from({length:80}, ()=>({
    x:Math.random()*1920, y:Math.random()*1080,
    r:Math.random()*3+1, vx:(Math.random()-.5)*.4, vy:-(Math.random()*.5+.15),
    a:Math.random()*.7+.2, color:Math.random()>.5?'108,99,255':'0,212,255',
    pulse:Math.random()*Math.PI*2
  }));

  function animate(){
    ctx.clearRect(0,0,W,H);
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
      const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.sqrt(dx*dx+dy*dy);
      if(d<110){ ctx.strokeStyle=`rgba(108,99,255,${(1-d/110)*.15})`; ctx.lineWidth=.5;
        ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.stroke(); }
    }
    pts.forEach(p=>{
      const dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.sqrt(dx*dx+dy*dy);
      if(d<140){ p.vx+=(dx/d)*.7; p.vy+=(dy/d)*.7; }
      p.vx*=.97; p.vy*=.97; p.vy-=.004; p.x+=p.vx; p.y+=p.vy; p.pulse+=.025;
      if(p.y<-10){p.y=H+10; p.x=Math.random()*W;}
      if(p.x<-10)p.x=W+10; if(p.x>W+10)p.x=-10;
      const a=p.a*(.7+.3*Math.sin(p.pulse)), r=p.r*(.9+.1*Math.sin(p.pulse));
      const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r*5);
      g.addColorStop(0,`rgba(${p.color},${a*.6})`); g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.beginPath(); ctx.arc(p.x,p.y,r*5,0,Math.PI*2); ctx.fillStyle=g; ctx.fill();
      ctx.beginPath(); ctx.arc(p.x,p.y,r,0,Math.PI*2); ctx.fillStyle=`rgba(${p.color},${a})`; ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* ── SCROLL REVEAL ── */
function initReveal(){
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const d = parseInt(e.target.style.getPropertyValue('--d') || 0);
        setTimeout(()=>e.target.classList.add('in'), d);
        obs.unobserve(e.target);
      }
    });
  }, {threshold:.1, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right').forEach(el=>obs.observe(el));
}

/* ── COUNTERS ── */
function initCounters(){
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ countUp(e.target); obs.unobserve(e.target); } });
  }, {threshold:.5});
  // data-val is used in HTML
  document.querySelectorAll('.hs-n[data-val], .ps-n[data-val]').forEach(el=>obs.observe(el));
}
function countUp(el){
  const target = parseInt(el.dataset.val);
  if(isNaN(target)) return;
  const dur=2000, start=performance.now();
  (function u(now){
    const t=Math.min((now-start)/dur,1), ease=1-Math.pow(1-t,3);
    el.textContent = Math.floor(ease*target).toLocaleString();
    if(t<1) requestAnimationFrame(u); else el.textContent=target.toLocaleString();
  })(start);
}

/* ── 3D TILT ── */
function initTilt(){
  document.querySelectorAll('.tilt3d').forEach(card=>{
    card.addEventListener('mousemove', e=>{
      const r=card.getBoundingClientRect();
      const rx=(e.clientY-r.top-r.height/2)/(r.height/2)*-12;
      const ry=(e.clientX-r.left-r.width/2)/(r.width/2)*12;
      card.style.transform=`perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px) scale(1.01)`;
    });
    card.addEventListener('mouseleave', ()=>card.style.transform='');
  });
}

/* ── ABOUT CARD TILT ── */
function initAboutTilt(){
  const card = document.getElementById('aboutTilt');
  if(!card) return;
  const body = card.querySelector('.aoc-body');
  if(!body) return;
  card.addEventListener('mousemove', e=>{
    const r=card.getBoundingClientRect();
    const rx=(e.clientY-r.top-r.height/2)/(r.height/2)*-15;
    const ry=(e.clientX-r.left-r.width/2)/(r.width/2)*15;
    body.style.transform=`perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  card.addEventListener('mouseleave', ()=>body.style.transform='');
}

/* ── MAGNETIC BUTTONS ── */
function initMagnetic(){
  document.querySelectorAll('.magnetic').forEach(btn=>{
    btn.addEventListener('mousemove', e=>{
      const r=btn.getBoundingClientRect();
      const dx=(e.clientX-r.left-r.width/2)*.25;
      const dy=(e.clientY-r.top-r.height/2)*.25;
      btn.style.transform=`translate(${dx}px,${dy}px)`;
    });
    btn.addEventListener('mouseleave', ()=>btn.style.transform='');
  });
}

/* ── RIPPLE ── */
function initRipple(){
  document.querySelectorAll('.hbtn-primary, .hbtn-ghost').forEach(btn=>{
    btn.addEventListener('click', function(e){
      const r=this.getBoundingClientRect();
      const size=Math.max(r.width,r.height)*2;
      const wave=document.createElement('span');
      wave.className='ripple-wave';
      wave.style.cssText=`width:${size}px;height:${size}px;left:${e.clientX-r.left-size/2}px;top:${e.clientY-r.top-size/2}px`;
      this.appendChild(wave);
      setTimeout(()=>wave.remove(), 700);
    });
  });
}

/* ── CONTACT FORM ── */
function initForm(){
  const form = document.getElementById('cForm');
  if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    btn.style.animation = 'none';
    setTimeout(()=>{ btn.innerHTML=orig; btn.style.background=''; btn.style.animation=''; form.reset(); }, 3500);
  });
}

/* ══════════════════════════════════════════════════════
   THREE.JS — FULL 3D CAMPUS  (canvas id = campusCanvas)
══════════════════════════════════════════════════════ */
function initThree(){
  if(typeof THREE === 'undefined'){
    console.warn('Three.js not loaded');
    return;
  }
  const canvas = document.getElementById('campusCanvas');
  if(!canvas){ console.warn('campusCanvas not found'); return; }

  /* RENDERER */
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;

  function resizeRenderer(){
    const w=canvas.offsetWidth, h=canvas.offsetHeight;
    renderer.setSize(w, h);
    camera.aspect = w/h;
    camera.updateProjectionMatrix();
  }

  /* SCENE */
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x010110, .026);
  scene.background = new THREE.Color(0x010110);

  /* CAMERA */
  const camera = new THREE.PerspectiveCamera(45, canvas.offsetWidth/canvas.offsetHeight, .1, 300);
  camera.position.set(0, 14, 26);

  resizeRenderer();
  window.addEventListener('resize', resizeRenderer);

  const clock = new THREE.Clock();

  /* GROUND */
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(80,80,40,40),
    new THREE.MeshStandardMaterial({color:0x050520, roughness:.9, metalness:.1})
  );
  ground.rotation.x = -Math.PI/2;
  ground.receiveShadow = true;
  scene.add(ground);

  const grid = new THREE.GridHelper(80, 40, 0x6c63ff, 0x111133);
  grid.material.opacity = .22;
  grid.material.transparent = true;
  scene.add(grid);

  /* ROADS */
  function addRoad(x,z,w,d){
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(w,.06,d),
      new THREE.MeshStandardMaterial({color:0x0a0a22, roughness:.8})
    );
    m.position.set(x,.03,z);
    scene.add(m);
  }
  addRoad(0,0,1.5,70); addRoad(0,0,70,1.5);
  addRoad(-10,0,1,25); addRoad(10,0,1,25);

  /* BUILDINGS */
  const bDefs = [
    {x:0,  z:0,  w:6,  d:3,  h:6,  col:0x6c63ff,em:0x3d3a99,glow:0x6c63ff,label:'Main Block',     icon:'🏫',desc:'The iconic 6-floor main academic block housing classrooms, faculty rooms, and administrative offices.'},
    {x:-10,z:1,  w:3.5,d:2.5,h:3.5,col:0x00aa88,em:0x006655,glow:0x00d4aa,label:'Central Library', icon:'📚',desc:'3-floor digital library with 50,000+ volumes, e-journal access, and 24/7 reading rooms.'},
    {x:10, z:1,  w:4.5,d:3.5,h:4,  col:0xcc4444,em:0x882222,glow:0xff6666,label:'Auditorium',      icon:'🎭',desc:'State-of-the-art 2000-seat air-conditioned auditorium for convocations and cultural fests.'},
    {x:-10,z:-5, w:4,  d:2.5,h:3,  col:0x2266cc,em:0x113388,glow:0x4499ff,label:'Laboratories',    icon:'🔬',desc:'15+ advanced research and teaching laboratories with high-performance equipment.'},
    {x:10, z:-5, w:5,  d:3.5,h:1.5,col:0xaaaa22,em:0x666600,glow:0xffff44,label:'Sports Complex',  icon:'⚽',desc:'Multi-sport facility with cricket ground, football pitch, basketball courts, and gym.'},
    {x:0,  z:-8, w:3.5,d:2.5,h:3.5,col:0x8833cc,em:0x551188,glow:0xbb55ff,label:'Hostel Block',    icon:'🏠',desc:'Separate boys and girls hostels with modern amenities, Wi-Fi, and 24/7 security.'},
  ];

  const bGroups = [];
  bDefs.forEach(def=>{
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({color:def.col,emissive:def.em,emissiveIntensity:.3,roughness:.35,metalness:.65});
    const body = new THREE.Mesh(new THREE.BoxGeometry(def.w,def.h,def.d), mat);
    body.position.y = def.h/2; body.castShadow=true; body.receiveShadow=true; g.add(body);

    const roofMat = new THREE.MeshStandardMaterial({color:def.glow,emissive:def.glow,emissiveIntensity:1.2});
    const roof = new THREE.Mesh(new THREE.BoxGeometry(def.w+.3,.18,def.d+.3), roofMat);
    roof.position.y = def.h+.09; g.add(roof);

    const winMat = new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xaaddff,emissiveIntensity:.7,transparent:true,opacity:.75});
    const floors = Math.max(1, Math.floor(def.h/1.4));
    for(let f=0;f<floors;f++) for(let c=0;c<3;c++){
      const win = new THREE.Mesh(new THREE.BoxGeometry(.45,.32,.06), winMat);
      win.position.set((c-1)*(def.w/3.2), .9+f*1.4, def.d/2+.04);
      g.add(win);
    }

    const pl = new THREE.PointLight(def.glow, 2, 12);
    pl.position.set(0, def.h+1.5, 0); g.add(pl);

    g.position.set(def.x, 0, def.z);
    g.userData = {label:def.label, icon:def.icon, desc:def.desc, pl, mat};
    scene.add(g); bGroups.push(g);
  });

  /* TREES */
  const trees = [];
  function addTree(x,z){
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.12,.18,.9,6), new THREE.MeshStandardMaterial({color:0x4a2800}));
    trunk.position.y=.45; trunk.castShadow=true;
    const leaves = new THREE.Mesh(new THREE.SphereGeometry(.65,8,6), new THREE.MeshStandardMaterial({color:0x1a5a1a,emissive:0x0a2a0a,emissiveIntensity:.15}));
    leaves.position.y=1.5; leaves.castShadow=true;
    g.add(trunk,leaves); g.position.set(x,0,z);
    g.userData.sp = Math.random()*Math.PI*2;
    scene.add(g); trees.push(g);
  }
  [[-5,4],[5,4],[-5,-2],[5,-2],[-14,6],[14,6],[-14,-6],[14,-6],[-7,-10],[7,-10],[0,6],[-3,8],[3,8]].forEach(([x,z])=>addTree(x,z));

  /* CLOUDS */
  const clouds = [];
  for(let i=0;i<8;i++){
    const g = new THREE.Group();
    [0,1.5,-1.5,.8,-1].forEach((ox,ci)=>{
      const s=.8+Math.random()*.6;
      const m = new THREE.Mesh(new THREE.SphereGeometry(s,8,6), new THREE.MeshStandardMaterial({color:0x1a1a3a,transparent:true,opacity:.35}));
      m.position.set(ox, Math.random()*.5, ci*.3); g.add(m);
    });
    g.position.set((Math.random()-.5)*60, 12+Math.random()*5, (Math.random()-.5)*60);
    scene.add(g); clouds.push(g);
  }

  /* STARS */
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(600*3);
  for(let i=0;i<600;i++){ starPos[i*3]=(Math.random()-.5)*200; starPos[i*3+1]=20+Math.random()*80; starPos[i*3+2]=(Math.random()-.5)*200; }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos,3));
  const stars3d = new THREE.Points(starGeo, new THREE.PointsMaterial({color:0xffffff,size:.15,transparent:true,opacity:0}));
  scene.add(stars3d);

  /* AMBIENT PARTICLES */
  const apGeo = new THREE.BufferGeometry();
  const apPos = new Float32Array(300*3);
  for(let i=0;i<300;i++){ apPos[i*3]=(Math.random()-.5)*60; apPos[i*3+1]=Math.random()*18; apPos[i*3+2]=(Math.random()-.5)*60; }
  apGeo.setAttribute('position', new THREE.BufferAttribute(apPos,3));
  const apSys = new THREE.Points(apGeo, new THREE.PointsMaterial({color:0x6c63ff,size:.1,transparent:true,opacity:.5}));
  scene.add(apSys);

  /* LIGHTING */
  const ambient = new THREE.AmbientLight(0x111133, 1.8); scene.add(ambient);
  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(15,25,15); sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);
  sun.shadow.camera.near=.5; sun.shadow.camera.far=100;
  sun.shadow.camera.left=-40; sun.shadow.camera.right=40;
  sun.shadow.camera.top=40; sun.shadow.camera.bottom=-40;
  scene.add(sun);
  scene.add(new THREE.HemisphereLight(0x1a1a4a, 0x050510, 1));

  /* DAY / NIGHT */
  let isNight = true;
  document.getElementById('dnBtn')?.addEventListener('click', ()=>{
    isNight = !isNight;
    document.getElementById('dnBtn').textContent = isNight ? '☀️ Day' : '🌙 Night';
    if(isNight){
      ambient.color.set(0x111133); ambient.intensity=1.8;
      sun.color.set(0xffffff); sun.intensity=2;
      scene.background.set(0x010110); scene.fog.color.set(0x010110);
      stars3d.material.opacity=0;
      bGroups.forEach(g=>g.userData.pl.intensity=2);
    } else {
      ambient.color.set(0x334466); ambient.intensity=3.5;
      sun.color.set(0xffeedd); sun.intensity=4;
      scene.background.set(0x0a1a2a); scene.fog.color.set(0x0a1a2a);
      stars3d.material.opacity=.6;
      bGroups.forEach(g=>g.userData.pl.intensity=.5);
    }
  });

  /* CAMERA ORBIT */
  let rotY=0, rotX=.45, zoom=26, dragging=false, lx=0, ly=0, autoRot=true, cinematic=false, hlIdx=-1;
  const hudZoom = document.getElementById('hudZoom');
  const hudRot  = document.getElementById('hudRot');
  const hudMode = document.getElementById('hudMode');

  canvas.addEventListener('mousedown', e=>{ dragging=true; lx=e.clientX; ly=e.clientY; autoRot=false; cinematic=false; if(hudMode) hudMode.textContent='MODE: DRAG'; });
  window.addEventListener('mouseup', ()=>{ dragging=false; if(hudMode) hudMode.textContent='MODE: ORBIT'; });
  window.addEventListener('mousemove', e=>{
    if(!dragging) return;
    rotY += (e.clientX-lx)*.009; rotX += (e.clientY-ly)*.005;
    rotX = Math.max(.08, Math.min(1.3, rotX));
    lx=e.clientX; ly=e.clientY;
    if(hudRot) hudRot.textContent = 'ROT: '+Math.round(rotY*180/Math.PI)+'°';
  });
  canvas.addEventListener('wheel', e=>{
    zoom += e.deltaY*.025; zoom=Math.max(8,Math.min(45,zoom));
    if(hudZoom) hudZoom.textContent = 'ZOOM: '+Math.round((1-(zoom-8)/37)*100+20)+'%';
    e.preventDefault();
  }, {passive:false});

  /* TOUCH */
  let ltx=0,lty=0,lpd=0;
  canvas.addEventListener('touchstart', e=>{
    if(e.touches.length===1){ ltx=e.touches[0].clientX; lty=e.touches[0].clientY; autoRot=false; }
    if(e.touches.length===2) lpd=Math.hypot(e.touches[0].clientX-e.touches[1].clientX, e.touches[0].clientY-e.touches[1].clientY);
    e.preventDefault();
  }, {passive:false});
  canvas.addEventListener('touchmove', e=>{
    if(e.touches.length===1){
      rotY+=(e.touches[0].clientX-ltx)*.009; rotX+=(e.touches[0].clientY-lty)*.005;
      rotX=Math.max(.08,Math.min(1.3,rotX)); ltx=e.touches[0].clientX; lty=e.touches[0].clientY;
    }
    if(e.touches.length===2){
      const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX, e.touches[0].clientY-e.touches[1].clientY);
      zoom-=(d-lpd)*.05; zoom=Math.max(8,Math.min(45,zoom)); lpd=d;
    }
    e.preventDefault();
  }, {passive:false});

  /* CINEMATIC */
  document.getElementById('cinematicBtn')?.addEventListener('click', ()=>{
    cinematic=!cinematic; autoRot=cinematic;
    document.getElementById('cinematicBtn').textContent = cinematic ? '🎬 Manual' : '🎬 Cinematic';
    if(hudMode) hudMode.textContent = cinematic ? 'MODE: CINEMATIC' : 'MODE: ORBIT';
  });

  /* RAYCASTER */
  const ray = new THREE.Raycaster();
  const m2  = new THREE.Vector2();
  const labelEl = document.getElementById('bLabel');

  canvas.addEventListener('mousemove', e=>{
    const r=canvas.getBoundingClientRect();
    m2.x=((e.clientX-r.left)/r.width)*2-1;
    m2.y=-((e.clientY-r.top)/r.height)*2+1;
    ray.setFromCamera(m2, camera);
    const meshes=[]; bGroups.forEach(g=>g.traverse(c=>{ if(c.isMesh) meshes.push(c); }));
    const hits = ray.intersectObjects(meshes);
    if(hits.length>0){
      let found=null;
      bGroups.forEach(g=>g.traverse(c=>{ if(c===hits[0].object) found=g; }));
      if(found && labelEl){
        labelEl.textContent = found.userData.label;
        labelEl.style.left = (e.clientX-r.left+14)+'px';
        labelEl.style.top  = (e.clientY-r.top-40)+'px';
        labelEl.classList.add('show');
        canvas.style.cursor='pointer'; return;
      }
    }
    if(labelEl) labelEl.classList.remove('show');
    canvas.style.cursor = dragging ? 'grabbing' : 'grab';
  });

  canvas.addEventListener('click', e=>{
    const r=canvas.getBoundingClientRect();
    m2.x=((e.clientX-r.left)/r.width)*2-1;
    m2.y=-((e.clientY-r.top)/r.height)*2+1;
    ray.setFromCamera(m2, camera);
    const meshes=[]; bGroups.forEach(g=>g.traverse(c=>{ if(c.isMesh) meshes.push(c); }));
    const hits = ray.intersectObjects(meshes);
    if(hits.length>0){
      bGroups.forEach((g,i)=>g.traverse(c=>{
        if(c===hits[0].object){ hlIdx=i; autoRot=false; zoom=14; rotY=i*(Math.PI/3); }
      }));
      setTimeout(()=>hlIdx=-1, 3000);
    }
  });

  /* LANDMARK CHIPS */
  document.querySelectorAll('.lm-chip').forEach((chip,i)=>{
    chip.addEventListener('click', ()=>{
      document.querySelectorAll('.lm-chip').forEach(c=>c.classList.remove('active'));
      chip.classList.add('active');
      hlIdx=i; autoRot=false; zoom=14; rotY=i*(Math.PI/3);
      setTimeout(()=>{ hlIdx=-1; chip.classList.remove('active'); }, 3000);
    });
  });

  /* RENDER LOOP */
  function render(){
    const t = clock.getElapsedTime();
    if(cinematic){ rotY=t*.12; rotX=.4+Math.sin(t*.08)*.15; zoom=22+Math.sin(t*.05)*4; }
    else if(autoRot) rotY+=.003;

    const tx=Math.sin(rotY)*Math.cos(rotX)*zoom;
    const ty=Math.sin(rotX)*zoom;
    const tz=Math.cos(rotY)*Math.cos(rotX)*zoom;
    camera.position.lerp(new THREE.Vector3(tx,ty,tz), .08);
    camera.lookAt(0,2,0);

    trees.forEach(tr=>{
      tr.rotation.z = Math.sin(t+tr.userData.sp)*.04;
      tr.rotation.x = Math.cos(t*.7+tr.userData.sp)*.02;
    });
    clouds.forEach((c,i)=>{
      c.position.x += .008*(i%2===0?1:-1);
      if(c.position.x>50) c.position.x=-50;
      if(c.position.x<-50) c.position.x=50;
    });

    const ap = apSys.geometry.attributes.position.array;
    for(let i=0;i<300;i++){ ap[i*3+1]+=.008; if(ap[i*3+1]>18) ap[i*3+1]=0; }
    apSys.geometry.attributes.position.needsUpdate=true;
    apSys.rotation.y = t*.03;

    bGroups.forEach((g,i)=>{
      const pulse = Math.sin(t*1.5+i)*.2+.3;
      g.userData.pl.intensity = hlIdx===i ? 5 : pulse+(isNight?0:.3);
      g.userData.mat.emissiveIntensity = hlIdx===i ? .9+Math.sin(t*5)*.1 : .3;
      if(hlIdx===i){ const s=1+Math.sin(t*4)*.015; g.scale.set(s,s,s); }
      else g.scale.lerp(new THREE.Vector3(1,1,1), .1);
    });

    renderer.render(scene, camera);
    requestAnimationFrame(render);
  }
  render();
}

/* ── COVERFLOW GALLERY ── */
function initCoverflow(){
  const items = document.querySelectorAll('.cf-item');
  if(!items.length) return;
  let cur = 2;

  function update(){
    items.forEach((item,i)=>{
      const diff = i - cur;
      const tx    = diff * 300;
      const scale = diff===0 ? 1 : Math.max(.7, .88-Math.abs(diff)*.05);
      const ry    = diff===0 ? 0 : diff>0 ? -18 : 18;
      const op    = Math.max(0, 1-Math.abs(diff)*.3);
      const blur  = Math.abs(diff)*.5;
      item.style.transform = `translateX(${tx}px) scale(${scale}) rotateY(${ry}deg)`;
      item.style.opacity   = op;
      item.style.filter    = `blur(${blur}px)`;
      item.style.zIndex    = 10-Math.abs(diff);
      item.style.boxShadow = diff===0 ? '0 30px 80px rgba(108,99,255,.45)' : 'none';
    });
  }

  document.getElementById('cfPrev')?.addEventListener('click', ()=>{ cur=Math.max(0,cur-1); update(); });
  document.getElementById('cfNext')?.addEventListener('click', ()=>{ cur=Math.min(items.length-1,cur+1); update(); });
  items.forEach((item,i)=>item.addEventListener('click', ()=>{ cur=i; update(); }));

  // Auto-advance
  setInterval(()=>{ cur=(cur+1)%items.length; update(); }, 3500);

  // Touch swipe
  let ts=0;
  const wrap = document.querySelector('.coverflow-wrap');
  wrap?.addEventListener('touchstart', e=>ts=e.touches[0].clientX, {passive:true});
  wrap?.addEventListener('touchend', e=>{
    const d = ts - e.changedTouches[0].clientX;
    if(Math.abs(d)>50){ cur=d>0?Math.min(items.length-1,cur+1):Math.max(0,cur-1); update(); }
  });

  update();
}

/* ── LIGHTBOX ── */
function initGallery(){
  const lb    = document.getElementById('lb');
  const lbBody= document.getElementById('lbBody');
  const lbX   = document.getElementById('lbX');
  if(!lb) return;

  const data = [
    {icon:'🏛️',title:'Main Campus Building',    desc:'The iconic main academic block of SKCT, housing classrooms, faculty offices, and administrative departments.'},
    {icon:'🔬',title:'Research Laboratories',    desc:'15+ advanced research facilities equipped with cutting-edge instruments for innovation and discovery.'},
    {icon:'📚',title:'Central Library',          desc:'A 3-floor knowledge hub with 50,000+ volumes, e-journals, digital archives, and quiet study halls.'},
    {icon:'⚽',title:'Sports Complex',           desc:'World-class multi-sport facility with cricket ground, football pitch, basketball courts, and Olympic-standard gym.'},
    {icon:'🎭',title:'Auditorium',               desc:'State-of-the-art 2000-seat air-conditioned auditorium for convocations, cultural fests, and seminars.'},
    {icon:'🏠',title:'Hostel Facilities',        desc:'Separate, fully-secured boys and girls hostels with modern amenities, 24/7 Wi-Fi, and medical care.'},
  ];

  document.querySelectorAll('.cf-item').forEach((item,i)=>{
    item.addEventListener('dblclick', ()=>{
      const d = data[i] || data[0];
      lbBody.innerHTML = `<span class="lb-ico">${d.icon}</span><h3>${d.title}</h3><p>${d.desc}</p>`;
      lb.classList.add('open');
    });
  });

  lbX?.addEventListener('click', ()=>lb.classList.remove('open'));
  lb.addEventListener('click', e=>{ if(e.target===lb) lb.classList.remove('open'); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') lb.classList.remove('open'); });
}
