import Link from 'next/link';
import {ArrowLeft,MapPin} from 'lucide-react';
import {demoProjects} from '@/data/demoProjects';

export default function DemoProjects(){
  return <section className="demo-projects" aria-labelledby="demo-projects-heading"><div className="market-wrap">
    <div className="demo-projects-head"><span>پروژه‌های دمو</span><h2 id="demo-projects-heading">ایده‌هایی برای فضاهای آینده</h2><p>پروژه‌ها فرضی و تصاویر تولیدشده با هوش مصنوعی هستند؛ آگهی یا پروژه واقعی محسوب نمی‌شوند.</p></div>
    <div className="demo-projects-grid">{demoProjects.map(project=><article className="demo-project-card" key={project.slug}><Link href={'/projects/'+project.slug} aria-label={'مشاهده جزئیات '+project.title+'، پروژه دمو'}><div className="demo-project-image"><img src={project.image} alt="" loading="lazy"/><span>پروژه دمو</span></div><div className="demo-project-body"><h3>{project.title}</h3><p><MapPin size={14} aria-hidden="true"/> موقعیت فرضی · شمال ایران</p><div className="demo-project-tags"><span>{project.type}</span><span>{project.style}</span></div><div className="demo-project-footer"><b>طرح مفهومی</b><span>جزئیات <ArrowLeft size={15}/></span></div></div></Link></article>)}</div>
  </div></section>;
}
