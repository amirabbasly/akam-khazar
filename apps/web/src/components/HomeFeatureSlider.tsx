'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {ArrowLeft,ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react';
const slides=[
 {title:'آکام همراه شماست',desc:'از انتخاب ملک تا آشنایی با خدمات صنعت ساختمان، مسیر خود را با آکام آغاز کنید.',href:'/properties',label:'جست‌وجوی ملک'},
 {title:'از ایده تا ساخت',desc:'با دپارتمان ساخت‌وساز آکام و مسیرهای همکاری برای پروژه خود آشنا شوید.',href:'/departments/construction',label:'خدمات ساخت‌وساز'},
 {title:'مسیرهای همکاری با آکام',desc:'برای گفت‌وگو درباره مشارکت و سرمایه‌گذاری در صنعت ساختمان با ما همراه شوید.',href:'/partnership',label:'مشارکت در ساخت'},
];
export default function HomeFeatureSlider(){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[hovered,setHovered]=useState(false),[reduced,setReduced]=useState(true);
 useEffect(()=>{const query=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(query.matches);update();query.addEventListener('change',update);return()=>query.removeEventListener('change',update)},[]);
 useEffect(()=>{if(paused||hovered||reduced)return;const timer=window.setInterval(()=>setIndex(i=>(i+1)%slides.length),7000);return()=>window.clearInterval(timer)},[paused,hovered,reduced]);
 const slide=slides[index];
 return <section className="home-feature-slider market-wrap" aria-label="خدمات آکام" aria-roledescription="carousel" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocus={()=>setHovered(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setHovered(false)}}><div className="home-feature-panel"><div className="home-feature-copy"><span>آکام خزر، همراه شما</span><h2>{slide.title}</h2><p>{slide.desc}</p><Link href={slide.href}>{slide.label} <ArrowLeft size={16}/></Link></div><div className="home-feature-art"><img src="/akam-slider-guide.webp" alt="" loading="lazy"/></div><button className="home-feature-next" onClick={()=>setIndex(i=>(i+1)%slides.length)} type="button" aria-label="اسلاید بعدی"><ChevronRight size={20}/></button></div><div className="home-feature-controls"><button type="button" onClick={()=>setIndex(i=>(i+slides.length-1)%slides.length)} aria-label="اسلاید قبلی"><ChevronLeft size={15}/></button>{slides.map((x,i)=><button type="button" key={x.title} className={'home-feature-dot '+(i===index?'active':'')} onClick={()=>setIndex(i)} aria-label={'نمایش اسلاید '+(i+1)} aria-current={i===index?'true':undefined}/>)}{!reduced&&<button type="button" onClick={()=>setPaused(p=>!p)} aria-label={paused?'پخش خودکار اسلایدها':'توقف پخش خودکار اسلایدها'}>{paused?<Play size={14}/>:<Pause size={14}/>}</button>}</div></section>;
}
