import { useEffect, useRef } from "react";

const vertex = `
attribute vec2 position;
void main(){ gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragment = `
precision mediump float;
uniform vec2 resolution;
uniform float time;
uniform vec2 pointer;

void main(){
 vec2 uv=(gl_FragCoord.xy-.5*resolution)/min(resolution.x,resolution.y);
 uv-=pointer*.035;
 float r=length(uv);
 float radius=.355;
 float z=sqrt(max(0.,radius*radius-r*r));
 vec3 col=vec3(0.);
 float halo=exp(-max(r-radius,0.)*19.)*.11;
 col+=vec3(.20,.25,.75)*halo;
 if(r<radius){
  vec3 n=normalize(vec3(uv,z));
  vec3 light=normalize(vec3(-.48,.68,.95));
  float diffuse=max(dot(n,light),0.);
  float fresnel=pow(1.-max(n.z,0.),3.2);
  float spec=pow(max(dot(reflect(-light,n),vec3(0.,0.,1.)),0.),48.);
  float latitude=sin((n.y+time*.025)*18.)*.018;
  vec3 navy=vec3(.025,.055,.16);
  vec3 cobalt=vec3(.10,.28,.62);
  vec3 silver=vec3(.40,.68,.82);
  vec3 base=mix(navy,cobalt,smoothstep(-.65,.72,n.y+latitude));
  base=mix(base,silver,smoothstep(.48,.95,diffuse)*.34);
  col=base*(.24+diffuse*.82)+vec3(.22,.52,.92)*fresnel*.72+vec3(.72,.88,1.)*spec*.9;
  float rim=pow(1.-max(n.z,0.),8.);
  col+=vec3(.12,.58,.88)*rim*.42;
 }
 // Three restrained orbital arcs; no expensive ray marching or noise.
 float a=atan(uv.y,uv.x);
 for(int i=0;i<2;i++){
  float k=float(i);
  float wave=abs(r-(.49+k*.105+sin(a*2.+time*.18+k)*.012));
  col+=exp(-wave*180.)*vec3(.10,.24,.58)*(.16-k*.035);
 }
 float vignette=1.-smoothstep(.52,.9,r)*.35;
 col*=vignette;
 float alpha=clamp(max(max(col.r,col.g),col.b)*1.7,0.,1.);
 gl_FragColor=vec4(col,alpha);
}
`;;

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
  let frame=0, start=performance.now(), px=0,py=0,active=true,visible=true,lastFrame=0;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const resize=()=>{const dpr=Math.min(window.devicePixelRatio||1,1)*.78;const w=Math.max(1,Math.floor(canvas.clientWidth*dpr)),h=Math.max(1,Math.floor(canvas.clientHeight*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}};
  const move=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();px=((e.clientX-r.left)/r.width-.5)*2;py=((e.clientY-r.top)/r.height-.5)*-2;};
  canvas.addEventListener("pointermove",move,{passive:true});
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
  const draw=(now:number)=>{if(!active||!visible)return;if(now-lastFrame>=33){resize();gl.uniform2f(res,canvas.width,canvas.height);gl.uniform1f(tm,reduced?0:(now-start)/1000);gl.uniform2f(ptr,px,py);gl.drawArrays(gl.TRIANGLES,0,6);lastFrame=now;}if(!reduced)frame=requestAnimationFrame(draw);};
  const inView=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false;if(visible&&active&&!reduced){cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);}else cancelAnimationFrame(frame);});
  inView.observe(canvas);
  const visibility=()=>{active=!document.hidden;if(active&&!reduced)frame=requestAnimationFrame(draw);else cancelAnimationFrame(frame);};
  document.addEventListener("visibilitychange",visibility);frame=requestAnimationFrame(draw);
  return()=>{active=false;cancelAnimationFrame(frame);observer.disconnect();inView.disconnect();canvas.removeEventListener("pointermove",move);document.removeEventListener("visibilitychange",visibility);gl.deleteProgram(program);gl.deleteBuffer(buffer);gl.deleteShader(vs);gl.deleteShader(fs);};
 },[]);
 return <canvas ref={canvasRef} className="spatial-scene" aria-hidden="true"/>;
}
