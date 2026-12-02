import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { PageHero, Reveal, StaggerGroup, StaggerItem } from "@/components/reveal";
import { CTABand } from "@/components/footer";
import { BreadcrumbJsonLd } from "@/components/seo";
import { news } from "@/lib/site";

export const metadata: Metadata = {
  title: "اخبار و تحلیل",
  description:
    "آخرین اخبار هلدینگ سرمایه‌گذاری آکام خزر، گزارش‌ها و تحلیل‌های بازار، اطلاعیه‌ها و رویدادهای شرکت‌های سبد سرمایه‌گذاری.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  const [featured, ...rest] = news;
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", href: "/" },
          { name: "اخبار و تحلیل", href: "/news" },
        ]}
      />
      <PageHero
        eyebrow="اخبار و تحلیل"
        title="روایت رشد و ارزش‌آفرینی"
        description="از تازه‌ترین رویدادهای هلدینگ تا تحلیل‌های تیم پژوهش درباره بازارها و صنایع؛ همه در یک جا."
        image="/images/about-hero.jpg"
        breadcrumb="اخبار و تحلیل"
      />

      <section className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <Link
              href={`/news/${featured.slug}`}
              className="group grid overflow-hidden rounded-[2rem] border border-ink/8 bg-white shadow-[0_15px_50px_-30px_rgba(10,34,48,0.25)] lg:grid-cols-2"
            >
              <div className="relative min-h-[320px] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.3s] group-hover:scale-105"
                />
                <span className="absolute right-5 top-5 rounded-full bg-bronze px-4 py-1.5 text-xs font-bold text-white">
                  {featured.category}
                </span>
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <div className="flex items-center gap-3 text-xs text-slate">
                  <span>{featured.date}</span>
                  <span className="h-1 w-1 rounded-full bg-bronze" />
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readTime} مطالعه
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-extrabold leading-[1.5] text-ink transition-colors group-hover:text-bronze-dark sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-4 text-sm leading-8 text-slate sm:text-base">
                  {featured.excerpt}
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-bronze-dark">
                  ادامه مطلب
                  <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <StaggerItem key={item.slug}>
                <Link
                  href={`/news/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_60px_-30px_rgba(10,34,48,0.3)]"
                >
                  <div className="relative h-52 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-[1.1s] group-hover:scale-110"
                    />
                    <span className="absolute right-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-[0.65rem] font-medium text-white backdrop-blur">
                      {item.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3 text-xs text-slate">
                      <span>{item.date}</span>
                      <span className="h-1 w-1 rounded-full bg-bronze" />
                      <span>{item.readTime} مطالعه</span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold leading-8 text-ink transition-colors group-hover:text-bronze-dark">
                      {item.title}
                    </h3>
                    <p className="mt-3 line-clamp-2 flex-1 text-sm leading-7 text-slate">
                      {item.excerpt}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CTABand />
    </>
  );
}
