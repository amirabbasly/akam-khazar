import type {MetadataRoute} from 'next';
import {departments} from '@/data/site';
import {INDEXABLE_PATHS,SITE_URL} from '@/lib/seo';

export default function sitemap():MetadataRoute.Sitemap {
  const paths=[...INDEXABLE_PATHS,...departments.map(department=>`/departments/${department.slug}`)];
  return paths.map(path=>({url:`${SITE_URL}${path}`}));
}
