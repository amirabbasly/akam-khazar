'use client';
import {useEffect,useState} from 'react';
const fallback={title:'نگاهی نو به ساختن، تعهدی ماندگار به آینده',body:'در آکام خزر، باور داریم هر بنای ماندگار با یک نگاه متفاوت آغاز می‌شود. ما با تکیه بر تخصص، همراهی و نوآوری، مجموعه‌ای یکپارچه از خدمات صنعت ساختمان را کنار هم آورده‌ایم تا مسیر خلق ارزش را برای شما هموارتر کنیم.'};
export default function IntroContent(){const [content,setContent]=useState(fallback);useEffect(()=>{fetch('/api/cms/public/home-intro').then(r=>r.ok?r.json():null).then(d=>{if(d&&typeof d.title==='string'&&typeof d.body==='string')setContent(d)}).catch(()=>{})},[]);return <><h2>{content.title}</h2><p style={{whiteSpace:'pre-wrap'}}>{content.body}</p></>}
