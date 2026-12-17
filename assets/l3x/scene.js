/* L3X — THE CORE. Escena WebGL propia (sin librerías): un núcleo raymarched
   — esfera giroidal viva dentro de un octaedro de aristas y dos anillos orbitales —
   que reacciona al puntero, al scroll y al tacto. Resolución adaptativa,
   pausa fuera de pantalla y fallback CSS si no hay WebGL. */

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uPulse; uniform float uScroll;
uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; uniform vec2 uCenter; uniform float uZoom; uniform float uQ; uniform float uLight;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float gyroid(vec3 p){return dot(sin(p),cos(p.zxy));}
float seg(vec3 p,vec3 a,vec3 b){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
float torus(vec3 p,vec2 t){vec2 q=vec2(length(p.xz)-t.x,p.y);return length(q)-t.y;}
vec3 gA,gB,gC;
float map(vec3 p){
  float s=1.+.12*uPulse;
  vec3 q=p;
  q.xz*=rot(uTime*.22+uMouse.x*1.4+uScroll*2.);
  q.xy*=rot(uTime*.13+uMouse.y*.9);
  float core=length(p)-.5*s+.028*gyroid(p*11.+uTime*.8)*(1.+uPulse*1.5);
  vec3 a=abs(q); float S=1.28*s;
  float edge=min(seg(a,vec3(S,0,0),vec3(0,S,0)),min(seg(a,vec3(0,S,0),vec3(0,0,S)),seg(a,vec3(0,0,S),vec3(S,0,0))))-.012;
  vec3 r1=p; r1.yz*=rot(1.1+uTime*.3); r1.xy*=rot(.4);
  vec3 r2=p; r2.xz*=rot(-uTime*.21); r2.yz*=rot(-.7+uMouse.y);
  float ring=min(torus(r1,vec2(1.82*s,.006)),torus(r2,vec2(2.15*s,.004)));
  gA+=vec3(.0055/(.012+core*core))*uA;
  gC+=vec3(.0011/(.0006+edge*edge))*uC;
  gB+=vec3(.0004/(.0004+ring*ring))*uB;
  return min(core,min(edge,ring));
}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
  vec2 uv=(gl_FragCoord.xy-uCenter*uRes)/uRes.y;
  uv/=uZoom;
  vec3 ro=vec3(0,0,5.2), rd=normalize(vec3(uv,-1.75));
  gA=vec3(0);gB=vec3(0);gC=vec3(0);
  float t=0.,d; vec3 col=vec3(0);
  for(int i=0;i<72;i++){
    if(float(i)>uQ) break;
    vec3 p=ro+rd*t; d=map(p);
    if(d<.001||t>9.) break;
    t+=max(d*.8,.012);
  }
  vec3 p=ro+rd*t;
  if(d<.002 && length(p)<.8){
    vec2 e=vec2(.002,0);
    vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));
    float fr=pow(1.-max(dot(n,-rd),0.),2.5);
    float dif=max(dot(n,normalize(vec3(uMouse*2.,1.5))),0.);
    col=mix(uA*.25,uB,fr)+uA*dif*.35+fr*uC*.4;
  }
  col+=gA*.06*uLight+gB*.05+gC*.025;
  // estrellas
  vec2 g=floor(gl_FragCoord.xy/3.);
  float st=step(.9975,hash(g+floor(uScroll*40.)))*(.4+.6*sin(uTime*2.+hash(g)*40.));
  col+=vec3(st)*.55;
  col*=1.-.25*length(uv*uZoom*.6);
  gl_FragColor=vec4(col,1.);
}`;

function cssColor(name) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#b69cff';
  const c = document.createElement('canvas').getContext('2d');
  c.fillStyle = v; const h = c.fillStyle;
  if (h.startsWith('#')) return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const m = h.match(/[\d.]+/g) || [180, 150, 255];
  return m.slice(0, 3).map(x => +x / 255);
}

export function initCore(canvas, opts = {}) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) { document.documentElement.classList.add('no-webgl'); return null; }
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
  } catch (e) { console.warn('[L3X core] fallback', e); document.documentElement.classList.add('no-webgl'); return null; }
  gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['uRes', 'uTime', 'uMouse', 'uPulse', 'uScroll', 'uA', 'uB', 'uC', 'uCenter', 'uZoom', 'uQ', 'uLight'].forEach(n => U[n] = gl.getUniformLocation(prog, n));

  const s = { mx: 0, my: 0, tx: 0, ty: 0, pulse: 0, scroll: 0, visible: true, running: false, t0: performance.now(), intensity: opts.intensity ?? 1, reduced: !!opts.reduced, scale: 1, fpsAcc: 0, frames: 0, light: 1 };
  let raf = 0, last = performance.now();
  const colors = () => { gl.uniform3fv(U.uA, cssColor('--acc')); gl.uniform3fv(U.uB, cssColor('--acc-2')); gl.uniform3fv(U.uC, cssColor('--cy')); };
  colors();

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mobile = innerWidth < 860;
    const base = mobile ? .5 : .62;
    const r = base * dpr * s.scale * (s.intensity > 1 ? 1.15 : s.intensity < 1 ? .8 : 1);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.max(2, Math.floor(w * r)); canvas.height = Math.max(2, Math.floor(h * r));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.uniform2f(U.uCenter, mobile ? .5 : .72, mobile ? .7 : .5);
    gl.uniform1f(U.uZoom, mobile ? .78 : .86);
  }
  function frame(now) {
    raf = 0;
    const real = now - last, dt = Math.min(64, real); last = now;
    s.mx += (s.tx - s.mx) * .06; s.my += (s.ty - s.my) * .06;
    s.pulse *= .94;
    gl.uniform1f(U.uTime, s.reduced ? 1.5 : (now - s.t0) / 1000 * (0.6 + s.intensity * .4));
    gl.uniform2f(U.uMouse, s.mx, s.my);
    gl.uniform1f(U.uPulse, s.pulse);
    gl.uniform1f(U.uScroll, s.scroll);
    gl.uniform1f(U.uQ, 30 + 42 * Math.min(1, s.intensity));
    gl.uniform1f(U.uLight, s.light);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // resolución adaptativa: si va lento, baja la escala
    s.fpsAcc += Math.min(real, 400); s.frames++;
    if (s.frames === 10) {
      const avg = s.fpsAcc / s.frames;
      if (avg > 110) { s.lite = true; stop(); }                          // muy lento: imagen fija, sin gastar CPU
      else if (avg > 45) { s.scale = .4; s.slow = true; resize(); }      // equipo modesto: menos resolución y ~15 fps
      else if (avg > 26 && s.scale > .4) { s.scale = Math.max(.4, s.scale - .2); resize(); }
      else if (avg < 17 && s.scale < 1) { s.scale = Math.min(1, s.scale + .1); resize(); }
      s.fpsAcc = 0; s.frames = 0;
    }
    if (s.running && !s.reduced) raf = s.slow ? setTimeout(() => { raf = requestAnimationFrame(frame); }, 50) : requestAnimationFrame(frame);
  }
  const play = () => { if (s.running || !s.ready || s.lite) return; s.running = true; last = performance.now(); if (!raf) raf = requestAnimationFrame(frame); };
  const stop = () => { s.running = false; if (raf) { cancelAnimationFrame(raf); clearTimeout(raf); } raf = 0; };
  const once = () => { if (!raf && !s.lite) raf = requestAnimationFrame(frame); };

  const io = new IntersectionObserver(([e]) => { s.visible = e.isIntersecting; s.visible && !document.hidden ? play() : stop(); });
  io.observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : s.visible && play()));
  addEventListener('resize', () => { resize(); once(); }, { passive: true });
  addEventListener('pointermove', e => { s.tx = (e.clientX / innerWidth - .5) * 2; s.ty = -(e.clientY / innerHeight - .5) * 2; if (s.reduced) once(); }, { passive: true });
  addEventListener('scroll', () => { s.scroll = scrollY / innerHeight; }, { passive: true });
  resize(); once();
  /* la animación arranca cuando la página ya ha cargado: primero el contenido, luego el efecto */
  const go = () => setTimeout(() => { s.ready = true; s.visible && !document.hidden && play(); }, 700);
  document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true });

  return {
    pulse(v = 1) { s.pulse = Math.min(2.2, s.pulse + v); once(); },
    setIntensity(v) { s.intensity = v; resize(); once(); },
    setReduced(v) { s.reduced = v; v ? once() : play(); },
    recolor() { colors(); once(); },
    light(v) { s.light = v; },
    stop, play,
  };
}
