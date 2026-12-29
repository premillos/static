import{u as Ve,j as S,p as Pe,o as oo,Z as mo,a as to,b as y,c as _,d as t,q as Ee,n as j,t as s,h as E,i as R,s as Fe,F as O,r as q,B as wo,P as io,g as e,e as i,w as l,f as v,k as we,E as T,J as z}from"./vue-runtime-DE1ZLTih.js";import{B as vo}from"./BackToTop-BCZmbM-I.js";import{S as fo,b as Ce,U as C,a as ne,d as Be,A as Ue,T as bo,s as Te,H as So}from"./app-Bbd3EZov.js";import{_ as Ke}from"./ToolCopyActions-Db-wxicz.js";import{_ as xo}from"./ClaimList-DNYnceyZ.js";import{_ as We}from"./KvResultPanel-B42bjvBP.js";import{u as go}from"./useCopyFeedback-D9VqhKuf.js";import{U as pe}from"./UiBadge-DpiLHXEI.js";import{U as ke}from"./UiCheckbox-CoKW6QSO.js";import{U as Ge}from"./UiCheckboxGroup-CBUfGQA5.js";import{U as yo}from"./UiColorInput-DzT2GO9S.js";import{U as je}from"./UiConfigOutput-B4hoLez_.js";import{U as Uo}from"./UiEmpty-CqejjPbR.js";import{U as k}from"./UiField-KW_b7CF_.js";import{U as ko}from"./UiRangeInput-Ch349URg.js";import{U as Ae}from"./UiSelect-CjsQkFH8.js";import{U as _o}from"./UiSegmentedControl-BaTS4kPm.js";import{U as ae}from"./UiTextInput-EYAVaNE7.js";import{U as ze}from"./UiTextarea-Bqhxv2Es.js";import{N as me}from"./NumberInput-B6KxRhEI.js";import{U as _e}from"./UploadZone-DmzhRFJl.js";import{U as Co}from"./UiWorkspace-Sw57nuhc.js";import"./UiResultActions-HUsR4Te4.js";import"./fieldContext-B2aleALd.js";function Do(r,o,c,a,{onEnd:d,easing:h}={}){const x=h||(w=>w),b=performance.now();function p(w){const f=Math.min(1,(w-b)/c);a(r+(o-r)*x(f)),f<1?requestAnimationFrame(p):d?.()}requestAnimationFrame(p)}function Qe(r,o,c,a,d){r.save(),r.globalCompositeOperation="destination-out",r.fillStyle="white",r.shadowBlur=a/3.5*d*o,r.shadowColor="white",r.beginPath(),r.arc(c.x,c.y,a*o,0,2*Math.PI),r.fill(),r.globalCompositeOperation="source-over",r.restore()}const To=`#version 300 es

precision highp float;

layout(location = 0) in vec2 inPosition;
layout(location = 1) in vec2 inVelocity;
layout(location = 2) in float inTime;
layout(location = 3) in float inDuration;

out vec2 outPosition;
out vec2 outVelocity;
out float outTime;
out float outDuration;

out float alpha;

uniform float reset;
uniform float time;
uniform float deltaTime;
uniform vec2 size;
uniform float r;
uniform float seed;
uniform float noiseScale;
uniform float noiseSpeed;
uniform float noiseMovement;
uniform float dampingMult;
uniform float forceMult;
uniform float velocityMult;
uniform float longevity;
uniform float maxVelocity;

float rand(vec2 n) {
  return fract(sin(dot(n, vec2(12.9898, 4.1414 - seed * .42))) * 43758.5453);
}
vec4 loop(vec4 p) {
  p.xy = fract(p.xy / noiseScale) * noiseScale;
  p.zw = fract(p.zw / noiseScale) * noiseScale;
  return p;
}
vec3 loop(vec3 p) {
  p.xy = fract(p.xy / noiseScale) * noiseScale;
  return p;
}
float mod289(float x) { return x - floor(x * (1. / (289. + seed))) * (289. + seed); }
vec4 mod289(vec4 x) { return x - floor(x * (1. / (289. + seed))) * (289.0 + seed); }
vec4 perm(vec4 x) { return mod289(((x * 34.) + 1.) * x); }
float noise(vec3 p) {
  vec3 a = floor(p);
  vec3 d = p - a;
  d = d * d * (3. - 2. * d);

  vec4 b = a.xxyy + vec4(0., 1., 0., 1.);
  vec4 k1 = perm(loop(b.xyxy));
  vec4 k2 = perm(loop(k1.xyxy + b.zzww));

  vec4 c = k2 + a.zzzz;
  vec4 k3 = perm(c);
  vec4 k4 = perm(c + 1.0);

  vec4 o3 = fract(k4 / 41.0) * d.z + fract(k3 / 41.0) * (1.0 - d.z);
  vec2 o4 = o3.yw * d.x + o3.xz * (1.0 - d.x);

  return o4.y * d.y + o4.x * (1.0 - d.y);
}
vec3 grad(vec3 p) {
  const vec2 e = vec2(.1, .0);
  return vec3(
    noise(loop(p + e.xyy)) - noise(loop(p - e.xyy)),
    noise(loop(p + e.yxy)) - noise(loop(p - e.yxy)),
    noise(loop(p + e.yyx)) - noise(loop(p - e.yyx))
  ) / (2.0 * e.x);
}
vec3 curlNoise(vec3 p) {
  p.xy /= size;
  p.x *= (size.x / size.y);
  p.xy = fract(p.xy);
  p.xy *= noiseScale;

  const vec2 e = vec2(.01, .0);
  return grad(loop(p)).yzx - vec3(
    grad(loop(p + e.yxy)).z,
    grad(loop(p + e.yyx)).x,
    grad(loop(p + e.xyy)).y
  );
}

void main() {
  vec2 position = inPosition;
  vec2 velocity = inVelocity;
  float particleDuration = inDuration;
  float particleTime = inTime + deltaTime * particleDuration / longevity;

  if (reset > 0.) {
    particleTime = rand(vec2(-94.3, 83.9) * vec2(gl_VertexID, gl_VertexID));
    particleDuration = .5 + 2. * rand(vec2(gl_VertexID) + seed * 32.4);
    position = size * vec2(
      rand(vec2(42., -3.) * vec2(cos(float(gl_VertexID) - seed), gl_VertexID)),
      rand(vec2(-3., 42.) * vec2(time * time, sin(float(gl_VertexID) + seed)))
    );
    velocity = vec2(0.);
  } else if (particleTime >= 1.) {
    particleTime = 0.0;
    particleDuration = .5 + 2. * rand(vec2(gl_VertexID) + position);
    velocity = vec2(0.);
  }

  float msz = min(size.x, size.y);
  vec2 force = normalize(curlNoise(
    vec3(
      position + time * (noiseMovement / 100. * msz),
      time * noiseSpeed + rand(position) * 2.5
    )
  ).xy);

  velocity += force * forceMult * deltaTime * msz * .1;
  velocity *= dampingMult;
  float vlen = length(velocity);
  float maxVelocityPx = maxVelocity / 100. * msz;
  if (vlen > maxVelocityPx) {
    velocity = velocity / vlen * maxVelocityPx;
  }

  position += velocity * velocityMult * deltaTime;
  position = fract(position / size) * size;

  outPosition = position;
  outVelocity = velocity;
  outTime = particleTime;
  outDuration = particleDuration;

  gl_PointSize = r;
  gl_Position = vec4((position / size * 2.0 - vec2(1.0)), 0.0, 1.0);
  alpha = min(1.0, sin(particleTime * 3.14) * (.65 + .45 * rand(vec2(gl_VertexID))) * 1.2);
}
`,zo=`#version 300 es

precision highp float;

in float alpha;
out vec4 fragColor;

uniform vec3 color;

void main() {
  vec2 c = 2.0 * gl_PointCoord - 1.0;
  if (dot(c, c) > 1.0) {
    discard;
  }
  fragColor = vec4(color, min(1.0, alpha * 1.1));
}
`;class Vo{constructor(o){this.canvas=o,this.time=0,this.bufferIndex=0,this.inited=!1,this.lastDrawTime=0,this.reset=!0,this.context=o.getContext("webgl2")}resize(o,c,a,d){this.dpr=a,this.canvas.width=o*a,this.canvas.height=c*a,this.config=d,this.inited&&this.draw()}genBuffer(){const o=this.context;this.buffer&&(o.deleteBuffer(this.buffer[0]),o.deleteBuffer(this.buffer[1])),this.buffer=[];for(let c=0;c<2;c+=1)this.buffer[c]=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.buffer[c]),this.bufferParticlesCount=Math.ceil(this.config.particlesCount),o.bufferData(o.ARRAY_BUFFER,this.bufferParticlesCount*6*4,o.DYNAMIC_DRAW)}compileShader(o,c){const a=this.context,d=a.createShader(o);if(a.shaderSource(d,c),a.compileShader(d),!a.getShaderParameter(d,a.COMPILE_STATUS))throw new Error(`compile shader error:
${a.getShaderInfoLog(d)}`);return d}init(){return this.initPromise?this.initPromise:this.context?(this.initPromise=Promise.resolve().then(()=>{const o=this.compileShader(this.context.VERTEX_SHADER,To),c=this.compileShader(this.context.FRAGMENT_SHADER,zo);return this._init(o,c),!0}),this.initPromise.catch(()=>{this.initPromise=void 0}),this.initPromise):Promise.reject(new Error("WebGL2 不可用"))}_init(o,c){this.genBuffer();const a=this.context,d=this.program=a.createProgram();if(a.attachShader(d,o),a.attachShader(d,c),a.transformFeedbackVaryings(d,["outPosition","outVelocity","outTime","outDuration"],a.INTERLEAVED_ATTRIBS),a.linkProgram(d),!a.getProgramParameter(d,a.LINK_STATUS))throw new Error(`program link error:
${a.getProgramInfoLog(d)}`);a.deleteShader(o),a.deleteShader(c),this.timeHandle=a.getUniformLocation(d,"time"),this.deltaTimeHandle=a.getUniformLocation(d,"deltaTime"),this.sizeHandle=a.getUniformLocation(d,"size"),this.resetHandle=a.getUniformLocation(d,"reset"),this.radiusHandle=a.getUniformLocation(d,"r"),this.seedHandle=a.getUniformLocation(d,"seed"),this.noiseScaleHandle=a.getUniformLocation(d,"noiseScale"),this.noiseSpeedHandle=a.getUniformLocation(d,"noiseSpeed"),this.dampingMultHandle=a.getUniformLocation(d,"dampingMult"),this.velocityMultHandle=a.getUniformLocation(d,"velocityMult"),this.forceMultHandle=a.getUniformLocation(d,"forceMult"),this.longevityHandle=a.getUniformLocation(d,"longevity"),this.maxVelocityHandle=a.getUniformLocation(d,"maxVelocity"),this.noiseMovementHandle=a.getUniformLocation(d,"noiseMovement"),this.colorHandle=a.getUniformLocation(d,"color"),a.clearColor(0,0,0,0),a.viewport(0,0,this.canvas.width,this.canvas.height),a.enable(a.BLEND),a.blendFunc(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA),this.inited=!0,this.lastDrawTime=Date.now()}requestReset(){this.reset=!0}draw(){if(!this.inited)return;const o=this.context,c=this.config,a=Date.now(),d=Math.min((a-this.lastDrawTime)/1e3,1)*c.timeScale;this.lastDrawTime=a,this.time+=d,this.bufferParticlesCount<c.particlesCount&&(this.genBuffer(),this.reset=!0),o.viewport(0,0,this.canvas.width,this.canvas.height),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(this.program),o.uniform1f(this.resetHandle,this.reset?1:0),this.reset&&(this.time=0,this.reset=!1),o.uniform1f(this.timeHandle,this.time),o.uniform1f(this.deltaTimeHandle,d),o.uniform2f(this.sizeHandle,this.canvas.width,this.canvas.height),o.uniform1f(this.seedHandle,c.seed),o.uniform1f(this.radiusHandle,c.radius),o.uniform1f(this.noiseScaleHandle,c.noiseScale),o.uniform1f(this.noiseSpeedHandle,c.noiseSpeed),o.uniform1f(this.dampingMultHandle,c.dampingMult),o.uniform1f(this.velocityMultHandle,c.velocityMult),o.uniform1f(this.forceMultHandle,c.forceMult),o.uniform1f(this.longevityHandle,c.longevity),o.uniform1f(this.maxVelocityHandle,c.maxVelocity),o.uniform1f(this.noiseMovementHandle,c.noiseMovement),o.uniform3f(this.colorHandle,(c.color>>16&255)/255,(c.color>>8&255)/255,(c.color&255)/255),o.bindBuffer(o.ARRAY_BUFFER,this.buffer[this.bufferIndex]),o.vertexAttribPointer(0,2,o.FLOAT,!1,24,0),o.enableVertexAttribArray(0),o.vertexAttribPointer(1,2,o.FLOAT,!1,24,8),o.enableVertexAttribArray(1),o.vertexAttribPointer(2,1,o.FLOAT,!1,24,16),o.enableVertexAttribArray(2),o.vertexAttribPointer(3,1,o.FLOAT,!1,24,20),o.enableVertexAttribArray(3),o.bindBufferBase(o.TRANSFORM_FEEDBACK_BUFFER,0,this.buffer[1-this.bufferIndex]),o.vertexAttribPointer(0,2,o.FLOAT,!1,24,0),o.enableVertexAttribArray(0),o.vertexAttribPointer(1,2,o.FLOAT,!1,24,8),o.enableVertexAttribArray(1),o.vertexAttribPointer(2,1,o.FLOAT,!1,24,16),o.enableVertexAttribArray(2),o.vertexAttribPointer(3,1,o.FLOAT,!1,24,20),o.enableVertexAttribArray(3),o.beginTransformFeedback(o.POINTS),o.drawArrays(o.POINTS,0,c.particlesCount),o.endTransformFeedback(),o.bindBuffer(o.ARRAY_BUFFER,null),o.bindBufferBase(o.TRANSFORM_FEEDBACK_BUFFER,0,null),this.bufferIndex=1-this.bufferIndex}destroy(){this.context&&(this.buffer&&(this.context.deleteBuffer(this.buffer[0]),this.context.deleteBuffer(this.buffer[1])),this.program&&this.context.deleteProgram(this.program),this.buffer=null,this.program=null,this.inited=!1)}}function so(r){return r?r instanceof HTMLVideoElement?{width:r.videoWidth,height:r.videoHeight}:{width:r.naturalWidth,height:r.naturalHeight}:{width:0,height:0}}function Io(r){return r.readyState>=1?Promise.resolve():new Promise((o,c)=>{r.addEventListener("loadedmetadata",o,{once:!0}),r.addEventListener("error",()=>c(new Error("视频加载失败")),{once:!0})})}function Ye(r){return r.readyState>=2?Promise.resolve():new Promise(o=>{r.addEventListener("seeked",o,{once:!0}),r.addEventListener("loadeddata",o,{once:!0})})}const Bo=1.2,Ao=12,Lo=24;function Re(r,o,c,a,{overscan:d=1,fill:h="#1a1a1a",fit:x="cover"}={}){const{width:b,height:p}=so(o);if(!b||!p)return;const f=(x==="contain"?Math.min(c/b,a/p):Math.max(c/b,a/p))*d,g=b*f,U=p*f,P=(c-g)/2,M=(a-U)/2;r.clearRect(0,0,c,a),h&&(r.fillStyle=h,r.fillRect(0,0,c,a)),r.drawImage(o,0,0,b,p,P,M,g,U)}function Ze(r,o,c,a,d="cover"){r.save(),r.filter="blur(32px) brightness(0.8) saturate(0.9)",Re(r,o,c,a,{overscan:Bo,fill:"#1a1a1a",fit:d}),r.restore(),r.fillStyle="rgba(255, 255, 255, 0.08)",r.fillRect(0,0,c,a)}class Po{constructor({rootEl:o,sharpCanvas:c,blurCanvas:a,particleCanvas:d,onShowComplete:h}){this.rootEl=o,this.sharpCanvas=c,this.blurCanvas=a,this.particleCanvas=d,this.onShowComplete=h,this.dpr=Math.min(window.devicePixelRatio||1,2),this.displayWidth=0,this.displayHeight=0,this.isPlaying=!1,this.rafId=0,this.showAnimation=null,this.mediaSource=null,this.simCanvas=document.createElement("canvas"),this.simCore=new Vo(this.simCanvas),this.fit="cover",this.lastLayoutKey="",this.particleSeed=Math.random()*10,this.lastBlurRedrawTime=0,this.blurRedrawInterval=1e3/Lo}setFit(o){this.fit=o==="contain"?"contain":"cover"}async loadImage(o){const c=await new Promise((a,d)=>{const h=new Image;h.decoding="async",h.onload=()=>a(h),h.onerror=()=>d(new Error("图片加载失败")),h.src=o});return this.mediaSource=c,this.lastLayoutKey="",this.resize(),c}async loadImageElement(o){if(!o)throw new Error("图片元素缺失");return(!o.complete||!o.naturalWidth)&&await new Promise((c,a)=>{o.addEventListener("load",c,{once:!0}),o.addEventListener("error",()=>a(new Error("图片加载失败")),{once:!0})}),this.mediaSource=o,this.lastLayoutKey="",this.resize(),o}isVideoMedia(){return this.mediaSource instanceof HTMLVideoElement}shouldVideoAutoplay(o){return!!(o?.autoplay||o?.hasAttribute("autoplay"))}ensureVideoPlaying(){const o=this.mediaSource;o instanceof HTMLVideoElement&&this.shouldVideoAutoplay(o)&&o.paused&&o.play().catch(()=>{})}redrawSharpFrame(){if(!this.mediaSource||!this.displayWidth||this.showAnimation)return;const o=this.sharpCanvas.getContext("2d");o&&(o.setTransform(this.dpr,0,0,this.dpr,0,0),Re(o,this.mediaSource,this.displayWidth,this.displayHeight,{fill:null,fit:this.fit}))}redrawBlurFrame(){if(!this.mediaSource||!this.displayWidth||this.showAnimation)return;const o=this.blurCanvas.getContext("2d");o&&(o.setTransform(this.dpr,0,0,this.dpr,0,0),Ze(o,this.mediaSource,this.displayWidth,this.displayHeight,this.fit))}maybeRedrawBlurFrame(o=performance.now()){o-this.lastBlurRedrawTime<this.blurRedrawInterval||(this.lastBlurRedrawTime=o,this.redrawBlurFrame())}redrawMediaFrame(){this.redrawSharpFrame(),this.lastBlurRedrawTime=performance.now(),this.redrawBlurFrame()}async loadVideo(o){if(!o)throw new Error("视频元素缺失");if(o.getAttribute("crossorigin")==="anonymous"&&(o.crossOrigin="anonymous"),await Io(o),this.shouldVideoAutoplay(o))o.paused&&o.play().catch(()=>{});else{o.pause();try{o.currentTime=0,await Ye(o)}catch{}}return o.readyState<2&&await Ye(o),this.mediaSource=o,this.lastLayoutKey="",this.resize(),o}measureLayout(){if(!this.mediaSource||!this.rootEl)return null;const{width:o,height:c}=so(this.mediaSource);o&&c&&(this.rootEl.style.aspectRatio=`${o} / ${c}`);const a=this.rootEl.clientWidth,d=this.rootEl.clientHeight||a*(c/o);return a<=0||d<=0?null:{layoutWidth:a,layoutHeight:d}}redrawSharp(o,c){const a=Math.round(o*this.dpr),d=Math.round(c*this.dpr);for(const x of[this.sharpCanvas,this.blurCanvas,this.particleCanvas])x.width=a,x.height=d;const h=this.sharpCanvas.getContext("2d");h&&(h.setTransform(this.dpr,0,0,this.dpr,0,0),Re(h,this.mediaSource,o,c,{fill:null,fit:this.fit}))}resize({visible:o=!1}={}){const c=this.measureLayout();if(!c)return!1;const{layoutWidth:a,layoutHeight:d}=c,h=`${a}x${d}@${this.dpr}:${this.fit}`;if(h===this.lastLayoutKey)return!1;if(this.displayWidth=a,this.displayHeight=d,this.redrawSharp(a,d),o||this.showAnimation?.progress>=1)return this.lastLayoutKey=h,!0;const x=this.blurCanvas.getContext("2d");return x?(x.setTransform(this.dpr,0,0,this.dpr,0,0),Ze(x,this.mediaSource,a,d,this.fit),this.simCore.resize(a,d,this.dpr,fo(a,d,this.dpr,this.particleSeed)),this.simCore.requestReset(),this.lastLayoutKey=h,this.drawParticles(),!0):!1}async init(){if(!this.simCore.context)throw new Error("WebGL2 不可用");await this.simCore.init(),this.ensureVideoPlaying(),this.play()}play(){this.isPlaying||this.showAnimation?.progress>=1||(this.isPlaying=!0,this.simCore.lastDrawTime=Date.now(),this.tick())}pause(){this.isPlaying=!1,cancelAnimationFrame(this.rafId),this.rafId=0}tick(){if(this.isPlaying){if(this.simCore.draw(),this.isVideoMedia()){const o=this.mediaSource;!o.paused&&!o.ended?(this.redrawSharpFrame(),this.maybeRedrawBlurFrame()):this.ensureVideoPlaying()}this.drawParticles(),this.rafId=requestAnimationFrame(()=>this.tick())}}drawParticles(){const o=this.particleCanvas?.getContext("2d");if(!o||!this.displayWidth)return;const{width:c,height:a}=this.particleCanvas;if(o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,c,a),this.showAnimation?.progress>=1)return;const d=Math.round(Ao*this.dpr);if(!this.showAnimation){o.drawImage(this.simCanvas,0,0,c,a,-d,-d,c+d*2,a+d*2);return}const{progress:h,transformedCoords:x,maxDist:b}=this.showAnimation,p=h**2*.5;o.drawImage(this.simCanvas,x.x*p,x.y*p,c*(1-p),a*(1-p),-d,-d,c+d*2,a+d*2),Qe(o,h,x,b,this.dpr)}showFromEvent(o){if(this.showAnimation?.progress>=1)return Promise.resolve();const c=this.particleCanvas.getBoundingClientRect(),a=o.clientX-c.left,d=o.clientY-c.top,h=Math.max(Math.hypot(a,d),Math.hypot(c.width-a,d),Math.hypot(a,c.height-d),Math.hypot(c.width-a,c.height-d)),x=h*this.dpr+50,b=this.blurCanvas.getContext("2d");this.showAnimation={progress:0,transformedCoords:{x:a*this.dpr,y:d*this.dpr},underlyingCoords:{x:a*this.blurCanvas.width/c.width,y:d*this.blurCanvas.height/c.height},maxDist:x,maxDistUnderlying:x/this.particleCanvas.width*this.blurCanvas.width,blurCtx:b};const p=800+(400-h);return new Promise(w=>{Do(0,1,p,f=>{this.showAnimation.progress=f,this.drawParticles(),b&&(b.save(),b.setTransform(1,0,0,1,0,0),Qe(b,f,this.showAnimation.underlyingCoords,this.showAnimation.maxDistUnderlying,this.dpr),b.restore())},{onEnd:()=>{this.pause(),this.onShowComplete?.(),w()}})})}rehide(){this.showAnimation=null,this.redrawMediaFrame(),this.drawParticles(),this.ensureVideoPlaying(),this.play()}destroy(){this.pause(),this.simCore.destroy(),this.mediaSource=null}}const Fo=["aria-label","disabled"],Ro={key:0,class:"ui-spoiler__hint"},Eo={__name:"UiSpoiler",props:{visible:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},fit:{type:String,default:"cover",validator:r=>["cover","contain"].includes(r)},showLabel:{type:String,default:""},showHint:{type:Boolean,default:!1}},emits:["update:visible","show","hide"],setup(r,{expose:o,emit:c}){const a=r,d=c,{t:h}=Ve(),x=S(null),b=S(null),p=S(null),w=S(null),f=S(null),g=S(null),U=S(a.visible),P=S(!1),M=S(!1);let L=null,K=null,W=null,Q=0,ve=null,Y=null;const G=R(()=>g.value instanceof HTMLVideoElement),$=R(()=>!U.value),Z=R(()=>a.showLabel?a.showLabel:G.value?h("spoiler.showVideo"):h("spoiler.showImage"));Pe(()=>a.visible,m=>{m!==U.value&&(U.value=m,m?J():re())}),Pe(()=>a.fit,m=>{L?.setFit(m),H()});function le(){const m=b.value;if(!m)return g.value=null,null;const A=m.querySelector("video, img");return g.value=A,A}function X(m){U.value=m,d("update:visible",m)}function J(){L?.pause(),P.value=!1,ce()}function ee(m){return!!(m?.autoplay||m?.hasAttribute("autoplay"))}function ce(){const m=g.value;m instanceof HTMLVideoElement&&m.paused&&m.play().catch(()=>{})}function ie(){const m=g.value;m instanceof HTMLVideoElement&&ee(m)&&(U.value||m.paused&&m.play().catch(()=>{}))}function fe(m){if(Y?.(),Y=null,!(m instanceof HTMLVideoElement)||!ee(m))return;const A=()=>{ie()};m.addEventListener("loadeddata",A),m.addEventListener("canplay",A),A(),Y=()=>{m.removeEventListener("loadeddata",A),m.removeEventListener("canplay",A)}}async function de(){const m=g.value;if(!(m instanceof HTMLVideoElement))return;const A=ee(m);m.pause();try{m.currentTime=0,await new Promise(N=>{m.addEventListener("seeked",N,{once:!0}),m.addEventListener("loadeddata",N,{once:!0})})}catch{}A&&m.play().catch(()=>{})}async function ue(){oe(),M.value=!1,P.value=!1;const m=le();if(!m)return;await Fe();const A=p.value,N=w.value,xe=f.value;if(!(!A||!N||!xe)){L=new Po({rootEl:x.value,sharpCanvas:A,blurCanvas:N,particleCanvas:xe,onShowComplete:()=>{X(!0),d("show")}}),L.setFit(a.fit);try{if(m instanceof HTMLVideoElement)await L.loadVideo(m);else if(m instanceof HTMLImageElement)await L.loadImageElement(m);else return;if(await Fe(),L.resize(),U.value){J();return}await L.init(),P.value=!0,ie()}catch{M.value=!0,P.value=!0,ie()}}}async function re(){G.value&&await de(),!(!L||M.value)&&(L.resize(),L.rehide(),L.play(),P.value=!0)}async function be(m){await se(m)}async function se(m){if(a.disabled||W||U.value)return;if(M.value||!L){X(!0),d("show"),ce();return}const A=x.value,N=m||A&&{clientX:A.getBoundingClientRect().left+A.clientWidth/2,clientY:A.getBoundingClientRect().top+A.clientHeight/2};W=L.showFromEvent(N).finally(()=>{W=null}),await W}async function he(){if(U.value){if(X(!1),d("hide"),M.value){G.value&&await de();return}await re()}}o({show:se,hide:he});function oe(){L?.destroy(),L=null}function H(){cancelAnimationFrame(Q),Q=requestAnimationFrame(()=>{L&&L.resize({visible:U.value})})}function Se(){const m=le();if(m&&m!==ve){if(ve=m,fe(m),m instanceof HTMLImageElement&&!m.complete){m.addEventListener("load",()=>{m===ve&&ue()},{once:!0});return}ue()}}return oo(()=>{Se(),x.value&&typeof ResizeObserver<"u"&&(K=new ResizeObserver(()=>{H()}),K.observe(x.value)),window.addEventListener("resize",H,{passive:!0})}),mo(()=>{Se()}),to(()=>{cancelAnimationFrame(Q),window.removeEventListener("resize",H),K?.disconnect(),Y?.(),oe()}),(m,A)=>(y(),_("div",{ref_key:"rootRef",ref:x,class:j(["ui-spoiler",{"ui-spoiler--visible":U.value,"ui-spoiler--disabled":r.disabled,"ui-spoiler--fallback":M.value,"ui-spoiler--video":G.value,[`ui-spoiler--${r.fit}`]:!0}])},[t("div",{ref_key:"mediaRef",ref:b,class:j(["ui-spoiler__media",{"ui-spoiler__media--visible":!$.value,"ui-spoiler__media--fallback-blur":M.value&&$.value}])},[Ee(m.$slots,"default")],2),t("canvas",{ref_key:"sharpCanvasRef",ref:p,class:j(["ui-spoiler__sharp",{"ui-spoiler__layer--hidden":!$.value}]),"aria-hidden":"true"},null,2),t("canvas",{ref_key:"blurCanvasRef",ref:w,class:j(["ui-spoiler__blur",{"ui-spoiler__layer--hidden":!$.value||!P.value||M.value}]),"aria-hidden":"true"},null,2),t("canvas",{ref_key:"particleCanvasRef",ref:f,class:j(["ui-spoiler__particles",{"ui-spoiler__layer--hidden":!$.value||!P.value||M.value}]),"aria-hidden":"true"},null,2),$.value?(y(),_("button",{key:0,type:"button",class:"ui-spoiler__veil","aria-label":Z.value,disabled:r.disabled||!P.value,onClick:be},[r.showHint?(y(),_("span",Ro,s(Z.value),1)):E("",!0)],8,Fo)):E("",!0)],2))}},Le=Ce(Eo,[["__scopeId","data-v-5066c26d"]]),$o=["aria-label"],Mo=["aria-selected","tabindex","disabled","onClick","onKeydown"],Oo={key:0,class:"ui-tab-badge"},Ho={__name:"UiTabs",props:{modelValue:{type:[String,Number],default:""},options:{type:Array,default:()=>[]},variant:{type:String,default:"underline",validator:r=>["underline","pill"].includes(r)},ariaLabel:{type:String,default:""},disabled:{type:Boolean,default:!1}},emits:["update:modelValue","change"],setup(r,{emit:o}){const c=r,a=o,d=S([]),h=R(()=>(c.options||[]).map(p=>typeof p=="object"&&p!==null?p:{value:p,label:String(p)}));function x(p){c.disabled||p.disabled||p.value!==c.modelValue&&(a("update:modelValue",p.value),a("change",p.value))}function b(p,w){if(c.disabled)return;const f=h.value;if(!f.length)return;let g=0;if(p.key==="ArrowRight"||p.key==="ArrowDown")g=1;else if(p.key==="ArrowLeft"||p.key==="ArrowUp")g=-1;else if(p.key==="Home"){p.preventDefault();const U=f.findIndex(P=>!P.disabled);U>=0&&(x(f[U]),d.value[U]?.focus());return}else if(p.key==="End"){p.preventDefault();for(let U=f.length-1;U>=0;U-=1)if(!f[U].disabled){x(f[U]),d.value[U]?.focus();break}return}else return;p.preventDefault();for(let U=1;U<=f.length;U+=1){const P=(w+g*U+f.length)%f.length;if(!f[P].disabled){x(f[P]),d.value[P]?.focus();break}}}return(p,w)=>(y(),_("div",{class:j(["ui-tabs",`ui-tabs--${r.variant}`]),role:"tablist","aria-label":r.ariaLabel||void 0},[(y(!0),_(O,null,q(h.value,(f,g)=>(y(),_("button",{key:String(f.value),ref_for:!0,ref:U=>{U&&(d.value[g]=U)},type:"button",role:"tab",class:j(["ui-tab",{"ui-tab--active":f.value===r.modelValue,"ui-tab--disabled":r.disabled||f.disabled}]),"aria-selected":f.value===r.modelValue,tabindex:f.value===r.modelValue?0:-1,disabled:r.disabled||f.disabled,onClick:U=>x(f),onKeydown:U=>b(U,g)},[Ee(p.$slots,"tab",{option:f,active:f.value===r.modelValue},()=>[t("span",null,s(f.label),1),f.badge!==void 0?(y(),_("span",Oo,s(f.badge),1)):E("",!0)],!0)],42,Mo))),128))],10,$o))}},Xe=Ce(Ho,[["__scopeId","data-v-86371bb3"]]),No={class:"ui-showcase-demo-block"},qo={class:"ui-showcase-demo-head"},Ko={class:"ui-showcase-demo-title"},Wo={class:"ui-showcase-demo-actions"},Go={class:"ui-showcase-code-note"},jo={class:"ui-showcase-code-pre"},Qo={key:0,class:"ui-showcase-code-context"},Yo={class:"ui-showcase-code-pre"},Zo={__name:"UiShowcaseDemo",props:{title:{type:String,default:""},code:{type:String,required:!0},contextCode:{type:String,default:""},previewClass:{type:String,default:""}},setup(r){const{t:o}=Ve(),c=S(!1),a=`ui-demo-code-${wo()}`,{copyStatus:d,copyText:h}=go();async function x(b,p){await h([p,b].filter(Boolean).join(`

`))}return(b,p)=>{const w=io("ClientOnly");return y(),_("div",No,[t("div",qo,[t("h3",Ko,s(r.title||e(o)("uiShowcase.demo.previewTitle")),1),t("div",Wo,[i(e(C),{type:"text",size:"small","aria-expanded":c.value,"aria-controls":c.value?a:void 0,onClick:p[0]||(p[0]=f=>c.value=!c.value)},{default:l(()=>[v(s(c.value?e(o)("uiShowcase.demo.hideCode"):e(o)("uiShowcase.demo.showCode")),1)]),_:1},8,["aria-expanded","aria-controls"]),c.value?(y(),we(e(C),{key:0,type:"text",size:"small",onClick:p[1]||(p[1]=f=>x(r.code,r.contextCode))},{default:l(()=>[v(s(e(d)||e(o)("uiShowcase.demo.copyCode")),1)]),_:1})):E("",!0)])]),t("div",{class:j(["ui-showcase-demo-preview",r.previewClass])},[i(w,null,{placeholder:l(()=>[t("p",null,s(e(o)("uiShowcase.demo.clientPreview")),1)]),default:l(()=>[Ee(b.$slots,"default",{},void 0,!0)]),_:3})],2),c.value?(y(),_("div",{key:0,id:a,class:"ui-showcase-demo-code"},[t("p",Go,s(e(o)("uiShowcase.demo.sourceNote")),1),t("pre",jo,[t("code",null,s(r.code),1)]),r.contextCode?(y(),_("details",Qo,[t("summary",null,s(e(o)("uiShowcase.demo.contextTitle")),1),t("pre",Yo,[t("code",null,s(r.contextCode),1)])])):E("",!0)])):E("",!0)])}}},V=Ce(Zo,[["__scopeId","data-v-c993590e"]]),Xo={key:0,class:"ui-prop-docs"},Jo={class:"ui-prop-docs-heading"},et={key:0,class:"ui-prop-docs-subtitle"},ot={class:"ui-prop-docs-label"},tt=["aria-label"],it={class:"ui-prop-table"},st={scope:"col"},nt={scope:"col"},at={scope:"col"},lt={scope:"col"},ct={class:"ui-prop-docs-label"},dt=["aria-label"],ut={class:"ui-prop-table"},rt={scope:"col"},ht={scope:"col"},pt={scope:"col"},mt={class:"ui-prop-docs-label"},wt=["aria-label"],vt={class:"ui-prop-table"},ft={scope:"col"},bt={scope:"col"},St={scope:"col"},xt={__name:"UiShowcasePropTable",props:{sectionId:{type:String,required:!0}},setup(r){const o=r,{t:c,tm:a}=Ve(),d=R(()=>a(`uiShowcase.sections.${o.sectionId}`)||{}),h=R(()=>{const b=d.value;return Array.isArray(b.tables)&&b.tables.length?b.tables:b.props?.length||b.events?.length||b.slots?.length?[{title:b.componentTitle||"",props:b.props||[],events:b.events||[],slots:b.slots||[]}]:[]});function x(b){return b==null||b===""?"—":String(b)}return(b,p)=>h.value.length?(y(),_("details",Xo,[t("summary",Jo,s(e(c)("uiShowcase.propTable.apiTitle")),1),(y(!0),_(O,null,q(h.value,(w,f)=>(y(),_("div",{key:`${r.sectionId}-${f}`,class:"ui-prop-docs-group"},[w.title?(y(),_("h3",et,s(w.title),1)):E("",!0),w.props?.length?(y(),_(O,{key:1},[t("h4",ot,s(e(c)("uiShowcase.propTable.propsTitle")),1),t("div",{class:"ui-prop-table-wrap",tabindex:"0",role:"region","aria-label":`${r.sectionId} ${e(c)("uiShowcase.propTable.apiTitle")}`},[t("table",it,[t("thead",null,[t("tr",null,[t("th",st,s(e(c)("uiShowcase.propTable.colName")),1),t("th",nt,s(e(c)("uiShowcase.propTable.colType")),1),t("th",at,s(e(c)("uiShowcase.propTable.colDefault")),1),t("th",lt,s(e(c)("uiShowcase.propTable.colDesc")),1)])]),t("tbody",null,[(y(!0),_(O,null,q(w.props,g=>(y(),_("tr",{key:g.name},[t("td",null,[t("code",null,s(g.name),1)]),t("td",null,[t("code",null,s(g.type),1)]),t("td",null,[t("code",null,s(x(g.default)),1)]),t("td",null,s(g.desc),1)]))),128))])])],8,tt)],64)):E("",!0),w.events?.length?(y(),_(O,{key:2},[t("h4",ct,s(e(c)("uiShowcase.propTable.eventsTitle")),1),t("div",{class:"ui-prop-table-wrap",tabindex:"0",role:"region","aria-label":`${r.sectionId} ${e(c)("uiShowcase.propTable.apiTitle")}`},[t("table",ut,[t("thead",null,[t("tr",null,[t("th",rt,s(e(c)("uiShowcase.propTable.colName")),1),t("th",ht,s(e(c)("uiShowcase.propTable.colPayload")),1),t("th",pt,s(e(c)("uiShowcase.propTable.colDesc")),1)])]),t("tbody",null,[(y(!0),_(O,null,q(w.events,g=>(y(),_("tr",{key:g.name},[t("td",null,[t("code",null,s(g.name),1)]),t("td",null,[t("code",null,s(x(g.payload)),1)]),t("td",null,s(g.desc),1)]))),128))])])],8,dt)],64)):E("",!0),w.slots?.length?(y(),_(O,{key:3},[t("h4",mt,s(e(c)("uiShowcase.propTable.slotsTitle")),1),t("div",{class:"ui-prop-table-wrap",tabindex:"0",role:"region","aria-label":`${r.sectionId} ${e(c)("uiShowcase.propTable.apiTitle")}`},[t("table",vt,[t("thead",null,[t("tr",null,[t("th",ft,s(e(c)("uiShowcase.propTable.colName")),1),t("th",bt,s(e(c)("uiShowcase.propTable.colScope")),1),t("th",St,s(e(c)("uiShowcase.propTable.colDesc")),1)])]),t("tbody",null,[(y(!0),_(O,null,q(w.slots,g=>(y(),_("tr",{key:g.name},[t("td",null,[t("code",null,s(g.name),1)]),t("td",null,[t("code",null,s(x(g.scope)),1)]),t("td",null,s(g.desc),1)]))),128))])])],8,wt)],64)):E("",!0)]))),128))])):E("",!0)}},I=Ce(xt,[["__scopeId","data-v-a9b1ed09"]]),$e=`<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import BackToTop from '../components/BackToTop.vue';
import HighlightText from '../components/HighlightText.vue';
import ToolCopyActions from '../components/ToolCopyActions.vue';
import ClaimList from '../components/ClaimList.vue';
import KvResultPanel from '../components/KvResultPanel.vue';
import UiShowcaseDemo from './UiShowcaseDemo.vue';
import UiShowcasePropTable from './UiShowcasePropTable.vue';
import { publicAsset, uiShowcaseDemoCodes, uiShowcaseDemoContextCode, uiShowcaseDemoVideoUrl } from './uiShowcaseDemoCodes.js';
import {
  NumberInput,
  UiActions,
  UiBadge,
  UiWorkspace,
  UiButton,
  UiCheckbox,
  UiCheckboxGroup,
  UiColorInput,
  UiConfigOutput,
  UiEmpty,
  UiField,
  UiKbd,
  UiModal,
  UiNotice,
  UiRangeInput,
  UiSelect,
  UiSegmentedControl,
  UiSpoiler,
  UiTabs,
  UiTextInput,
  UiTextarea,
  UploadZone,
} from '../components/ui';
import { showToast } from '../composables/useToast.js';

const { t } = useI18n();

/** 展示区块 id，与 i18n sections 键一致。 */
const sectionIds = [
  'button',
  'field',
  'actions',
  'textInput',
  'textarea',
  'numberInput',
  'select',
  'segmented',
  'checkbox',
  'color',
  'range',
  'upload',
  'spoiler',
  'notice',
  'badge',
  'kbd',
  'tabs',
  'modal',
  'empty',
  'toast',
  'configOutput',
  'kvResultPanel',
  'claimList',
  'copyActions',
  'backToTop',
  'highlight',
];

const searchQuery = ref('');
const previewSize = ref('normal');
const isDemoDisabled = ref(false);
const controlSizes = ['small', 'normal', 'large'];
const controlSizeOptions = controlSizes.map((size) => ({ label: size, value: size }));
const visibleSectionIds = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase();
  return sectionIds.filter((id) =>
    [id, t(\`uiShowcase.sections.\${id}.title\`), t(\`uiShowcase.sections.\${id}.desc\`)]
      .join(' ')
      .toLocaleLowerCase()
      .includes(query),
  );
});

function matchesSection(id) {
  return visibleSectionIds.value.includes(id);
}

/** 目录高亮跟随当前阅读区块；偏移量需覆盖顶栏高度。 */
const SCROLL_SPY_OFFSET = 120;
const activeSectionId = ref(sectionIds[0]);
let scrollFrame = 0;

function sectionElementId(id) {
  return \`ui-\${id}\`;
}

function syncActiveFromHash() {
  const hash = window.location.hash.slice(1);
  if (!hash.startsWith('ui-')) return;
  const key = hash.slice(3);
  if (visibleSectionIds.value.includes(key)) activeSectionId.value = key;
}

function updateActiveSection() {
  let current = visibleSectionIds.value[0];
  for (const id of visibleSectionIds.value) {
    const element = document.getElementById(sectionElementId(id));
    if (!element) continue;
    if (element.getBoundingClientRect().top <= SCROLL_SPY_OFFSET) current = id;
  }
  activeSectionId.value = current;
}

watch(visibleSectionIds, () => {
  activeSectionId.value = visibleSectionIds.value[0];
});

function onScroll() {
  cancelAnimationFrame(scrollFrame);
  scrollFrame = requestAnimationFrame(updateActiveSection);
}

onMounted(() => {
  syncActiveFromHash();
  updateActiveSection();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', syncActiveFromHash);
});

onUnmounted(() => {
  cancelAnimationFrame(scrollFrame);
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('hashchange', syncActiveFromHash);
});

const isButtonLoading = ref(false);
const isUploadValidating = ref(false);
const requiredText = ref('');
const requiredError = computed(() => requiredText.value.trim() ? '' : t('uiShowcase.preview.requiredError'));
const decimalNumber = ref(0.3);
const textInput = ref('Hello');
const textareaValue = ref('');
const numberValue = ref(6);
const fieldText = ref('');
const focusCount = ref(0);
const optionalNumber = ref('');
const emptySelectValue = ref('');
const selectValue = ref('a');
const segmentValue = ref('preview');
const checkboxMd = ref(true);
const checkboxSm = ref(false);
const checkboxGroupMd = ref(["'self'"]);
const checkboxGroupSm = ref(["'none'"]);
const colorValue = ref('#2563eb');
const rangeValue = ref(40);
const uploadHint = ref('');

/** UiActions 演示：数量与生成结果联动。 */
const actionsQty = ref(3);
const actionsQtySnapshot = ref(null);

const actionsResultLines = computed(() => {
  if (actionsQtySnapshot.value == null) return '';
  const count = Math.max(1, Number(actionsQtySnapshot.value) || 1);
  return Array.from({ length: count }, (_, index) => \`demo-row-\${index + 1}\`).join('\\n');
});

const actionsNeedsRegenerate = computed(
  () => actionsQtySnapshot.value != null && actionsQty.value !== actionsQtySnapshot.value,
);

function generateActionsDemo() {
  actionsQtySnapshot.value = actionsQty.value;
}

function resetActionsDemo() {
  actionsQty.value = 3;
  actionsQtySnapshot.value = null;
}

const selectOptions = computed(() => [
  { label: t('uiShowcase.demos.selectA'), value: 'a' },
  { label: t('uiShowcase.demos.selectB'), value: 'b' },
  { label: t('uiShowcase.demos.selectC'), value: 'c', disabled: true },
]);

const segmentOptions = computed(() => [
  { label: t('uiShowcase.demos.segmentLeft'), value: 'preview' },
  { label: t('uiShowcase.demos.segmentRight'), value: 'source' },
]);

const activeTabDemo = ref('overview');
const tabDemoOptions = computed(() => [
  { value: 'overview', label: t('uiShowcase.demos.tabOverview'), badge: 3 },
  { value: 'details', label: t('uiShowcase.demos.tabDetails') },
  { value: 'disabled', label: t('uiShowcase.preview.fixedDisabled'), disabled: true },
]);
const isModalOpen = ref(false);

const checkboxGroupOptions = computed(() => [
  { label: t('uiShowcase.demos.checkboxA'), value: "'self'" },
  { label: t('uiShowcase.demos.checkboxB'), value: "'none'", exclusive: true },
  { label: t('uiShowcase.demos.checkboxC'), value: '*' },
  { label: t('uiShowcase.preview.fixedDisabled'), value: 'disabled-demo', disabled: true },
]);

const highlightTokens = computed(() => [t('uiShowcase.demos.highlightToken').toLocaleLowerCase()]);

/** 遮挡媒体演示：图片用本地静态资源，视频用 MDN 公共 MP4。 */
const spoilerExternalRef = ref(null);
const spoilerExternalVisible = ref(false);
const spoilerDemoSrcOnce = publicAsset('ui-showcase/spoiler-demo-1.jpg');
const spoilerDemoSrcVideo = uiShowcaseDemoVideoUrl;
const spoilerDemoSrcToggle = publicAsset('ui-showcase/spoiler-demo-2.jpg');

const copyExtras = computed(() => [
  { label: t('uiShowcase.demos.copyExtra'), text: '{"ok":true}' },
]);

/** 配置输出示例（含花括号，不宜放入 i18n 以免编译报错）。 */
const configDemoContent = 'server {\\n  listen 80;\\n  root /var/www;\\n}';

/** ClaimList 演示数据。 */
const claimDemoItems = [
  { label: 'Browser', value: 'Chrome 120' },
  { label: 'Engine', value: 'Blink 120' },
  { label: 'Platform', value: 'macOS' },
];

function onUploadSelect(files) {
  const names = files.map((file) => file.name).join(', ');
  uploadHint.value = t('uiShowcase.uploadSelected', { count: files.length, names });
}

function revealFieldDemo() {
  searchQuery.value = '';
  nextTick(() => document.getElementById('ui-field')?.scrollIntoView({ block: 'start' }));
}

function resetPreview() {
  isUploadValidating.value = false;
  previewSize.value = 'normal';
  isDemoDisabled.value = false;
  isButtonLoading.value = false;
  requiredText.value = '';
  decimalNumber.value = 0.3;
  textInput.value = 'Hello';
  textareaValue.value = '';
  numberValue.value = 6;
  fieldText.value = '';
  focusCount.value = 0;
  optionalNumber.value = '';
  selectValue.value = 'a';
  emptySelectValue.value = '';
  segmentValue.value = 'preview';
  checkboxMd.value = true;
  checkboxSm.value = false;
  checkboxGroupMd.value = ["'self'"];
  checkboxGroupSm.value = ["'none'"];
  colorValue.value = '#2563eb';
  rangeValue.value = 40;
  uploadHint.value = '';
  resetActionsDemo();
}

const demoCodes = uiShowcaseDemoCodes;
<\/script>

<template>
  <article class="ui-showcase" aria-labelledby="ui-showcase-title">
    <header class="ui-showcase-hero">
      <RouterLink to="/" class="legal-back">{{ t('uiShowcase.backHome') }}</RouterLink>
      <div class="eyebrow">{{ t('uiShowcase.eyebrow') }}</div>
      <h1 id="ui-showcase-title">{{ t('uiShowcase.pageTitle') }}</h1>
      <p class="legal-lead">{{ t('uiShowcase.lead') }}</p>
    </header>

    <details class="ui-showcase-foundations">
      <summary>{{ t('uiShowcase.foundations.title') }}</summary>
      <dl>
        <div v-for="rule in ['sizes', 'spacing', 'radius', 'color']" :key="rule">
          <dt>{{ t(\`uiShowcase.foundations.\${rule}Label\`) }}</dt>
          <dd>{{ t(\`uiShowcase.foundations.\${rule}\`) }}</dd>
        </div>
      </dl>
    </details>

    <div class="ui-showcase-controls panel">
      <UiField :label="t('uiShowcase.preview.search')" for="ui-component-search" compact>
        <UiTextInput
          id="ui-component-search"
          v-model="searchQuery"
          type="search"
          :placeholder="t('uiShowcase.preview.searchPlaceholder')"
        />
      </UiField>
      <UiField :label="t('uiShowcase.preview.size')" compact>
        <UiSelect v-model="previewSize" :options="controlSizeOptions" />
      </UiField>
      <UiCheckbox v-model="isDemoDisabled">{{ t('uiShowcase.preview.disabled') }}</UiCheckbox>
      <UiButton size="small" @click="resetPreview">{{ t('uiShowcase.preview.reset') }}</UiButton>
      <UiButton v-if="searchQuery" size="small" type="text" @click="searchQuery = ''">{{
        t('uiShowcase.preview.clearSearch')
      }}</UiButton>
      <p class="ui-showcase-control-hint">{{ t('uiShowcase.preview.hint') }}</p>
      <p class="ui-showcase-count" role="status">
        {{
          t('uiShowcase.preview.count', {
            count: visibleSectionIds.length,
            total: sectionIds.length,
          })
        }}
      </p>
    </div>

    <div class="ui-showcase-layout">
      <nav class="ui-showcase-toc" :aria-label="t('uiShowcase.tocLabel')">
        <a
          v-for="id in visibleSectionIds"
          :key="id"
          :href="\`#ui-\${id}\`"
          :class="{ 'is-active': activeSectionId === id }"
          :aria-current="activeSectionId === id ? 'location' : undefined"
        >
          {{ t(\`uiShowcase.sections.\${id}.title\`) }}
        </a>
      </nav>

      <div class="ui-showcase-sections">
        <UiNotice v-if="!visibleSectionIds.length">{{ t('uiShowcase.preview.empty') }}</UiNotice>
        <section v-show="matchesSection('button')" id="ui-button" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.button.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.button.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.button">
            <div class="ui-showcase-stack">
              <div
                v-for="size in controlSizes"
                :key="size"
                class="ui-showcase-button-row"
                :data-size="size"
              >
                <span class="ui-showcase-size-label">{{ size }}</span>
                <UiButton :size="size" :disabled="isDemoDisabled">Default</UiButton>
                <UiButton :size="size" type="primary" :disabled="isDemoDisabled">Primary</UiButton>
                <UiButton :size="size" type="subtle" :disabled="isDemoDisabled">Subtle</UiButton>
                <UiButton :size="size" type="danger" :disabled="isDemoDisabled">Danger</UiButton>
                <UiButton :size="size" type="text" :disabled="isDemoDisabled">Text</UiButton>
                <UiButton :size="size" disabled>Disabled</UiButton>
              </div>
              <div class="ui-showcase-button-row">
                <UiCheckbox v-model="isButtonLoading">{{ t('uiShowcase.preview.toggleLoading') }}</UiCheckbox>
                <UiButton type="primary" :size="previewSize" :loading="isButtonLoading" :disabled="isDemoDisabled">{{ t('uiShowcase.preview.loadingButton') }}</UiButton>
                <UiButton href="#ui-field" :size="previewSize" :loading="isButtonLoading" :disabled="isDemoDisabled" @click="revealFieldDemo">{{ t('uiShowcase.preview.loadingLink') }}</UiButton>
              </div>
              <UiButton :size="previewSize" block type="primary" :disabled="isDemoDisabled">{{
                t('uiShowcase.preview.blockButton')
              }}</UiButton>
              <div class="ui-showcase-button-row">
                <UiButton :size="previewSize" href="#ui-field" :disabled="isDemoDisabled" @click="revealFieldDemo">{{
                  t('uiShowcase.preview.linkButton')
                }}</UiButton>
                <UiButton :size="previewSize" href="#ui-field" disabled>{{
                  t('uiShowcase.preview.disabledLink')
                }}</UiButton>
              </div>
            </div>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="button" />
        </section>

        <section v-show="matchesSection('field')" id="ui-field" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.field.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.field.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.field">
            <UiField
              :label="t('uiShowcase.preview.linkedLabel')"
              for="ui-linked-input"
              :description="t('uiShowcase.preview.linkedDescription')"
            >
              <UiTextInput
                id="ui-linked-input"
                v-model="fieldText"
                :size="previewSize"
                :disabled="isDemoDisabled"
                @focus="focusCount++"
              />
            </UiField>
            <UiField
              :label="t('uiShowcase.preview.forwardLabel')"
              :description="t('uiShowcase.preview.forwardDescription')"
            >
              <NumberInput
                v-model="numberValue"
                :min="1"
                :max="10"
                :size="previewSize"
                :disabled="isDemoDisabled"
                :title="t('uiShowcase.preview.forwardTitle')"
                @focus="focusCount++"
              />
            </UiField>
            <UiField :label="t('uiShowcase.preview.requiredLabel')" required :error="requiredError" for="ui-required-input">
              <UiTextInput id="ui-required-input" v-model="requiredText" :size="previewSize" :disabled="isDemoDisabled" />
            </UiField>
            <p class="ui-showcase-value" role="status">
              {{ t('uiShowcase.preview.focusCount', { count: focusCount }) }}
            </p>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="field" />
        </section>

        <section
          v-show="matchesSection('actions')"
          id="ui-actions"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.actions.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.actions.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.actions" preview-class="ui-showcase-actions">
            <UiActions>
              <UiField :label="t('uiShowcase.demos.fieldLabel')" compact>
                <NumberInput v-model="actionsQty" :min="1" :max="10" />
              </UiField>
              <UiButton type="primary" @click="generateActionsDemo">
                {{ t('actions.generate') }}
              </UiButton>
              <UiButton type="text" @click="resetActionsDemo">{{ t('actions.reset') }}</UiButton>
            </UiActions>
            <UiNotice v-if="actionsNeedsRegenerate">{{
              t('uiShowcase.demos.actionsStale')
            }}</UiNotice>
            <UiConfigOutput
              v-if="actionsResultLines"
              :summary="t('uiShowcase.demos.actionsSummary', { n: actionsQtySnapshot })"
              :content="actionsResultLines"
            />
            <UiWorkspace :panes="[{ id: 'input', label: t('uiShowcase.demos.workspaceInput') }, { id: 'result', label: t('uiShowcase.demos.workspaceResult') }]">
              <template #input><UiField :label="t('uiShowcase.demos.workspaceInput')"><UiTextarea v-model="textareaValue" compact /></UiField></template>
              <template #result><UiField :label="t('uiShowcase.demos.workspaceResult')"><UiTextarea :model-value="textareaValue" readonly output compact /></UiField><ToolCopyActions :text="textareaValue" /></template>
            </UiWorkspace>
          </UiShowcaseDemo>
          <p class="ui-showcase-desc">{{ t('uiShowcase.demos.workspaceApi') }}</p>
          <UiShowcasePropTable section-id="actions" />
        </section>

        <section
          v-show="matchesSection('textInput')"
          id="ui-textInput"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.textInput.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.textInput.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.textInput">
            <UiField :label="t('uiShowcase.sections.textInput.title')">
              <UiTextInput
                v-model="textInput"
                clearable
                :size="previewSize"
                :disabled="isDemoDisabled"
                :placeholder="t('uiShowcase.demos.textPlaceholder')"
              />
            </UiField>
            <div class="ui-showcase-state-grid">
              <UiField :label="t('uiShowcase.preview.readonly')"
                ><UiTextInput model-value="Readonly" readonly :size="previewSize"
              /></UiField>
              <UiField :label="t('uiShowcase.preview.fixedDisabled')"
                ><UiTextInput model-value="Disabled" disabled :size="previewSize"
              /></UiField>
              <UiField
                :label="t('uiShowcase.preview.invalid')"
                :description="t('uiShowcase.preview.invalidDescription')"
                ><UiTextInput
                  model-value="invalid input"
                  aria-invalid="true"
                  :size="previewSize"
                  :disabled="isDemoDisabled"
              /></UiField>
            </div>
            <p class="ui-showcase-value">
              {{ t('uiShowcase.preview.currentValue') }}: {{ textInput }}
            </p>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="textInput" />
        </section>

        <section
          v-show="matchesSection('textarea')"
          id="ui-textarea"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.textarea.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.textarea.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.textarea" preview-class="ui-showcase-stack">
            <UiField :label="t('uiShowcase.sections.textarea.title')">
              <UiTextarea
                v-model="textareaValue"
                :disabled="isDemoDisabled"
                :placeholder="t('uiShowcase.demos.textareaPlaceholder')"
                :rows="3"
              />
            </UiField>
            <UiField label="output">
              <UiTextarea
                :model-value="t('uiShowcase.demos.textareaOutput')"
                output
                readonly
                :rows="2"
              />
            </UiField>
            <p class="ui-showcase-value" role="status">{{ t('uiShowcase.preview.currentValue') }}: {{ textareaValue }}</p>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="textarea" />
        </section>

        <section
          v-show="matchesSection('numberInput')"
          id="ui-numberInput"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.numberInput.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.numberInput.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.numberInput">
            <UiField :label="t('uiShowcase.demos.fieldLabel')">
              <NumberInput
                v-model="numberValue"
                :min="1"
                :max="10"
                :size="previewSize"
                :disabled="isDemoDisabled"
              />
            </UiField>
            <UiField
              :label="t('uiShowcase.preview.optionalNumber')"
              :description="t('uiShowcase.preview.optionalDescription')"
            >
              <NumberInput
                v-model="optionalNumber"
                allow-empty
                :min="0"
                :max="100"
                :size="previewSize"
                :disabled="isDemoDisabled"
              />
            </UiField>
            <UiField :label="t('uiShowcase.preview.readonly')"><NumberInput :model-value="6" readonly :size="previewSize" /></UiField>
            <UiField :label="t('uiShowcase.preview.decimalLabel')" :description="t('uiShowcase.preview.decimalDescription')">
              <NumberInput v-model="decimalNumber" :step="0.1" :min="0" :max="1" :size="previewSize" :disabled="isDemoDisabled" />
            </UiField>
            <p class="ui-showcase-value">
              {{ t('uiShowcase.preview.currentValue') }}:
              {{ optionalNumber === '' ? t('uiShowcase.preview.emptyValue') : optionalNumber }}
            </p>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="numberInput" />
        </section>

        <section v-show="matchesSection('select')" id="ui-select" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.select.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.select.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.select">
            <UiField :label="t('uiShowcase.sections.select.title')">
              <UiSelect
                v-model="selectValue"
                :size="previewSize"
                :disabled="isDemoDisabled"
                :options="selectOptions"
                :placeholder="t('uiShowcase.demos.selectPlaceholder')"
              />
            </UiField>
            <UiField
              :label="t('uiShowcase.preview.emptySelect')"
              :description="t('uiShowcase.preview.selectDescription')"
            >
              <UiSelect
                v-model="emptySelectValue"
                :size="previewSize"
                :disabled="isDemoDisabled"
                :options="selectOptions"
                :placeholder="t('uiShowcase.demos.selectPlaceholder')"
              />
            </UiField>
            <p class="ui-showcase-value">
              {{ t('uiShowcase.preview.currentValue') }}:
              {{ emptySelectValue || t('uiShowcase.preview.emptyValue') }}
            </p>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="select" />
        </section>

        <section
          v-show="matchesSection('segmented')"
          id="ui-segmented"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.segmented.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.segmented.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.segmented" preview-class="ui-showcase-segment-sizes">
            <UiField v-for="size in ['small', 'normal', 'large']" :key="size" :compact="size === 'small'" :label="t(\`uiShowcase.demos.segmentSize\${size[0].toUpperCase()}\${size.slice(1)}\`)">
              <UiActions>
                <UiSegmentedControl
                  v-model="segmentValue"
                  :disabled="isDemoDisabled"
                  :size="size === 'small' ? '' : size"
                  :options="segmentOptions"
                  :aria-label="t('uiShowcase.sections.segmented.title')"
                />
                <UiButton :size="size" :disabled="isDemoDisabled">{{ t('uiShowcase.preview.sizeCompareButton') }}</UiButton>
              </UiActions>
            </UiField>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="segmented" />
        </section>

        <section
          v-show="matchesSection('checkbox')"
          id="ui-checkbox"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.checkbox.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.checkbox.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.checkbox" preview-class="ui-showcase-checkbox-sizes">
            <UiField :label="t('uiShowcase.demos.checkboxSizeNormal')">
              <UiCheckbox v-model="checkboxMd" :disabled="isDemoDisabled">{{
                t('uiShowcase.demos.checkboxSingle')
              }}</UiCheckbox>
            </UiField>
            <UiField :label="t('uiShowcase.demos.checkboxSizeSmall')" compact>
              <UiCheckbox v-model="checkboxSm" :disabled="isDemoDisabled" size="small">{{
                t('uiShowcase.demos.checkboxSingleAlt')
              }}</UiCheckbox>
            </UiField>
            <UiField :label="t('uiShowcase.demos.checkboxGroupNormal')">
              <UiCheckboxGroup
                v-model="checkboxGroupMd"
                :disabled="isDemoDisabled"
                :options="checkboxGroupOptions"
                :aria-label="t('uiShowcase.demos.checkboxGroupNormal')"
              />
            </UiField>
            <UiField :label="t('uiShowcase.demos.checkboxGroupSmall')" compact>
              <UiCheckboxGroup
                v-model="checkboxGroupSm"
                :disabled="isDemoDisabled"
                size="small"
                :options="checkboxGroupOptions"
                :aria-label="t('uiShowcase.demos.checkboxGroupSmall')"
              />
            </UiField>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="checkbox" />
        </section>

        <section v-show="matchesSection('color')" id="ui-color" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.color.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.color.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.color">
            <UiField :label="t('uiShowcase.sections.color.title')">
              <UiColorInput v-model="colorValue" :size="previewSize" :disabled="isDemoDisabled" />
            </UiField>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="color" />
        </section>

        <section v-show="matchesSection('range')" id="ui-range" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.range.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.range.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.range">
            <UiField :label="\`\${rangeValue}%\`">
              <UiRangeInput v-model="rangeValue" :disabled="isDemoDisabled" :min="0" :max="100" />
            </UiField>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="range" />
        </section>

        <section v-show="matchesSection('upload')" id="ui-upload" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.upload.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.upload.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.upload" preview-class="ui-showcase-stack">
            <UploadZone
              variant="zone"
              :title="t('uiShowcase.demos.uploadTitle')"
              :subtitle="t('uiShowcase.demos.uploadSubtitle')"
              @select="onUploadSelect"
            />
            <UploadZone
              variant="compact"
              :title="t('uiShowcase.demos.uploadCompactTitle')"
              :subtitle="t('uiShowcase.demos.uploadSubtitle')"
              @select="onUploadSelect"
            />
            <UploadZone
              variant="inline"
              :title="t('uiShowcase.demos.uploadInlineTitle')"
              @select="onUploadSelect"
            />
            <UploadZone
              variant="button"
              :title="t('uiShowcase.demos.uploadButtonTitle')"
              @select="onUploadSelect"
            />
            <UiCheckbox v-model="isUploadValidating">{{ t('uiShowcase.preview.uploadValidating') }}</UiCheckbox>
            <UploadZone multiple :busy="isUploadValidating" :max-size="1024 * 1024" :max-files="2" :title="t('uiShowcase.preview.limitedUpload')" :subtitle="t('uiShowcase.preview.limitedUploadDescription')" :disabled="isDemoDisabled" @select="onUploadSelect" />
            <UiNotice v-if="uploadHint">{{ uploadHint }}</UiNotice>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="upload" />
        </section>

        <section
          v-show="matchesSection('spoiler')"
          id="ui-spoiler"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.spoiler.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.spoiler.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.spoiler" preview-class="ui-showcase-spoiler-grid">
            <UiField :label="t('uiShowcase.demos.spoilerOnce')">
              <UiSpoiler>
                <img :src="spoilerDemoSrcOnce" :alt="t('uiShowcase.demos.spoilerAltOnce')" />
              </UiSpoiler>
            </UiField>
            <UiField :label="t('uiShowcase.demos.spoilerVideo')">
              <UiSpoiler>
                <video
                  :src="spoilerDemoSrcVideo"
                  crossorigin="anonymous"
                  autoplay
                  loop
                  muted
                  playsinline
                  controls
                  :aria-label="t('uiShowcase.demos.spoilerAltVideo')"
                />
              </UiSpoiler>
            </UiField>
            <UiField :label="t('uiShowcase.demos.spoilerExternal')">
              <UiSpoiler ref="spoilerExternalRef" v-model:visible="spoilerExternalVisible">
                <img :src="spoilerDemoSrcToggle" :alt="t('uiShowcase.demos.spoilerAltToggle')" />
              </UiSpoiler>
              <UiActions>
                <UiButton @click="spoilerExternalRef?.hide()">
                  {{ t('uiShowcase.demos.spoilerHide') }}
                </UiButton>
                <UiButton type="primary" @click="spoilerExternalRef?.show()">
                  {{ t('uiShowcase.demos.spoilerShow') }}
                </UiButton>
              </UiActions>
            </UiField>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="spoiler" />
        </section>

        <section v-show="matchesSection('notice')" id="ui-notice" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.notice.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.notice.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.notice" preview-class="ui-showcase-stack">
            <UiNotice>{{ t('uiShowcase.demos.noticeInfo') }}</UiNotice>
            <UiNotice type="success">{{ t('uiShowcase.demos.noticeSuccess') }}</UiNotice>
            <UiNotice type="warning">{{ t('uiShowcase.demos.noticeWarning') }}</UiNotice>
            <UiNotice type="error" closable>{{ t('uiShowcase.demos.noticeError') }}</UiNotice>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="notice" />
        </section>

        <section v-show="matchesSection('badge')" id="ui-badge" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.badge.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.badge.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.badge">
            <div class="ui-showcase-button-row">
              <UiBadge>Neutral</UiBadge>
              <UiBadge tone="accent" dot>Accent</UiBadge>
              <UiBadge tone="success" dot>Success</UiBadge>
              <UiBadge tone="warning" dot>Warning</UiBadge>
              <UiBadge tone="danger" dot>Danger</UiBadge>
              <UiBadge tone="accent" size="small">Small</UiBadge>
            </div>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="badge" />
        </section>

        <section v-show="matchesSection('kbd')" id="ui-kbd" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.kbd.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.kbd.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.kbd">
            <div class="ui-showcase-button-row">
              <UiKbd>⌘K</UiKbd>
              <UiKbd>/</UiKbd>
              <UiKbd>Esc</UiKbd>
              <UiKbd size="small">↑↓</UiKbd>
              <UiKbd size="small">↵</UiKbd>
            </div>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="kbd" />
        </section>

        <section v-show="matchesSection('tabs')" id="ui-tabs" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.tabs.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.tabs.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.tabs" preview-class="ui-showcase-stack">
            <UiTabs
              v-model="activeTabDemo"
              :options="tabDemoOptions"
              :aria-label="t('uiShowcase.sections.tabs.title')"
            />
            <UiTabs
              v-model="activeTabDemo"
              variant="pill"
              :options="tabDemoOptions"
              :aria-label="t('uiShowcase.sections.tabs.title')"
            />
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="tabs" />
        </section>

        <section v-show="matchesSection('modal')" id="ui-modal" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.modal.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.modal.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.modal">
            <div class="ui-showcase-button-row">
              <UiButton type="primary" size="small" @click="isModalOpen = true">
                {{ t('uiShowcase.demos.modalTrigger') }}
              </UiButton>
            </div>
            <UiModal
              v-model:open="isModalOpen"
              :title="t('uiShowcase.demos.modalTitle')"
              :description="t('uiShowcase.demos.modalDesc')"
            >
              <p>{{ t('uiShowcase.demos.modalBody') }}</p>
              <template #footer>
                <UiButton size="small" @click="isModalOpen = false">{{ t('actions.cancel') }}</UiButton>
                <UiButton size="small" type="primary" @click="isModalOpen = false">{{ t('actions.close') }}</UiButton>
              </template>
            </UiModal>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="modal" />
        </section>

        <section v-show="matchesSection('empty')" id="ui-empty" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.empty.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.empty.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.empty">
            <UiEmpty
              compact
              :title="t('uiShowcase.demos.emptyTitle')"
              :description="t('uiShowcase.demos.emptyDesc')"
            >
              <template #actions>
                <UiButton size="small" type="primary" @click="resetPreview">{{
                  t('actions.reset')
                }}</UiButton>
              </template>
            </UiEmpty>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="empty" />
        </section>

        <section v-show="matchesSection('toast')" id="ui-toast" class="ui-showcase-section panel">
          <h2>{{ t('uiShowcase.sections.toast.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.toast.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.toast">
            <div class="ui-showcase-button-row">
              <UiButton size="small" @click="showToast(t('uiShowcase.demos.noticeInfo'), { type: 'info' })">
                Info
              </UiButton>
              <UiButton size="small" type="primary" @click="showToast(t('uiShowcase.demos.noticeSuccess'), { type: 'success' })">
                Success
              </UiButton>
              <UiButton size="small" type="subtle" @click="showToast(t('uiShowcase.demos.noticeWarning'), { type: 'warning' })">
                Warning
              </UiButton>
              <UiButton size="small" type="danger" @click="showToast(t('uiShowcase.demos.noticeError'), { type: 'error' })">
                Error
              </UiButton>
            </div>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="toast" />
        </section>

        <section
          v-show="matchesSection('configOutput')"
          id="ui-configOutput"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.configOutput.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.configOutput.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.configOutput">
            <UiConfigOutput
              :summary="t('uiShowcase.demos.configSummary')"
              :content="configDemoContent"
            />
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="configOutput" />
        </section>

        <section
          v-show="matchesSection('kvResultPanel')"
          id="ui-kvResultPanel"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.kvResultPanel.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.kvResultPanel.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.kvResultPanel">
            <KvResultPanel :title="t('uiShowcase.demos.kvPanelTitle')">
              <pre class="config-output">{{ t('uiShowcase.demos.kvPanelPre') }}</pre>
            </KvResultPanel>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="kvResultPanel" />
        </section>

        <section
          v-show="matchesSection('claimList')"
          id="ui-claimList"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.claimList.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.claimList.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.claimList">
            <KvResultPanel>
              <ClaimList :items="claimDemoItems" />
            </KvResultPanel>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="claimList" />
        </section>

        <section
          v-show="matchesSection('copyActions')"
          id="ui-copyActions"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.copyActions.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.copyActions.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.copyActions">
            <ToolCopyActions
              text="demo-copy-text"
              :label="t('uiShowcase.demos.copyMain')"
              :extras="copyExtras"
            />
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="copyActions" />
        </section>

        <section
          v-show="matchesSection('backToTop')"
          id="ui-backToTop"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.backToTop.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.backToTop.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.backToTop">
            <div class="ui-showcase-back-to-top-demo" data-back-to-top-host>
              <div class="ui-showcase-back-to-top-scroll" data-back-to-top-scroll>
                <p v-for="index in 10" :key="index">
                  {{ t('uiShowcase.demos.backToTopParagraph') }}
                </p>
              </div>
              <BackToTop variant="embedded" :threshold="80" />
            </div>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="backToTop" />
        </section>

        <section
          v-show="matchesSection('highlight')"
          id="ui-highlight"
          class="ui-showcase-section panel"
        >
          <h2>{{ t('uiShowcase.sections.highlight.title') }}</h2>
          <p class="ui-showcase-desc">{{ t('uiShowcase.sections.highlight.desc') }}</p>
          <UiShowcaseDemo :context-code="uiShowcaseDemoContextCode" :code="demoCodes.highlight">
            <p class="ui-showcase-highlight-demo">
              <HighlightText
                :text="t('uiShowcase.demos.highlightSample')"
                :tokens="highlightTokens"
              />
            </p>
          </UiShowcaseDemo>
          <UiShowcasePropTable section-id="highlight" />
        </section>
      </div>
    </div>
  </article>
</template>

<style scoped>
.ui-showcase {
  padding: 24px 0 56px;
}

.ui-showcase-hero {
  max-width: 920px;
  margin-bottom: 24px;
}

/* 组件参考页优先展示实际控件，缩短重复的介绍与导航区域。 */
.ui-showcase-hero .legal-back {
  margin: 0 0 16px;
}
.ui-showcase-hero .eyebrow {
  margin-bottom: 8px;
}
.ui-showcase-hero .legal-lead {
  font-size: 14px;
  line-height: 1.7;
}

.ui-showcase-hero h1 {
  margin: 0 0 10px;
  font-size: clamp(26px, 3vw, 32px);
  font-family: inherit;
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: -1px;
}

.ui-showcase-foundations {
  margin-bottom: 16px;
  padding: 0;
}
.ui-showcase-foundations > summary {
  padding: 10px 0;
  color: var(--muted);
  font-size: 13px;
}
.ui-showcase-foundations dl {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  padding: 12px 0 16px;
}
.ui-showcase-foundations dt {
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 600;
}
.ui-showcase-foundations dd {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.6;
}
@media (max-width: 760px) {
  .ui-showcase-foundations dl {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.ui-showcase-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px 20px;
  margin-bottom: 24px;
}
.ui-showcase-controls .field {
  margin-bottom: 0;
}
.ui-showcase-controls .field:first-child {
  flex: 1 1 260px;
}
.ui-showcase-controls .checkbox-field {
  align-self: flex-end;
}
.ui-showcase-control-hint,
.ui-showcase-count,
.ui-showcase-value {
  font-size: 13px;
  color: var(--hint);
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.ui-showcase-control-hint {
  flex-basis: 100%;
  margin: 0;
}
.ui-showcase-count {
  margin: 0;
}
.ui-showcase-stack {
  display: grid;
  gap: 16px;
}
.ui-showcase-button-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.ui-showcase-size-label {
  min-width: 56px;
  font-size: 13px;
  color: var(--hint);
}
.ui-showcase-state-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
  gap: 16px;
}
.ui-showcase-state-grid .field {
  margin-bottom: 0;
}
.ui-showcase-section {
  min-width: 0;
  scroll-margin-top: 120px;
}

.ui-showcase-layout {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}

.ui-showcase-toc {
  position: sticky;
  top: 24px;
  max-height: calc(100dvh - 48px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--paper);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--text) 4%, transparent);
}

.ui-showcase-toc a {
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 13px;
  color: var(--field-label);
  text-decoration: none;
  overflow-wrap: anywhere;
  line-height: 1.4;
}

.ui-showcase-toc a:hover,
.ui-showcase-toc a:focus-visible {
  color: var(--accent-strong);
  background: var(--accent-soft);
}

.ui-showcase-toc a.is-active {
  color: var(--accent-strong);
  background: var(--accent-soft);
  font-weight: 550;
}

.ui-showcase-sections {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.ui-showcase-section.panel {
  background: var(--paper);
  border-color: var(--border);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--text) 4%, transparent);
}

.ui-showcase-section h2 {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 600;
}

.ui-showcase-desc {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.65;
  color: var(--hint);
}

.ui-showcase-highlight-demo {
  margin: 0;
  font-size: 18px;
}

.ui-showcase-back-to-top-demo {
  position: relative;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface-muted, color-mix(in srgb, var(--paper) 94%, var(--border)));
  overflow: hidden;
}

.ui-showcase-back-to-top-scroll {
  max-height: 220px;
  overflow: auto;
  padding: 16px;
}

.ui-showcase-back-to-top-scroll p {
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--hint);
}

:deep(.ui-showcase-segment-sizes),
:deep(.ui-showcase-checkbox-sizes) {
  display: grid;
  gap: 16px;
}

:deep(.ui-showcase-spoiler-grid) {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
  gap: 16px;
}

@media (max-width: 960px) {
  .ui-showcase-layout {
    grid-template-columns: 1fr;
  }

  .ui-showcase-toc {
    position: static;
    max-height: none;
    flex-direction: row;
    overflow-x: auto;
    padding: 8px;
  }

  .ui-showcase-toc a {
    flex-shrink: 0;
    white-space: nowrap;
    min-height: 36px;
    display: flex;
    align-items: center;
  }
}
</style>
`,gt=`<script setup>
import { ref, useId } from 'vue';
import { useI18n } from 'vue-i18n';
import { UiButton } from '../components/ui';
import { useCopyFeedback } from '../composables/useCopyFeedback.js';

/** 组件库展示页：交互示例预览 + 可展开示例代码。 */
defineProps({
  title: { type: String, default: '' },
  code: { type: String, required: true },
  contextCode: { type: String, default: '' },
  /** 预览区额外布局 class，如 ui-showcase-row */
  previewClass: { type: String, default: '' },
});

const { t } = useI18n();
const showCode = ref(false);
const codeId = \`ui-demo-code-\${useId()}\`;
const { copyStatus, copyText } = useCopyFeedback();

async function copyCode(code, contextCode) {
  await copyText([contextCode, code].filter(Boolean).join('\\n\\n'));
}
<\/script>

<template>
  <div class="ui-showcase-demo-block">
    <div class="ui-showcase-demo-head">
      <h3 class="ui-showcase-demo-title">{{ title || t('uiShowcase.demo.previewTitle') }}</h3>
      <div class="ui-showcase-demo-actions">
        <UiButton
          type="text"
          size="small"
          :aria-expanded="showCode"
          :aria-controls="showCode ? codeId : undefined"
          @click="showCode = !showCode"
        >
          {{ showCode ? t('uiShowcase.demo.hideCode') : t('uiShowcase.demo.showCode') }}
        </UiButton>
        <UiButton v-if="showCode" type="text" size="small" @click="copyCode(code, contextCode)">
          {{ copyStatus || t('uiShowcase.demo.copyCode') }}
        </UiButton>
      </div>
    </div>
    <div class="ui-showcase-demo-preview" :class="previewClass">
      <!-- 多个向 body 传送的浮层不参与静态页水合，交互示例在浏览器挂载。 -->
      <ClientOnly>
        <slot />
        <template #placeholder><p>{{ t('uiShowcase.demo.clientPreview') }}</p></template>
      </ClientOnly>
    </div>
    <div v-if="showCode" :id="codeId" class="ui-showcase-demo-code">
      <p class="ui-showcase-code-note">{{ t('uiShowcase.demo.sourceNote') }}</p>
      <pre class="ui-showcase-code-pre"><code>{{ code }}</code></pre>
      <details v-if="contextCode" class="ui-showcase-code-context">
        <summary>{{ t('uiShowcase.demo.contextTitle') }}</summary>
        <pre class="ui-showcase-code-pre"><code>{{ contextCode }}</code></pre>
      </details>
    </div>
  </div>
</template>

<style scoped>
.ui-showcase-demo-block {
  margin-top: 20px;
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  background: var(--surface-muted, color-mix(in srgb, var(--paper) 96%, var(--border)));
}

.ui-showcase-demo-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--border);
  background: color-mix(in srgb, var(--paper) 92%, var(--border));
}

.ui-showcase-demo-title {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--hint);
}

.ui-showcase-demo-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.ui-showcase-demo-preview {
  padding: 20px 16px;
  background: var(--paper);
}

.ui-showcase-demo-code {
  border-top: 1px dashed var(--border);
  background: var(--surface-muted, color-mix(in srgb, var(--paper) 90%, var(--border)));
}

.ui-showcase-code-note {
  margin: 0;
  padding: 12px 16px 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--hint);
}
.ui-showcase-code-context { border-top: 1px dashed var(--border); }
.ui-showcase-code-context > summary { padding: 12px 16px; font-size: 13px; cursor: pointer; }

.ui-showcase-code-pre {
  margin: 0;
  max-height: 320px;
  overflow: auto;
  padding: 14px 16px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--text);
}

/* 预览区布局工具类（由父页通过 previewClass 传入） */
.ui-showcase-demo-preview.ui-showcase-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.ui-showcase-demo-preview.ui-showcase-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ui-showcase-demo-preview.ui-showcase-actions {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ui-showcase-demo-preview.ui-showcase-actions :deep(.tool-actions) {
  margin-bottom: 0;
}
</style>
`;function Je(r){return`/static/${String(r).replace(/^\//,"")}`}const yt="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";function Ut(r){const o=r.replace(/^\n|\n\s*$/g,"").split(`
`),c=Math.min(...o.filter(a=>a.trim()).map(a=>a.match(/^\s*/)[0].length));return o.map(a=>a.slice(c)).join(`
`)}function kt(r){const o={},c=/<UiShowcaseDemo\b([^>]*:code="demoCodes\.(\w+)"[^>]*)>([\s\S]*?)<\/UiShowcaseDemo>/g;for(const a of r.matchAll(c)){const[,d,h,x]=a,p=["ui-showcase-demo-preview",d.match(/preview-class="([^"]+)"/)?.[1]].filter(Boolean).join(" "),w=Ut(x).split(`
`).map(f=>`    ${f}`).join(`
`);o[h]=`<template>
  <div class="${p}">
${w}
  </div>
</template>`}return o}function eo(r){return r.match(/<style scoped>([\s\S]*?)<\/style>/)?.[1].trim()||""}const _t=kt($e),Ct=$e.match(/<script setup>([\s\S]*?)<\/script>/)?.[1].trim()||"",B=`<script setup>
${Ct}
<\/script>

<style scoped>
${eo($e)}

${eo(gt)}
</style>`,Dt={class:"ui-showcase","aria-labelledby":"ui-showcase-title"},Tt={class:"ui-showcase-hero"},zt={class:"eyebrow"},Vt={id:"ui-showcase-title"},It={class:"legal-lead"},Bt={class:"ui-showcase-foundations"},At={class:"ui-showcase-controls panel"},Lt={class:"ui-showcase-control-hint"},Pt={class:"ui-showcase-count",role:"status"},Ft={class:"ui-showcase-layout"},Rt=["aria-label"],Et=["href","aria-current"],$t={class:"ui-showcase-sections"},Mt={id:"ui-button",class:"ui-showcase-section panel"},Ot={class:"ui-showcase-desc"},Ht={class:"ui-showcase-stack"},Nt=["data-size"],qt={class:"ui-showcase-size-label"},Kt={class:"ui-showcase-button-row"},Wt={class:"ui-showcase-button-row"},Gt={id:"ui-field",class:"ui-showcase-section panel"},jt={class:"ui-showcase-desc"},Qt={class:"ui-showcase-value",role:"status"},Yt={id:"ui-actions",class:"ui-showcase-section panel"},Zt={class:"ui-showcase-desc"},Xt={class:"ui-showcase-desc"},Jt={id:"ui-textInput",class:"ui-showcase-section panel"},ei={class:"ui-showcase-desc"},oi={class:"ui-showcase-state-grid"},ti={class:"ui-showcase-value"},ii={id:"ui-textarea",class:"ui-showcase-section panel"},si={class:"ui-showcase-desc"},ni={class:"ui-showcase-value",role:"status"},ai={id:"ui-numberInput",class:"ui-showcase-section panel"},li={class:"ui-showcase-desc"},ci={class:"ui-showcase-value"},di={id:"ui-select",class:"ui-showcase-section panel"},ui={class:"ui-showcase-desc"},ri={class:"ui-showcase-value"},hi={id:"ui-segmented",class:"ui-showcase-section panel"},pi={class:"ui-showcase-desc"},mi={id:"ui-checkbox",class:"ui-showcase-section panel"},wi={class:"ui-showcase-desc"},vi={id:"ui-color",class:"ui-showcase-section panel"},fi={class:"ui-showcase-desc"},bi={id:"ui-range",class:"ui-showcase-section panel"},Si={class:"ui-showcase-desc"},xi={id:"ui-upload",class:"ui-showcase-section panel"},gi={class:"ui-showcase-desc"},yi={id:"ui-spoiler",class:"ui-showcase-section panel"},Ui={class:"ui-showcase-desc"},ki=["src","alt"],_i=["src","aria-label"],Ci=["src","alt"],Di={id:"ui-notice",class:"ui-showcase-section panel"},Ti={class:"ui-showcase-desc"},zi={id:"ui-badge",class:"ui-showcase-section panel"},Vi={class:"ui-showcase-desc"},Ii={class:"ui-showcase-button-row"},Bi={id:"ui-kbd",class:"ui-showcase-section panel"},Ai={class:"ui-showcase-desc"},Li={class:"ui-showcase-button-row"},Pi={id:"ui-tabs",class:"ui-showcase-section panel"},Fi={class:"ui-showcase-desc"},Ri={id:"ui-modal",class:"ui-showcase-section panel"},Ei={class:"ui-showcase-desc"},$i={class:"ui-showcase-button-row"},Mi={id:"ui-empty",class:"ui-showcase-section panel"},Oi={class:"ui-showcase-desc"},Hi={id:"ui-toast",class:"ui-showcase-section panel"},Ni={class:"ui-showcase-desc"},qi={class:"ui-showcase-button-row"},Ki={id:"ui-configOutput",class:"ui-showcase-section panel"},Wi={class:"ui-showcase-desc"},Gi={id:"ui-kvResultPanel",class:"ui-showcase-section panel"},ji={class:"ui-showcase-desc"},Qi={class:"config-output"},Yi={id:"ui-claimList",class:"ui-showcase-section panel"},Zi={class:"ui-showcase-desc"},Xi={id:"ui-copyActions",class:"ui-showcase-section panel"},Ji={class:"ui-showcase-desc"},es={id:"ui-backToTop",class:"ui-showcase-section panel"},os={class:"ui-showcase-desc"},ts={class:"ui-showcase-back-to-top-demo","data-back-to-top-host":""},is={class:"ui-showcase-back-to-top-scroll","data-back-to-top-scroll":""},ss={id:"ui-highlight",class:"ui-showcase-section panel"},ns={class:"ui-showcase-desc"},as={class:"ui-showcase-highlight-demo"},ls=120,cs=`server {
  listen 80;
  root /var/www;
}`,ds={__name:"UiShowcase",setup(r){const{t:o}=Ve(),c=["button","field","actions","textInput","textarea","numberInput","select","segmented","checkbox","color","range","upload","spoiler","notice","badge","kbd","tabs","modal","empty","toast","configOutput","kvResultPanel","claimList","copyActions","backToTop","highlight"],a=S(""),d=S("normal"),h=S(!1),x=["small","normal","large"],b=x.map(F=>({label:F,value:F})),p=R(()=>{const F=a.value.trim().toLocaleLowerCase();return c.filter(n=>[n,o(`uiShowcase.sections.${n}.title`),o(`uiShowcase.sections.${n}.desc`)].join(" ").toLocaleLowerCase().includes(F))});function w(F){return p.value.includes(F)}const f=S(c[0]);let g=0;function U(F){return`ui-${F}`}function P(){const F=window.location.hash.slice(1);if(!F.startsWith("ui-"))return;const n=F.slice(3);p.value.includes(n)&&(f.value=n)}function M(){let F=p.value[0];for(const n of p.value){const te=document.getElementById(U(n));te&&te.getBoundingClientRect().top<=ls&&(F=n)}f.value=F}Pe(p,()=>{f.value=p.value[0]});function L(){cancelAnimationFrame(g),g=requestAnimationFrame(M)}oo(()=>{P(),M(),window.addEventListener("scroll",L,{passive:!0}),window.addEventListener("hashchange",P)}),to(()=>{cancelAnimationFrame(g),window.removeEventListener("scroll",L),window.removeEventListener("hashchange",P)});const K=S(!1),W=S(!1),Q=S(""),ve=R(()=>Q.value.trim()?"":o("uiShowcase.preview.requiredError")),Y=S(.3),G=S("Hello"),$=S(""),Z=S(6),le=S(""),X=S(0),J=S(""),ee=S(""),ce=S("a"),ie=S("preview"),fe=S(!0),de=S(!1),ue=S(["'self'"]),re=S(["'none'"]),be=S("#2563eb"),se=S(40),he=S(""),oe=S(3),H=S(null),Se=R(()=>{if(H.value==null)return"";const F=Math.max(1,Number(H.value)||1);return Array.from({length:F},(n,te)=>`demo-row-${te+1}`).join(`
`)}),m=R(()=>H.value!=null&&oe.value!==H.value);function A(){H.value=oe.value}function N(){oe.value=3,H.value=null}const xe=R(()=>[{label:o("uiShowcase.demos.selectA"),value:"a"},{label:o("uiShowcase.demos.selectB"),value:"b"},{label:o("uiShowcase.demos.selectC"),value:"c",disabled:!0}]),no=R(()=>[{label:o("uiShowcase.demos.segmentLeft"),value:"preview"},{label:o("uiShowcase.demos.segmentRight"),value:"source"}]),De=S("overview"),Me=R(()=>[{value:"overview",label:o("uiShowcase.demos.tabOverview"),badge:3},{value:"details",label:o("uiShowcase.demos.tabDetails")},{value:"disabled",label:o("uiShowcase.preview.fixedDisabled"),disabled:!0}]),ge=S(!1),Oe=R(()=>[{label:o("uiShowcase.demos.checkboxA"),value:"'self'"},{label:o("uiShowcase.demos.checkboxB"),value:"'none'",exclusive:!0},{label:o("uiShowcase.demos.checkboxC"),value:"*"},{label:o("uiShowcase.preview.fixedDisabled"),value:"disabled-demo",disabled:!0}]),ao=R(()=>[o("uiShowcase.demos.highlightToken").toLocaleLowerCase()]),Ie=S(null),He=S(!1),lo=Je("ui-showcase/spoiler-demo-1.jpg"),co=yt,uo=Je("ui-showcase/spoiler-demo-2.jpg"),ro=R(()=>[{label:o("uiShowcase.demos.copyExtra"),text:'{"ok":true}'}]),ho=[{label:"Browser",value:"Chrome 120"},{label:"Engine",value:"Blink 120"},{label:"Platform",value:"macOS"}];function ye(F){const n=F.map(te=>te.name).join(", ");he.value=o("uiShowcase.uploadSelected",{count:F.length,names:n})}function Ne(){a.value="",Fe(()=>document.getElementById("ui-field")?.scrollIntoView({block:"start"}))}function qe(){W.value=!1,d.value="normal",h.value=!1,K.value=!1,Q.value="",Y.value=.3,G.value="Hello",$.value="",Z.value=6,le.value="",X.value=0,J.value="",ce.value="a",ee.value="",ie.value="preview",fe.value=!0,de.value=!1,ue.value=["'self'"],re.value=["'none'"],be.value="#2563eb",se.value=40,he.value="",N()}const D=_t;return(F,n)=>{const te=io("RouterLink");return y(),_("article",Dt,[t("header",Tt,[i(te,{to:"/",class:"legal-back"},{default:l(()=>[v(s(e(o)("uiShowcase.backHome")),1)]),_:1}),t("div",zt,s(e(o)("uiShowcase.eyebrow")),1),t("h1",Vt,s(e(o)("uiShowcase.pageTitle")),1),t("p",It,s(e(o)("uiShowcase.lead")),1)]),t("details",Bt,[t("summary",null,s(e(o)("uiShowcase.foundations.title")),1),t("dl",null,[(y(),_(O,null,q(["sizes","spacing","radius","color"],u=>t("div",{key:u},[t("dt",null,s(e(o)(`uiShowcase.foundations.${u}Label`)),1),t("dd",null,s(e(o)(`uiShowcase.foundations.${u}`)),1)])),64))])]),t("div",At,[i(e(k),{label:e(o)("uiShowcase.preview.search"),for:"ui-component-search",compact:""},{default:l(()=>[i(e(ae),{id:"ui-component-search",modelValue:a.value,"onUpdate:modelValue":n[0]||(n[0]=u=>a.value=u),type:"search",placeholder:e(o)("uiShowcase.preview.searchPlaceholder")},null,8,["modelValue","placeholder"])]),_:1},8,["label"]),i(e(k),{label:e(o)("uiShowcase.preview.size"),compact:""},{default:l(()=>[i(e(Ae),{modelValue:d.value,"onUpdate:modelValue":n[1]||(n[1]=u=>d.value=u),options:e(b)},null,8,["modelValue","options"])]),_:1},8,["label"]),i(e(ke),{modelValue:h.value,"onUpdate:modelValue":n[2]||(n[2]=u=>h.value=u)},{default:l(()=>[v(s(e(o)("uiShowcase.preview.disabled")),1)]),_:1},8,["modelValue"]),i(e(C),{size:"small",onClick:qe},{default:l(()=>[v(s(e(o)("uiShowcase.preview.reset")),1)]),_:1}),a.value?(y(),we(e(C),{key:0,size:"small",type:"text",onClick:n[3]||(n[3]=u=>a.value="")},{default:l(()=>[v(s(e(o)("uiShowcase.preview.clearSearch")),1)]),_:1})):E("",!0),t("p",Lt,s(e(o)("uiShowcase.preview.hint")),1),t("p",Pt,s(e(o)("uiShowcase.preview.count",{count:p.value.length,total:c.length})),1)]),t("div",Ft,[t("nav",{class:"ui-showcase-toc","aria-label":e(o)("uiShowcase.tocLabel")},[(y(!0),_(O,null,q(p.value,u=>(y(),_("a",{key:u,href:`#ui-${u}`,class:j({"is-active":f.value===u}),"aria-current":f.value===u?"location":void 0},s(e(o)(`uiShowcase.sections.${u}.title`)),11,Et))),128))],8,Rt),t("div",$t,[p.value.length?E("",!0):(y(),we(e(ne),{key:0},{default:l(()=>[v(s(e(o)("uiShowcase.preview.empty")),1)]),_:1})),T(t("section",Mt,[t("h2",null,s(e(o)("uiShowcase.sections.button.title")),1),t("p",Ot,s(e(o)("uiShowcase.sections.button.desc")),1),i(V,{"context-code":e(B),code:e(D).button},{default:l(()=>[t("div",Ht,[(y(),_(O,null,q(x,u=>t("div",{key:u,class:"ui-showcase-button-row","data-size":u},[t("span",qt,s(u),1),i(e(C),{size:u,disabled:h.value},{default:l(()=>[...n[40]||(n[40]=[v("Default",-1)])]),_:1},8,["size","disabled"]),i(e(C),{size:u,type:"primary",disabled:h.value},{default:l(()=>[...n[41]||(n[41]=[v("Primary",-1)])]),_:1},8,["size","disabled"]),i(e(C),{size:u,type:"subtle",disabled:h.value},{default:l(()=>[...n[42]||(n[42]=[v("Subtle",-1)])]),_:1},8,["size","disabled"]),i(e(C),{size:u,type:"danger",disabled:h.value},{default:l(()=>[...n[43]||(n[43]=[v("Danger",-1)])]),_:1},8,["size","disabled"]),i(e(C),{size:u,type:"text",disabled:h.value},{default:l(()=>[...n[44]||(n[44]=[v("Text",-1)])]),_:1},8,["size","disabled"]),i(e(C),{size:u,disabled:""},{default:l(()=>[...n[45]||(n[45]=[v("Disabled",-1)])]),_:1},8,["size"])],8,Nt)),64)),t("div",Kt,[i(e(ke),{modelValue:K.value,"onUpdate:modelValue":n[4]||(n[4]=u=>K.value=u)},{default:l(()=>[v(s(e(o)("uiShowcase.preview.toggleLoading")),1)]),_:1},8,["modelValue"]),i(e(C),{type:"primary",size:d.value,loading:K.value,disabled:h.value},{default:l(()=>[v(s(e(o)("uiShowcase.preview.loadingButton")),1)]),_:1},8,["size","loading","disabled"]),i(e(C),{href:"#ui-field",size:d.value,loading:K.value,disabled:h.value,onClick:Ne},{default:l(()=>[v(s(e(o)("uiShowcase.preview.loadingLink")),1)]),_:1},8,["size","loading","disabled"])]),i(e(C),{size:d.value,block:"",type:"primary",disabled:h.value},{default:l(()=>[v(s(e(o)("uiShowcase.preview.blockButton")),1)]),_:1},8,["size","disabled"]),t("div",Wt,[i(e(C),{size:d.value,href:"#ui-field",disabled:h.value,onClick:Ne},{default:l(()=>[v(s(e(o)("uiShowcase.preview.linkButton")),1)]),_:1},8,["size","disabled"]),i(e(C),{size:d.value,href:"#ui-field",disabled:""},{default:l(()=>[v(s(e(o)("uiShowcase.preview.disabledLink")),1)]),_:1},8,["size"])])])]),_:1},8,["context-code","code"]),i(I,{"section-id":"button"})],512),[[z,w("button")]]),T(t("section",Gt,[t("h2",null,s(e(o)("uiShowcase.sections.field.title")),1),t("p",jt,s(e(o)("uiShowcase.sections.field.desc")),1),i(V,{"context-code":e(B),code:e(D).field},{default:l(()=>[i(e(k),{label:e(o)("uiShowcase.preview.linkedLabel"),for:"ui-linked-input",description:e(o)("uiShowcase.preview.linkedDescription")},{default:l(()=>[i(e(ae),{id:"ui-linked-input",modelValue:le.value,"onUpdate:modelValue":n[5]||(n[5]=u=>le.value=u),size:d.value,disabled:h.value,onFocus:n[6]||(n[6]=u=>X.value++)},null,8,["modelValue","size","disabled"])]),_:1},8,["label","description"]),i(e(k),{label:e(o)("uiShowcase.preview.forwardLabel"),description:e(o)("uiShowcase.preview.forwardDescription")},{default:l(()=>[i(e(me),{modelValue:Z.value,"onUpdate:modelValue":n[7]||(n[7]=u=>Z.value=u),min:1,max:10,size:d.value,disabled:h.value,title:e(o)("uiShowcase.preview.forwardTitle"),onFocus:n[8]||(n[8]=u=>X.value++)},null,8,["modelValue","size","disabled","title"])]),_:1},8,["label","description"]),i(e(k),{label:e(o)("uiShowcase.preview.requiredLabel"),required:"",error:ve.value,for:"ui-required-input"},{default:l(()=>[i(e(ae),{id:"ui-required-input",modelValue:Q.value,"onUpdate:modelValue":n[9]||(n[9]=u=>Q.value=u),size:d.value,disabled:h.value},null,8,["modelValue","size","disabled"])]),_:1},8,["label","error"]),t("p",Qt,s(e(o)("uiShowcase.preview.focusCount",{count:X.value})),1)]),_:1},8,["context-code","code"]),i(I,{"section-id":"field"})],512),[[z,w("field")]]),T(t("section",Yt,[t("h2",null,s(e(o)("uiShowcase.sections.actions.title")),1),t("p",Zt,s(e(o)("uiShowcase.sections.actions.desc")),1),i(V,{"context-code":e(B),code:e(D).actions,"preview-class":"ui-showcase-actions"},{default:l(()=>[i(e(Be),null,{default:l(()=>[i(e(k),{label:e(o)("uiShowcase.demos.fieldLabel"),compact:""},{default:l(()=>[i(e(me),{modelValue:oe.value,"onUpdate:modelValue":n[10]||(n[10]=u=>oe.value=u),min:1,max:10},null,8,["modelValue"])]),_:1},8,["label"]),i(e(C),{type:"primary",onClick:A},{default:l(()=>[v(s(e(o)("actions.generate")),1)]),_:1}),i(e(C),{type:"text",onClick:N},{default:l(()=>[v(s(e(o)("actions.reset")),1)]),_:1})]),_:1}),m.value?(y(),we(e(ne),{key:0},{default:l(()=>[v(s(e(o)("uiShowcase.demos.actionsStale")),1)]),_:1})):E("",!0),Se.value?(y(),we(e(je),{key:1,summary:e(o)("uiShowcase.demos.actionsSummary",{n:H.value}),content:Se.value},null,8,["summary","content"])):E("",!0),i(e(Co),{panes:[{id:"input",label:e(o)("uiShowcase.demos.workspaceInput")},{id:"result",label:e(o)("uiShowcase.demos.workspaceResult")}]},{input:l(()=>[i(e(k),{label:e(o)("uiShowcase.demos.workspaceInput")},{default:l(()=>[i(e(ze),{modelValue:$.value,"onUpdate:modelValue":n[11]||(n[11]=u=>$.value=u),compact:""},null,8,["modelValue"])]),_:1},8,["label"])]),result:l(()=>[i(e(k),{label:e(o)("uiShowcase.demos.workspaceResult")},{default:l(()=>[i(e(ze),{"model-value":$.value,readonly:"",output:"",compact:""},null,8,["model-value"])]),_:1},8,["label"]),i(Ke,{text:$.value},null,8,["text"])]),_:1},8,["panes"])]),_:1},8,["context-code","code"]),t("p",Xt,s(e(o)("uiShowcase.demos.workspaceApi")),1),i(I,{"section-id":"actions"})],512),[[z,w("actions")]]),T(t("section",Jt,[t("h2",null,s(e(o)("uiShowcase.sections.textInput.title")),1),t("p",ei,s(e(o)("uiShowcase.sections.textInput.desc")),1),i(V,{"context-code":e(B),code:e(D).textInput},{default:l(()=>[i(e(k),{label:e(o)("uiShowcase.sections.textInput.title")},{default:l(()=>[i(e(ae),{modelValue:G.value,"onUpdate:modelValue":n[12]||(n[12]=u=>G.value=u),clearable:"",size:d.value,disabled:h.value,placeholder:e(o)("uiShowcase.demos.textPlaceholder")},null,8,["modelValue","size","disabled","placeholder"])]),_:1},8,["label"]),t("div",oi,[i(e(k),{label:e(o)("uiShowcase.preview.readonly")},{default:l(()=>[i(e(ae),{"model-value":"Readonly",readonly:"",size:d.value},null,8,["size"])]),_:1},8,["label"]),i(e(k),{label:e(o)("uiShowcase.preview.fixedDisabled")},{default:l(()=>[i(e(ae),{"model-value":"Disabled",disabled:"",size:d.value},null,8,["size"])]),_:1},8,["label"]),i(e(k),{label:e(o)("uiShowcase.preview.invalid"),description:e(o)("uiShowcase.preview.invalidDescription")},{default:l(()=>[i(e(ae),{"model-value":"invalid input","aria-invalid":"true",size:d.value,disabled:h.value},null,8,["size","disabled"])]),_:1},8,["label","description"])]),t("p",ti,s(e(o)("uiShowcase.preview.currentValue"))+": "+s(G.value),1)]),_:1},8,["context-code","code"]),i(I,{"section-id":"textInput"})],512),[[z,w("textInput")]]),T(t("section",ii,[t("h2",null,s(e(o)("uiShowcase.sections.textarea.title")),1),t("p",si,s(e(o)("uiShowcase.sections.textarea.desc")),1),i(V,{"context-code":e(B),code:e(D).textarea,"preview-class":"ui-showcase-stack"},{default:l(()=>[i(e(k),{label:e(o)("uiShowcase.sections.textarea.title")},{default:l(()=>[i(e(ze),{modelValue:$.value,"onUpdate:modelValue":n[13]||(n[13]=u=>$.value=u),disabled:h.value,placeholder:e(o)("uiShowcase.demos.textareaPlaceholder"),rows:3},null,8,["modelValue","disabled","placeholder"])]),_:1},8,["label"]),i(e(k),{label:"output"},{default:l(()=>[i(e(ze),{"model-value":e(o)("uiShowcase.demos.textareaOutput"),output:"",readonly:"",rows:2},null,8,["model-value"])]),_:1}),t("p",ni,s(e(o)("uiShowcase.preview.currentValue"))+": "+s($.value),1)]),_:1},8,["context-code","code"]),i(I,{"section-id":"textarea"})],512),[[z,w("textarea")]]),T(t("section",ai,[t("h2",null,s(e(o)("uiShowcase.sections.numberInput.title")),1),t("p",li,s(e(o)("uiShowcase.sections.numberInput.desc")),1),i(V,{"context-code":e(B),code:e(D).numberInput},{default:l(()=>[i(e(k),{label:e(o)("uiShowcase.demos.fieldLabel")},{default:l(()=>[i(e(me),{modelValue:Z.value,"onUpdate:modelValue":n[14]||(n[14]=u=>Z.value=u),min:1,max:10,size:d.value,disabled:h.value},null,8,["modelValue","size","disabled"])]),_:1},8,["label"]),i(e(k),{label:e(o)("uiShowcase.preview.optionalNumber"),description:e(o)("uiShowcase.preview.optionalDescription")},{default:l(()=>[i(e(me),{modelValue:J.value,"onUpdate:modelValue":n[15]||(n[15]=u=>J.value=u),"allow-empty":"",min:0,max:100,size:d.value,disabled:h.value},null,8,["modelValue","size","disabled"])]),_:1},8,["label","description"]),i(e(k),{label:e(o)("uiShowcase.preview.readonly")},{default:l(()=>[i(e(me),{"model-value":6,readonly:"",size:d.value},null,8,["size"])]),_:1},8,["label"]),i(e(k),{label:e(o)("uiShowcase.preview.decimalLabel"),description:e(o)("uiShowcase.preview.decimalDescription")},{default:l(()=>[i(e(me),{modelValue:Y.value,"onUpdate:modelValue":n[16]||(n[16]=u=>Y.value=u),step:.1,min:0,max:1,size:d.value,disabled:h.value},null,8,["modelValue","size","disabled"])]),_:1},8,["label","description"]),t("p",ci,s(e(o)("uiShowcase.preview.currentValue"))+": "+s(J.value===""?e(o)("uiShowcase.preview.emptyValue"):J.value),1)]),_:1},8,["context-code","code"]),i(I,{"section-id":"numberInput"})],512),[[z,w("numberInput")]]),T(t("section",di,[t("h2",null,s(e(o)("uiShowcase.sections.select.title")),1),t("p",ui,s(e(o)("uiShowcase.sections.select.desc")),1),i(V,{"context-code":e(B),code:e(D).select},{default:l(()=>[i(e(k),{label:e(o)("uiShowcase.sections.select.title")},{default:l(()=>[i(e(Ae),{modelValue:ce.value,"onUpdate:modelValue":n[17]||(n[17]=u=>ce.value=u),size:d.value,disabled:h.value,options:xe.value,placeholder:e(o)("uiShowcase.demos.selectPlaceholder")},null,8,["modelValue","size","disabled","options","placeholder"])]),_:1},8,["label"]),i(e(k),{label:e(o)("uiShowcase.preview.emptySelect"),description:e(o)("uiShowcase.preview.selectDescription")},{default:l(()=>[i(e(Ae),{modelValue:ee.value,"onUpdate:modelValue":n[18]||(n[18]=u=>ee.value=u),size:d.value,disabled:h.value,options:xe.value,placeholder:e(o)("uiShowcase.demos.selectPlaceholder")},null,8,["modelValue","size","disabled","options","placeholder"])]),_:1},8,["label","description"]),t("p",ri,s(e(o)("uiShowcase.preview.currentValue"))+": "+s(ee.value||e(o)("uiShowcase.preview.emptyValue")),1)]),_:1},8,["context-code","code"]),i(I,{"section-id":"select"})],512),[[z,w("select")]]),T(t("section",hi,[t("h2",null,s(e(o)("uiShowcase.sections.segmented.title")),1),t("p",pi,s(e(o)("uiShowcase.sections.segmented.desc")),1),i(V,{"context-code":e(B),code:e(D).segmented,"preview-class":"ui-showcase-segment-sizes"},{default:l(()=>[(y(),_(O,null,q(["small","normal","large"],u=>i(e(k),{key:u,compact:u==="small",label:e(o)(`uiShowcase.demos.segmentSize${u[0].toUpperCase()}${u.slice(1)}`)},{default:l(()=>[i(e(Be),null,{default:l(()=>[i(e(_o),{modelValue:ie.value,"onUpdate:modelValue":n[19]||(n[19]=po=>ie.value=po),disabled:h.value,size:u==="small"?"":u,options:no.value,"aria-label":e(o)("uiShowcase.sections.segmented.title")},null,8,["modelValue","disabled","size","options","aria-label"]),i(e(C),{size:u,disabled:h.value},{default:l(()=>[v(s(e(o)("uiShowcase.preview.sizeCompareButton")),1)]),_:1},8,["size","disabled"])]),_:2},1024)]),_:2},1032,["compact","label"])),64))]),_:1},8,["context-code","code"]),i(I,{"section-id":"segmented"})],512),[[z,w("segmented")]]),T(t("section",mi,[t("h2",null,s(e(o)("uiShowcase.sections.checkbox.title")),1),t("p",wi,s(e(o)("uiShowcase.sections.checkbox.desc")),1),i(V,{"context-code":e(B),code:e(D).checkbox,"preview-class":"ui-showcase-checkbox-sizes"},{default:l(()=>[i(e(k),{label:e(o)("uiShowcase.demos.checkboxSizeNormal")},{default:l(()=>[i(e(ke),{modelValue:fe.value,"onUpdate:modelValue":n[20]||(n[20]=u=>fe.value=u),disabled:h.value},{default:l(()=>[v(s(e(o)("uiShowcase.demos.checkboxSingle")),1)]),_:1},8,["modelValue","disabled"])]),_:1},8,["label"]),i(e(k),{label:e(o)("uiShowcase.demos.checkboxSizeSmall"),compact:""},{default:l(()=>[i(e(ke),{modelValue:de.value,"onUpdate:modelValue":n[21]||(n[21]=u=>de.value=u),disabled:h.value,size:"small"},{default:l(()=>[v(s(e(o)("uiShowcase.demos.checkboxSingleAlt")),1)]),_:1},8,["modelValue","disabled"])]),_:1},8,["label"]),i(e(k),{label:e(o)("uiShowcase.demos.checkboxGroupNormal")},{default:l(()=>[i(e(Ge),{modelValue:ue.value,"onUpdate:modelValue":n[22]||(n[22]=u=>ue.value=u),disabled:h.value,options:Oe.value,"aria-label":e(o)("uiShowcase.demos.checkboxGroupNormal")},null,8,["modelValue","disabled","options","aria-label"])]),_:1},8,["label"]),i(e(k),{label:e(o)("uiShowcase.demos.checkboxGroupSmall"),compact:""},{default:l(()=>[i(e(Ge),{modelValue:re.value,"onUpdate:modelValue":n[23]||(n[23]=u=>re.value=u),disabled:h.value,size:"small",options:Oe.value,"aria-label":e(o)("uiShowcase.demos.checkboxGroupSmall")},null,8,["modelValue","disabled","options","aria-label"])]),_:1},8,["label"])]),_:1},8,["context-code","code"]),i(I,{"section-id":"checkbox"})],512),[[z,w("checkbox")]]),T(t("section",vi,[t("h2",null,s(e(o)("uiShowcase.sections.color.title")),1),t("p",fi,s(e(o)("uiShowcase.sections.color.desc")),1),i(V,{"context-code":e(B),code:e(D).color},{default:l(()=>[i(e(k),{label:e(o)("uiShowcase.sections.color.title")},{default:l(()=>[i(e(yo),{modelValue:be.value,"onUpdate:modelValue":n[24]||(n[24]=u=>be.value=u),size:d.value,disabled:h.value},null,8,["modelValue","size","disabled"])]),_:1},8,["label"])]),_:1},8,["context-code","code"]),i(I,{"section-id":"color"})],512),[[z,w("color")]]),T(t("section",bi,[t("h2",null,s(e(o)("uiShowcase.sections.range.title")),1),t("p",Si,s(e(o)("uiShowcase.sections.range.desc")),1),i(V,{"context-code":e(B),code:e(D).range},{default:l(()=>[i(e(k),{label:`${se.value}%`},{default:l(()=>[i(e(ko),{modelValue:se.value,"onUpdate:modelValue":n[25]||(n[25]=u=>se.value=u),disabled:h.value,min:0,max:100},null,8,["modelValue","disabled"])]),_:1},8,["label"])]),_:1},8,["context-code","code"]),i(I,{"section-id":"range"})],512),[[z,w("range")]]),T(t("section",xi,[t("h2",null,s(e(o)("uiShowcase.sections.upload.title")),1),t("p",gi,s(e(o)("uiShowcase.sections.upload.desc")),1),i(V,{"context-code":e(B),code:e(D).upload,"preview-class":"ui-showcase-stack"},{default:l(()=>[i(e(_e),{variant:"zone",title:e(o)("uiShowcase.demos.uploadTitle"),subtitle:e(o)("uiShowcase.demos.uploadSubtitle"),onSelect:ye},null,8,["title","subtitle"]),i(e(_e),{variant:"compact",title:e(o)("uiShowcase.demos.uploadCompactTitle"),subtitle:e(o)("uiShowcase.demos.uploadSubtitle"),onSelect:ye},null,8,["title","subtitle"]),i(e(_e),{variant:"inline",title:e(o)("uiShowcase.demos.uploadInlineTitle"),onSelect:ye},null,8,["title"]),i(e(_e),{variant:"button",title:e(o)("uiShowcase.demos.uploadButtonTitle"),onSelect:ye},null,8,["title"]),i(e(ke),{modelValue:W.value,"onUpdate:modelValue":n[26]||(n[26]=u=>W.value=u)},{default:l(()=>[v(s(e(o)("uiShowcase.preview.uploadValidating")),1)]),_:1},8,["modelValue"]),i(e(_e),{multiple:"",busy:W.value,"max-size":1024*1024,"max-files":2,title:e(o)("uiShowcase.preview.limitedUpload"),subtitle:e(o)("uiShowcase.preview.limitedUploadDescription"),disabled:h.value,onSelect:ye},null,8,["busy","title","subtitle","disabled"]),he.value?(y(),we(e(ne),{key:0},{default:l(()=>[v(s(he.value),1)]),_:1})):E("",!0)]),_:1},8,["context-code","code"]),i(I,{"section-id":"upload"})],512),[[z,w("upload")]]),T(t("section",yi,[t("h2",null,s(e(o)("uiShowcase.sections.spoiler.title")),1),t("p",Ui,s(e(o)("uiShowcase.sections.spoiler.desc")),1),i(V,{"context-code":e(B),code:e(D).spoiler,"preview-class":"ui-showcase-spoiler-grid"},{default:l(()=>[i(e(k),{label:e(o)("uiShowcase.demos.spoilerOnce")},{default:l(()=>[i(e(Le),null,{default:l(()=>[t("img",{src:e(lo),alt:e(o)("uiShowcase.demos.spoilerAltOnce")},null,8,ki)]),_:1})]),_:1},8,["label"]),i(e(k),{label:e(o)("uiShowcase.demos.spoilerVideo")},{default:l(()=>[i(e(Le),null,{default:l(()=>[t("video",{src:e(co),crossorigin:"anonymous",autoplay:"",loop:"",muted:"",playsinline:"",controls:"","aria-label":e(o)("uiShowcase.demos.spoilerAltVideo")},null,8,_i)]),_:1})]),_:1},8,["label"]),i(e(k),{label:e(o)("uiShowcase.demos.spoilerExternal")},{default:l(()=>[i(e(Le),{ref_key:"spoilerExternalRef",ref:Ie,visible:He.value,"onUpdate:visible":n[27]||(n[27]=u=>He.value=u)},{default:l(()=>[t("img",{src:e(uo),alt:e(o)("uiShowcase.demos.spoilerAltToggle")},null,8,Ci)]),_:1},8,["visible"]),i(e(Be),null,{default:l(()=>[i(e(C),{onClick:n[28]||(n[28]=u=>Ie.value?.hide())},{default:l(()=>[v(s(e(o)("uiShowcase.demos.spoilerHide")),1)]),_:1}),i(e(C),{type:"primary",onClick:n[29]||(n[29]=u=>Ie.value?.show())},{default:l(()=>[v(s(e(o)("uiShowcase.demos.spoilerShow")),1)]),_:1})]),_:1})]),_:1},8,["label"])]),_:1},8,["context-code","code"]),i(I,{"section-id":"spoiler"})],512),[[z,w("spoiler")]]),T(t("section",Di,[t("h2",null,s(e(o)("uiShowcase.sections.notice.title")),1),t("p",Ti,s(e(o)("uiShowcase.sections.notice.desc")),1),i(V,{"context-code":e(B),code:e(D).notice,"preview-class":"ui-showcase-stack"},{default:l(()=>[i(e(ne),null,{default:l(()=>[v(s(e(o)("uiShowcase.demos.noticeInfo")),1)]),_:1}),i(e(ne),{type:"success"},{default:l(()=>[v(s(e(o)("uiShowcase.demos.noticeSuccess")),1)]),_:1}),i(e(ne),{type:"warning"},{default:l(()=>[v(s(e(o)("uiShowcase.demos.noticeWarning")),1)]),_:1}),i(e(ne),{type:"error",closable:""},{default:l(()=>[v(s(e(o)("uiShowcase.demos.noticeError")),1)]),_:1})]),_:1},8,["context-code","code"]),i(I,{"section-id":"notice"})],512),[[z,w("notice")]]),T(t("section",zi,[t("h2",null,s(e(o)("uiShowcase.sections.badge.title")),1),t("p",Vi,s(e(o)("uiShowcase.sections.badge.desc")),1),i(V,{"context-code":e(B),code:e(D).badge},{default:l(()=>[t("div",Ii,[i(e(pe),null,{default:l(()=>[...n[46]||(n[46]=[v("Neutral",-1)])]),_:1}),i(e(pe),{tone:"accent",dot:""},{default:l(()=>[...n[47]||(n[47]=[v("Accent",-1)])]),_:1}),i(e(pe),{tone:"success",dot:""},{default:l(()=>[...n[48]||(n[48]=[v("Success",-1)])]),_:1}),i(e(pe),{tone:"warning",dot:""},{default:l(()=>[...n[49]||(n[49]=[v("Warning",-1)])]),_:1}),i(e(pe),{tone:"danger",dot:""},{default:l(()=>[...n[50]||(n[50]=[v("Danger",-1)])]),_:1}),i(e(pe),{tone:"accent",size:"small"},{default:l(()=>[...n[51]||(n[51]=[v("Small",-1)])]),_:1})])]),_:1},8,["context-code","code"]),i(I,{"section-id":"badge"})],512),[[z,w("badge")]]),T(t("section",Bi,[t("h2",null,s(e(o)("uiShowcase.sections.kbd.title")),1),t("p",Ai,s(e(o)("uiShowcase.sections.kbd.desc")),1),i(V,{"context-code":e(B),code:e(D).kbd},{default:l(()=>[t("div",Li,[i(e(Ue),null,{default:l(()=>[...n[52]||(n[52]=[v("⌘K",-1)])]),_:1}),i(e(Ue),null,{default:l(()=>[...n[53]||(n[53]=[v("/",-1)])]),_:1}),i(e(Ue),null,{default:l(()=>[...n[54]||(n[54]=[v("Esc",-1)])]),_:1}),i(e(Ue),{size:"small"},{default:l(()=>[...n[55]||(n[55]=[v("↑↓",-1)])]),_:1}),i(e(Ue),{size:"small"},{default:l(()=>[...n[56]||(n[56]=[v("↵",-1)])]),_:1})])]),_:1},8,["context-code","code"]),i(I,{"section-id":"kbd"})],512),[[z,w("kbd")]]),T(t("section",Pi,[t("h2",null,s(e(o)("uiShowcase.sections.tabs.title")),1),t("p",Fi,s(e(o)("uiShowcase.sections.tabs.desc")),1),i(V,{"context-code":e(B),code:e(D).tabs,"preview-class":"ui-showcase-stack"},{default:l(()=>[i(e(Xe),{modelValue:De.value,"onUpdate:modelValue":n[30]||(n[30]=u=>De.value=u),options:Me.value,"aria-label":e(o)("uiShowcase.sections.tabs.title")},null,8,["modelValue","options","aria-label"]),i(e(Xe),{modelValue:De.value,"onUpdate:modelValue":n[31]||(n[31]=u=>De.value=u),variant:"pill",options:Me.value,"aria-label":e(o)("uiShowcase.sections.tabs.title")},null,8,["modelValue","options","aria-label"])]),_:1},8,["context-code","code"]),i(I,{"section-id":"tabs"})],512),[[z,w("tabs")]]),T(t("section",Ri,[t("h2",null,s(e(o)("uiShowcase.sections.modal.title")),1),t("p",Ei,s(e(o)("uiShowcase.sections.modal.desc")),1),i(V,{"context-code":e(B),code:e(D).modal},{default:l(()=>[t("div",$i,[i(e(C),{type:"primary",size:"small",onClick:n[32]||(n[32]=u=>ge.value=!0)},{default:l(()=>[v(s(e(o)("uiShowcase.demos.modalTrigger")),1)]),_:1})]),i(e(bo),{open:ge.value,"onUpdate:open":n[35]||(n[35]=u=>ge.value=u),title:e(o)("uiShowcase.demos.modalTitle"),description:e(o)("uiShowcase.demos.modalDesc")},{footer:l(()=>[i(e(C),{size:"small",onClick:n[33]||(n[33]=u=>ge.value=!1)},{default:l(()=>[v(s(e(o)("actions.cancel")),1)]),_:1}),i(e(C),{size:"small",type:"primary",onClick:n[34]||(n[34]=u=>ge.value=!1)},{default:l(()=>[v(s(e(o)("actions.close")),1)]),_:1})]),default:l(()=>[t("p",null,s(e(o)("uiShowcase.demos.modalBody")),1)]),_:1},8,["open","title","description"])]),_:1},8,["context-code","code"]),i(I,{"section-id":"modal"})],512),[[z,w("modal")]]),T(t("section",Mi,[t("h2",null,s(e(o)("uiShowcase.sections.empty.title")),1),t("p",Oi,s(e(o)("uiShowcase.sections.empty.desc")),1),i(V,{"context-code":e(B),code:e(D).empty},{default:l(()=>[i(e(Uo),{compact:"",title:e(o)("uiShowcase.demos.emptyTitle"),description:e(o)("uiShowcase.demos.emptyDesc")},{actions:l(()=>[i(e(C),{size:"small",type:"primary",onClick:qe},{default:l(()=>[v(s(e(o)("actions.reset")),1)]),_:1})]),_:1},8,["title","description"])]),_:1},8,["context-code","code"]),i(I,{"section-id":"empty"})],512),[[z,w("empty")]]),T(t("section",Hi,[t("h2",null,s(e(o)("uiShowcase.sections.toast.title")),1),t("p",Ni,s(e(o)("uiShowcase.sections.toast.desc")),1),i(V,{"context-code":e(B),code:e(D).toast},{default:l(()=>[t("div",qi,[i(e(C),{size:"small",onClick:n[36]||(n[36]=u=>e(Te)(e(o)("uiShowcase.demos.noticeInfo"),{type:"info"}))},{default:l(()=>[...n[57]||(n[57]=[v(" Info ",-1)])]),_:1}),i(e(C),{size:"small",type:"primary",onClick:n[37]||(n[37]=u=>e(Te)(e(o)("uiShowcase.demos.noticeSuccess"),{type:"success"}))},{default:l(()=>[...n[58]||(n[58]=[v(" Success ",-1)])]),_:1}),i(e(C),{size:"small",type:"subtle",onClick:n[38]||(n[38]=u=>e(Te)(e(o)("uiShowcase.demos.noticeWarning"),{type:"warning"}))},{default:l(()=>[...n[59]||(n[59]=[v(" Warning ",-1)])]),_:1}),i(e(C),{size:"small",type:"danger",onClick:n[39]||(n[39]=u=>e(Te)(e(o)("uiShowcase.demos.noticeError"),{type:"error"}))},{default:l(()=>[...n[60]||(n[60]=[v(" Error ",-1)])]),_:1})])]),_:1},8,["context-code","code"]),i(I,{"section-id":"toast"})],512),[[z,w("toast")]]),T(t("section",Ki,[t("h2",null,s(e(o)("uiShowcase.sections.configOutput.title")),1),t("p",Wi,s(e(o)("uiShowcase.sections.configOutput.desc")),1),i(V,{"context-code":e(B),code:e(D).configOutput},{default:l(()=>[i(e(je),{summary:e(o)("uiShowcase.demos.configSummary"),content:cs},null,8,["summary"])]),_:1},8,["context-code","code"]),i(I,{"section-id":"configOutput"})],512),[[z,w("configOutput")]]),T(t("section",Gi,[t("h2",null,s(e(o)("uiShowcase.sections.kvResultPanel.title")),1),t("p",ji,s(e(o)("uiShowcase.sections.kvResultPanel.desc")),1),i(V,{"context-code":e(B),code:e(D).kvResultPanel},{default:l(()=>[i(We,{title:e(o)("uiShowcase.demos.kvPanelTitle")},{default:l(()=>[t("pre",Qi,s(e(o)("uiShowcase.demos.kvPanelPre")),1)]),_:1},8,["title"])]),_:1},8,["context-code","code"]),i(I,{"section-id":"kvResultPanel"})],512),[[z,w("kvResultPanel")]]),T(t("section",Yi,[t("h2",null,s(e(o)("uiShowcase.sections.claimList.title")),1),t("p",Zi,s(e(o)("uiShowcase.sections.claimList.desc")),1),i(V,{"context-code":e(B),code:e(D).claimList},{default:l(()=>[i(We,null,{default:l(()=>[i(xo,{items:ho})]),_:1})]),_:1},8,["context-code","code"]),i(I,{"section-id":"claimList"})],512),[[z,w("claimList")]]),T(t("section",Xi,[t("h2",null,s(e(o)("uiShowcase.sections.copyActions.title")),1),t("p",Ji,s(e(o)("uiShowcase.sections.copyActions.desc")),1),i(V,{"context-code":e(B),code:e(D).copyActions},{default:l(()=>[i(Ke,{text:"demo-copy-text",label:e(o)("uiShowcase.demos.copyMain"),extras:ro.value},null,8,["label","extras"])]),_:1},8,["context-code","code"]),i(I,{"section-id":"copyActions"})],512),[[z,w("copyActions")]]),T(t("section",es,[t("h2",null,s(e(o)("uiShowcase.sections.backToTop.title")),1),t("p",os,s(e(o)("uiShowcase.sections.backToTop.desc")),1),i(V,{"context-code":e(B),code:e(D).backToTop},{default:l(()=>[t("div",ts,[t("div",is,[(y(),_(O,null,q(10,u=>t("p",{key:u},s(e(o)("uiShowcase.demos.backToTopParagraph")),1)),64))]),i(vo,{variant:"embedded",threshold:80})])]),_:1},8,["context-code","code"]),i(I,{"section-id":"backToTop"})],512),[[z,w("backToTop")]]),T(t("section",ss,[t("h2",null,s(e(o)("uiShowcase.sections.highlight.title")),1),t("p",ns,s(e(o)("uiShowcase.sections.highlight.desc")),1),i(V,{"context-code":e(B),code:e(D).highlight},{default:l(()=>[t("p",as,[i(So,{text:e(o)("uiShowcase.demos.highlightSample"),tokens:ao.value},null,8,["text","tokens"])])]),_:1},8,["context-code","code"]),i(I,{"section-id":"highlight"})],512),[[z,w("highlight")]])])])])}}},Ls=Ce(ds,[["__scopeId","data-v-97fb2a37"]]);export{Ls as default};
