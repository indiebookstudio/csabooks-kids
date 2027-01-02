/* CSA Books 4 Kids. Native scroll, independent inertia for each actor.
   The 25 poses in each atlas come from its original Blender controls. */
(() => {
  'use strict';
  const yard = document.querySelector('.yard');
  if (!yard) return;
  const view = yard.querySelector('.yard-view');
  const heading = yard.querySelector('.yard-heading');
  const sign = yard.querySelector('.yard-sign');
  const props = yard.querySelector('.yard-props');
  const wings = yard.querySelector('.yard-wings');
  const sparks = Array.from(yard.querySelectorAll('.yard-glints i'));
  const tag = yard.querySelector('.yard-tag');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 700px) and (orientation: portrait), (max-width: 540px)');
  const asset = key => 'assets/cantiere-3d/' + key + '.webp';
  function translate() {
    const code = document.documentElement.lang.split('-')[0];
    const id = {ja:'jp',sv:'se'}[code] || code;
    const file = 'title-' + (['it','en','fr','de','es','nl','pl','se','jp'].includes(id) ? id : 'it');
    if (sign.dataset.file !== file) {
      sign.dataset.file = file;
      sign.src = asset(file);
    }
  }
  translate();
  window.addEventListener('csa-language-changed',translate);
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

  const clamp = (x,lo=0,hi=1) => Math.min(hi,Math.max(lo,x));
  const ease = u => u*u*(3-2*u);
  const actors = Array.from(yard.querySelectorAll('.yard-player'),(el,i) => {
    const a = { el, name:el.dataset.name, crop:el.dataset.frame.split(',').map(Number),
      body:el.querySelector('.yard-body'), eyes:el.querySelector('.yard-eyes'),
      progress:0, speed:0, last:0, reveal:0, ready:false, until:0, since:0, hitAt:-3000, i };
    el.addEventListener('pointerenter',e => {
      if(e.pointerType!=='touch'){ hover=a; activate(a); }
    });
    el.addEventListener('pointerleave',e => {
      if(hover===a){hover=null;wake()}
    });
    el.addEventListener('focus',()=>{if(el.matches(':focus-visible')){focus=a;activate(a)}});
    el.addEventListener('blur',()=>{if(focus===a){focus=null;wake()}});
    el.addEventListener('click',e=>{
      const t=performance.now();
      if(t<a.until-460 && tap===a) a.until=0;
      else {
        tap=a; a.until=t+1490;
        if(a.progress>.6)a.hitAt=t;
        if(e.detail && !pointer.in) pointer.x=a.cx;
      }
      activate(a);
      setTimeout(wake,1510);
    });
    return a;
  });
  const pointer={x:0,y:0,in:false};
  let raf=0, clock=0, visible=true, hover=null, focus=null, tap=null;
  let sx=0, sy=0, follow=0, scroll=0, targetScroll=0, W=0, H=0;
  let label=null, tagSize=0, top=0, mobile=false;
  const mediaChange=()=>{measure();wake()};
  function activate(a){
    a.since=performance.now();
    if(!reduce.matches) preload(a);
    wake();
  }
  function preload(a) {
    if(a.loading||a.ready||a.failed||reduce.matches) return;
    a.loading=true;
    const img = new Image();
    img.decoding='async';
    img.src=asset(a.name+'-motion');
    Promise.all([img.decode(),a.body.decode()]).then(()=>{
      a.sheet=img;
      const surf=document.createElement('canvas');
      a.surface=surf;
      surf.setAttribute('aria-hidden','true');
      const ctx=surf.getContext('2d',{alpha:true});
      if(!ctx)return;
      a.ctx=ctx;a.ready=true;
      sizeCanvas(a);
      a.el.insertBefore(surf,a.eyes);
      wake();
    }).catch(()=>{a.failed=true;});
  }
  function sizeCanvas(a) {
    if(!a.ready)return;
    const [base,x,y,w,h]=a.crop;
    const sz=Math.min(base,Math.ceil(a.width*1.12*(devicePixelRatio||1)));
    if(!sz||a.sz===sz)return;
    a.sz=sz;
    a.surface.width=a.surface.height=sz;
    a.ctx.imageSmoothingQuality='medium';
    const px=n=>Math.round(n*sz/base);
    a.tile=[px(x),px(y),px(x+w)-px(x),px(y+h)-px(y)];
    a.body.style.visibility='';
    a.last=0;
  }
  // Draw only the moving rectangle. Interpolate premultiplied colours and
  // alpha so the silhouette is soft between any two rendered poses.
  function pose(a,value) {
    if(!a.ready)return;
    const f=Math.round(clamp(value)*24*16)/16;
    if(f===a.last)return;
    const ctx=a.ctx, sz=a.sz, [,,,w,h]=a.crop;
    if(!f) {
      if(a.last){a.body.style.visibility='';ctx.clearRect(0,0,sz,sz)}
    } else {
      if(!a.last){
        ctx.drawImage(a.body,0,0,sz,sz);
        a.body.style.visibility='hidden';
      }
      const first=Math.floor(f), blend=f-first;
      const paint = n=>ctx.drawImage(a.sheet,(n%5)*w,Math.floor(n/5)*h,w,h,...a.tile);
      ctx.clearRect(...a.tile);
      ctx.globalAlpha=1-blend;
      paint(first);
      if(blend) {
        ctx.globalCompositeOperation='lighter';
        ctx.globalAlpha=blend;
        paint(first+1);
        ctx.globalCompositeOperation='source-over';
      }
      ctx.globalAlpha=1;
    }
    a.last=f;
  }
  function measure() {
    W=yard.clientWidth;H=yard.clientHeight;mobile=narrow.matches;
    for(const a of actors) {
      const st=getComputedStyle(a.el);
      a.cx=a.el.offsetLeft; a.cy=a.el.offsetTop; a.width=a.el.offsetWidth;
      a.anchor=parseFloat(st.getPropertyValue('--base'))*.01;
      a.ex=a.cx-a.width*.5+a.eyes.offsetLeft+a.eyes.offsetWidth*.5;
      a.ey=a.cy+a.anchor*a.width+a.eyes.offsetTop+a.eyes.offsetHeight*.5;
      a.depth=clamp((a.cy/H-.64)*3.45);
      a.dir=a.cx<W/2?1:-1;
      sizeCanvas(a);
    }
    readScroll();
  }
  function readScroll(){
    const rect=yard.getBoundingClientRect();
    top=rect.top;
    targetScroll=clamp((Math.min(0,top)*-1+Math.min(window.scrollY,Math.max(0,window.scrollY+top))*.38)/(H||1));
    wake();
  }
  function wake(){
    if(!raf && visible && !document.hidden) raf=requestAnimationFrame(step);
  }
  function point(e) {
    if(e.pointerType==='touch'||reduce.matches)return;
    const r=yard.getBoundingClientRect();
    pointer.x=clamp(e.clientX-r.left,0,W);pointer.y=clamp(e.clientY-r.top,0,H);
    pointer.in=true;
    wake();
  }
  function clear(){
    pointer.in=false;hover=null;wake();
  }
  function step(now) {
    raf=0;
    if(!visible||document.hidden||!W)return;
    const dt=clock?clamp((now-clock)/1000,.001,.04):.016;
    clock=now;
    let active=false;
    const low=reduce.matches;
    const smooth=(x,to,k,eps=.0005)=>{
      if(low||Math.abs(x-to)<eps)return to;
      active=true;
      return x+(to-x)*(1-Math.exp(-dt*k));
    };
    if(tap&&now>=tap.until)tap=null;
    const chosen=hover||tap||focus;
    const see=pointer.in&&!low;
    sx=smooth(sx,see?pointer.x/W*2-1:0,6.6);
    sy=smooth(sy,see?pointer.y/H*2-1:0,6.6);
    follow=smooth(follow,see?1:0,12);
    scroll=smooth(scroll,low?0:targetScroll,12);
    const travel=ease(scroll);
    const px=x=>x.toFixed(2)+'px';
    view.style.transform='translate3d('+px(-sx*W*.009)+','+px((-sy*.008+travel*.026)*H)+',0) scale('+(1+.059*travel)+')';
    heading.style.transform='translate3d('+px(-sx*W*.004)+','+px((-sy*.004+travel*.067)*H)+',0) rotate('+(-.32*sx)+'deg)';
    props.style.transform='translate3d('+px(W*sx*.021)+','+px(H*(travel*.107+sy*.021))+',0) scale('+(1+.125*travel)+')';
    wings.style.transform='translate3d('+px(W*(-sx*.016+travel*.062))+','+px(H*(-sy*.018-travel*.07))+',0)';
    wings.style.setProperty('--wing',(32+14*Math.sin((sy+sx)*3+travel*21))+'deg');
    sparks.forEach((star,i)=>{
      const f=1+.28*Math.sin(sx*4+travel*26+i*2.7+sy*1.5)*Math.max(follow,travel);
      star.style.transform='scale('+f+') rotate('+(sx*28+travel*93)+'deg)';
    });
    for(const a of actors) {
      const person=a===chosen;
      const up=now-a.hitAt;
      const replay=up<830&&person&&!low;
      const aim=person?(replay?1-.89*Math.sin(Math.PI*up/830)**2:1):0;
      if(replay)active=true;
      // Analytic critically damped spring, independent of display refresh rate.
      const k=aim>a.progress?(a.name==='nina'?9.5:12.5):10.7;
      const dx=a.progress-aim;
      if(low||Math.abs(dx)<.0006&&Math.abs(a.speed)<.005) {
        a.progress=low?0:aim;a.speed=0;
      } else {
        const rate=a.speed+k*dx,fall=Math.exp(-k*dt);
        a.progress=aim+(dx+rate*dt)*fall;
        a.speed=(a.speed-k*rate*dt)*fall;
        active=true;
      }
      const action=clamp(a.progress);
      const pulse=ease(clamp((scroll-.035*(a.i%3))/(.74-.04*(a.i%2))));
      const rig=pulse*(a.name==='nina' ? 0.89:.66);
      if(rig>.002 && !navigator.connection?.saveData)preload(a);
      const reach=a.name==='bruno'&&!mobile?(W<=980 ? 0.62:.49):1;
      if(a.ready) a.reveal=smooth(a.reveal,1,16);
      pose(a,a.reveal*reach*(rig+(1-rig)*action));
      const d=a.depth,side=a.dir;
      const scale=1+action*(mobile ? 0.046:.056)+travel*(.018+d*.085);
      const adv=a.name==='rino'?action*.067:a.name==='bruno'&&!mobile?-.024*action:0;
      const shift=(mobile ? 0.56:1)*((a.cx-W*.5)*travel*(.014+.037*d)+sx*W*(.003+.009*d)+side*a.width*(action*.006+adv));
      const lift=sy*H*(.002+d*.005)+H*travel*(mobile ? 0.017:.023+.016*d)+a.width*(action*.011+adv*.24);
      a.el.style.transform='translate3d(calc(-50% + '+px(shift)+'),calc(var(--base) + '+px(lift)+'),0) scale('+scale.toFixed(5)+')';
      const gx=(sx*.5+.5)*W-a.ex,gy=(sy*.5+.5)*H-a.ey;
      const norm=Math.hypot(gx,gy,W*.075);
      const ex=follow*gx/norm*a.width*.012;
      const ey=follow*gy/norm*a.width*.0063;
      const age=now-a.since;
      const blink=!low&&a.since>0&&age>=0&&age<185 ? 0.89*Math.sin(Math.PI*age/185)**4:0;
      if(blink)active=true;
      a.eyes.style.transform='translate3d('+px(ex)+','+px(ey)+',0) scaleY('+(1-blink)+')';
      a.tx=a.cx+shift;
      a.ty=a.cy+lift;
    }
    if(label!==chosen&&chosen) {
      label=chosen;
      tag.textContent=label.name[0].toUpperCase()+label.name.slice(1);
      tagSize=0;
    }
    tagSize=smooth(tagSize,chosen?1:0,chosen?17:12);
    if(label){
      const offset=mobile?(label.name==='nina'||label.name==='rino'?-.236:label.name==='leo' ? 0.028:.041):.036;
      tag.style.opacity=tagSize.toFixed(3);
      tag.style.transform='translate3d('+px(clamp(label.tx,48,W-48))+','+px(Math.min(H-(mobile?18:23),label.ty+offset*H+(1-tagSize)*9))+',0) translate(-50%,-50%) scale('+(low?1:.86+.14*tagSize)+') rotate('+(-3*label.dir)+'deg)';
    }
    if(active)wake();else clock=0;
  }
  yard.addEventListener('pointermove',point,{passive:true});
  yard.addEventListener('pointerleave',clear);
  yard.addEventListener('pointercancel',clear);
  window.addEventListener('blur',clear);
  window.addEventListener('scroll',readScroll,{passive:true});
  window.addEventListener('resize',mediaChange,{passive:true});
  document.addEventListener('visibilitychange',wake);
  reduce.addEventListener('change',mediaChange);
  if('ResizeObserver'in window)new ResizeObserver(measure).observe(yard);
  if('IntersectionObserver'in window)new IntersectionObserver(items=>{
    visible=items[0].isIntersecting;
    if(visible){measure();wake()}
    else {clock=0;hover=null;pointer.in=false}
  }).observe(yard);
  measure();
})();
