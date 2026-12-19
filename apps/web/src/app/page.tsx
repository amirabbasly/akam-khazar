import Link from 'next/link';
import { ArrowLeft, ArrowUpLeft, BedDouble, Building2, MapPin, Ruler, Sparkles } from 'lucide-react';
import { Shell, SectionHead } from '@/components/Shell';
import { departments } from '@/data/site';
import { DepartmentCard } from '@/components/DepartmentCard';
import HeroSlider from '@/components/HeroSlider';
import PropertySearch from '@/components/PropertySearch';
import { RequestForm } from '@/components/Forms';

const projects = [
  { title:'خانه‌های روشن ساحل', location:'مازندران', phase:'تصویر نمونه', image:'/mrestyle-apartment.jpg' },
  { title:'ویلای سبز کاسپین', location:'گیلان', phase:'تصویر نمونه', image:'/mrestyle-hero.jpg' },
  { title:'زندگی در قاب طبیعت', location:'شمال ایران', phase:'تصویر نمونه', image:'/mrestyle-interior.jpg' },
];
const properties = [
  { title:'ویلای معاصر میان درختان', place:'نمونه نمایشی · کلاردشت', area:'۲۴۰ متر', rooms:'۳ خواب', deal:'فروش', image:'/mrestyle-hero.jpg' },
  { title:'آپارتمان با چشم‌انداز سبز', place:'نمونه نمایشی · رامسر', area:'۱۳۵ متر', rooms:'۲ خواب', deal:'فروش', image:'/mrestyle-apartment.jpg' },
  { title:'واحد روشن با فضای دوبلکس', place:'نمونه نمایشی · رشت', area:'۱۱۰ متر', rooms:'۲ اتاق', deal:'اجاره', image:'/mrestyle-interior.jpg' },
  { title:'آپارتمان نوساز نزدیک ساحل', place:'نمونه نمایشی · نوشهر', area:'۱۶۰ متر', rooms:'۳ خواب', deal:'فروش', image:'/coastal-villa.webp' },
];
const audiences = [
  { title:'به‌دنبال ملک هستید؟', text:'درخواست خرید یا اجاره خود را ثبت کنید تا مسیر مناسب را پیدا کنیم.', href:'/property-request', action:'ثبت درخواست ملک' },
  { title:'مشاور املاک هستید؟', text:'برای معرفی تخصص و فایل‌های ملکی خود با آکام خزر همراه شوید.', href:'/departments/real-estate', action:'همکاری با تاپ پروژه‌ها' },
  { title:'آژانس املاک دارید؟', text:'راه‌های همکاری و معرفی مجموعه خود را بررسی کنید.', href:'/brands', action:'معرفی مجموعه' },
  { title:'در صنعت ساختمانید؟', text:'سازندگان، معماران و تأمین‌کنندگان در شبکه همکاران آکام.', href:'/brands', action:'پیوستن به باشگاه برندها' },
];
const stories = [
  ['construction','ساخت‌وساز','چطور مسیر یک پروژه ساختمانی را مرحله‌به‌مرحله شفاف کنیم؟'],
  ['construction','ساخت‌وساز','پیش از انتخاب پیمانکار چه پرسش‌هایی بپرسیم؟'],
  ['investment','سرمایه‌گذاری','پیش از مشارکت در ساخت چه چیزهایی را روشن کنیم؟'],
  ['investment','سرمایه‌گذاری','تهاتر در پروژه ساختمانی؛ از نیاز تا توافق'],
  ['marketing','بازاریابی','چند پرسش برای تدوین برنامه فروش پروژه'],
  ['marketing','بازاریابی','چطور مزیت واقعی پروژه را به خریدار معرفی کنیم؟'],
  ['real-estate','املاک','بازدید ملک؛ جزئیاتی که بهتر است بررسی شوند'],
  ['real-estate','املاک','خرید ملک در شمال؛ معیارهایتان را روشن کنید'],
  ['architecture','معماری','چطور نور طبیعی را در طراحی خانه جدی بگیریم؟'],
  ['architecture','معماری','بازسازی را با تعریف محدوده کار شروع کنید'],
  ['academy','آموزش','مهارت‌های پایه گفت‌وگوی حرفه‌ای با مشتری ملک'],
  ['academy','آموزش','یادگیری مستمر در صنعت ساختمان'],
  ['brands','باشگاه برندها','پروفایل حرفه‌ای برند ساختمانی چه اطلاعاتی دارد؟'],
  ['brands','باشگاه برندها','همکاری میان معمار، سازنده و تأمین‌کننده'],
  ['store','فروشگاه','پیش از انتخاب مصالح چه مشخصاتی را مقایسه کنیم؟'],
  ['store','فروشگاه','چطور فهرست خرید مصالح پروژه را آماده کنیم؟'],
] as const;

export default function Home() {
  return <Shell><main className="portal-home">
    <HeroSlider />
    <PropertySearch />

    <section className="portal-shortcuts"><div className="wrap shortcut-grid">
      <Link href="/properties?deal=buy"><span>⌂</span><b>خرید ملک</b><small>آپارتمان، ویلا، زمین</small></Link>
      <Link href="/properties?deal=rent"><span>▤</span><b>اجاره ملک</b><small>مسکونی، اداری، تجاری</small></Link>
      <Link href="/projects"><span>◈</span><b>پروژه‌های ساختمانی</b><small>پیش‌فروش و در حال ساخت</small></Link>
      <Link href="/departments/real-estate"><span>◎</span><b>مشاوران و آژانس‌ها</b><small>شبکه همکاران آکام</small></Link>
      <Link href="/departments"><span>⌘</span><b>خدمات ساختمان</b><small>هشت دپارتمان تخصصی</small></Link>
    </div></section>

    <section className="section portal-projects"><div className="wrap"><SectionHead eyebrow="پروژه‌های ساختمانی آکام" title="پروژه‌های ویژه" desc="پیش‌نمایش تصویری پروژه‌ها؛ تصاویر مفهومی و نمونه هستند." href="/projects" label="مشاهده همه پروژه‌ها"/><div className="landing-project-grid">{projects.map((project,i)=><article className="landing-project-card" key={project.title}><Link href="/projects" className="landing-project-image" style={{backgroundImage:`url('${project.image}')`}} aria-label={project.title}><span>{project.phase}</span><small>{i===0?'در حال ساخت':i===1?'پیش‌فروش':'آماده تحویل'} · نمونه</small></Link><div><small><MapPin size={13}/> {project.location}</small><h3>{project.title}</h3><Link className="text-link" href="/projects">جزئیات پروژه <ArrowLeft size={15}/></Link></div></article>)}</div></div></section>

    <section className="section property-section"><div className="wrap"><SectionHead eyebrow="تاپ پروژه‌ها · آگهی نمونه" title="جدیدترین فایل‌های ملکی" desc="کارت‌های زیر برای نمایش طراحی هستند و آگهی واقعی محسوب نمی‌شوند." href="/properties" label="مشاهده همه فایل‌ها"/><div className="property-grid">{properties.map(property=><article className="property-card" key={property.title}><div className="property-image" style={{backgroundImage:`url('${property.image}')`}}><span>{property.deal}</span><small>نمونه نمایشی</small></div><div className="property-body"><small><MapPin size={14}/>{property.place}</small><h3>{property.title}</h3><div className="property-specs"><span><Ruler size={15}/>{property.area}</span><span><BedDouble size={15}/>{property.rooms}</span></div><div className="property-price"><span>قیمت: اطلاعات نمونه · کارشناسی نشده</span><Link href="/property-request" aria-label="درخواست اطلاعات ملک"><ArrowUpLeft size={17}/></Link></div></div></article>)}</div><div className="property-note"><Sparkles size={16}/> نمونه‌ها آگهی واقعی نیستند. <Link href="/property-request">ثبت درخواست خرید یا اجاره <ArrowLeft size={14}/></Link></div></div></section>

    <section className="audience-section section"><div className="wrap"><SectionHead eyebrow="آکام برای شما" title="از کدام مسیر وارد می‌شوید؟" desc="برای خریداران، مشاوران، آژانس‌ها و فعالان صنعت ساختمان."/><div className="audience-grid">{audiences.map((item,i)=><Link href={item.href} key={item.title} className="audience-card"><small>۰{i+1} · AKAM KHAZAR</small><h3>{item.title}</h3><p>{item.text}</p><b>{item.action}<ArrowLeft size={15}/></b></Link>)}</div></div></section>

    <section className="brands-band"><div className="wrap brands-band-inner"><div><span className="eyebrow light-eye"><i/> شبکه همکاران آکام</span><h2>برندهای ساختمانی و متخصصان</h2><p>پروفایل سازندگان، معماران و تأمین‌کنندگان را در باشگاه برندها ببینید.</p><Link href="/brands" className="brands-link">مشاهده باشگاه برندها <ArrowLeft size={16}/></Link></div><div className="brand-categories"><Link href="/brands">سازندگان <ArrowUpLeft/></Link><Link href="/brands">معماران <ArrowUpLeft/></Link><Link href="/brands">تأمین‌کنندگان مصالح <ArrowUpLeft/></Link></div></div></section>

    <section className="lead-section section"><div className="wrap lead-grid"><div><span className="eyebrow"><i/> ثبت درخواست رایگان</span><h2>دنبال چه هستید؟<br/><em>درخواستتان را ثبت کنید.</em></h2><p>خرید یا اجاره ملک، معرفی پروژه یا دریافت خدمات ساختمانی؛ مسیرتان را برای ما بنویسید.</p><div className="lead-points"><span><Building2 size={17}/> ملک و پروژه</span><span><Sparkles size={17}/> همکاری و خدمات</span></div></div><RequestForm subject="درخواست از صفحه اصلی آکام خزر"/></div></section>

    <section className="section stories-section"><div className="wrap"><SectionHead eyebrow="مجله آکام · مطالب نمونه" title="راهنمای ملک و صنعت ساختمان" desc="۱۶ عنوان نمونه؛ دو مطلب برای هر دپارتمان تا جایگاه محتوا در لندینگ روشن باشد." href="/news" label="همه مطالب"/><div className="story-grid">{stories.map(([slug,category,title])=><article className="story-card" key={title}><Link href="/news" className="story-image" style={{backgroundImage:`url('/departments/${slug}.webp')`}} aria-label={title}><span>نمونه محتوا</span></Link><div className="story-copy"><small>{category} · نمونه</small><h3>{title}</h3><Link href="/news" className="text-link">ادامه مطلب <ArrowLeft size={14}/></Link></div></article>)}</div></div></section>

    <section className="section departments"><div className="wrap"><SectionHead eyebrow="اکوسیستم آکام خزر" title="هشت دپارتمان تخصصی" desc="از سرمایه‌گذاری و ساخت تا طراحی، آموزش و تأمین مصالح." href="/departments" label="همه دپارتمان‌ها"/><div className="dept-grid">{departments.map((department,i)=><DepartmentCard key={department.slug} department={department} index={i}/>)}</div></div></section>
  </main></Shell>;
}
