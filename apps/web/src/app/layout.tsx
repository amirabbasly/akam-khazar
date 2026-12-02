import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title:'آکام خزر | آینده را با هم می‌سازیم',description:'پلتفرم جامع هلدینگ سرمایه‌گذاری و ساختمانی آکام خزر',manifest:'/manifest.json',icons:{icon:'/icon.svg'} };
export const viewport = { themeColor: '#123d35' };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="fa" dir="rtl"><body>{children}</body></html>}
