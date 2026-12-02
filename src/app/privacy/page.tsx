import type { Metadata } from "next";
import { PageHero } from "@/components/reveal";
import { BreadcrumbJsonLd } from "@/components/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "حریم خصوصی",
  description: "سیاست حریم خصوصی وب‌سایت هلدینگ سرمایه‌گذاری آکام خزر",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", href: "/" },
          { name: "حریم خصوصی", href: "/privacy" },
        ]}
      />
      <PageHero
        eyebrow="قوانین"
        title="سیاست حریم خصوصی"
        description="حفظ حریم خصوصی کاربران وب‌سایت برای هلدینگ آکام خزر اهمیت اساسی دارد."
        image="/images/about-facade.jpg"
        breadcrumb="حریم خصوصی"
      />
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="space-y-8 text-sm leading-9 text-slate">
            <p>
              این سیاست نحوه گردآوری، استفاده و حفاظت از اطلاعات کاربران وب‌سایت{" "}
              {site.name} را توضیح می‌دهد. با استفاده از وب‌سایت، شما با مفاد این
              سیاست موافقت می‌کنید.
            </p>
            <div>
              <h2 className="font-display text-lg font-bold text-ink">اطلاعات گردآوری‌شده</h2>
              <p className="mt-3">
                اطلاعاتی که به‌صورت داوطلبانه از طریق فرم تماس، درخواست سرمایه‌گذاری یا
                عضویت در خبرنامه ارائه می‌کنید (مانند نام، شماره تماس و ایمیل) و
                اطلاعات فنی مانند نشانی IP و نوع مرورگر، صرفاً برای بهبود خدمات و
                پاسخ‌گویی استفاده می‌شود.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-ink">استفاده از اطلاعات</h2>
              <p className="mt-3">
                اطلاعات شما برای برقراری ارتباط، بررسی درخواست‌ها، ارسال اطلاعیه‌های
                مرتبط و بهبود تجربه کاربری استفاده می‌شود. اطلاعات شخصی شما بدون
                رضایت، در اختیار اشخاص ثالث قرار نمی‌گیرد؛ مگر در موارد قانونی.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-ink">امنیت اطلاعات</h2>
              <p className="mt-3">
                هلدینگ با استفاده از روش‌های فنی و سازمانی مناسب، از اطلاعات کاربران
                در برابر دسترسی غیرمجاز، افشا یا سوءاستفاده محافظت می‌کند.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-ink">تماس با ما</h2>
              <p className="mt-3">
                برای پرسش درباره حریم خصوصی می‌توانید از طریق {site.email} یا{" "}
                {site.phone} با ما در ارتباط باشید.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
