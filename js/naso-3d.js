// "Naso a naso" — ten articulated groups, one shared felt texture.
// Orthographic coordinates follow the 1402 × 1122 composition in Blender.
const canvas = document.getElementById('naso-3d');
const stage = document.querySelector('[data-naso-hero]');
const art = document.querySelector('[data-naso-scene]');
const poster = art.querySelector('img');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (x, min = 0, max = 1) => Math.min(max, Math.max(min, x));
const groups = ['Reader', 'Head', 'EyeR', 'EyeL', 'Dino', 'Tail', 'Snout', 'EyeD', 'Books', 'Pencils'];

const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec2 uv;
uniform int part;
uniform vec4 motion;
uniform vec4 gesture;
out vec2 st;
out vec2 screen;
const vec2 frame = vec2(1402., 1122.);

mat2 roll(float t) {
  float c=cos(t), s=sin(t);
  return mat2(c,s,-s,c);
}
vec3 joint(vec3 p, vec3 hinge, vec3 a) {
  p -= hinge;
  p.xz = roll(-a.y)*p.xz;
  p.yz = roll(a.x)*p.yz;
  p.xy = roll(a.z)*p.xy;
  return p+hinge;
}
void main() {
  if (part < 0) {
    vec2 v=vec2(gl_VertexID == 1 ? 2. : 0.,gl_VertexID == 2 ? 2. : 0.);
    gl_Position=vec4(2.*v-1.,.99,1.);
    screen=vec2(v.x,1.-v.y);
    st=screen;
    return;
  }
  vec3 p=position*vec3(1.,-1.,1.)/16.+vec3(701.,561.,0.);
  st=uv;
  float x=motion.x, y=motion.y, lift=motion.z, wag=motion.w;
  float gazeX=gesture.x, gazeY=gesture.y, breath=gesture.z;
  if (part <= 3) {
    if (part == 2) {
      p=joint(p,vec3(882.,433.,389.),vec3(-.21*gazeY,.62*gazeX,0.));
    } else if (part == 3) {
      p=joint(p,vec3(749.,442.,338.),vec3(-.115*gazeY,.27*gazeX,0.));
    }
    if (part != 0) {
      p=joint(p,vec3(1052.,679.,156.),
        vec3(-.041*y,.045*lift+.022*x,.025*lift+.036*x-.029*y));
      p.xy += vec2(20.*lift-6.*x,4.*y-5.*lift+breath*2.);
    }
    p=joint(p,vec3(1137.,1048.,84.),vec3(.001*breath,.01*x,.008*x));
  } else if (part <= 7) {
    if (part == 7) {
      // The upper eyelid leaves less clearance above the amber iris.
      float pitch = gazeY < 0. ? -.053*gazeY : -.13*gazeY;
      p=joint(p,vec3(536.,492.,380.),vec3(pitch,-.39*max(0.,lift-.86*gazeX),0.));
    }
    if (part >= 6) {
      p=joint(p,vec3(418.,634.,238.),
        vec3(-.036*y,-.042*lift+.025*x,-.038*lift+.043*y+.012*breath));
      p.xy += vec2(-10.*lift,6.*lift+2.*breath);
    }
    if (part == 5) p=joint(p,vec3(256.,665.,160.),vec3(.05*wag,-.09*wag,.15*wag));
    // Keep both feet planted. Leg extension falls off towards the book.
    float upper=1.-smoothstep(688.,821.,p.y);
    p=mix(p,joint(p,vec3(315.,827.,190.),vec3(.006*lift,.006*x,-.019*lift)),upper);
    p.y-=upper*(3.*lift+2.*breath);
  } else if (part == 9) {
    p=joint(p,vec3(1280.,1100.,360.),vec3(.02*y,.024*x,.015*x));
  }
  screen=p.xy/frame;
  gl_Position=vec4(2.*screen.x-1.,1.-2.*screen.y,-p.z/1024.,1.);
}`;

const fragment = `#version 300 es
precision highp float;
precision highp int;
in vec2 st;
in vec2 screen;
uniform sampler2D felt;
uniform int part;
uniform vec4 motion;
uniform vec4 gesture;
out vec4 color;

void main() {
  vec3 c=texture(felt,st).rgb;
  vec2 q=screen*vec2(1402.,1122.);
  if (part<0) {
    // Relight the small area behind the puppets when their noses separate.
    vec2 radial=(q-vec2(687.,567.))*vec2(.93,1.08);
    float d=length(radial);
    c=mix(vec3(.933,.0,.213),vec3(.531,.004,.098),smoothstep(40.,878.,d));
    c.g+=.198*(1.-smoothstep(70.,451.,d));
  }
  // The highlight sits between the noses and fades as they draw apart.
  vec2 delta=abs(q-vec2(669.,490.+gesture.z*2.));
  if (delta.x<78. && delta.y<84.) {
    float r=length(delta);
    float rays=exp(-min(delta.x,delta.y)*.65)*max(0.,1.-r/83.);
    float diag=exp(-abs(delta.x-delta.y)*.53)*max(0.,1.-r/49.);
    float intensity=(1.-smoothstep(.0,.37,motion.z))*gesture.w;
    c+=vec3(1.,.8,.5)*intensity*(.67*exp(-r*.05)+.6*exp(-r*.009)*rays+.42*diag);
  }
  color=vec4(c,1.);
}`;

// This asset contains only indexed, quantized positions and UVs. Send the
// binary accessors directly to WebGL without a second copy, library or CDN.
function createScene(gl, binary) {
  const view = new DataView(binary);
  if (view.getUint32(0, true) !== 0x46546c67 || view.getUint32(4, true) !== 2)
    throw Error('Invalid GLB');
  const length = view.getUint32(12, true);
  const scene = JSON.parse(new TextDecoder().decode(new Uint8Array(binary, 20, length)));
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const uniform = key => gl.getUniformLocation(program, key);
  const part = uniform('part'), motion = uniform('motion'), gesture = uniform('gesture');
  function upload(index, slot) {
    const a = scene.accessors[index];
    const b = scene.bufferViews[a.bufferView];
    const data = new Uint8Array(binary, 28 + length + b.byteOffset, b.byteLength);
    gl.bindBuffer(b.target, gl.createBuffer());
    gl.bufferData(b.target, data, gl.STATIC_DRAW);
    if (slot !== undefined) {
      gl.enableVertexAttribArray(slot);
      gl.vertexAttribPointer(slot, slot === 0 ? 3 : 2, a.componentType, !!a.normalized, b.byteStride || 0, 0);
    }
    return a;
  }
  const meshes = scene.meshes.map(({name, primitives}) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const p = primitives[0];
    upload(p.attributes.POSITION, 0);
    upload(p.attributes.TEXCOORD_0, 1);
    const indices = upload(p.indices);
    return { vao, index:groups.indexOf(name), count:indices.count, type:indices.componentType };
  });
  gl.bindVertexArray(null);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, poster);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.cullFace(gl.BACK);
  // Draw front to back so only the empty portion of the backdrop is shaded.
  meshes.sort((a,b) => [8,3,0,1,7,9,4,2,6,5][a.index]-[8,3,0,1,7,9,4,2,6,5][b.index]);
  return (x,y,lift,wag,look,lookY,breath,spark) => {
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(motion,x,y,lift,wag);
    gl.uniform4f(gesture,look,lookY,breath,spark);
    for (const mesh of meshes) {
      gl.uniform1i(part,mesh.index);
      gl.bindVertexArray(mesh.vao);
      gl.drawElements(gl.TRIANGLES,mesh.count,mesh.type,0);
    }
    gl.bindVertexArray(null);
    gl.uniform1i(part,-1);
    gl.drawArrays(gl.TRIANGLES,0,3);
  };
}


let render, geometry, gl, inView = false, loading = false;
let frame = 0, last = 0, stillTime = 0, lastTouch = -Infinity;
let pointer = null, bounds, scrollAmount = 0, measure = true, needSize = true;
let x = 0, y = 0, lift = 0, tail = 0, gaze = 0, gazeY = 0;
let resolution = 1, slowFrames = 0;
const active = () => inView && !document.hidden && !reduced.matches;
const wake = () => {
  if (!frame && active() && render) frame = requestAnimationFrame(animate);
};
const settle = () => {
  cancelAnimationFrame(frame);
  frame = last = 0;
  canvas.style.visibility = 'hidden';
};
const invalidate = () => { measure = true; wake(); };
function animate(time) {
  frame = 0;
  if (!active() || !render) return;

  // Smooth in seconds instead of tying the response to the refresh rate.
  const elapsed = last ? (time-last)/1000 : 1/60;
  const dt = Math.min(.055,elapsed);
  last = time;
  stillTime += dt;
  if (measure) {
    bounds = stage.getBoundingClientRect();
    const box = art.getBoundingClientRect();
    scrollAmount = clamp(scrollY / Math.max(130,box.height*.52));
    if (needSize) {
      const ratio = Math.min(devicePixelRatio || 1, 2, 1402/box.width)*resolution;
      const width = Math.max(1,Math.round(box.width*ratio));
      if (canvas.width !== width) {
        canvas.width = width;
        canvas.height = Math.round(width*1122/1402);
      }
      needSize = false;
    }
    measure = false;
  }
  const tap = clamp(1-(time-lastTouch-250)/650);
  const attention = pointer ? (pointer.touch ? tap : 1) : 0;
  const u = attention ? clamp(2*(pointer.x-bounds.left)/bounds.width-1,-1,1)*attention : 0;
  const v = attention ? clamp(2*(pointer.y-bounds.top)/bounds.height-1,-1,1)*attention : 0;
  const turn = Math.sin(Math.PI*scrollAmount);
  const breath = Math.sin(stillTime*1.94);
  const curious = Math.pow(Math.max(0,Math.sin(stillTime*.83-1.6)),4);
  const reach = clamp(Math.max(turn,attention*(.76+.22*u),curious*.27));
  const ease = 1-Math.exp(-11*dt);
  const eyes = 1-Math.exp(-18*dt);
  x += (u-x)*ease;
  y += (v+turn*.47-y)*ease;
  lift += (reach-lift)*(1-Math.exp(-8*dt));
  gaze += (clamp(attention*.44+u*.53+turn*.16+curious*.11)-gaze)*eyes;
  gazeY += (Math.min(.58,v+turn*.4)-gazeY)*eyes;
  tail += (clamp(.19*Math.sin(stillTime*2.7)+lift*.61-.28*y,-1,1)-tail)*(1-Math.exp(-6*dt));
  render(x,y,lift,tail,gaze,gazeY,breath,.91+.09*Math.sin(stillTime*3.1));
  canvas.style.visibility = 'visible';
  // If fill rate is the bottleneck, reduce only the working buffer.
  if (elapsed>.025 && elapsed<.15) slowFrames+=2;
  else slowFrames = Math.max(0,slowFrames-1);
  if (slowFrames>=18 && resolution>.66 && canvas.width>615) {
    resolution *= .79;
    slowFrames=0;
    needSize=measure=true;
  }
  wake();
}

async function start() {
  if (loading || !active()) return;
  if (render) return invalidate();
  loading = true;
  try {
    gl ||= canvas.getContext('webgl2', {alpha:true, antialias:false, powerPreference:'low-power'});
    if (!gl || gl.isContextLost()) return;
    if (!geometry) {
      const [asset] = await Promise.all([
        fetch(new URL('../assets/naso/naso.glb', import.meta.url)).then(r => {
          if (!r.ok) throw Error(r.statusText);
          return r.arrayBuffer();
        }), poster.decode()
      ]);
      geometry=asset;
    }
    render=createScene(gl,geometry);
    needSize=true;
    invalidate();
  } catch (error) {
    settle();
    console.warn('CSA · Anteprima statica',error);
  } finally { loading=false; }
}
function update() {
  if (active()) start();
  else settle();
}
canvas.style.visibility='hidden';
canvas.addEventListener('webglcontextlost',event=>{
  event.preventDefault();
  render=null;
  settle();
});
canvas.addEventListener('webglcontextrestored',start);
stage.addEventListener('pointermove',event=>{
  if (event.pointerType==='touch') return;
  pointer={x:event.clientX,y:event.clientY};
  wake();
},{passive:true});
stage.addEventListener('pointerdown',event=>{
  if (event.pointerType!=='touch') return;
  pointer={x:event.clientX,y:event.clientY,touch:true};
  lastTouch=performance.now();
  invalidate();
},{passive:true});
for (const name of ['pointerleave','pointercancel']) {
  stage.addEventListener(name,()=>{
    if (!pointer?.touch) pointer=null;
    wake();
  });
}
addEventListener('scroll',()=>{
  // Give the scroll gesture priority over the last stationary cursor or tap.
  pointer=null;
  if (inView) invalidate();
},{passive:true});
new ResizeObserver(()=>{ needSize=true; invalidate(); }).observe(art);
new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting;
  update();
}).observe(art);
document.addEventListener('visibilitychange',update);
reduced.addEventListener('change',update);

