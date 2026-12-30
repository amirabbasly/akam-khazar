const test = require('node:test');
const assert = require('node:assert/strict');

// Start the built web server first; override SEO_BASE_URL when it uses another port.
const base = process.env.SEO_BASE_URL || 'http://127.0.0.1:3000';
const origin = 'https://holdingakamkhazar.com';
async function get(path) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, `${path} should be reachable`);
  return response.text();
}
test('Google verification file has the exact requested content', async () => {
  const text = await get('/googlef8bcca01c6b7388d.html');
  assert.equal(text.trim(), 'google-site-verification: googlef8bcca01c6b7388d.html');
});
test('robots and sitemap point to production and omit demo and internal routes', async () => {
  const robots = await get('/robots.txt');
  assert.match(robots, /Disallow: \/api\//);
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
  const sitemap = await get('/sitemap.xml');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.ok(urls.includes(`${origin}/`));
  assert.ok(urls.includes(`${origin}/about`));
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.every(url => url.startsWith(`${origin}/`)));
  assert.ok(urls.every(url => !/\/(admin|dashboard|workflow|login)(\/|$)|\/projects\/demo-/.test(url)));
  assert.deepEqual(urls.filter(url => url.includes('/news')).sort(), [`${origin}/news/price-of-property-in-nowshahr-1405`, `${origin}/news/property-investment-in-noshahr`].sort());
});
test('homepage and public detail include correct canonical metadata', async () => {
  for (const [path, canonical] of [['/', origin], ['/about', `${origin}/about`], ['/departments/construction', `${origin}/departments/construction`]]) {
    const html = await get(path);
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`), path);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.doesNotMatch(html, /<meta name="robots" content="noindex/);
  }
  const home = await get('/');
  assert.ok(home.includes('"@type":"Organization"'));
  assert.ok(home.includes('"url":"https://holdingakamkhazar.com"'));
});
test('internal, incomplete and demo pages have noindex', async () => {
  for (const path of ['/admin', '/admin/leads', '/login', '/dashboard', '/workflow', '/properties?deal=buy', '/news', '/news/natural-light-at-home', '/projects/demo-caspian-villa']) {
    const html = await get(path);
    assert.match(html, /<meta name="robots" content="noindex/, path);
  }
});

test('published Noshahr article is linked, indexable and includes the complete editorial content', async () => {
  const path = '/news/property-investment-in-noshahr';
  const html = await get(path);
  assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
  assert.doesNotMatch(html, /<meta name="robots" content="noindex/);
  assert.ok(html.includes('سرمایه‌گذاری ملکی در نوشهر'));
  assert.ok(html.includes('تصویر این مقاله با هوش مصنوعی ساخته شده'));
  assert.ok(html.includes('صرف قرارگیری یک زمین در منطقه‌ای خوش‌منظره'));
  assert.ok(html.includes('آکام خزر؛ انتخاب آگاهانه برای سرمایه‌گذاری در بازار املاک نوشهر.'));
  assert.ok(html.includes('href="/contact"'));
  assert.ok((await get('/news')).includes(`href="${path}"`));
  assert.ok((await get('/')).includes(`href="${path}"`));
  const image = await fetch(base + '/article-noshahr-investment.webp');
  assert.equal(image.status, 200);
  assert.match(image.headers.get('content-type'), /image\/webp/);
});

test('price article includes author, both images and no unverified price figures', async () => {
  const path = '/news/price-of-property-in-nowshahr-1405';
  const html = await get(path);
  assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
  assert.doesNotMatch(html, /<meta name="robots" content="noindex/);
  for (const content of ['نویسنده:', 'مریم', 'قیمت عددی روز ارائه نشده است', 'سؤالات متداول', '/nowshahr-property-prices-cover.webp', '/nowshahr-property-prices-inline.webp']) assert.ok(html.includes(content), content);
  assert.doesNotMatch(html, /۵۳ میلیون|۱۶۰ میلیون|۱۶۲ میلیون/);
  assert.ok((await get('/news')).includes(`href="${path}"`));
  for (const path of ['/nowshahr-property-prices-cover.webp', '/nowshahr-property-prices-inline.webp']) assert.equal((await fetch(base + path)).status, 200);
});
