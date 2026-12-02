import { PrismaClient } from '@prisma/client';
const db = new PrismaClient();
async function main() {
  for (const p of [
    { slug: 'diamond', name: 'الماس', features: ['۱۰ جلسه تصویربرداری', '۵ تیزر', '۲ کاتالوگ فنی', 'واحد نمونه', 'واقعیت مجازی', 'ماکت هوشمند', 'دفتر فروش اختصاصی'] },
    { slug: 'gold', name: 'طلایی', features: ['۵ جلسه تصویربرداری', '۳ تیزر', '۲ کاتالوگ فنی', 'خدمات کارگزاری'] },
    { slug: 'silver', name: 'نقره‌ای', features: ['۳ جلسه تصویربرداری', 'یک تیزر', 'خدمات پایه کارگزاری'] },
  ]) await db.package.upsert({ where: { slug: p.slug }, update: {}, create: p });
}
main().finally(() => db.$disconnect());
