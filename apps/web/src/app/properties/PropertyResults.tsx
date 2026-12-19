'use client';
import { useState } from 'react';
import Link from 'next/link';

const types = ['همه انواع','آپارتمان','ویلا','زمین و کلنگی','تجاری و اداری'];
export default function PropertyResults({deal,kind,query}:{deal:string;kind:string;query:string}) {
  const [selectedType,setSelectedType] = useState(kind || types[0]);
  const [search,setSearch] = useState(query);
  const [mode,setMode] = useState<'buy'|'rent'|'all'>(deal==='rent'?'rent':'buy');
  return <section className="section properties-results"><div className="wrap">
    <div className="properties-toolbar"><div className="properties-mode"><button className={mode==='buy'?'active':''} onClick={()=>setMode('buy')}>خرید</button><button className={mode==='rent'?'active':''} onClick={()=>setMode('rent')}>اجاره</button><button className={mode==='all'?'active':''} onClick={()=>setMode('all')}>همه</button></div><label><span>شهر یا محله</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="مثلاً رامسر"/></label><label><span>نوع ملک</span><select value={selectedType||types[0]} onChange={e=>setSelectedType(e.target.value)}>{types.map(type=><option key={type}>{type}</option>)}</select></label></div>
    <div className="properties-results-title"><div><h2>{mode==='rent'?'فایل‌های اجاره':mode==='buy'?'فایل‌های خرید':'فایل‌های ملکی'}</h2></div></div>
    <div className="placeholder"><h3>فهرست املاک در حال تکمیل است.</h3><p>برای دریافت اطلاعات ملک متناسب با نیازتان، درخواست خود را ثبت کنید.</p><Link className="text-link" href="/property-request">ثبت درخواست ملک ←</Link></div>
  </div></section>;
}
