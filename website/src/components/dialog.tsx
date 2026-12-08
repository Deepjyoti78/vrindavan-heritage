'use client';
import type { ReactNode, RefObject } from 'react';
export function Dialog({ id, title, dialogRef, children, className = '', onArrow }: { id: string; title: string; dialogRef: RefObject<HTMLDialogElement | null>; children: ReactNode; className?: string; onArrow?: (direction:number)=>void }) {
  return <dialog ref={dialogRef} id={id} aria-label={title} className={`panel ${className}`} onKeyDown={event => {
    if(onArrow && (event.key==='ArrowLeft'||event.key==='ArrowRight')) { event.preventDefault();onArrow(event.key==='ArrowRight'?1:-1);return; }
    if(event.key !== 'Tab') return;
    const nodes = event.currentTarget.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex="0"]');
    const first = nodes[0], last = nodes[nodes.length-1];
    if(event.shiftKey && document.activeElement===first){event.preventDefault();last?.focus();}
    else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first?.focus();}
  }}>
    <div className="panel-topline"><span className="panel-identity">VRINDAVAN HERITAGE TOWER</span><form method="dialog"><button className="text-control close-control" aria-label={`Close ${title.toLowerCase()}`}>Close <span aria-hidden="true">×</span></button></form></div>
    {children}
  </dialog>;
}
