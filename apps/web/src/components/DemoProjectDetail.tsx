import Link from 'next/link';
import {ArrowLeft,ArrowRight,Check,MapPin} from 'lucide-react';
import {Shell} from '@/components/Shell';
import {type demoProjects} from '@/data/demoProjects';

type DemoProject=(typeof demoProjects)[number];
export default function DemoProjectDetail({project}:{project:DemoProject}){
 return <Shell><main className="demo-detail"><div className="wrap"><nav className="demo-detail-breadcrumb" aria-label="مسیر صفحه"><Link href="/">خانه</Link><span>/</span><Link href="/#demo-projects-heading">پروژه‌های دمو</Link><span>/</span><span>{project.title}</span></nav><div className="demo-detail-heading"><div><span className="demo-detail-badge">پروژه دمو</span><h1>{project.title}</h1><p><MapPin size={16}/> موقعیت فرضی · شمال ایران</p></div><Link className="demo-back" href="/#demo-projects-heading"><ArrowRight size={16}/> بازگشت به پروژه‌ها</Link></div><div className="demo-detail-image"><img src={project.image} alt={'تصویرسازی تولیدشده با هوش مصنوعی برای '+project.title}/><span>تصویر تولیدشده با هوش مصنوعی</span></div><div className="demo-detail-grid"><article className="demo-detail-info"><h2>درباره این طرح</h2><p>{project.description}</p><h2>ویژگی‌های طرح</h2><ul>{project.features.map(feature=><li key={feature}><Check size={17}/>{feature}</li>)}</ul></article><aside className="demo-detail-aside"><h2>اطلاعات پروژه</h2><dl><div><dt>نوع</dt><dd>{project.type}</dd></div><div><dt>سبک</dt><dd>{project.style}</dd></div><div><dt>وضعیت</dt><dd>دمو و فرضی</dd></div></dl><p>این صفحه صرفاً برای نمایش طراحی است و اطلاعات فروش یا سرمایه‌گذاری واقعی ندارد.</p><Link href="/contact">تماس با آکام <ArrowLeft size={16}/></Link></aside></div></div></main></Shell>;
}
