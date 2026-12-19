'use client';
import {useEffect,useState} from 'react';
import {Download, X} from 'lucide-react';

type InstallEvent=Event & {prompt:()=>Promise<void>;userChoice:Promise<{outcome:'accepted'|'dismissed'}>};

export default function InstallPrompt(){
  const [prompt,setPrompt]=useState<InstallEvent|null>(null);
  const [visible,setVisible]=useState(false),[instructions,setInstructions]=useState(false),[ios,setIos]=useState(false);
  useEffect(()=>{
    const standalone=()=>window.matchMedia('(display-mode: standalone)').matches || Boolean((navigator as Navigator & {standalone?:boolean}).standalone);
    setIos(/iPad|iPhone|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1));
    const onPrompt=(event:Event)=>{event.preventDefault();setPrompt(event as InstallEvent)};
    let installed=false;
    const onInstalled=()=>{installed=true;setVisible(false);setPrompt(null)};
    window.addEventListener('beforeinstallprompt',onPrompt);window.addEventListener('appinstalled',onInstalled);
    let dismissed=false;try{dismissed=sessionStorage.getItem('akam-install-dismissed')==='1'}catch{}
    const timer=window.setTimeout(()=>{if(!installed&&!standalone()&&!dismissed)setVisible(true)},2000);
    return()=>{clearTimeout(timer);window.removeEventListener('beforeinstallprompt',onPrompt);window.removeEventListener('appinstalled',onInstalled)};
  },[]);
  const dismiss=()=>{setVisible(false);try{sessionStorage.setItem('akam-install-dismissed','1')}catch{}};
  const install=async()=>{if(!prompt){setInstructions(true);return}try{await prompt.prompt();const choice=await prompt.userChoice;setPrompt(null);if(choice.outcome==='accepted')setVisible(false)}catch{setPrompt(null);setInstructions(true)}};
  if(!visible)return null;
  return <aside className="install-banner" aria-label="نصب سوپراپلیکیشن آکام خزر" role="region"><button className="install-dismiss" type="button" onClick={dismiss} aria-label="بستن پیشنهاد نصب"><X size={18}/></button><div className="install-content"><img src="/icon-192.png" alt="" width="48" height="48"/><div><b>آکام خزر، همیشه همراه شما</b><span>دسترسی سریع به خدمات آکام</span></div></div><button className="install-action" onClick={()=>void install()} type="button"><Download size={17}/> نصب سوپراپلیکیشن آکام خزر</button>{instructions&&<p role="status" className="install-help">{ios?'در Safari، از منوی اشتراک‌گذاری گزینه «افزودن به صفحه اصلی» را انتخاب کنید.':'اگر گزینه نصب نمایش داده نمی‌شود، از منوی مرورگر «نصب برنامه» یا «افزودن به صفحه اصلی» را انتخاب کنید. امکان نصب به مرورگر و تنظیمات آن بستگی دارد.'}</p>}</aside>
}
