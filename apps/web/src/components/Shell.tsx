'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowUpLeft, Menu, X, UserRound, Sun, Moon, ChevronDown } from 'lucide-react';
import { Chat } from './AkamAI';

export function Logo({ light = false }: { light?: boolean }) {
  return <Link href="/" className={'logo ' + (light ? 'light' : '')} aria-label="آکام خزر، صفحه اصلی"><span className="logo-symbol"><img src="/akam-logo.png" alt="" width="56" height="56"/></span><span className="logo-text"><b>آکــام خــزر</b><small>AKAM KHAZAR</small></span></Link>;
}

const menuGroups = {
  buy: { title: 'خرید ملک', columns: [['نوع ملک', ['آپارتمان و برج','ویلا','زمین و کلنگی','تجاری و اداری']], ['شهرهای شمال', ['چالوس','رامسر','نوشهر','رشت']], ['دسترسی سریع', ['همه فایل‌های خرید','ثبت درخواست خرید']] ] },
  rent: { title: 'اجاره ملک', columns: [['نوع اجاره', ['آپارتمان','ویلا','دفتر کار','تجاری']], ['شهرهای شمال', ['ساری','بابلسر','رشت','لاهیجان']], ['دسترسی سریع', ['همه فایل‌های اجاره','ثبت درخواست اجاره']] ] },
  projects: { title: 'پروژه‌ها', columns: [['نوع پروژه', ['مسکونی','تجاری و اداری','ویلایی و شمال','مشارکت در ساخت']], ['مرحله ساخت', ['پیش‌فروش','در حال ساخت','آماده تحویل']], ['برای سازندگان', ['معرفی پروژه','درخواست همکاری']] ] },
  services: { title: 'خدمات و دپارتمان‌ها', columns: [['ساخت و توسعه', ['ساخت‌وساز','سرمایه‌گذاری و تهاتر','املاک و مستغلات','معماری و دکوراسیون']], ['کسب‌وکارها', ['بازاریابی و فروش','باشگاه برندها','فروشگاه مصالح','پیمانکاری']], ['دانش و همراهی', ['آکادمی و آموزش','درخواست مشاوره','ثبت درخواست همکاری']] ] },
  magazine: { title: 'مجله و آموزش', columns: [['مطالب', ['بازار مسکن','راهنمای خرید','معماری و طراحی','ساخت‌وساز']], ['آموزش', ['آکادمی آکام','دوره‌های تخصصی','گزارش‌های تحلیلی']], ['آکام خزر', ['درباره هلدینگ','تماس با ما']] ] },
} as const;

const menuHref = (label: string) => {
  const map: Record<string, string> = {
    'خرید ملک':'/properties?deal=buy','اجاره ملک':'/properties?deal=rent','همه فایل‌های خرید':'/properties?deal=buy','همه فایل‌های اجاره':'/properties?deal=rent','ثبت درخواست خرید':'/property-request','ثبت درخواست اجاره':'/property-request',
    'آپارتمان و برج':'/properties','ویلا':'/properties','زمین و کلنگی':'/properties','تجاری و اداری':'/properties','آپارتمان':'/properties','دفتر کار':'/properties','تجاری':'/properties',
    'چالوس':'/properties','رامسر':'/properties','نوشهر':'/properties','رشت':'/properties','ساری':'/properties','بابلسر':'/properties','لاهیجان':'/properties',
    'پروژه‌ها':'/projects','مسکونی':'/projects','پیش‌فروش':'/projects','در حال ساخت':'/projects','آماده تحویل':'/projects','معرفی پروژه':'/projects','درخواست همکاری':'/contact',
    'ساخت‌وساز':'/departments/construction','سرمایه‌گذاری و تهاتر':'/investment','املاک و مستغلات':'/departments/real-estate','معماری و دکوراسیون':'/departments/architecture','بازاریابی و فروش':'/departments/marketing','باشگاه برندها':'/brands','فروشگاه مصالح':'/store','پیمانکاری':'/departments/construction','آکادمی و آموزش':'/academy','درخواست مشاوره':'/contact',
    'بازار مسکن':'/news','راهنمای خرید':'/news','معماری و طراحی':'/news','آکادمی آکام':'/academy','دوره‌های تخصصی':'/academy','گزارش‌های تحلیلی':'/news','درباره هلدینگ':'/about','تماس با ما':'/contact',
  };
  return map[label] || '/properties';
};

export function Header() {
  const [open,setOpen] = useState(false), [dark,setDark] = useState(false);
  useEffect(() => { setDark(localStorage.getItem('theme') === 'dark'); if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {}); }, []);
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  return <><div className="topbar"><div className="wrap top-inner"><span>پلتفرم املاک و صنعت ساختمان آکام خزر</span><span>مازندران و گیلان <i>✦</i> شبکه یکپارچه خدمات ساختمانی</span></div></div><header className="header"><div className="wrap nav"><Logo/><nav className={open ? 'navlinks open' : 'navlinks'} aria-label="ناوبری اصلی">
    {(Object.keys(menuGroups) as (keyof typeof menuGroups)[]).map(key => { const group = menuGroups[key]; return <div className="navdrop mega-parent" key={key}><Link href={key === 'buy' ? '/properties?deal=buy' : key === 'rent' ? '/properties?deal=rent' : key === 'projects' ? '/projects' : key === 'services' ? '/departments' : '/news'} onClick={() => setOpen(false)}>{group.title}<ChevronDown size={13}/></Link><div className="dropdown mega-menu"><div className="mega-intro"><small>AKAM KHAZAR</small><b>{group.title}</b><p>انتخابی روشن برای هر قدم در مسیر ملک و ساخت‌وساز.</p><Link href={key === 'services' ? '/departments' : key === 'magazine' ? '/news' : key === 'projects' ? '/projects' : '/properties'}>مشاهده همه <ArrowLeft size={14}/></Link></div>{group.columns.map(([heading,links])=><div className="mega-column" key={heading}><b>{heading}</b>{links.map(label=><Link key={label} href={menuHref(label)} onClick={() => setOpen(false)}>{label}</Link>)}</div>)}</div></div>; })}
    <Link onClick={() => setOpen(false)} href="/brands">برندها</Link><Link onClick={() => setOpen(false)} href="/dashboard">پنل حرفه‌ای‌ها</Link>
  </nav><div className="nav-actions"><Link className="header-request" href="/property-request">ثبت درخواست <ArrowUpLeft size={15}/></Link><button className="theme-btn" onClick={() => { localStorage.setItem('theme',dark?'light':'dark'); setDark(!dark); }} aria-label="تغییر حالت روشن و تاریک">{dark?<Sun size={18}/>:<Moon size={18}/>}</button><Link className="login-link" href="/login"><UserRound size={17}/> ورود</Link><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open?'بستن منو':'باز کردن منو'}>{open?<X/>:<Menu/>}</button></div></div></header></>;
}

export function Footer() { return <footer className="footer"><div className="wrap"><div className="footer-top"><div><Logo light/><p>همراه در مسیر انتخاب ملک، توسعه پروژه و خدمات صنعت ساختمان در شمال ایران.</p></div><div><h4>املاک و پروژه‌ها</h4><Link href="/properties">خرید و اجاره ملک</Link><Link href="/projects">پروژه‌های ساختمانی</Link><Link href="/property-request">ثبت درخواست ملک</Link><Link href="/brands">برندهای ساختمانی</Link></div><div><h4>خدمات آکام</h4><Link href="/departments">هشت دپارتمان تخصصی</Link><Link href="/investment">سرمایه‌گذاری و تهاتر</Link><Link href="/academy">آکادمی</Link><Link href="/news">مجله آکام</Link></div><div><h4>در کنار شما هستیم</h4><p>برای شروع یک همکاری ارزشمند، درخواست خود را ثبت کنید.</p><Link className="footer-cta" href="/contact">ارتباط با آکام <ArrowLeft size={16}/></Link></div></div><div className="footer-bottom"><span>© تمامی حقوق این وب‌سایت متعلق به هلدینگ آکام خزر است.</span><span>ساخته شده برای آینده‌ای بهتر ✦</span></div></div></footer>; }
export function Shell({children}:{children:React.ReactNode}) { return <><Header/>{children}<Footer/><Chat/></>; }
export function SectionHead({eyebrow,title,desc,href,label='مشاهده همه'}:{eyebrow:string;title:string;desc?:string;href?:string;label?:string}) { return <div className="section-head"><div><span className="eyebrow"><i/> {eyebrow}</span><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>{href&&<Link className="text-link" href={href}>{label}<ArrowLeft size={17}/></Link>}</div>; }
export function ArrowButton({href,children,light=false}:{href:string;children:React.ReactNode;light?:boolean}) { return <Link className={'button '+(light?'button-light':'button-dark')} href={href}>{children}<ArrowUpLeft size={17}/></Link>; }
