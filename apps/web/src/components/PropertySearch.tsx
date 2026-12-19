'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Building2, MapPin, Search } from 'lucide-react';

const modes = [
  { id:'buy',label:'خرید',href:'/properties?deal=buy',placeholder:'جست‌وجوی خرید در شهر، محله یا ساختمان' },
  { id:'rent',label:'اجاره',href:'/properties?deal=rent',placeholder:'جست‌وجوی اجاره در شهر، محله یا ساختمان' },
  { id:'projects',label:'پروژه‌های آکام',href:'/projects',placeholder:'نام پروژه یا شهر' },
  { id:'consultant',label:'مشاور املاک',href:'/departments/real-estate',placeholder:'جست‌وجوی مشاور یا تخصص' },
  { id:'agency',label:'سازندگان و برندها',href:'/brands',placeholder:'جست‌وجوی سازنده، معمار یا برند' },
  { id:'services',label:'خدمات ساختمان',href:'/departments',placeholder:'جست‌وجوی خدمات ساختمانی' },
  { id:'request',label:'متقاضیان',href:'/property-request',placeholder:'درخواست خود را ثبت کنید' },
];
const types = ['همه انواع ملک','آپارتمان','ویلا','زمین و کلنگی','تجاری و اداری'];

export default function PropertySearch() {
  const [active,setActive] = useState<(typeof modes)[number]>(modes[0]);
  const [term,setTerm] = useState('');
  const [kind,setKind] = useState(types[0]);
  return <section className="search-section" aria-label="جست‌وجوی ملک و خدمات آکام"><div className="wrap search-wrap">
    <div className="search-tabs" role="tablist" aria-label="نوع جست‌وجو">{modes.map(mode=><button type="button" key={mode.id} role="tab" aria-selected={active.id===mode.id} className={active.id===mode.id?'active':''} onClick={()=>setActive(mode)}>{mode.label}</button>)}</div>
    <form className="search-form" onSubmit={e=>{e.preventDefault();const url=new URL(active.href,window.location.origin);if(term.trim())url.searchParams.set('q',term.trim());if(kind!==types[0]&&(active.id==='buy'||active.id==='rent'))url.searchParams.set('type',kind);window.location.assign(url.pathname+url.search);}}>
      <label className="search-input"><MapPin size={18}/><span className="sr-only">شهر یا محله</span><input value={term} onChange={e=>setTerm(e.target.value)} placeholder={active.placeholder}/></label>
      {(active.id==='buy'||active.id==='rent')&&<label className="search-kind"><Building2 size={17}/><span className="sr-only">نوع ملک</span><select value={kind} onChange={e=>setKind(e.target.value)}>{types.map(x=><option key={x}>{x}</option>)}</select></label>}
      <button type="submit" className="search-submit"><Search size={17}/> جست‌وجو</button>
    </form>
    <div className="search-foot"><span>شهرهای پیشنهادی: چالوس، رامسر، نوشهر، رشت</span><Link href="/property-request">ثبت رایگان درخواست ملک <ArrowLeft size={15}/></Link></div>
  </div></section>;
}
