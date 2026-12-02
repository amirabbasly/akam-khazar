import Link from 'next/link';
import {ArrowUpLeft} from 'lucide-react';
import {departments} from '@/data/site';
type Department = typeof departments[number];
export function DepartmentCard({department,index,fullTitle=false}:{department:Department;index:number;fullTitle?:boolean}){
 return <Link className="dept-card visual-dept-card" href={'/departments/'+department.slug}>
  <div className="dept-art"><img src={'/departments/'+department.slug+'.webp'} alt="" loading="lazy"/><span className="dept-number">0{index+1}</span><span className="dept-art-arrow"><ArrowUpLeft size={18}/></span></div>
  <div className="dept-card-copy"><small>{department.en}</small><h3>{fullTitle?department.title:department.short}</h3><p>{department.desc}</p><span className="dept-discover">آشنایی با دپارتمان <span aria-hidden="true">↖</span></span></div>
 </Link>;
}
