import Link from 'next/link';
import { ArrowLeft, ArrowUpLeft, Building2, MapPin, Ruler, BedDouble, Sparkles } from 'lucide-react';
import { Shell, SectionHead, ArrowButton } from '@/components/Shell';
import { departments, packages } from '@/data/site';
import IntroContent from '@/components/IntroContent';
import { DepartmentCard } from '@/components/DepartmentCard';
import HeroSlider from '@/components/HeroSlider';
import PropertySearch from '@/components/PropertySearch';
import { RequestForm } from '@/components/Forms';

const projects = [
  { title: 'خانه‌های روشنِ ساحل', place: 'شمال ایران', phase: 'نمونه مفهومی', image: '/coastal-villa.webp', text: 'روایتی از طراحی همساز با اقلیم و طبیعت شمال.' },
  { title: 'فضای کار در کنار دریا', place: 'مازندران', phase: 'نمونه مفهومی', image: '/coastal-office.webp', text: 'نگاهی به فضای کاری آرام، روشن و انسان‌محور.' },
  { title: 'جزئیات برای زندگی بهتر', place: 'معماری و طراحی', phase: 'نمونه مفهومی', image: '/architecture.png', text: 'از ایده‌های معماری تا تجربه روزمره یک فضا.' },
];

const properties = [
  { title: 'ویلای معاصر میان درختان', place: 'نمونه نمایشی · کلاردشت', area: '۲۴۰ متر', rooms: '۳ خواب', deal: 'فروش', price: 'اطلاعات نمونه' , image: '/coastal-villa.webp' },
  { title: 'آپارتمان با چشم‌انداز سبز', place: 'نمونه نمایشی · رامسر', area: '۱۳۵ متر', rooms: '۲ خواب', deal: 'فروش', price: 'اطلاعات نمونه', image: '/departments/real-estate.webp' },
  { title: 'واحد اداری روشن و مینیمال', place: 'نمونه نمایشی · رشت', area: '۱۱۰ متر', rooms: '۲ اتاق', deal: 'اجاره', price: 'اطلاعات نمونه', image: '/coastal-office.webp' },
];

const stories = [
  ['construction','ساخت‌وساز','چطور مسیر یک پروژه ساختمانی را مرحله‌به‌مرحله شفاف کنیم؟','از تعریف نیاز تا انتخاب تیم اجرا، هر مرحله با تصمیم‌های روشن ساده‌تر می‌شود.'],
  ['construction','ساخت‌وساز','چک‌لیست آشنایی اولیه با پیمانکار پروژه','پرسش‌هایی برای شروع گفت‌وگویی دقیق درباره زمان‌بندی، کیفیت و محدوده کار.'],
  ['investment','سرمایه‌گذاری','پیش از مشارکت در ساخت چه چیزهایی را روشن کنیم؟','نگاهی مقدماتی به نقش زمین، سرمایه، زمان و توافق‌های مکتوب در شروع همکاری.'],
  ['investment','سرمایه‌گذاری','تهاتر در پروژه ساختمانی؛ از نیاز تا توافق','چطور نیازهای دو طرف را شفاف کنیم و به گفت‌وگویی قابل ارزیابی برسیم.'],
  ['marketing','بازاریابی','روایت پروژه؛ از مزیت واقعی تا پیام قابل فهم','معرفی خوب از شناخت مخاطب و ویژگی‌های قابل اثبات پروژه آغاز می‌شود.'],
  ['marketing','بازاریابی','چند پرسش برای تدوین برنامه فروش پروژه','پرسش‌های پایه درباره بازار، مخاطب، زمان‌بندی و کانال‌های ارتباطی.'],
  ['real-estate','املاک','بازدید ملک؛ جزئیاتی که بهتر است بررسی شوند','راهنمای نمونه برای یادداشت‌برداری از فضا، نور، دسترسی و مدارک ملک.'],
  ['real-estate','املاک','خرید ملک در شمال؛ نیازتان را دقیق‌تر تعریف کنید','از شهر و سبک زندگی تا مسیر دسترسی؛ معیارهای انتخاب را پیش از جست‌وجو مرتب کنید.'],
  ['architecture','معماری','چطور نور طبیعی را در طراحی خانه جدی بگیریم؟','چند ایده برای هماهنگ‌کردن بازشوها، حریم و نور در طراحی فضا.'],
  ['architecture','معماری','بازسازی را از کدام پرسش شروع کنیم؟','تعریف اولویت‌ها و محدوده تغییر، پایه برنامه‌ریزی یک بازسازی سنجیده است.'],
  ['academy','آموزش','مهارت‌های پایه گفت‌وگوی حرفه‌ای با مشتری ملک','شنیدن نیاز، پرسیدن سؤال مناسب و ثبت درست جزئیات از مهارت‌های کلیدی‌اند.'],
  ['academy','آموزش','یادگیری مستمر در صنعت ساختمان','چطور مطالعه، تجربه میدانی و تبادل دانش را در مسیر حرفه‌ای کنار هم قرار دهیم.'],
  ['brands','باشگاه برندها','پروفایل حرفه‌ای برند ساختمانی چه اطلاعاتی دارد؟','حوزه تخصص، نمونه‌کار و راه ارتباطی روشن، شروع یک معرفی قابل اتکاست.'],
  ['brands','باشگاه برندها','همکاری میان معمار، سازنده و تأمین‌کننده','تعریف مسئولیت‌ها و زمان‌بندی به هماهنگی بهتر تیم‌های پروژه کمک می‌کند.'],
  ['store','فروشگاه','پیش از انتخاب مصالح چه مشخصاتی را مقایسه کنیم؟','کاربری، ابعاد، استاندارد و شرایط نصب را در کنار ظاهر محصول بسنجید.'],
  ['store','فروشگاه','چطور فهرست خرید مصالح را برای پروژه آماده کنیم؟','دسته‌بندی نیازها و ثبت مقدار و زمان تحویل، پیگیری تأمین را ساده‌تر می‌کند.'],
] as const;

export default function Home() {
  return <Shell><main>
    <HeroSlider />
    <PropertySearch />
    <section className="intro section"><div className="wrap intro-grid"><div className="intro-label"><span className="eyebrow"><i/> درباره هلدینگ</span><div className="outline-mark">A<span>K</span></div><small>AKAM KHAZAR HOLDING<br/>EST. FOR THE FUTURE</small></div><div className="intro-copy"><IntroContent/><Link className="text-link" href="/about">بیشتر با ما آشنا شوید <ArrowLeft size={17}/></Link></div><div className="intro-photo"><div className="photo-tag"><b>با هم می‌سازیم</b><small>برای فردایی ماندگار</small></div></div></div></section>
    <section className="values"><div className="wrap values-row"><span>آنچه به آن باور داریم</span><b>تعهد <i>✦</i></b><b>نوآوری <i>✦</i></b><b>اعتماد <i>✦</i></b><b>همراهی <i>✦</i></b><b>کیفیت <i>✦</i></b></div></section>
    <section className="section departments"><div className="wrap"><SectionHead eyebrow="تخصص در کنار هم" title="هشت دپارتمان، یک مسیر یکپارچه" desc="از طراحی و ساخت تا فروش، آموزش و تأمین؛ مسیر متناسب با نیازتان را پیدا کنید." href="/departments" label="همه دپارتمان‌ها"/><div className="dept-grid">{departments.map((d,i)=><DepartmentCard key={d.slug} department={d} index={i}/>)}</div></div></section>
    <section className="project-section section"><div className="wrap"><SectionHead eyebrow="معماری و ساخت" title="چشم‌اندازهایی برای زندگی فردا" desc="نمونه‌های مفهومی برای نمایش جهت‌گیری تصویری پلتفرم؛ پروژه اجرایی معرفی نمی‌کنند." href="/projects" label="ورود به پروژه‌ها"/><div className="landing-project-grid">{projects.map((p,i)=><article className="landing-project-card" key={p.title}><Link href="/projects" className="landing-project-image" style={{backgroundImage:`url('${p.image}')`}} aria-label={p.title}><span>{p.phase}</span></Link><div><small>{p.place} · ۰{i+1}</small><h3>{p.title}</h3><p>{p.text}</p><Link className="text-link" href="/projects">دیدن مسیر پروژه‌ها <ArrowLeft size={15}/></Link></div></article>)}</div></div></section>
    <section className="section property-section"><div className="wrap"><SectionHead eyebrow="تاپ پروژه‌ها · نمونه‌های نمایشی" title="ملک را با معیارهای خودتان ببینید" desc="این کارت‌ها صرفاً برای بررسی تجربه کاربری‌اند و آگهی واقعی نیستند." href="/properties" label="جست‌وجوی ملک"/><div className="property-grid">{properties.map((p,i)=><article className="property-card" key={p.title}><div className="property-image" style={{backgroundImage:`url('${p.image}')`}}><span>{p.deal}</span><small>نمونه نمایشی</small></div><div className="property-body"><small><MapPin size={14}/>{p.place}</small><h3>{p.title}</h3><div className="property-specs"><span><Ruler size={15}/>{p.area}</span><span><BedDouble size={15}/>{p.rooms}</span></div><div className="property-price"><span>{p.price}</span><Link href="/property-request" aria-label="ثبت درخواست برای ملک"><ArrowUpLeft size={17}/></Link></div></div></article>)}</div><div className="property-note"><Sparkles size={16}/> نمونه‌ها نمایشی‌اند؛ برای ثبت نیاز واقعی، درخواستتان را ارسال کنید. <Link href="/property-request">ثبت درخواست ملک <ArrowLeft size={14}/></Link></div></div></section>
    <section className="opportunity section"><div className="wrap opportunity-grid"><div><span className="eyebrow light-eye"><i/> فرصت‌های همکاری</span><h2>ایده‌های بزرگ،<br/><em>با همراهی</em> ساخته می‌شوند.</h2><p>برای مالکان زمین، سرمایه‌گذاران، سازندگان، پیمانکاران، تأمین‌کنندگان و مشاوران؛ یک نقطه شروع برای گفت‌وگو.</p><ArrowButton href="/contact" light>شروع گفت‌وگو</ArrowButton></div><div className="op-links"><Link href="/partnership"><span><small>01</small>مالک زمین و مشارکت در ساخت</span><ArrowUpLeft/></Link><Link href="/investment"><span><small>02</small>سرمایه‌گذاری و فرصت‌ها</span><ArrowUpLeft/></Link><Link href="/barter"><span><small>03</small>تهاتر خدمات و مصالح</span><ArrowUpLeft/></Link><Link href="/brands"><span><small>04</small>پیوستن به شبکه همکاران</span><ArrowUpLeft/></Link></div></div></section>
    <section className="section"><div className="wrap"><SectionHead eyebrow="مهندسی بازاریابی و فروش" title="معرفی پروژه با راهکار متناسب" desc="بسته‌های خدماتی برای گفت‌وگوی اولیه درباره نیاز پروژه شما." href="/packages" label="بررسی بسته‌ها"/><div className="package-grid">{packages.map((p,i)=><div className={'package-card '+(i===1?'featured':'')} key={p.en}><div className="package-icon package-art"><img src={'/packages/'+p.en.toLowerCase()+'.webp'} alt="" loading="lazy"/></div><small>{p.en} PACKAGE</small><h3>بسته {p.name}</h3><p>معرفی و پشتیبانی متناسب با نیاز پروژه</p><ul>{p.features.slice(0,4).map(x=><li key={x}>✓ <span>{x}</span></li>)}</ul><Link href="/packages">جزئیات بسته <ArrowLeft size={16}/></Link></div>)}</div></div></section>
    <section className="ecosystem section"><div className="wrap"><SectionHead eyebrow="دنیای آکام" title="ارتباطات تخصصی صنعت ساختمان" desc="شبکه برندها، نمایش محصولات و منابع تخصصی در یک مسیر قابل دسترس."/><div className="eco-grid"><Link href="/brands"><span>01 / BRANDS CLUB</span><h3>باشگاه برندهای ساختمانی</h3><p>فضایی برای معرفی سازندگان، معماران و تأمین‌کنندگان</p><ArrowUpLeft/></Link><Link href="/store"><span>02 / MARKETPLACE</span><h3>فروشگاه و نمایشگاه</h3><p>آشنایی با محصولات و راهکارهای صنعت ساختمان</p><ArrowUpLeft/></Link><Link href="/academy"><span>03 / AKAM ACADEMY</span><h3>آکادمی و پژوهش</h3><p>دوره‌ها، آموزش‌ها و دانشی برای مسیر حرفه‌ای</p><ArrowUpLeft/></Link></div></div></section>
    <section className="section stories-section"><div className="wrap"><SectionHead eyebrow="مجله و محتوای نمونه" title="برای هر تخصص، یک نقطه شروع" desc="۱۶ عنوان نمونه برای نمایش تجربه مرور محتوای هشت دپارتمان؛ قابل ویرایش در CMS در مراحل بعدی." href="/news" label="ورود به مجله"/><div className="story-grid">{stories.map(([slug,category,title,summary],i)=><article className="story-card" key={title}><Link href={'/departments/'+slug} className="story-image" style={{backgroundImage:`url('/departments/${slug}.webp')`}} aria-label={title}><span>نمونه محتوا</span></Link><div className="story-copy"><small>{category} · نمونه نمایشی</small><h3>{title}</h3><p>{summary}</p><Link href={'/departments/'+slug} className="text-link">ادامه در این دپارتمان <ArrowLeft size={14}/></Link></div></article>)}</div></div></section>
    <section className="lead-section section"><div className="wrap lead-grid"><div><span className="eyebrow"><i/> از اینجا شروع کنیم</span><h2>نیازتان را بگویید،<br/><em>مسیر مناسب را پیدا کنیم.</em></h2><p>فرم را ارسال کنید تا درخواست شما در پنل مدیریت ثبت شود و پیگیری آن از همان‌جا انجام شود.</p><div className="lead-points"><span><Building2 size={17}/> ملک و پروژه</span><span><Sparkles size={17}/> سرمایه‌گذاری و همکاری</span></div></div><RequestForm subject="درخواست از صفحه اصلی آکام خزر"/></div></section>
    <section className="cta"><div className="wrap cta-inner"><div><span className="eyebrow light-eye"><i/> شروع یک همکاری</span><h2>برای ساختن آینده آماده‌اید؟</h2><p>درباره پروژه و نیازتان با ما صحبت کنید.</p></div><ArrowButton href="/contact" light>درخواست مشاوره</ArrowButton></div></section>
  </main></Shell>;
}
