/* Cantiere | Select one vehicle, then exchange it with any of its friends. */
(() => {
  'use strict';
  const yard = document.querySelector('.yard');
  if (!yard) return;
  const wash = yard.querySelector('.yard-wash');
  const sweep = yard.querySelector('.yard-sweep');
  const floor = yard.querySelector('.yard-floor');
  const tag = yard.querySelector('.yard-tag');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width:820px) and (orientation:portrait),(max-width:600px)');
  const asset = key => 'assets/cantiere-3d/' + key + '.webp';
  const clamp = (x,lo=0,hi=1) => Math.min(hi,Math.max(lo,x));
  const ease = u => u*u*(3-2*u);
  const mix = (x,y,t) => x+(y-x)*t;
  const px = v => v.toFixed(2)+'px';
  // Centre of the painted silhouette, width and height in the square Blender frame.
  const bounds = {
    benny:[.460,.810,.609], bruno:[.515,.69,.662], leo:[.486,.675,.667],
    nina:[.517,.745,.531], rino:[.460,.78,.62], rudy:[.516,.726,.652]
  };
  const pointer={x:0,y:0,inside:false};
  let raf=0, clock=0, visible=true, hover=null, focus=null, selected=null;
  let sx=0,sy=0,follow=0,scroll=0,targetScroll=0,spot=0,spotX=.5,spotY=.5;
  let W=0,H=0,small=false,side=1,slots=[],started=0,previous=null;
  let label=null,tagSize=0;
  const actors=Array.from(yard.querySelectorAll('.yard-player'),(el,i)=>{
    const a={el,i,name:el.dataset.name,crop:el.dataset.frame.split(',').map(Number),
      body:el.querySelector('.yard-body'),eyes:el.querySelector('.yard-eyes'),
      progress:0,speed:0,reveal:0,last:0,since:0,amount:0,quality:0};
    el.addEventListener('pointerenter',e=>{
      if(e.pointerType!=='touch'&&!started){hover=a;activate(a)}
    });
    el.addEventListener('pointerleave',()=>{if(hover===a){hover=null;wake()}});
    el.addEventListener('focus',()=>{if(el.matches(':focus-visible')){focus=a;activate(a)}});
    el.addEventListener('blur',()=>{if(focus===a){focus=null;wake()}});
    el.addEventListener('click',()=>select(selected===a?null:a));
    return a;
  });
  function activate(a){
    a.since=performance.now();
    if(a!==selected&&!reduce.matches)preload(a);
    wake();
  }
  function portrait(a) {
    if(a.photo)return;
    const img=new Image();
    img.decoding='async';img.alt='';img.className='yard-portrait';
    a.photo=img;
    img.src=asset(a.name+'-focus');
    img.decode().then(()=>{
      a.el.insertBefore(img,a.eyes);
      a.full=true;
      wake();
    }).catch(()=>{a.photo=null});
  }
  function select(next){
    if(next===selected)return;
    previous=selected;
    if(next){
      if(!previous) {
        side=next.home.x<W/2?-1:1;
        slots=actors.filter(a=>a!==next).sort((a,b)=>a.home.x-b.home.x);
      } else {
        // Keep the remaining four choices still while two vehicles exchange places.
        slots[slots.indexOf(next)]=previous;
      }
      portrait(next);
      if(!reduce.matches&&!navigator.connection?.saveData)preload(next);
      next.since=performance.now();
    }
    selected=next;
    hover=null;
    for(const a of actors) {
      a.el.setAttribute('aria-pressed',String(a===selected));
      a.from={...a.pos};
      a.to=target(a);
      a.el.style.zIndex=String(a===selected?16:a===previous?12:a.to.z);
    }
    started=performance.now();
    wake();
  }
  yard.addEventListener('click',e=>{if(selected&&!e.target.closest('.yard-player'))select(null)});
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&selected&&!e.defaultPrevented)select(null)});
  function target(a){
    if(!selected)return a.home;
    const [cx,sw,sh]=bounds[a.name];
    let x,y,w,z;
    if(a===selected){
      x=small ? 0.50:.5+side*.238;
      y=small ? 0.655:.874;
      w=Math.min(W*(small ? 0.845:.446)/sw,H*(small ? 0.575:.785)/sh);
      z=16;
    } else {
      const i=slots.indexOf(a);
      if(small){
        x=.109+i*.1955;
        y=[.862,.909,.934,.909,.862][i];
        w=Math.min(.201*W/sw,.198*H/sh);
        z=7-Math.abs(2-i);
      } else {
        x=[.112,.258,.404,.185,.331][i]+(side<0 ? 0.484:0);
        y=i<3?(i===1 ? 0.451:.48):.77;
        w=Math.min(W*(i<3 ? 0.139:.162)/sw,H*(i<3 ? 0.315:.378)/sh);
        z=[1,2,3,4,5][i];
      }
    }
    return {x:x*W+(.5-cx)*w,y:y*H,w,z};
  }
  function measure(){
    W=yard.clientWidth;H=yard.clientHeight;small=narrow.matches;
    if(!W||!H)return;
    started=0;
    for(const a of actors){
      const style=getComputedStyle(a.el);
      a.width=parseFloat(style.width);
      a.anchor=-parseFloat(style.getPropertyValue('--base'))*.01;
      a.home={x:parseFloat(style.getPropertyValue('--x'))*.01*W,
        y:parseFloat(style.getPropertyValue('--y'))*.01*H,w:a.width,
        z:Number(style.getPropertyValue('--z'))};
      a.ex=(a.eyes.offsetLeft+.5*a.eyes.offsetWidth)/a.width;
      a.ey=(a.eyes.offsetTop+.5*a.eyes.offsetHeight)/a.width;
      a.pos=a.to=target(a);
      a.el.style.zIndex=String(a.to.z);
      sizeCanvas(a);
    }
    readScroll();
  }
  function readScroll(){
    const top=yard.getBoundingClientRect().top;
    targetScroll=clamp((Math.max(0,-top)+.4*Math.min(window.scrollY,Math.max(0,window.scrollY+top)))/(H||1));
    wake();
  }
  function wake(){
    if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(step);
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
      if(a.shown)surf.style.opacity='0';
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
    const sz=Math.min(base,Math.ceil(a.width*1.5*(devicePixelRatio||1)));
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
function step(now){
    raf=0;
    if(document.hidden||!visible||!W)return;
    const low=reduce.matches;
    const dt=clock?clamp((now-clock)/1000,.001,.04):.016;
    clock=now;
    let active=false;
    const smooth=(x,to,k)=>{
      if(low||Math.abs(x-to)<.0006)return to;
      active=true;
      return x+(to-x)*(1-Math.exp(-dt*k));
    };
    const t=!started||low?1:clamp((now-started)/(small?555:655));
    const u=ease(t);
    const see=pointer.inside&&!low;
    sx=smooth(sx,see?pointer.x/W*2-1:0,6.6);
    sy=smooth(sy,see?pointer.y/H*2-1:0,6.6);
    follow=smooth(follow,see?1:0,13);
    scroll=smooth(scroll,low?0:targetScroll,12);
    const travel=ease(scroll);
    spot=smooth(spot,selected?1:0,8);
    spotX=smooth(spotX,selected&&!small ? 0.5+side*.238:.5,7.5);
    spotY=smooth(spotY,selected&&small ? 0.32:.5,7.5);
    wash.style.transform='translate3d('+px(W*(spotX-.5+sx*.045))+','+px(H*(spotY-.5+sy*.032))+',0) scale('+(1-.25*spot)+')';
    sweep.style.transform='translate3d('+px(-W*sx*.014)+','+px(H*(travel*.045-sy*.014))+',0) scale('+(1+.067*travel)+')';
    floor.style.transform='translate3d('+px(W*sx*.013)+','+px(H*(travel*.036+sy*.008))+',0) scaleY('+(1+(small?0:.215)*spot)+')';
    for(const a of actors){
      const large=a===selected;
      const back=selected&&!large;
      const lit=(hover||focus)===a;
      const aim=large?2/3:lit?(back ? 0.60:1):0;
      if(started){
        a.pos={x:mix(a.from.x,a.to.x,u),y:mix(a.from.y,a.to.y,u),w:mix(a.from.w,a.to.w,u)};
        // Separate the two paths during an exchange and land on the exact slots.
        if(selected&&previous&&(large||a===previous)){
          const arc=4*u*(1-u)*(large?1:-1);
          if(small)a.pos.x+=arc*W*.056;
          else a.pos.y+=arc*H*.068;
        }
        if(t===1)a.el.style.zIndex=String(a.to.z);
      }
      // A damped spring drives each vehicle's articulated Blender poses.
      const k=large?16:aim>a.progress?(a.name==='nina'?9.5:12.5):10.7;
      const dx=a.progress-aim;
      if(low||(Math.abs(dx)<.0006&&Math.abs(a.speed)<.005)){
        a.progress=low?0:aim;
        a.speed=0;
      } else {
        const rate=a.speed+k*dx,fall=Math.exp(-k*dt);
        a.progress=aim+(dx+rate*dt)*fall;
        a.speed=(a.speed-k*rate*dt)*fall;
        active=true;
      }
      const pulse=ease(clamp((scroll-.035*(a.i%3))/(.74-.04*(a.i%2))));
      const rig=(selected ? 0.18:.72)*pulse;
      if(rig>.002&&!navigator.connection?.saveData&&!large)preload(a);
      if(a.ready)a.reveal=smooth(a.reveal,1,16);
      const frame=large?a.progress:rig+(1-rig)*a.progress;
      const showHD=large&&a.full&&(low||t>.71);
      if(showHD!==a.shown){
        a.shown=showHD;
        if(a.photo)a.photo.style.opacity=showHD?'1':'0';
        a.body.style.opacity=showHD?'0':'1';
        if(a.surface)a.surface.style.opacity=showHD?'0':'1';
      }
      if(!showHD)pose(a,low?0:a.reveal*frame);
      const amount=a.amount=smooth(a.amount,lit&&!large&&!low?1:0,12);
      const depth=clamp((a.pos.y/H-.38)*2);
      const w=a.pos.w*(1+amount*(back ? 0.055:.048)+travel*(.013+.043*depth));
      const sideShift=a.name==='rino'?-.038*amount:0;
      const x=a.pos.x+W*sx*(.002+.008*depth)+w*sideShift+(a.pos.x-W*.5)*travel*.015;
      const y=a.pos.y+sy*H*(.002+.006*depth)+H*travel*(.012+.023*depth)+amount*H*.008;
      const left=x-w*.5,top=y-w*a.anchor;
      a.el.style.transform='translate3d('+px(left-a.home.x)+','+px(top-a.home.y)+',0) scale('+(w/a.width).toFixed(6)+')';
      const gx=(sx*.5+.5)*W-left-w*a.ex,gy=(sy*.5+.5)*H-top-w*a.ey;
      const norm=Math.hypot(gx,gy,W*.075);
      const ex=follow*gx/norm*a.width*.012;
      const ey=follow*gy/norm*a.width*.0063;
      const age=now-a.since;
      const blink=!low&&a.since>0&&age>=0&&age<185 ? 0.89*Math.sin(Math.PI*age/185)**4:0;
      if(blink)active=true;
      a.eyes.style.transform='translate3d('+px(ex)+','+px(ey)+',0) scaleY('+(1-blink)+')';
      a.tx=x+(bounds[a.name][0]-.5)*w;a.ty=y;
    }
    if(t<1)active=true;
    else started=0;
    const chosen=selected||(started?null:hover||focus);
    if(label!==chosen&&chosen){
      label=chosen;
      tag.textContent=label.name[0].toUpperCase()+label.name.slice(1);
      tagSize=0;
    }
    tagSize=smooth(tagSize,chosen&&(!started||t>.82)?1:0,16);
    if(label){
      const above=small&&!selected&&(label.name==='nina'||label.name==='rino');
      const baseline=above?H*.105:label.ty+H*(small ? 0.042:.052);
      tag.style.opacity=tagSize.toFixed(3);
      tag.style.transform='translate3d('+px(clamp(label.tx,38,W-38))+','+px(Math.min(H-14,baseline+4*(1-tagSize)))+',0) translate(-50%,-50%)';
    }
    if(active)wake();else clock=0;
  }
  function clear(){
    pointer.inside=false;
    hover=null;
    wake();
  }
  yard.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    if(!started){
      const el=e.target.closest('.yard-player');
      const actor=actors.find(a=>a.el===el)||null;
      if(actor!==hover){hover=actor;if(hover)activate(hover)}
    }
    const r=yard.getBoundingClientRect();
    pointer.x=clamp(e.clientX-r.left,0,W);
    pointer.y=clamp(e.clientY-r.top,0,H);
    pointer.inside=true;
    wake();
  },{passive:true});
  yard.addEventListener('pointerleave',clear);
  yard.addEventListener('pointercancel',clear);
  window.addEventListener('blur',clear);
  window.addEventListener('scroll',readScroll,{passive:true});
  window.addEventListener('resize',measure,{passive:true});
  document.addEventListener('visibilitychange',wake);
  reduce.addEventListener('change',measure);
  if('ResizeObserver'in window)new ResizeObserver(measure).observe(yard);
  if('IntersectionObserver'in window)new IntersectionObserver(items=>{
    visible=items[0].isIntersecting;
    if(visible){readScroll();wake()}
    else {clock=0;hover=null;pointer.inside=false}
  }).observe(yard);
  measure();
})();
