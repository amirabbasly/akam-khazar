import { Shell } from '@/components/Shell';
import PropertyResults from './PropertyResults';
import './properties.css';

export default function PropertiesPage({ searchParams }: { searchParams?: { deal?: string; type?: string; q?: string } }) {
  return <Shell><main><section className="page-hero"><div className="wrap"><div className="breadcrumb"><a href="/">خانه</a><span>/</span><span>تاپ پروژه‌ها</span></div><span className="eyebrow"><i/> AKAM KHAZAR · TOP PROJECTS</span><h1>جست‌وجوی املاک</h1><p>نمونه‌های نمایشی برای بررسی تجربه جست‌وجو و کارت‌های ملکی.</p></div></section><PropertyResults deal={searchParams?.deal || 'buy'} kind={searchParams?.type || ''} query={searchParams?.q || ''}/></main></Shell>;
}
