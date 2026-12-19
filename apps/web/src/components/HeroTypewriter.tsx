'use client';
import {useEffect,useState} from 'react';

const first='برای ساختن آینده،';
const second='از آکام شروع کنید';
const total=first.length+second.length;

export default function HeroTypewriter(){
  // Start with an empty visual title on the server too, so the complete title
  // cannot flash before hydration and make the typing effect look broken.
  const [count,setCount]=useState(0);
  useEffect(()=>{
    const preference=typeof window.matchMedia==='function'?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
    if(preference?.matches){setCount(total);return;}
    let current=0;
    const timer=window.setInterval(()=>{
      current=Math.min(current+1,total);
      setCount(current);
      if(current===total)window.clearInterval(timer);
    },85);
    const onChange=()=>{if(preference?.matches){window.clearInterval(timer);setCount(total)}};
    if(preference?.addEventListener)preference.addEventListener('change',onChange);
    else preference?.addListener(onChange);
    return()=>{window.clearInterval(timer);if(preference?.removeEventListener)preference.removeEventListener('change',onChange);else preference?.removeListener(onChange)};
  },[]);
  const cursor=<span className="hero-typing-cursor" aria-hidden="true">|</span>;
  return <h1 aria-label="برای ساختن آینده، از آکام شروع کنید"><span className="hero-typing-live" aria-hidden="true" dir="rtl">{first.slice(0,count)}{count<=first.length&&cursor}{' '}<br/><em>{second.slice(0,Math.max(0,count-first.length))}{count>first.length&&cursor}</em></span><noscript><style>{'.hero-typing-live{display:none}'}</style><span aria-hidden="true">{first} <br/><em>{second}</em></span></noscript></h1>;
}
