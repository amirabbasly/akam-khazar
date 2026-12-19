'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Building2, MapPin, Search } from 'lucide-react';

const modes = [
  { id: 'buy', label: 'خرید ملک', href: '/properties?deal=buy' },
  { id: 'rent', label: 'اجاره ملک', href: '/properties?deal=rent' },
  { id: 'projects', label: 'پروژه‌ها', href: '/projects' },
  { id: 'build', label: 'مشارکت در ساخت', href: '/partnership' },
  { id: 'barter', label: 'تهاتر', href: '/barter' },
  { id: 'services', label: 'خدمات ساختمانی', href: '/services' },
];

export default function PropertySearch() {
  const [active, setActive] = useState<(typeof modes)[number]>(modes[0]);
  const [term, setTerm] = useState('');
  return <section className="search-section" aria-label="جست‌وجوی خدمات آکام">
    <div className="wrap search-wrap">
      <div className="search-heading"><span className="eyebrow"><i/> راه کوتاه‌تر به انتخاب شما</span><h2>دنبال چه چیزی هستید؟</h2><p>مسیر مناسب را انتخاب کنید؛ از جست‌وجوی ملک تا شروع یک همکاری ساختمانی.</p></div>
      <div className="search-panel">
        <div className="search-tabs" role="tablist" aria-label="نوع درخواست">
          {modes.map(mode => <button type="button" key={mode.id} role="tab" aria-selected={active.id === mode.id} className={active.id === mode.id ? 'active' : ''} onClick={() => setActive(mode)}>{mode.label}</button>)}
        </div>
        <form className="search-form" onSubmit={e => { e.preventDefault(); const separator = active.href.includes('?') ? '&' : '?'; location.href = active.href + (term.trim() ? `${separator}q=${encodeURIComponent(term.trim())}` : ''); }}>
          <label className="search-input"><MapPin size={18}/><span className="sr-only">شهر یا منطقه</span><input value={term} onChange={e => setTerm(e.target.value)} placeholder="شهر، منطقه یا نوع خدمت"/></label>
          <label className="search-kind"><Building2 size={18}/><span>{active.label}</span></label>
          <button type="submit" className="search-submit"><Search size={17}/> جست‌وجو</button>
        </form>
        <div className="search-foot"><span>تمرکز شروع فعالیت: مازندران و گیلان</span><Link href="/property-request">درخواست مورد دلخواه <ArrowLeft size={15}/></Link></div>
      </div>
    </div>
  </section>;
}
