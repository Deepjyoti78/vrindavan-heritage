'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { Dialog } from './dialog';
export const galleryImages=[
 {name:'vht-night-aerial',title:'The tower after dark',category:'Architecture',note:'Architectural visualisation · Proposed development'},
 {name:'tower-day',title:'A contemporary temple silhouette',category:'Architecture',note:'Architectural visualisation · Proposed development'},
 {name:'vht-night-portrait',title:'The vertical expression',category:'Architecture',note:'Architectural visualisation · Proposed development'},
 {name:'landscape',title:'The green landscape',category:'Campus',note:'Official project photograph'},
 {name:'guest-exterior',title:'Spaces for a stay in Braj',category:'Campus',note:'Official accommodation photograph · Confirm current availability'},
 {name:'forest',title:'An inheritance of nature',category:'Campus',note:'Official project photograph'},
 {name:'culture-dance',title:'Tradition in performance',category:'Culture',note:'Official cultural programme photograph'},
 {name:'culture-learning',title:'Learning across generations',category:'Culture',note:'Official project photograph'},
 {name:'braj-water',title:'Architecture and reflection',category:'Heritage',note:'Official cultural collection photograph'},
 {name:'old-temple',title:'The first chapter',category:'Heritage',note:'Original temple · Official milestone collection'},
 {name:'temple-night',title:'A temple illuminated',category:'Heritage',note:'Official milestone collection photograph'},
];
export function Gallery({preview=false}:{preview?:boolean}){
 const [filter,setFilter]=useState('All'),[index,setIndex]=useState(0);
 const modal=useRef<HTMLDialogElement>(null);
 const images=preview?[galleryImages[0],galleryImages[6],galleryImages[8]]:galleryImages.filter(i=>filter==='All'||i.category===filter);
 const current=images[index]??images[0];
 function step(direction:number){setIndex(i=>(i+direction+images.length)%images.length);}
 return <div className={`gallery ${preview?'gallery-preview':''}`}>
  {!preview&&<div className="gallery-filters" aria-label="Filter gallery">{['All','Architecture','Campus','Culture','Heritage'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{setFilter(f);setIndex(0);}}>{f}</button>)}</div>}
  <p className="sr-only" aria-live="polite">{images.length} images displayed</p>
  <div className="gallery-sequence">{images.map((item,i)=><figure key={item.name}><button className="gallery-open" onClick={()=>{setIndex(i);modal.current?.showModal();}} aria-label={`View ${item.title.toLowerCase()} fullscreen`}><div className="gallery-image"><Image src={`/images/${item.name}.webp`} alt={item.title} fill sizes="(max-width:700px) 90vw, 45vw" className="object-cover"/></div><span className="gallery-open-label">View image <span aria-hidden="true">+</span></span></button><figcaption><span>{item.title}</span><span>{item.note}</span></figcaption></figure>)}</div>
  <Dialog id={preview?'home-lightbox':'gallery-lightbox'} title="Image gallery" dialogRef={modal} className="lightbox" onArrow={step}><div className="lightbox-content"><div className="lightbox-image"><Image src={`/images/${current.name}.webp`} alt={current.title} fill sizes="90vw" className="object-contain"/></div><div className="lightbox-caption"><button onClick={()=>step(-1)} aria-label="Previous image">Previous</button><div aria-live="polite"><h2>{current.title}</h2><p>{current.note}</p><p>{index+1} / {images.length}</p></div><button onClick={()=>step(1)} aria-label="Next image">Next</button></div></div></Dialog>
 </div>;
}
