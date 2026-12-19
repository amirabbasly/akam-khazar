import type {Metadata} from 'next';
import { Shell } from '@/components/Shell';
import PropertyResults from './PropertyResults';
import PropertySearch from '@/components/PropertySearch';
import DemoProjects from '@/components/DemoProjects';
import './properties.css';

export const metadata:Metadata={title:'جست‌وجوی املاک',description:'ثبت درخواست خرید یا اجاره ملک با آکام خزر.',alternates:{canonical:'/properties'},robots:{index:false,follow:true}};

export default function PropertiesPage({ searchParams }: { searchParams?: { deal?: string; type?: string; q?: string } }) {
  return <Shell><main><section className="page-hero"><div className="wrap"><div className="breadcrumb"><a href="/">خانه</a><span>/</span><span>تاپ پروژه‌ها</span></div><span className="eyebrow"><i/> AKAM KHAZAR · TOP PROJECTS</span><h1>جست‌وجوی املاک</h1><p>برای خرید یا اجاره، درخواست ملک موردنظر خود را ثبت کنید.</p></div></section><PropertySearch/><PropertyResults deal={searchParams?.deal || 'buy'} kind={searchParams?.type || ''} query={searchParams?.q || ''}/><DemoProjects/></main></Shell>;
}
