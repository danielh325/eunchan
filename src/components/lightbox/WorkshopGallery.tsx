import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Button } from '@/components/ui/button';
import { site } from '@/data/content';
export default function WorkshopGallery(){
 const [active,setActive]=useState<number|null>(null);const image=active===null?undefined:site.gallery[active];
 return <section><div className="wrap"><div className="sec-head"><div className="label">{site.headings.gallery}</div></div>
  <div className="workshop-grid">{site.gallery.map((photo,i)=><figure key={photo.src}><Button variant="ghost" className="gallery-photo" onClick={()=>setActive(i)} aria-label={photo.caption}><img src={photo.src} alt={photo.caption} loading="lazy"/></Button><figcaption>{photo.caption}</figcaption></figure>)}</div>
  <Dialog.Root open={active!==null} onOpenChange={open=>{if(!open)setActive(null);}}><Dialog.Portal>
   <Dialog.Overlay className="gallery-overlay"/>
   <Dialog.Content className="gallery-lightbox" aria-describedby={undefined} onClick={()=>setActive(null)}>
    <Dialog.Title className="sr-only">{image?.caption}</Dialog.Title>
    {image&&<figure><img src={image.src} alt={image.caption}/><figcaption>{image.caption}</figcaption></figure>}
    <Dialog.Close asChild><Button variant="ghost" className="gallery-close" aria-label={site.close}>×</Button></Dialog.Close>
   </Dialog.Content>
  </Dialog.Portal></Dialog.Root>
 </div></section>;
}
