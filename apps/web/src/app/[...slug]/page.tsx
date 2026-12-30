import Link from 'next/link';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {ArrowLeft,ArrowUpLeft} from 'lucide-react';
import {Shell,SectionHead} from '@/components/Shell';
import {RequestForm,Calculator} from '@/components/Forms';
import {Packages} from '@/components/Packages';
import {DepartmentCard} from '@/components/DepartmentCard';
import {departments,pages,packages} from '@/data/site';
import {findDemoProject} from '@/data/demoProjects';
import DemoProjectDetail from '@/components/DemoProjectDetail';
import {findArticle} from '@/data/articles';
import {ArticleDetail,ArticleListPage} from '@/components/Articles';
import {INDEXABLE_PATHS,SITE_NAME} from '@/lib/seo';
export function generateMetadata({params}:{params:{slug:string[]}}):Metadata {
  const [slug,detail]=params.slug;
  const path='/'+params.slug.join('/');
  const project=slug==='projects'&&params.slug.length===2?findDemoProject(detail):undefined;
  const article=slug==='news'&&params.slug.length===2?findArticle(detail):undefined;
  const department=slug==='departments'&&params.slug.length===2?departments.find(d=>d.slug===detail):undefined;
  const page=params.slug.length===1?pages[slug]:undefined;
  const title=project?project.title+' · طرح فرضی':article?(article.seoTitle||article.title):department?.title||page?.title;
  const description=project?project.summary+' پروژه فرضی با تصویر تولیدشده با هوش مصنوعی.':article?article.excerpt:department?.desc||page?.subtitle;
  if(!title||!description)return {robots:{index:false,follow:false}};
  const indexable=Boolean(department)||Boolean(article?.published)||(params.slug.length===1&&(INDEXABLE_PATHS as readonly string[]).includes(path));
  return {title,description,alternates:{canonical:path},robots:{index:indexable,follow:true},openGraph:{type:'website',siteName:SITE_NAME,locale:'fa_IR',url:path,title:title+' | آکام خزر',description,images:[{url:article?.published?article.image:'/akam-logo.png',alt:article?.published?article.title:'لوگوی هلدینگ آکام خزر'}]},twitter:{card:'summary',title:title+' | آکام خزر',description,images:[article?.published?article.image:'/akam-logo.png']}};
}
function Placeholder({title}:{title:string}){return <div className="placeholder"><span>✧</span><h3>{title}</h3><p>این بخش در حال توسعه است. اطلاعات و امکانات تکمیلی به‌زودی اضافه می‌شوند.</p></div>}
export default function Page({params}:{params:{slug:string[]}}){const [slug,detail]=params.slug;const demo=slug==='projects'&&detail&&params.slug.length===2?findDemoProject(detail):undefined;if(demo)return <DemoProjectDetail project={demo}/>;if(slug==='news'&&params.slug.length===1)return <ArticleListPage/>;const article=slug==='news'&&detail&&params.slug.length===2?findArticle(detail):undefined;if(article)return <ArticleDetail article={article}/>;const dept=slug==='departments'&&detail?departments.find(d=>d.slug===detail):undefined;const genericDetail=detail&&['projects','properties','brands','store'].includes(slug);const info=dept?{title:dept.title,subtitle:dept.desc,group:'دپارتمان‌های تخصصی'}:genericDetail?{title:({'projects':'جزئیات پروژه','properties':'جزئیات ملک','brands':'پروفایل برند','store':'جزئیات محصول'} as Record<string,string>)[slug],subtitle:'اطلاعات این بخش در حال آماده‌سازی است.',group:pages[slug].title}:pages[slug];if(!info||params.slug.length>2||(detail&&!dept&&!genericDetail))notFound();return <Shell><main><section className="page-hero"><div className="wrap"><div className="breadcrumb"><Link href="/">خانه</Link><span>/</span><span>{info.group}</span><span>/</span><span>{info.title}</span></div><span className="eyebrow"><i/> AKAM KHAZAR HOLDING</span><h1>{info.title}</h1><p>{info.subtitle}</p><span className="page-hero-mark">AK</span></div></section><section className="section"><div className="wrap">
{dept?<><div className="detail-intro"><div><span className="eyebrow"><i/> {dept.en}</span><h2>تخصص، تعهد و همراهی<br/>در کنار شما</h2><p>{dept.desc} در این دپارتمان، مسیر همکاری با شناخت نیازهای شما آغاز می‌شود و با ارائه راهکارهای متناسب ادامه می‌یابد.</p></div><div className="detail-image dept-detail-image" style={{backgroundImage:`url(/departments/${dept.slug}.webp)`}}/></div><div className="steps"><div><small>01</small><h3>شناخت نیاز</h3><p>گفت‌وگو و بررسی اهداف شما</p></div><div><small>02</small><h3>ارائه راهکار</h3><p>طراحی مسیر همکاری متناسب</p></div><div><small>03</small><h3>همراهی و اجرا</h3><p>پیگیری مراحل با تیم متخصص</p></div></div><SectionHead eyebrow="خدمات تخصصی" title="در کنار شما در هر مرحله" desc="جزئیات خدمات و امکانات تخصصی این دپارتمان در حال توسعه است."/><RequestForm subject={dept.title}/></>:
slug==='departments'||slug==='services'?<div className="dept-grid">{departments.map((d,i)=><DepartmentCard key={d.slug} department={d} index={i} fullTitle/>)}</div>:
slug==='packages'?<Packages/>:
slug==='organization'?<><div className="org"><div className="org-node primary">هیئت‌مدیره</div><div className="org-line"/><div className="org-node primary">مدیرعامل</div><div className="org-line"/><h3>بخش‌های ستادی</h3><div className="org-grid">{['مدیریت مالی و اداری','مدیریت داخلی و قراردادها','مدیریت تبلیغات و روابط عمومی','مدیریت فناوری اطلاعات','مدیریت پشتیبانی و تدارکات','مشاوران تخصصی'].map(x=><div className="org-node" key={x}>{x}</div>)}</div><h3>دپارتمان‌های عملیاتی</h3><div className="org-grid">{departments.map(d=><Link className="org-node" key={d.slug} href={'/departments/'+d.slug}>{d.title} ↖</Link>)}</div></div></>:
slug==='about'||slug==='mission'?<div className="detail-intro"><div><span className="eyebrow"><i/> درباره آکام خزر</span><h2>با هم برای آینده‌ای<br/>ارزشمندتر</h2><p>آکام خزر با نگاهی یکپارچه به زنجیره ارزش صنعت ساختمان، تخصص‌های گوناگون را کنار هم قرار می‌دهد. مأموریت ما ایجاد بستری برای همکاری، نوآوری و خلق ارزش پایدار است.</p><p>چشم‌انداز ما ساختن آینده‌ای است که در آن اعتماد، کیفیت و همراهی، پایه هر همکاری باشد.</p><Link className="text-link" href="/departments">دپارتمان‌های ما <ArrowLeft size={17}/></Link></div><div className="detail-image"/></div>:
slug==='barter-calculator'?<Calculator/>:
['contact','property-request','careers','partnership','investment','barter'].includes(slug)?<div className="contact-grid"><div><span className="eyebrow"><i/> همراه شما هستیم</span><h2>گفت‌وگو، آغاز یک<br/>همکاری ارزشمند است.</h2><p>برای دریافت اطلاعات و مشاوره، فرم مقابل را تکمیل کنید. تیم ما درخواست شما را بررسی می‌کند.</p>{slug==='barter'&&<Link className="text-link" href="/barter-calculator">محاسبه‌گر تهاتر <ArrowLeft size={16}/></Link>}</div><RequestForm subject={info.title}/></div>:
<Placeholder title={info.title}/>}</div></section></main></Shell>}
