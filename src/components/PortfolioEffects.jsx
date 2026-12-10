import React, {useEffect,useState} from 'react';
import { removeStudioBackground } from './portraitMask';

// Remove only near-neutral white pixels connected to the photograph's outer
// boundary. Preserve the original face, clothing and interior highlights.
// The source has a nearly white studio background, so no ML service is needed.
let cachedSource = null;
let cachedPortrait = null;
function cutout(src) {
  if(cachedSource===src&&cachedPortrait)return cachedPortrait;
  cachedSource=src;
  cachedPortrait=new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>{
      try{
        const canvas=document.createElement('canvas');
        const scale=Math.min(1,960/Math.max(img.naturalWidth,img.naturalHeight));
        canvas.width=Math.round(img.naturalWidth*scale);
        canvas.height=Math.round(img.naturalHeight*scale);
        const w=canvas.width,h=canvas.height;
        const ctx=canvas.getContext('2d',{willReadFrequently:true});
        if(!ctx)throw Error('Canvas unavailable');
        ctx.drawImage(img,0,0,w,h);
        const frame=ctx.getImageData(0,0,w,h);
        removeStudioBackground(frame.data,w,h);
        ctx.putImageData(frame,0,0);
        resolve(canvas.toDataURL('image/png'));
      }catch(e){reject(e)}
    };
    img.onerror=()=>reject(Error('Portrait unavailable'));
    img.src=src;
  }).catch(e=>{cachedPortrait=null;throw e});
  return cachedPortrait;
}
export function PortraitImage({src,alt,priority=false}){
  const [transparent,setTransparent]=useState(null);
  useEffect(()=>{
    let active=true;
    cutout(src).then(url=>{if(active)setTransparent(url)}).catch(()=>{});
    return()=>{active=false};
  },[src]);
  return <img src={transparent||src} alt={alt} className={transparent?'portrait-cutout':'portrait-original'} loading={priority?'eager':'lazy'} decoding="async"/>;
}

export function usePortfolioMotion(){
  useEffect(()=>{
    const query=window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if(query?.matches)return;
    const root=document.querySelector('.portfolio');
    if(!root)return;
    let observer;
    if('IntersectionObserver' in window){
      const targets=root.querySelectorAll('.reel-tile,.focus h2,.disciplines,.section-heading,.steps article,.work-item,.archive article,.about-grid,.timeline article,.details-grid,.contact .wrap,.footer-name');
      observer=new IntersectionObserver(entries=>{
        for(const entry of entries){
          if(!entry.isIntersecting)continue;
          const el=entry.target;
          if(typeof el.animate==='function'&&!query?.matches){
            const siblings=Array.from(el.parentElement.children);
            const delay=Math.min(3,siblings.indexOf(el))*75;
            el.animate([{opacity:.25,translate:'0 30px',scale:'.985'},{opacity:1,translate:'0 0',scale:'1'}],{duration:760,delay,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
          }
          observer.unobserve(el);
        }
      },{threshold:.13});
      targets.forEach(el=>observer.observe(el));
    }
    const motion=window.matchMedia?.('(hover:hover) and (pointer:fine)');
    let frame=0,card=null,point=null;
    const reset=()=>{
      if(frame)cancelAnimationFrame(frame);
      frame=0;
      if(card){card.style.removeProperty('--rx');card.style.removeProperty('--ry');card.classList.remove('is-tilting')}
      card=null;point=null;
    };
    const move=e=>{
      if(!motion?.matches||query?.matches||e.pointerType!=='mouse')return;
      const el=e.target.closest('.cover-link,.reel-tile');
      if(!el){reset();return}
      if(el!==card){reset();card=el}
      point={x:e.clientX,y:e.clientY};
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        frame=0;if(!card||!point)return;
        const b=card.getBoundingClientRect();
        if(!b.width||!b.height)return;
        const x=Math.max(-.5,Math.min(.5,(point.x-b.left)/b.width-.5));
        const y=Math.max(-.5,Math.min(.5,(point.y-b.top)/b.height-.5));
        card.style.setProperty('--rx',(-y*9)+'deg');card.style.setProperty('--ry',(x*9)+'deg');card.classList.add('is-tilting');
      });
    };
    const out=e=>{if(card&&(!e.relatedTarget||!card.contains(e.relatedTarget)))reset()};
    const preference=()=>{reset();if(query?.matches){observer?.disconnect();root.getAnimations?.({subtree:true}).forEach(a=>a.cancel())}};
    root.addEventListener('pointermove',move,{passive:true});
    root.addEventListener('pointerout',out,{passive:true});
    root.addEventListener('pointerleave',reset);
    window.addEventListener('blur',reset);
    query?.addEventListener?.('change',preference);
    return()=>{observer?.disconnect();reset();root.removeEventListener('pointermove',move);root.removeEventListener('pointerout',out);root.removeEventListener('pointerleave',reset);window.removeEventListener('blur',reset);query?.removeEventListener?.('change',preference)};
  },[]);
}
