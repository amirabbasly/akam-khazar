import {notFound} from 'next/navigation';import {units} from '@/data/workspaces';import Workspace from '@/components/Workspace';
export default function Page({params}:{params:{unit:string}}){const unit=units.find(x=>x.slug===params.unit);if(!unit)notFound();return <Workspace unit={unit}/>}
