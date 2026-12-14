import { useEffect, useRef } from "react";

type Particle={x:number;y:number;z:number;speed:number;phase:number;size:number};

export default function InteractiveBackdrop(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;
  const ctx=canvas.getContext("2d",{alpha:true});if(!ctx)return;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const points:Particle[]=Array.from({length:46},(_,i)=>({x:Math.random(),y:Math.random(),z:.25+Math.random()*.75,speed:.08+Math.random()*.18,phase:i*1.7,size:.7+Math.random()*1.5}));
  let width=1,height=1,raf=0,last=0,visible=true,active=true,mx=0,my=0,targetX=0,targetY=0;
  const resize=()=>{const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,.85);width=Math.max(1,rect.width);height=Math.max(1,rect.height);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);};
  const move=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();targetX=(e.clientX-r.left)/r.width-.5;targetY=(e.clientY-r.top)/r.height-.5;};
  const draw=(now:number)=>{
   if(!active||!visible)return;
   if(now-last>40){
    const t=now*.00015;mx+=(targetX-mx)*.035;my+=(targetY-my)*.035;
    ctx.clearRect(0,0,width,height);
    const cx=width*.5+mx*24,cy=height*.5+my*18;
    // Perspective rings form a quiet spatial portal behind the product map.
    for(let i=0;i<3;i++){
     ctx.save();ctx.translate(cx,cy);ctx.rotate((i-1)*.34+t*(i%2?-.08:.07));ctx.scale(1,.48);
     ctx.beginPath();ctx.ellipse(0,0,width*(.25+i*.095),height*(.19+i*.055),0,0,Math.PI*2);
     ctx.strokeStyle=i===1?"rgba(130,143,255,.15)":"rgba(89,197,235,.09)";ctx.lineWidth=1;ctx.stroke();ctx.restore();
    }
    const projected=points.map(p=>{
     p.x+=Math.sin(t*3+p.phase)*.00013*p.speed;
     p.y+=Math.cos(t*2+p.phase)*.00012*p.speed;
     if(p.x<0)p.x=1;if(p.x>1)p.x=0;if(p.y<0)p.y=1;if(p.y>1)p.y=0;
     return {x:p.x*width+(mx*20*p.z),y:p.y*height+(my*16*p.z),z:p.z,size:p.size};
    });
    for(let i=0;i<projected.length;i++)for(let j=i+1;j<projected.length;j++){
     const a=projected[i],b=projected[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
     if(d<105){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle="rgba(123,151,255,"+(1-d/105)*.14+")";ctx.lineWidth=.7;ctx.stroke();}
    }
    for(const p of projected){ctx.beginPath();ctx.arc(p.x,p.y,p.size*p.z,0,Math.PI*2);ctx.fillStyle="rgba(164,190,255,"+(.18+p.z*.38)+")";ctx.fill();}
    const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.min(width,height)*.42);glow.addColorStop(0,"rgba(94,105,255,.12)");glow.addColorStop(1,"rgba(94,105,255,0)");ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
    last=now;
   }
   if(!reduced)raf=requestAnimationFrame(draw);
  };
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
  const io=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false;if(visible&&!reduced){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);}else cancelAnimationFrame(raf);});
  io.observe(canvas);canvas.addEventListener("pointermove",move,{passive:true});
  const visibility=()=>{active=!document.hidden;if(active&&visible&&!reduced){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);}else cancelAnimationFrame(raf);};
  document.addEventListener("visibilitychange",visibility);raf=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(raf);observer.disconnect();io.disconnect();canvas.removeEventListener("pointermove",move);document.removeEventListener("visibilitychange",visibility);};
 },[]);
 return <canvas ref={ref} className="interactive-backdrop" aria-hidden="true"/>;
}
