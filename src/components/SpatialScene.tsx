import { useEffect, useRef } from "react";

const vertex = `
attribute vec2 position;
void main(){ gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragment = `
precision highp float;
uniform vec2 resolution;
uniform float time;
uniform vec2 pointer;

float hash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){
 vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float sphere(vec3 p,float r){return length(p)-r;}
float scene(vec3 p){
 vec3 q=p;
 q.xz=mat2(cos(time*.16),-sin(time*.16),sin(time*.16),cos(time*.16))*q.xz;
 float d=sphere(q, .76);
 float n=noise(q*4.2+time*.16)*.032+noise(q*8.-time*.12)*.012;
 return d+n;
}
vec3 normalAt(vec3 p){ vec2 e=vec2(.002,0.); return normalize(vec3(scene(p+e.xyy)-scene(p-e.xyy),scene(p+e.yxy)-scene(p-e.yxy),scene(p+e.yyx)-scene(p-e.yyx))); }
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*resolution)/min(resolution.x,resolution.y);
 vec2 m=pointer*.12;
 vec3 ro=vec3(0.,0.,3.45), rd=normalize(vec3(uv-m,-1.8));
 float t=0.; float hit=0.;
 for(int i=0;i<90;i++){ vec3 p=ro+rd*t; float d=scene(p); if(d<.003){hit=1.;break;} t+=d*.72; if(t>7.)break; }
 vec3 col=vec3(0.);
 float glow=exp(-length(uv)*2.5);
 col+=vec3(.10,.10,.38)*glow*.45;
 if(hit>.5){
  vec3 p=ro+rd*t, n=normalAt(p), light=normalize(vec3(-.7,.8,1.2));
  float diff=max(dot(n,light),0.);
  float fres=pow(1.-max(dot(n,-rd),0.),3.);
  float bands=sin(atan(p.z,p.x)*8.+p.y*12.+time*.7)*.5+.5;
  vec3 base=mix(vec3(.12,.18,.52),vec3(.25,.78,.88),smoothstep(-.4,.8,n.y+bands*.18));
  col=base*(.18+diff*.9)+vec3(.36,.24,1.)*fres*1.35;
  col+=vec3(.18,.48,1.)*pow(max(dot(reflect(-light,n),-rd),0.),28.)*.8;
 }
 // orbital light paths and drifting particles
 for(int i=0;i<3;i++){
  float fi=float(i);
  float a=atan(uv.y,uv.x)+time*(.12+fi*.025);
  float radius=length(uv);
  float target=.95+fi*.16+sin(a*2.+time*.25)*.035;
  float ring=exp(-abs(radius-target)*95.)*(.18+fi*.08);
  col+=ring*mix(vec3(.28,.25,1.),vec3(.16,.78,1.),fi/2.);
 }
 for(int i=0;i<42;i++){
  float fi=float(i);
  vec2 pos=vec2(fract(hash(vec3(fi,2.,1.))+time*(.008+mod(fi,4.)*.002)),fract(hash(vec3(fi,7.,3.))+fi*.013))-.5;
  float star=exp(-length(uv-pos)*650.)*(.18+.35*sin(time*1.5+fi));
  col+=star*vec3(.48,.66,1.);
 }
 col*=1.-smoothstep(.55,1.1,length(uv))*.45;
 float alpha=clamp(max(max(col.r,col.g),col.b)*1.35,0.,1.);\n gl_FragColor=vec4(col,alpha);
}
`;

export default function SpatialScene(){
 const canvasRef=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=canvasRef.current; if(!canvas)return;
  const gl=canvas.getContext("webgl",{alpha:true,antialias:false,powerPreference:"low-power"});
  if(!gl)return;
  const compile=(type:number,source:string)=>{const s=gl.createShader(type)!;gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null;}return s;};
  const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);if(!vs||!fs)return;
  const program=gl.createProgram()!;gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
  gl.useProgram(program);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(program,"position");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const res=gl.getUniformLocation(program,"resolution"),tm=gl.getUniformLocation(program,"time"),ptr=gl.getUniformLocation(program,"pointer");
  let frame=0, start=performance.now(), px=0,py=0,active=true;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const resize=()=>{const dpr=Math.min(window.devicePixelRatio||1,1.5);const w=Math.max(1,Math.floor(canvas.clientWidth*dpr)),h=Math.max(1,Math.floor(canvas.clientHeight*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}};
  const move=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();px=((e.clientX-r.left)/r.width-.5)*2;py=((e.clientY-r.top)/r.height-.5)*-2;};
  canvas.addEventListener("pointermove",move,{passive:true});
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
  const draw=(now:number)=>{if(!active)return;resize();gl.uniform2f(res,canvas.width,canvas.height);gl.uniform1f(tm,reduced?0:(now-start)/1000);gl.uniform2f(ptr,px,py);gl.drawArrays(gl.TRIANGLES,0,6);if(!reduced)frame=requestAnimationFrame(draw);};
  const visibility=()=>{active=!document.hidden;if(active&&!reduced)frame=requestAnimationFrame(draw);else cancelAnimationFrame(frame);};
  document.addEventListener("visibilitychange",visibility);frame=requestAnimationFrame(draw);
  return()=>{active=false;cancelAnimationFrame(frame);observer.disconnect();canvas.removeEventListener("pointermove",move);document.removeEventListener("visibilitychange",visibility);gl.deleteProgram(program);gl.deleteBuffer(buffer);gl.deleteShader(vs);gl.deleteShader(fs);};
 },[]);
 return <canvas ref={canvasRef} className="spatial-scene" aria-hidden="true"/>;
}
