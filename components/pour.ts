/** Wet concrete transition: a wave of concrete rolls over photo A and is pulled level to leave photo B. Plain WebGL, drawn only while it moves. */
const VERT = "attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}";
const FRAG = `precision highp float;
varying vec2 v;uniform sampler2D A,B;uniform vec2 res,sa,sb,pa,pb;uniform float p,dir,seed,blank;
float h2(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 q){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(q);q=q*2.03+17.;a*=.5;}return s/.9375;}
vec2 cover(vec2 u,vec2 s,vec2 o){float r=res.x/res.y,t=s.x/s.y;vec2 k=r>t?vec2(1.,t/r):vec2(r/t,1.);return vec2((1.-k.x)*o.x+u.x*k.x,1.-((1.-k.y)*o.y+(1.-u.y)*k.y));}
const float N=.13;const float W=.42;
float X(vec2 u){return dir>0.?1.-u.x:u.x;}
float lead(vec2 u){vec2 q=vec2(u.y*res.y/res.x*3.4+seed,p*1.6);return mix(-N,1.+W,p)+(fbm(q)*2.-1.)*N+(ns(vec2(u.y*res.y/res.x*15.,p*5.+seed))-.5)*.022;}
float H(vec2 u,float L,float T){float x=X(u);vec2 q=vec2((x-p*.75)*3.,u.y*res.y/res.x*3.);
 float g=fbm(q*1.25+fbm(q*1.6+seed)*1.7);float grit=fbm(q*16.)*.03;
 float lip=1.-pow(1.-clamp((L-x)/.10,0.,1.),2.6);float flat_=smoothstep(T,T+.24,x);
 return lip*(.85+g*.62*flat_+grit*(.35+.65*flat_));}
void main(){float x=X(v),L=lead(v),T=mix(-N-W,1.02,p)+(v.y-.5)*.035;
 vec3 a=mix(texture2D(A,cover(v,sa,pa)).rgb,vec3(.016,.137,.169),blank),b=texture2D(B,cover(v,sb,pb)).rgb;vec3 c;
 if(x>L){float s=smoothstep(.075,0.,x-L);c=a*(1.-.62*s*s);}
 else if(x>T){float e=.0035;float h0=H(v,L,T);vec2 dx=vec2(e,0.),dy=vec2(0.,e*res.x/res.y);
  vec3 n=normalize(vec3((h0-H(v+dx,L,T))*.13/e*.16,(h0-H(v+dy,L,T))*.13/e*.16,.16));
  vec3 l=normalize(vec3(-.45,.7,.62));float d=max(dot(n,l),0.);float sp=pow(max(dot(reflect(-l,n),vec3(0,0,1)),0.),34.);
  vec3 base=mix(vec3(.64,.655,.645),vec3(.53,.545,.545),fbm(vec2(x*5.,v.y*4.)+seed));
  c=base*(.34+.86*d)+sp*.5;c*=.72+.28*smoothstep(0.,.05,L-x);
  float bar=smoothstep(.016,.012,x-T);c=mix(c,vec3(.125,.725,.812),bar);c*=1.-.35*smoothstep(.05,.016,x-T)*(1.-bar);}
 else{float w=smoothstep(.34,0.,T-x);float g=dot(b,vec3(.3,.59,.11));c=mix(b,vec3(g)*vec3(.93,.98,1.),w*.55)*(1.-.16*w)+w*.07;}
 gl_FragColor=vec4(c,1.);}`;

export type Shot = { img: HTMLImageElement; pos: [number, number] };
export type Pour = { ready: boolean; set(a: Shot | null, b: Shot, dir: 1 | -1): boolean; draw(p: number): void; dispose(): void };

export function createPour(canvas: HTMLCanvasElement): Pour | null {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
  if (!gl) return null;
  const mk = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, mk(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const u = { p: U("p"), dir: U("dir"), seed: U("seed"), blank: U("blank"), res: U("res"), sa: U("sa"), sb: U("sb"), pa: U("pa"), pb: U("pb") };
  gl.uniform1i(U("A"), 0);
  gl.uniform1i(U("B"), 1);
  const cache = new Map<string, WebGLTexture>();
  const tex = (img: HTMLImageElement, unit: number) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    const hit = cache.get(img.currentSrc);
    if (hit) { gl.bindTexture(gl.TEXTURE_2D, hit); return; }
    const t = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    cache.set(img.currentSrc, t);
  };
  const ok = (s: Shot) => s.img.complete && s.img.naturalWidth > 0;
  const self: Pour = {
    ready: true,
    set(a, b, dir) {
      if (!self.ready || !ok(b) || (a && !ok(a))) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 1000 ? 1.5 : 1.25);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      if (!canvas.width || !canvas.height) return false;
      gl.viewport(0, 0, canvas.width, canvas.height);
      try { tex((a ?? b).img, 0); tex(b.img, 1); } catch { return false; }
      const A = a ?? b;
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform2f(u.sa, A.img.naturalWidth, A.img.naturalHeight);
      gl.uniform2f(u.sb, b.img.naturalWidth, b.img.naturalHeight);
      gl.uniform2f(u.pa, A.pos[0] / 100, A.pos[1] / 100);
      gl.uniform2f(u.pb, b.pos[0] / 100, b.pos[1] / 100);
      gl.uniform1f(u.dir, dir);
      gl.uniform1f(u.blank, a ? 0 : 1);
      gl.uniform1f(u.seed, Math.random() * 40);
      return true;
    },
    draw(p) { gl.uniform1f(u.p, p); gl.drawArrays(gl.TRIANGLES, 0, 3); },
    dispose() { cache.forEach((t) => gl.deleteTexture(t)); cache.clear(); gl.deleteProgram(prog); self.ready = false; },
  };
  canvas.addEventListener("webglcontextlost", () => { self.ready = false; });
  return self;
}
