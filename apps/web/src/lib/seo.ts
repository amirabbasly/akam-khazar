/** The canonical production origin. Preview hosts must not be published in the sitemap. */
export const SITE_URL = 'https://holdingakamkhazar.com';
export const SITE_NAME = 'هلدینگ آکام خزر';
export const SITE_DESCRIPTION = 'آشنایی با خدمات املاک، ساخت‌وساز، سرمایه‌گذاری و دپارتمان‌های تخصصی هلدینگ آکام خزر.';

/** Pages with substantive public content. Add routes only when their content is ready. */
export const INDEXABLE_PATHS = [
  '/', '/about', '/mission', '/organization', '/departments', '/services',
  '/investment', '/partnership', '/barter', '/barter-calculator', '/property-request',
  '/contact', '/careers', '/packages',
] as const;
