import type { Metadata } from 'next';
import '@fontsource-variable/vazirmatn';
import './globals.css';
import './landing.css';
export const metadata: Metadata = { title:'آکام خزر | آینده را با هم می‌سازیم',description:'پلتفرم جامع هلدینگ سرمایه‌گذاری و ساختمانی آکام خزر',manifest:'/manifest.json',icons:{icon:[{url:'/icon-192.png',sizes:'192x192',type:'image/png'},{url:'/icon-512.png',sizes:'512x512',type:'image/png'}],apple:'/icon-192.png'} };
export const viewport = { themeColor: '#123d35' };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="fa" dir="rtl"><body>{children}</body></html>}
