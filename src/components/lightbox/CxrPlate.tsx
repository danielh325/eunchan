import { useEffect, useRef, useState } from 'react';
import cxrUrl from '@/assets/cxr.jpg';
import { initCxr } from '@/lib/dots';
import { site } from '@/data/content';
import { Button } from '@/components/ui/button';
export default function CxrPlate(){
 const plate=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null),ring=useRef<SVGPathElement>(null),tick=useRef<SVGPathElement>(null),note=useRef<SVGTextElement>(null),sample=useRef<()=>void>(()=>{});
 const [step,setStep]=useState(50),[failed,setFailed]=useState(false);
 useEffect(()=>{if(!plate.current||!canvas.current||!ring.current||!tick.current||!note.current)return;const controller=initCxr({plate:plate.current,canvas:canvas.current,marks:[ring.current,tick.current,note.current],src:cxrUrl,onStep:setStep,onFail:()=>setFailed(true)});sample.current=controller.sample;return controller.cleanup;},[]);
 return <figure>
  <div className="plate" ref={plate}>
   {failed&&<img className="cxr-fallback" src={cxrUrl} alt={site.cxr.alt}/>}
   <canvas ref={canvas} aria-hidden="true" className={failed?'invisible':''}/>
   <svg viewBox="0 0 961 1100" aria-hidden="true">
    <path ref={ring} className="pencil" d="M 600 250 C 690 222, 780 262, 776 352 C 772 432, 686 470, 612 452 C 548 436, 530 360, 556 300 C 566 278, 584 262, 610 254"/>
    <path ref={tick} className="pencil" d="M 760 470 L 830 560"/>
    <text ref={note} className="pencil-text" x="560" y="610">{site.cxr.note}</text>
   </svg>
  </div>
  <figcaption><span><b>{site.cxr.fig}</b> {site.cxr.caption}</span><span className="caption-controls"><span className="step">{site.cxr.step(step)}</span><br/><Button variant="link" className="resample" onClick={()=>{if(!failed)sample.current();}} disabled={failed}>{site.cxr.again}</Button></span></figcaption>
 </figure>;
}
