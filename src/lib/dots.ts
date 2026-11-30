import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const tokenColor = (name:string) => new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
export const alphaBar = (t:number) => t <= 0 ? 1 : Math.cos((Math.max(0,t)+0.008)/1.008*Math.PI/2)**2;
export const reconstructionT = (p:number) => Math.pow(1-Math.min(1,Math.max(0,p)),2.2);
export const DIM = {x:122,y:101,z:112,cols:12};
const W = {x:1.22,y:1.12,z:1.01};
function gauss(){let u=0;while(!u)u=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*Math.random());}
function loadImage(src:string){return new Promise<HTMLImageElement>((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(new Error('Image unavailable'));im.src=src;});}
const dotVert = `
attribute vec3 target; attribute vec3 eps; attribute float lum; attribute float phase; attribute float hot;
uniform float ab; uniform float time; uniform float size; uniform float noiseScale; uniform float slice; uniform float useSlice; uniform float opaque;
varying float vLum; varying float vSpark; varying float vHot;
void main(){
 float a=sqrt(ab), s=sqrt(1.-ab);
 vec3 p=a*target+s*eps*noiseScale;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;
 vLum=mix(0.45,lum,a);
 float tw=pow(max(0.,sin(time*0.9+phase*6.2831)),60.);
 vSpark=tw*smoothstep(0.6,0.95,lum)*a;
 vHot=useSlice*hot*(1.-smoothstep(0.004,0.012,abs(target.y-slice)));
 float persp=useSlice>.5?(3.2/-mv.z):1.;
 gl_PointSize=size*persp*(opaque>.5?1.+0.8*vSpark:0.75+0.5*lum*a+1.2*vSpark);
}`;
const dotFrag = `
uniform vec3 ink; uniform vec3 mark; uniform vec3 film; uniform float alphaScale; uniform float opaque;
varying float vLum; varying float vSpark; varying float vHot;
void main(){
 vec2 c=gl_PointCoord*2.-1.;float r=dot(c,c);if(r>1.)discard;
 float soft=1.-smoothstep(0.25,1.,r);
 if(opaque>.5){
 vec3 col=mix(film,ink,pow(clamp(vLum,0.,1.),0.92))+vSpark*0.55;
 gl_FragColor=vec4(col,1.-smoothstep(0.55,1.,r));return;}
 vec3 col=mix(ink,mark,vHot);
 float a=soft*clamp(pow(vLum,1.35)*alphaScale+vSpark*0.9+vHot*0.8,0.,1.);
 gl_FragColor=vec4(col*(1.+vSpark*0.6),a);
}`;
function makeMaterial(){return new THREE.ShaderMaterial({uniforms:{ab:{value:0},time:{value:0},size:{value:2},noiseScale:{value:1},slice:{value:-9},useSlice:{value:0},ink:{value:tokenColor('--plate-ink')},mark:{value:tokenColor('--mark')},film:{value:tokenColor('--film')},alphaScale:{value:1},opaque:{value:0}},vertexShader:dotVert,fragmentShader:dotFrag,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});}
function geometry(tgt:number[],eps:number[],lum:number[],phase:number[],hot:number[]){const g=new THREE.BufferGeometry();for(const [name,data,n] of [['position',tgt,3],['target',tgt,3],['eps',eps,3],['lum',lum,1],['phase',phase,1],['hot',hot,1]] as [string,number[],number][]){g.setAttribute(name,new THREE.Float32BufferAttribute(data,n));}return g;}
type CxrOptions = {plate:HTMLElement;canvas:HTMLCanvasElement;marks:[SVGPathElement,SVGPathElement,SVGTextElement];src:string;onStep:(t:number)=>void;onFail:()=>void};
export function initCxr(o:CxrOptions){
 let disposed=false,renderer:THREE.WebGLRenderer|undefined,g:THREE.BufferGeometry|undefined,mat:THREE.ShaderMaterial|undefined,observer:IntersectionObserver|undefined,resize:ResizeObserver|undefined;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let visible=false,started=false,running=false,t=reduced?0:1,elapsed=0,last=0;
 function showMarks(on:boolean){o.marks.forEach((m,i)=>{if(m instanceof SVGTextElement){m.style.transition=on&&!reduced?'opacity .5s ease 1.3s':'none';m.style.opacity=on?'1':'0';}else{const length=m.getTotalLength();m.style.strokeDasharray=String(length);m.style.transition=on&&!reduced?`stroke-dashoffset ${i?0.35:0.9}s ease ${i*0.8}s`:'none';m.style.strokeDashoffset=on?'0':String(length);}});}
 function sample(){showMarks(reduced);t=reduced?0:1;elapsed=-350;last=0;running=!reduced;o.onStep(reduced?0:50);}
 showMarks(reduced);
 void (async()=>{try{
 const img=await loadImage(o.src);if(disposed)return;
 const GW=innerWidth<700?240:380,GH=Math.round(GW*img.height/img.width),c=document.createElement('canvas');c.width=GW;c.height=GH;
 const cx=c.getContext('2d',{willReadFrequently:true});if(!cx)throw new Error('Canvas unavailable');cx.drawImage(img,0,0,GW,GH);const px=cx.getImageData(0,0,GW,GH).data,aspect=GW/GH;
 const tgt:number[]=[],eps:number[]=[],lum:number[]=[],ph:number[]=[],hot:number[]=[];
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const jx=(Math.random()-.5)*.5,jy=(Math.random()-.5)*.5;tgt.push(((x+.5+jx)/GW*2-1)*aspect,1-(y+.5+jy)/GH*2,0);eps.push(gauss()*aspect*.55,gauss()*.55,0);lum.push(px[(y*GW+x)*4]/255);ph.push(Math.random());hot.push(0);}
 g=geometry(tgt,eps,lum,ph,hot);mat=makeMaterial();mat.uniforms.opaque.value=1;mat.blending=THREE.NormalBlending;
 const material=mat,scene=new THREE.Scene();scene.add(new THREE.Points(g,mat));const cam=new THREE.OrthographicCamera(-aspect,aspect,1,-1,-1,1);
 renderer=new THREE.WebGLRenderer({canvas:o.canvas,antialias:false,alpha:true});const r=renderer;r.setPixelRatio(Math.min(devicePixelRatio,2));
 resize=new ResizeObserver(()=>{const b=o.plate.getBoundingClientRect();r.setSize(b.width,b.height,false);material.uniforms.size.value=b.width/GW*r.getPixelRatio()*1.7;});resize.observe(o.plate);
 observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;last=0;if(visible&&!started){started=true;sample();}});observer.observe(o.plate);
 r.setAnimationLoop(now=>{if(!visible){last=0;return;}if(running){if(last)elapsed+=now-last;const p=Math.min(1,Math.max(0,elapsed/3600));t=reconstructionT(p);if(p>=1){running=false;t=0;showMarks(true);}o.onStep(Math.round(t*50));}last=now;material.uniforms.ab.value=alphaBar(Math.max(0,t));material.uniforms.time.value=reduced?0:now/1000;r.render(scene,cam);});
 }catch{if(!disposed){renderer?.setAnimationLoop(null);renderer?.dispose();g?.dispose();mat?.dispose();showMarks(true);o.onStep(0);o.onFail();}}})();
 return {sample,cleanup(){disposed=true;observer?.disconnect();resize?.disconnect();renderer?.setAnimationLoop(null);g?.dispose();mat?.dispose();renderer?.dispose();}};
}
type CtOptions={host:HTMLElement;section:HTMLElement;slice:HTMLCanvasElement;slider:HTMLInputElement;onZ:(mm:number)=>void;onFail:()=>void};
export function initCt(o:CtOptions){
 let disposed=false,renderer:THREE.WebGLRenderer|undefined,g:THREE.BufferGeometry|undefined,mat:THREE.ShaderMaterial|undefined,controls:OrbitControls|undefined,observer:IntersectionObserver|undefined,resize:ResizeObserver|undefined;
 let drawSlice:((z:number)=>void)|undefined,visible=false,born=false,elapsed=0,last=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const mobile=()=>innerWidth<860;
 function setProgress(p:number){const s=.92-Math.min(1,Math.max(0,p))*.84;if(mat)mat.uniforms.slice.value=(s-.5)*W.y;drawSlice?.(Math.min(DIM.z-1,Math.round(s*(DIM.z-1))));}
 function onScroll(){if(mobile())return;const r=o.section.getBoundingClientRect(),span=r.height-innerHeight;setProgress(span>0?Math.min(1,Math.max(0,-r.top/span)):.5);}
 function onSlider(){setProgress(Number(o.slider.value)/100);}
 function onResize(){if(mobile())onSlider();else onScroll();}
 window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onResize);o.slider.addEventListener('input',onSlider);
 void (async()=>{try{
 const atlas=await loadImage('/ct-atlas.png');if(disposed)return;
 const c=document.createElement('canvas');c.width=atlas.width;c.height=atlas.height;const cx=c.getContext('2d',{willReadFrequently:true}),sx=o.slice.getContext('2d');if(!cx||!sx)throw new Error('Canvas unavailable');cx.drawImage(atlas,0,0);
 const px=cx.getImageData(0,0,c.width,c.height).data;
 const V=(x:number,y:number,z:number)=>px[((Math.floor(z/DIM.cols)*DIM.y+y)*c.width+(z%DIM.cols)*DIM.x+x)*4];const HU=(v:number)=>v/255*2000-1000;
 drawSlice=(z)=>{sx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--slice-bg').trim();sx.fillRect(0,0,o.slice.width,o.slice.height);sx.filter='contrast(1.35) brightness(0.95)';sx.drawImage(atlas,(z%DIM.cols)*DIM.x,Math.floor(z/DIM.cols)*DIM.y,DIM.x,DIM.y,0,0,o.slice.width,o.slice.height);sx.filter='none';o.onZ(z*3);};onResize();
 const tgt:number[]=[],eps:number[]=[],lum:number[]=[],ph:number[]=[],hot:number[]=[];
 const push=(x:number,y:number,z:number,L:number,k:number)=>{for(let i=0;i<k;i++){tgt.push(((x+Math.random())/DIM.x-.5)*W.x,((z+Math.random())/DIM.z-.5)*W.y,(.5-(y+Math.random())/DIM.y)*W.z);eps.push(gauss()*.5,gauss()*.5,gauss()*.5);lum.push(L);ph.push(Math.random());hot.push(1);}};
 for(let z=0;z<DIM.z;z++)for(let y=1;y<86;y++)for(let x=3;x<DIM.x-3;x++){const h=HU(V(x,y,z));if(h>200){push(x,y,z,.5+.5*Math.min(1,(h-200)/600),2);continue;}if(h>-200){const edge=HU(V(x+1,y,z))<-400||HU(V(x-1,y,z))<-400||HU(V(x,y+1,z))<-400||HU(V(x,y-1,z))<-400;if(edge){if(Math.random()<.6)push(x,y,z,.3,1);}else if(Math.random()<.012)push(x,y,z,.16,1);}}
 g=geometry(tgt,eps,lum,ph,hot);mat=makeMaterial();mat.uniforms.useSlice.value=1;mat.uniforms.alphaScale.value=.42;onResize();const material=mat;
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});const r=renderer;r.setPixelRatio(Math.min(devicePixelRatio,1.75));o.host.appendChild(r.domElement);r.domElement.setAttribute('aria-hidden','true');
 const scene=new THREE.Scene();scene.add(new THREE.Points(g,mat));const cam=new THREE.PerspectiveCamera(30,1,.1,20);cam.position.set(1.6,.35,3.2);
 controls=new OrbitControls(cam,r.domElement);const orbit=controls;orbit.enableZoom=false;orbit.enablePan=false;orbit.autoRotate=!reduced;orbit.autoRotateSpeed=.6;orbit.enableDamping=true;
 resize=new ResizeObserver(()=>{const b=o.host.getBoundingClientRect();r.setSize(b.width,b.height,false);cam.aspect=b.width/b.height;cam.updateProjectionMatrix();material.uniforms.size.value=Math.max(1.4,b.height/400)*r.getPixelRatio();});resize.observe(o.host);
 observer=new IntersectionObserver(e=>{visible=e[0].isIntersecting;last=0;if(visible)born=true;},{threshold:.25});observer.observe(o.host);
 r.setAnimationLoop(now=>{if(!visible){last=0;return;}if(last)elapsed+=now-last;last=now;const p=born?Math.min(1,elapsed/2400):0;material.uniforms.ab.value=reduced?1:alphaBar(Math.pow(1-p,1.6));material.uniforms.time.value=reduced?0:now/1000;orbit.update();r.render(scene,cam);});
 }catch{if(!disposed){renderer?.setAnimationLoop(null);renderer?.domElement.remove();renderer?.dispose();g?.dispose();mat?.dispose();o.onFail();}}})();
 return ()=>{disposed=true;window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onResize);o.slider.removeEventListener('input',onSlider);observer?.disconnect();resize?.disconnect();controls?.dispose();renderer?.setAnimationLoop(null);renderer?.domElement.remove();g?.dispose();mat?.dispose();renderer?.dispose();};
}
