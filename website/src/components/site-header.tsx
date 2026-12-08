'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { navigation, project } from '@/content/project';
import { Dialog } from './dialog';
export function SiteHeader(){
  const path = usePathname();
  const [scrolled,setScrolled] = useState(false);
  const [pastHero,setPastHero] = useState(false);
  const menu = useRef<HTMLDialogElement>(null), enquire = useRef<HTMLDialogElement>(null);
  useEffect(()=>{const update=()=>{setScrolled(window.scrollY>24);setPastHero(window.scrollY>window.innerHeight-120);}; update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update);},[path]);
  function closeMenu(){menu.current?.close();}
  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <header className={`site-header ${path!=='/'||pastHero?'site-header--solid':''} ${scrolled?'site-header--compact':''}`}>
      <button className="text-control menu-toggle" aria-haspopup="dialog" aria-controls="site-menu" onClick={()=>menu.current?.showModal()}><span className="menu-icon" aria-hidden="true"><span/><span/></span><span>Menu</span></button>
      <Link className="brand" href="/" aria-label="Vrindavan Heritage Tower home" tabIndex={scrolled?-1:undefined} aria-hidden={scrolled||undefined}><Image src="/images/vht-logo.png" alt="Vrindavan Heritage Tower" width={98} height={112} className="brand-logo" preload/></Link>
      <button className="text-control enquiry-toggle" aria-haspopup="dialog" aria-controls="site-enquire" onClick={()=>enquire.current?.showModal()}>Enquire</button>
    </header>
    <Dialog id="site-menu" title="Menu" dialogRef={menu} className="navigation-panel">
      <div className="menu-layout"><div className="menu-content"><p className="eyebrow">Discover the project</p><nav aria-label="Main navigation"><ul className="menu-destinations"><li><Link href="/" onClick={closeMenu} aria-current={path==='/'?'page':undefined}>Home</Link></li>{navigation.map(n=><li key={n.href}><Link href={n.href} onClick={closeMenu} aria-current={path===n.href?'page':undefined}>{n.label}</Link></li>)}</ul></nav><a className="underlined-link" href={`mailto:${project.email}`}>Contact the team</a></div><figure className="menu-image"><Image src="/images/vht-night-portrait.webp" alt="Illuminated proposed tower" fill sizes="40vw" className="object-cover"/><figcaption>Vrindavan, India<br/>Architectural visualisation · Proposed development</figcaption></figure></div>
    </Dialog>
    <Dialog id="site-enquire" title="Enquiries" dialogRef={enquire}><div className="contact-content"><p className="eyebrow">Connect with us</p><h2 className="panel-title">Begin a<br/>conversation</h2><p>For project information, visiting arrangements and accommodation enquiries, speak with the Vrindavan Heritage Tower team.</p><div className="contact-details"><a className="underlined-link" href={`mailto:${project.email}`}>{project.email}</a><a className="underlined-link" href={`tel:${project.telephoneHref}`}>{project.telephone}</a></div><p className="contact-note">Please confirm current visiting and accommodation availability directly. This website does not accept reservations.</p><Link className="underlined-link" href="/contact" onClick={()=>enquire.current?.close()}>Contact & visiting information</Link></div></Dialog>
  </>;
}
