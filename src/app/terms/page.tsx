import type { Metadata } from "next";
import { PageHero } from "@/components/reveal";
import { BreadcrumbJsonLd } from "@/components/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "قوانین و مقررات",
  description: "شرایط استفاده از وب‌سایت هلدینگ سرمایه‌گذاری آکام خزر",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", href: "/" },
          { name: "قوانین و مقررات", href: "/terms" },
        ]}
      />
      <PageHero
        eyebrow="قوانین"
        title="قوانین و مقررات"
        description="شرایط و ضوابط استفاده از محتوای وب‌سایت هلدینگ سرمایه‌گذاری آکام خزر"
        image="/images/about-facade.jpg"
        breadcrumb="قوانین و مقررات"
      />
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="space-y-8 text-sm leading-9 text-slate">
            <p>
              استفاده از وب‌سایت {site.name} به معنای پذیرش کامل شرایط زیر است. لطفاً
              پیش از استفاده، این موارد را به‌دقت مطالعه کنید.
            </p>
            <div>
              <h2 className="font-display text-lg font-bold text-ink">مالکیت معنوی</h2>
              <p className="mt-3">
                کلیه حقوق مادی و معنوی محتوای وب‌سایت، از جمله متن، تصاویر، نشان
                تجاری و طراحی، متعلق به هلدینگ سرمایه‌گذاری آکام خزر است و هرگونه
                برداشت یا استفاده بدون مجوز کتبی ممنوع است.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-ink">ماهیت اطلاعات</h2>
              <p className="mt-3">
                محتوای این وب‌سایت جنبه اطلاع‌رسانی دارد و توصیه به خرید، فروش یا
                سرمایه‌گذاری محسوب نمی‌شود. اطلاعات فرصت‌ها بر اساس داده‌های موجود و
                پیش‌بینی‌های طرح‌های توجیهی است و بازده آن‌ها تضمین‌شده نیست.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-ink">مسئولیت کاربر</h2>
              <p className="mt-3">
                کاربر موظف است پیش از هر تصمیم سرمایه‌گذاری، مستندات رسمی را مطالعه
                کند و از مشاوران متخصص خود نظرخواهی کند. مسئولیت تصمیم‌های اتخاذشده
                بر عهده کاربر است.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-ink">تغییرات</h2>
              <p className="mt-3">
                هلدینگ حق دارد شرایط استفاده و محتوای وب‌سایت را در هر زمان
                به‌روزرسانی کند. استفاده مستمر از وب‌سایت به معنای پذیرش آخرین نسخه
                شرایط است.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
