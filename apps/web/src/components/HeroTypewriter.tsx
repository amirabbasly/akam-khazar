'use client';
import {useEffect,useState} from 'react';
const first='برای ساختن آینده،';
const second='از آکام شروع کنید';
const full=first+second;
export default function HeroTypewriter(){
  const [count,setCount]=useState(full.length);
  useEffect(()=>{
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    if(preference.matches)return;
    setCount(0);
    let current=0;
    const timer=window.setInterval(()=>{current+=1;setCount(current);if(current>=full.length)window.clearInterval(timer)},75);
    const onChange=()=>{if(preference.matches){window.clearInterval(timer);setCount(full.length)}};
    preference.addEventListener('change',onChange);
    return()=>{window.clearInterval(timer);preference.removeEventListener('change',onChange)};
  },[]);
  const cursor=<span className="hero-typing-cursor" aria-hidden="true">|</span>;
  return <h1 aria-label="برای ساختن آینده، از آکام شروع کنید"><span aria-hidden="true" dir="rtl">{first.slice(0,count)}{count<=first.length&&cursor}<br/><em>{second.slice(0,Math.max(0,count-first.length))}{count>first.length&&cursor}</em></span></h1>;
}
