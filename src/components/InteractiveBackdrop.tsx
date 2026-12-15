import { useEffect, useRef } from "react";

type DriftPoint = { x:number; y:number; size:number; speed:number; phase:number };

export default function InteractiveBackdrop(){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current;
    if(!canvas)return;
    const ctx=canvas.getContext("2d",{alpha:true});
    if(!ctx)return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dust:DriftPoint[]=Array.from({length:34},(_,i)=>({
      x:Math.random(),y:Math.random(),size:.45+Math.random()*1.1,
      speed:.035+Math.random()*.09,phase:i*1.91
    }));
    let width=1,height=1,raf=0,last=0,visible=true,active=true,mx=0,my=0,targetX=0,targetY=0;
    const resize=()=>{
      const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,1.25);
      width=Math.max(1,rect.width);height=Math.max(1,rect.height);
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
    };
    const move=(event:PointerEvent)=>{
      targetX=(event.clientX/Math.max(1,window.innerWidth)-.5)*2;
      targetY=(event.clientY/Math.max(1,window.innerHeight)-.5)*2;
    };
    const cubic=(p0:number,p1:number,p2:number,p3:number,t:number)=>{
      const u=1-t;
      return u*u*u*p0+3*u*u*t*p1+3*u*t*t*p2+t*t*t*p3;
    };
    const draw=(now:number)=>{
      if(!active||!visible)return;
      if(now-last>30){
        const time=now*.00012;
        mx+=(targetX-mx)*.035;my+=(targetY-my)*.035;
        ctx.clearRect(0,0,width,height);

        const glow=ctx.createRadialGradient(width*(.7+mx*.035),height*(.34+my*.025),0,width*.7,height*.38,Math.max(width,height)*.7);
        glow.addColorStop(0,"rgba(79,116,211,.12)");
        glow.addColorStop(.48,"rgba(61,164,168,.045)");
        glow.addColorStop(1,"rgba(8,13,25,0)");
        ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);

        ctx.save();
        ctx.translate(mx*15,my*11);
        const cx=width*.72,cy=height*.39;
        for(let i=0;i<3;i++){
          ctx.save();ctx.translate(cx,cy);ctx.rotate(time*(i===1?-.12:.08)+(i-1)*.42);ctx.scale(1,.43);
          ctx.beginPath();ctx.ellipse(0,0,width*(.23+i*.09),height*(.2+i*.065),0,0,Math.PI*2);
          ctx.strokeStyle=i===1?"rgba(128,163,231,.15)":"rgba(106,205,198,.09)";
          ctx.lineWidth=1;ctx.stroke();ctx.restore();
        }

        for(let i=0;i<3;i++){
          const offset=(i-1)*.115;
          const p0={x:-width*.08,y:height*(.28+offset)};
          const p1={x:width*(.22+offset),y:height*(.02+offset*.25)};
          const p2={x:width*(.68-offset),y:height*(.88-offset*.3)};
          const p3={x:width*1.08,y:height*(.48-offset)};
          ctx.beginPath();ctx.moveTo(p0.x,p0.y);
          ctx.bezierCurveTo(p1.x,p1.y,p2.x,p2.y,p3.x,p3.y);
          const line=ctx.createLinearGradient(p0.x,p0.y,p3.x,p3.y);
          line.addColorStop(0,"rgba(125,151,222,0)");
          line.addColorStop(.45,"rgba(125,151,222,.12)");
          line.addColorStop(1,"rgba(111,210,203,.02)");
          ctx.strokeStyle=line;ctx.lineWidth=1;ctx.stroke();
          const u=(time*(.12+i*.025)+i*.29)%1;
          const px=cubic(p0.x,p1.x,p2.x,p3.x,u);
          const py=cubic(p0.y,p1.y,p2.y,p3.y,u);
          ctx.beginPath();ctx.arc(px,py,1.7,0,Math.PI*2);
          ctx.fillStyle="rgba(143,221,215,.72)";ctx.fill();
          ctx.beginPath();ctx.arc(px,py,7,0,Math.PI*2);
          ctx.fillStyle="rgba(110,199,198,.08)";ctx.fill();
        }
        ctx.restore();

        for(const p of dust){
          p.y-=p.speed*.0008;
          p.x+=Math.sin(time*2+p.phase)*.00009;
          if(p.y<-.02)p.y=1.02;
          if(p.x<-.02)p.x=1.02;if(p.x>1.02)p.x=-.02;
          const alpha=.12+(.5+.5*Math.sin(time*2+p.phase))*.22;
          ctx.beginPath();ctx.arc(p.x*width+mx*8,p.y*height+my*6,p.size,0,Math.PI*2);
          ctx.fillStyle="rgba(186,207,241,"+alpha+")";ctx.fill();
        }
        last=now;
      }
      if(!reduced)raf=requestAnimationFrame(draw);
    };
    const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
    const io=new IntersectionObserver(entries=>{
      visible=entries[0]?.isIntersecting??false;
      if(visible&&!reduced){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);}
      else cancelAnimationFrame(raf);
    });
    io.observe(canvas);
    window.addEventListener("pointermove",move,{passive:true});
    const visibility=()=>{
      active=!document.hidden;
      if(active&&visible&&!reduced){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);}
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange",visibility);
    raf=requestAnimationFrame(draw);
    return()=>{
      cancelAnimationFrame(raf);observer.disconnect();io.disconnect();
      window.removeEventListener("pointermove",move);
      document.removeEventListener("visibilitychange",visibility);
    };
  },[]);
  return <canvas ref={ref} className="interactive-backdrop" aria-hidden="true"/>;
}
