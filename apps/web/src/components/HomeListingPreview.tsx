'use client';
import Link from 'next/link';
import {useRef} from 'react';
import {ArrowLeft,ChevronLeft,ChevronRight,MapPin} from 'lucide-react';
import {demoProjects} from '@/data/demoProjects';

export default function HomeListingPreview(){
  const list=useRef<HTMLDivElement>(null);
  const scroll=(direction:number)=>list.current?.scrollBy({left:direction*340,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  return <section className="home-listing-preview market-wrap" aria-labelledby="home-listing-heading"><div className="listing-preview-heading"><div><h2 id="home-listing-heading">نگاهی به نمونه فایل‌ها</h2><p>این کارت‌ها نمونه‌اند؛ تصاویر تولیدشده و آگهی‌ها واقعی نیستند.</p></div><div className="listing-controls"><button type="button" onClick={()=>scroll(1)} aria-label="مشاهده کارت‌های قبلی"><ChevronRight size={19}/></button><button type="button" onClick={()=>scroll(-1)} aria-label="مشاهده کارت‌های بعدی"><ChevronLeft size={19}/></button></div></div><div className="listing-preview-track" ref={list} tabIndex={0} aria-label="کارت‌های نمونه ملک">{demoProjects.map(project=><article key={project.slug} className="listing-preview-card"><Link href={'/projects/'+project.slug}><div className="listing-preview-image"><img src={project.image} alt="" loading="lazy"/><span>نمونه غیرواقعی</span></div><div className="listing-preview-body"><h3>{project.title}</h3><p><MapPin size={14}/> موقعیت مشخص نشده</p><div className="listing-preview-tags"><span>{project.type}</span><span>{project.style}</span></div><div className="listing-preview-footer"><b>آگهی واقعی نیست</b><span>جزئیات <ArrowLeft size={15}/></span></div></div></Link></article>)}</div></section>;
}
