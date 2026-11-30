import { useEffect, useRef, useState } from 'react';
import { initCt } from '@/lib/dots';
import { site } from '@/data/content';
export default function CtSection(){
 const section=useRef<HTMLDivElement>(null),host=useRef<HTMLDivElement>(null),slice=useRef<HTMLCanvasElement>(null),slider=useRef<HTMLInputElement>(null);
 const [z,setZ]=useState(0),[failed,setFailed]=useState(false);
 useEffect(()=>{if(!section.current||!host.current||!slice.current||!slider.current)return;return initCt({host:host.current,section:section.current,slice:slice.current,slider:slider.current,onZ:setZ,onFail:()=>setFailed(true)});},[]);
 return <div className={`ct ${failed?'ct-unavailable':''}`} ref={section}>
  <div className="wrap ct-stick">
   <div className="vol" ref={host} role="img" aria-label={site.ct.volumeLabel}/>
   <div className="ct-side"><div className="label">{site.ct.label}</div><h2>{site.ct.title}</h2><div className="prose"><p>{site.ct.body}</p></div>
    <figure className="slice-wrap"><canvas className="slice" ref={slice} width={366} height={303} role="img" aria-label={site.ct.sliceLabel}/>
     <figcaption><span><b>{site.ct.fig}</b> <span className="desktop-ct-caption">{site.ct.caption}</span><span className="mobile-ct-caption">{site.ct.mobileCaption}</span></span><span className="step">{site.ct.z(z)}</span></figcaption>
     <input ref={slider} className="slice-slider" type="range" min={0} max={100} defaultValue={50} aria-label={site.ct.sliderLabel}/>
    </figure>
   </div>
  </div>
 </div>;
}
