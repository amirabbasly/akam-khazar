'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import AOS from 'aos';

export default function ScrollMotion() {
  const path=usePathname();
  useEffect(()=>{
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
    AOS.init({duration:650,once:true,offset:60,disable:()=>reduce.matches});
    return ()=>{document.querySelectorAll('[data-aos]').forEach(el=>el.classList.remove('aos-init','aos-animate'));};
  },[]);
  useEffect(()=>{AOS.refreshHard();},[path]);
  return null;
}
