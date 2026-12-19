'use client';
import Link from 'next/link';
import {useMemo,useState} from 'react';
import {Search,ArrowLeft,SlidersHorizontal} from 'lucide-react';

const services=[
 {title:'املاک و مستغلات',desc:'خرید، فروش و درخواست ملک',href:'/properties',image:'real-estate',tags:'ملک خرید فروش اجاره مستغلات'},
 {title:'پروژه‌های ساختمانی',desc:'معرفی پروژه‌ها و فرصت‌ها',href:'/projects',image:'construction',tags:'پروژه ساخت ساز ساختمان'},
 {title:'سرمایه‌گذاری',desc:'فرصت‌های مشارکت و سرمایه',href:'/investment',image:'investment',tags:'سرمایه گذاری'},
 {title:'مشارکت در ساخت',desc:'همکاری برای ساخت پروژه',href:'/partnership',image:'construction',tags:'مشارکت ساخت'},
 {title:'خدمات تهاتر',desc:'راهکارهای تأمین و همکاری',href:'/barter',image:'investment',tags:'تهاتر معاوضه'},
 {title:'معماری و طراحی',desc:'طراحی معماری و دکوراسیون',href:'/architecture',image:'architecture',tags:'معماری طراحی دکوراسیون'},
 {title:'بازاریابی و فروش',desc:'معرفی و فروش پروژه',href:'/departments/marketing',image:'marketing',tags:'بازاریابی فروش تبلیغات'},
 {title:'باشگاه برندها',desc:'همکاری برندهای ساختمانی',href:'/brands',image:'brands',tags:'برند باشگاه'},
 {title:'فروشگاه',desc:'محصولات صنعت ساختمان',href:'/store',image:'store',tags:'محصول فروشگاه مصالح'},
 {title:'آکادمی آکام',desc:'آموزش و پژوهش',href:'/academy',image:'academy',tags:'آموزش آکادمی دوره'},
 {title:'بسته‌های خدماتی',desc:'الماس، طلایی و نقره‌ای',href:'/packages',image:'marketing',tags:'بسته الماس طلایی نقره ای'},
 {title:'دستیار هوشمند',desc:'پاسخ به پرسش‌های شما',href:'/ai',image:'academy',tags:'هوش مصنوعی دستیار مشاوره'},
];
const tabs=[{label:'همه',query:''},{label:'املاک',query:'ملک'},{label:'پروژه‌ها',query:'پروژه'},{label:'سرمایه‌گذاری',query:'سرمایه'},{label:'تهاتر',query:'تهاتر'},{label:'معماری',query:'معماری'},{label:'آکادمی',query:'آکادمی'}];
export default function HomeDiscovery(){const [query,setQuery]=useState(''),[submitted,setSubmitted]=useState(''),[active,setActive]=useState(0);const items=useMemo(()=>{const q=submitted.trim().toLocaleLowerCase('fa');return q?services.filter(s=>(s.title+' '+s.desc+' '+s.tags).toLocaleLowerCase('fa').includes(q)):services},[submitted]);return <><section className="discovery" aria-label="جستجوی خدمات"><div className="discovery-tabs" role="group" aria-label="دسته‌بندی خدمات">{tabs.map((t,i)=><button className={active===i?'selected':''} type="button" key={t.label} onClick={()=>{setActive(i);setQuery(t.query);setSubmitted(t.query)}}>{t.label}</button>)}</div><form className="discovery-search" onSubmit={e=>{e.preventDefault();setSubmitted(query);setActive(-1)}}><Search size={21} aria-hidden="true"/><label className="sr-only" htmlFor="service-search">جستجو در خدمات آکام</label><input id="service-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="به دنبال چه خدمتی هستید؟ املاک، پروژه، سرمایه‌گذاری..."/><span className="discovery-filter"><SlidersHorizontal size={16}/> خدمات آکام</span><button type="submit"><Search size={16}/> جستجو</button></form><p className="discovery-hint">جستجو در خدمات و صفحات آکام؛ جستجوی آگهی ملک در حال توسعه است.</p></section><section className="market-section services-section" id="services"><div className="market-wrap"><div className="market-section-head"><div className="market-heading-center"><span className="market-pill">دسته‌بندی خدمات</span><h2>هر آنچه برای ساختن و سرمایه‌گذاری نیاز دارید</h2><p>خدمات آکام خزر را در یک نگاه ببینید و مسیر موردنظرتان را انتخاب کنید.</p></div><Link className="market-seeall" href="/departments">همه دپارتمان‌ها <ArrowLeft size={15}/></Link></div><div className="service-grid">{items.map(s=><Link className="service-tile" href={s.href} key={s.title}><span className="service-icon"><img src={'/departments/'+s.image+'.webp'} alt=""/></span><span><b>{s.title}</b><small>{s.desc}</small></span><ArrowLeft className="service-arrow" size={15}/></Link>)}</div>{!items.length&&<div className="market-empty" role="status">خدمتی با این عبارت پیدا نشد. عبارت دیگری جستجو کنید یا <button onClick={()=>{setSubmitted('');setQuery('');setActive(0)}}>همه خدمات</button> را ببینید.</div>}</div></section></>}
