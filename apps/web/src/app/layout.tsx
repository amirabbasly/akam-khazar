import type { Metadata } from 'next';
import 'aos/dist/aos.css';
import ScrollMotion from '@/components/ScrollMotion';
import InstallPrompt from '@/components/InstallPrompt';
import './globals.css';
import './landing.css';
import './ui-refinement.css';
import './reference-home.css';
import './experience.css';
import './demo-projects.css';
import './editorial.css';
export const metadata: Metadata = { title:'املاک و پروژه‌های ساختمانی آکام خزر',description:'جست‌وجوی خرید و اجاره ملک، پروژه‌های ساختمانی و خدمات تخصصی آکام خزر در مازندران و گیلان.',manifest:'/manifest.json',icons:{icon:[{url:'/icon-192.png',sizes:'192x192',type:'image/png'},{url:'/icon-512.png',sizes:'512x512',type:'image/png'}],apple:'/icon-192.png'} };
export const viewport = { themeColor: '#123d35' };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="fa" dir="rtl"><body><ScrollMotion/>{children}<InstallPrompt/></body></html>}
