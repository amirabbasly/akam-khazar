'use client';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowLeft, ArrowUpLeft, Menu, X, UserRound, Sun, Moon, ChevronDown, House, LayoutGrid, Plus, Newspaper } from 'lucide-react';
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
  const trigger=useRef<HTMLButtonElement>(null), panel=useRef<HTMLElement>(null);
  const path=usePathname();
  useEffect(() => { setDark(localStorage.getItem('theme') === 'dark'); if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {}); }, []);
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const previous=document.body.style.overflow;
    document.body.style.overflow='hidden';
    const focusTimer=window.setTimeout(()=>panel.current?.querySelector<HTMLButtonElement>('.drawer-close')?.focus(),0);
    const onKey=(e:KeyboardEvent)=>{
      if(e.key==='Escape'){setOpen(false);trigger.current?.focus();return;}
      if(e.key!=='Tab'||!panel.current)return;
      const nodes=Array.from(panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),summary,[tabindex]:not([tabindex="-1"])')).filter(el=>el.getClientRects().length>0);
      if(!nodes.length)return;
      const first=nodes[0],last=nodes[nodes.length-1];
      if(e.shiftKey&&(document.activeElement===first||!panel.current.contains(document.activeElement))){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&(document.activeElement===last||!panel.current.contains(document.activeElement))){e.preventDefault();first.focus();}
    };
    const onResize=()=>{if(window.innerWidth>800)setOpen(false)};
    window.addEventListener('keydown',onKey);window.addEventListener('resize',onResize);
    return()=>{clearTimeout(focusTimer);document.body.style.overflow=previous;window.removeEventListener('keydown',onKey);window.removeEventListener('resize',onResize);};
  },[open]);
  const groupHref=(key:keyof typeof menuGroups)=>key==='buy'?'/properties?deal=buy':key==='rent'?'/properties?deal=rent':key==='projects'?'/projects':key==='services'?'/departments':'/news';
  const close=()=>{setOpen(false);trigger.current?.focus();};
  const isRoute=(href:string)=>path===href || (href!=='/' && path.startsWith(href+'/'));
  const quickRoute=['/','/properties','/property-request','/news'].some(isRoute);
  return <><div className="topbar"><div className="wrap top-inner"><span>پلتفرم املاک و صنعت ساختمان آکام خزر</span><span>خدمات تخصصی ساختمان و سرمایه‌گذاری</span></div></div><header className="header"><div className="wrap nav"><Logo/><nav className="navlinks desktop-nav" aria-label="ناوبری اصلی">
    {(Object.keys(menuGroups) as (keyof typeof menuGroups)[]).map(key=>{const group=menuGroups[key];return <div className="navdrop mega-parent" key={key}><Link href={groupHref(key)}>{group.title}<ChevronDown size={13}/></Link><div className="dropdown mega-menu"><div className="mega-intro"><small>AKAM KHAZAR</small><b>{group.title}</b><p>مسیر مورد نظرتان را انتخاب کنید.</p><Link href={groupHref(key)}>مشاهده همه <ArrowLeft size={14}/></Link></div>{group.columns.map(([heading,links])=><div className="mega-column" key={heading}><b>{heading}</b>{links.map(label=><Link key={label} href={menuHref(label)}>{label}</Link>)}</div>)}</div></div>})}
    <Link href="/brands">برندها</Link><Link href="/dashboard">پنل حرفه‌ای‌ها</Link>
  </nav><div className="nav-actions"><Link className="header-request" href="/property-request">ثبت درخواست <ArrowUpLeft size={15}/></Link><button className="theme-btn" onClick={() => { localStorage.setItem('theme',dark?'light':'dark'); setDark(!dark); }} aria-label="تغییر حالت روشن و تاریک">{dark?<Sun size={18}/>:<Moon size={18}/>}</button><Link className="login-link" href="/login"><UserRound size={17}/> ورود</Link><button ref={trigger} className="mobile-menu" onClick={()=>setOpen(true)} aria-label="باز کردن منو" aria-expanded={open} aria-controls="mobile-navigation"><Menu/></button></div></div></header>
  <nav className="mobile-bottom-nav" aria-label="دسترسی سریع"><Link href="/" className={isRoute('/')?'active':undefined} aria-current={isRoute('/')?'page':undefined}><LayoutGrid size={20}/><span>خانه</span></Link><Link href="/properties" className={isRoute('/properties')?'active':undefined} aria-current={isRoute('/properties')?'page':undefined}><House size={20}/><span>املاک</span></Link><Link href="/property-request" className={isRoute('/property-request')?'active':undefined} aria-current={isRoute('/property-request')?'page':undefined}><Plus size={22}/><span>ثبت درخواست</span></Link><Link href="/news" className={isRoute('/news')?'active':undefined} aria-current={isRoute('/news')?'page':undefined}><Newspaper size={20}/><span>مجله</span></Link><button className={open||!quickRoute?'active':undefined} onClick={()=>setOpen(true)} aria-label="باز کردن منو" aria-expanded={open} aria-controls="mobile-navigation"><Menu size={20}/><span>منو</span></button></nav>
  {open&&<div className="drawer-layer"><button className="drawer-backdrop" aria-label="بستن منو" onClick={close} tabIndex={-1}/><nav id="mobile-navigation" className="mobile-drawer" ref={panel} aria-label="منوی موبایل" role="dialog" aria-modal="true"><div className="drawer-heading"><Logo/><button className="drawer-close" onClick={close} aria-label="بستن منو"><X size={20}/></button></div><Link className={isRoute('/')?'drawer-home current':'drawer-home'} aria-current={isRoute('/')?'page':undefined} href="/" onClick={()=>setOpen(false)}>صفحه اصلی <ArrowLeft size={16}/></Link>{(Object.keys(menuGroups) as (keyof typeof menuGroups)[]).map(key=>{const group=menuGroups[key];return <details className="drawer-group" key={key}><summary>{group.title}<ChevronDown size={16}/></summary><div className="drawer-group-body"><Link href={groupHref(key)} onClick={()=>setOpen(false)}>مشاهده همه {group.title}</Link>{group.columns.map(([heading,links])=><div className="drawer-column" key={heading}><b>{heading}</b>{links.map(label=><Link key={label} href={menuHref(label)} className={isRoute(menuHref(label).split('?')[0])?'current':undefined} aria-current={isRoute(menuHref(label).split('?')[0])?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>)}</div>)}</div></details>})}<Link className="drawer-home" href="/brands" aria-current={isRoute('/brands')?'page':undefined} onClick={()=>setOpen(false)}>باشگاه برندها <ArrowLeft size={16}/></Link><Link className="drawer-home" href="/dashboard" aria-current={isRoute('/dashboard')?'page':undefined} onClick={()=>setOpen(false)}>پنل کاربری <ArrowLeft size={16}/></Link><Link className="drawer-cta" href="/property-request" aria-current={isRoute('/property-request')?'page':undefined} onClick={()=>setOpen(false)}>ثبت درخواست <ArrowLeft size={16}/></Link></nav></div>}</>;
}

export function Footer() { return <footer className="footer"><div className="wrap"><div className="footer-top"><div><Logo light/><p>همراه در مسیر انتخاب ملک، توسعه پروژه و خدمات صنعت ساختمان در شمال ایران.</p></div><div><h4>املاک و پروژه‌ها</h4><Link href="/properties">خرید و اجاره ملک</Link><Link href="/projects">پروژه‌های ساختمانی</Link><Link href="/property-request">ثبت درخواست ملک</Link><Link href="/brands">برندهای ساختمانی</Link></div><div><h4>خدمات آکام</h4><Link href="/departments">هشت دپارتمان تخصصی</Link><Link href="/investment">سرمایه‌گذاری و تهاتر</Link><Link href="/academy">آکادمی</Link><Link href="/news">مجله آکام</Link></div><div><h4>در کنار شما هستیم</h4><p>برای شروع یک همکاری ارزشمند، درخواست خود را ثبت کنید.</p><Link className="footer-cta" href="/contact">ارتباط با آکام <ArrowLeft size={16}/></Link></div></div><div className="footer-bottom"><span>© تمامی حقوق این وب‌سایت متعلق به هلدینگ آکام خزر است.</span><span>ساخته شده برای آینده‌ای بهتر ✦</span></div></div></footer>; }
export function Shell({children}:{children:React.ReactNode}) { return <><Header/>{children}<Footer/><Chat/></>; }
export function SectionHead({eyebrow,title,desc,href,label='مشاهده همه'}:{eyebrow:string;title:string;desc?:string;href?:string;label?:string}) { return <div className="section-head"><div><span className="eyebrow"><i/> {eyebrow}</span><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>{href&&<Link className="text-link" href={href}>{label}<ArrowLeft size={17}/></Link>}</div>; }
export function ArrowButton({href,children,light=false}:{href:string;children:React.ReactNode;light?:boolean}) { return <Link className={'button '+(light?'button-light':'button-dark')} href={href}>{children}<ArrowUpLeft size={17}/></Link>; }
