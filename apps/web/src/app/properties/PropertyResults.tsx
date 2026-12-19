'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { BedDouble, MapPin, Ruler } from 'lucide-react';

const sampleProperties = [
  { title:'ویلای معاصر میان درختان', city:'کلاردشت', area:240, rooms:3, deal:'buy', type:'ویلا', image:'/mrestyle-hero.jpg' },
  { title:'آپارتمان با چشم‌انداز سبز', city:'رامسر', area:135, rooms:2, deal:'buy', type:'آپارتمان', image:'/mrestyle-apartment.jpg' },
  { title:'واحد روشن با فضای دوبلکس', city:'رشت', area:110, rooms:2, deal:'rent', type:'آپارتمان', image:'/mrestyle-interior.jpg' },
  { title:'آپارتمان نوساز نزدیک ساحل', city:'نوشهر', area:160, rooms:3, deal:'buy', type:'آپارتمان', image:'/coastal-villa.webp' },
];
const types = ['همه انواع','آپارتمان','ویلا','زمین و کلنگی','تجاری و اداری'];

export default function PropertyResults({ deal,kind,query }: { deal:string;kind:string;query:string }) {
  const [selectedType,setSelectedType] = useState(kind || types[0]);
  const [search,setSearch] = useState(query);
  const [mode,setMode] = useState<'buy'|'rent'|'all'>(deal==='rent'?'rent':'buy');
  const results = useMemo(()=>sampleProperties.filter(p=>(mode==='all'||p.deal===mode)&&(selectedType===types[0]||selectedType===''||p.type===selectedType)&&(!search.trim()||`${p.title} ${p.city}`.includes(search.trim()))),[mode,selectedType,search]);
  return <section className="section properties-results"><div className="wrap">
    <div className="properties-toolbar"><div className="properties-mode"><button className={mode==='buy'?'active':''} onClick={()=>setMode('buy')}>خرید</button><button className={mode==='rent'?'active':''} onClick={()=>setMode('rent')}>اجاره</button><button className={mode==='all'?'active':''} onClick={()=>setMode('all')}>همه</button></div><label><span>شهر یا محله</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="مثلاً رامسر"/></label><label><span>نوع ملک</span><select value={selectedType||types[0]} onChange={e=>setSelectedType(e.target.value)}>{types.map(type=><option key={type}>{type}</option>)}</select></label></div>
    <div className="properties-results-title"><div><h2>{mode==='rent'?'فایل‌های اجاره':'فایل‌های خرید'}</h2><p>{results.length.toLocaleString('fa-IR')} نتیجه · همه موارد این صفحه نمونه نمایشی هستند.</p></div></div>
    {results.length?<div className="property-grid">{results.map(property=><article className="property-card" key={property.title}><div className="property-image" style={{backgroundImage:`url('${property.image}')`}}><span>{property.deal==='rent'?'اجاره':'فروش'}</span><small>نمونه نمایشی</small></div><div className="property-body"><small><MapPin size={14}/>{property.city} · شمال ایران</small><h3>{property.title}</h3><div className="property-specs"><span><Ruler size={15}/>{property.area} متر</span><span><BedDouble size={15}/>{property.rooms} خواب</span></div><div className="property-price"><span>قیمت نمونه · کارشناسی نشده</span><Link href="/property-request">ثبت درخواست</Link></div></div></article>)}</div>:<div className="placeholder"><h3>نمونه‌ای با این جست‌وجو پیدا نشد.</h3><p>شهر یا نوع ملک دیگری را انتخاب کنید.</p></div>}
  </div></section>;
}
