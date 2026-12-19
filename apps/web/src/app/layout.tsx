import type { Metadata } from 'next';
import 'aos/dist/aos.css';
import ScrollMotion from '@/components/ScrollMotion';
import InstallPrompt from '@/components/InstallPrompt';
import {SITE_URL,SITE_NAME,SITE_DESCRIPTION} from '@/lib/seo';
import './globals.css';
import './landing.css';
import './ui-refinement.css';
import './reference-home.css';
import './experience.css';
import './demo-projects.css';
import './editorial.css';
export const metadata: Metadata = {
  metadataBase:new URL(SITE_URL),
  title:{default:'املاک و پروژه‌های ساختمانی آکام خزر',template:'%s | آکام خزر'},
  description:SITE_DESCRIPTION,
  applicationName:SITE_NAME,
  robots:{index:true,follow:true},
  openGraph:{type:'website',siteName:SITE_NAME,locale:'fa_IR',title:'هلدینگ آکام خزر',description:SITE_DESCRIPTION,images:[{url:'/akam-logo.png',alt:'لوگوی هلدینگ آکام خزر'}]},
  twitter:{card:'summary',title:'هلدینگ آکام خزر',description:SITE_DESCRIPTION,images:['/akam-logo.png']},
  manifest:'/manifest.json',
  icons:{icon:[{url:'/icon-192.png',sizes:'192x192',type:'image/png'},{url:'/icon-512.png',sizes:'512x512',type:'image/png'}],apple:'/icon-192.png'},
};
export const viewport = { themeColor: '#123d35' };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="fa" dir="rtl"><body><ScrollMotion/>{children}<InstallPrompt/></body></html>}
