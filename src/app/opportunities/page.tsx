import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarDays, MapPin, ShieldCheck, Wallet } from "lucide-react";
import { PageHero, Reveal, StaggerGroup, StaggerItem } from "@/components/reveal";
import { CTABand } from "@/components/footer";
import { BreadcrumbJsonLd } from "@/components/seo";
import { opportunities } from "@/lib/site";

export const metadata: Metadata = {
  title: "فرصت‌های سرمایه‌گذاری",
  description:
    "فهرست فرصت‌های سرمایه‌گذاری هلدینگ آکام خزر در حوزه‌های زیرساخت، صنعت، املاک و توسعه کسب‌وکار؛ همراه با شرایط مشارکت، افق سرمایه‌گذاری و بازده مورد انتظار.",
  alternates: { canonical: "/opportunities" },
};

const statusMap = {
  open: { label: "در حال پذیرش", className: "bg-emerald-600"
  },
  review: { label: "در حال بررسی", className: "bg-amber-600"
  },
  closed: { label: "تکمیل ظرفیت", className: "bg-slate"
  },
};

export default function OpportunitiesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", href: "/" },
          { name: "فرصت‌های سرمایه‌گذاری", href: "/opportunities" },
        ]}
      />
      <PageHero
        eyebrow="فرصت‌های سرمایه‌گذاری"
        title="فرصت‌های منتخب، با اطلاعات شفاف"
        description="در این بخش فرصت‌های فعال و در دست بررسی هلدینگ را مشاهده می‌کنید. برای دریافت طرح توجیهی و شرایط کامل، درخواست خود را ثبت کنید."
        image="/images/hero-tower.jpg"
        breadcrumb="فرصت‌های سرمایه‌گذاری"
      />

      <section className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="mb-12 flex flex-wrap items-center gap-3">
              {["همه", "زیرساخت", "صنعت و تولید", "املاک و مستغلات", "توسعه کسب‌وکار"].map(
                (f, i) => (
                  <span
                    key={f}
                    className={`rounded-full px-5 py-2 text-xs font-semibold ${
                      i === 0
                        ? "bg-ink text-white"
                        : "border border-ink/12 bg-white text-slate"
                    }`}
                  >
                    {f}
                  </span>
                ),
              )}
            </div>
          </Reveal>

          <StaggerGroup className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {opportunities.map((o) => (
              <StaggerItem key={o.slug}>
                <Link
                  href={`/opportunities/${o.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ink/8 bg-white shadow-[0_10px_40px_-25px_rgba(10,34,48,0.25)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-30px_rgba(10,34,48,0.35)]"
                >
                  <div className="relative h-56 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={o.image}
                      alt={o.title}
                      className="h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                    <span
                      className={`absolute right-4 top-4 rounded-full px-3.5 py-1.5 text-[0.65rem] font-bold text-white ${statusMap[o.status].className}`}
                    >
                      {statusMap[o.status].label}
                    </span>
                    <span className="absolute bottom-4 right-4 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[0.65rem] text-white backdrop-blur">
                      {o.sector}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-display text-lg font-bold text-ink">{o.title}</h2>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-slate">
                      <MapPin className="h-3.5 w-3.5" />
                      {o.location}
                    </p>
                    <p className="mt-4 line-clamp-2 flex-1 text-sm leading-7 text-slate">
                      {o.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/8 pt-5">
                      <div>
                        <div className="flex items-center gap-1.5 text-[0.65rem] text-slate">
                          <Wallet className="h-3.5 w-3.5" />
                          حداقل مشارکت
                        </div>
                        <div className="mt-1 text-sm font-bold text-ink">{o.minInvest}</div>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-[0.65rem] text-slate">
                          <CalendarDays className="h-3.5 w-3.5" />
                          افق سرمایه‌گذاری
                        </div>
                        <div className="mt-1 text-sm font-bold text-ink">{o.horizon}</div>
                      </div>
                    </div>

                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-bronze-dark">
                      مشاهده جزئیات
                      <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.15}>
            <div className="mt-16 flex items-start gap-4 rounded-3xl border border-bronze/25 bg-bronze/5 p-7 sm:p-9">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-bronze-dark" />
              <div>
                <h3 className="font-display text-base font-bold text-ink">تذکر مهم</h3>
                <p className="mt-2 text-sm leading-8 text-slate">
                  اطلاعات این صفحه صرفاً جنبه معرفی دارد و توصیه به سرمایه‌گذاری محسوب
                  نمی‌شود. بازده‌ها بر اساس پیش‌بینی طرح‌های توجیهی است و سرمایه‌گذاری
                  مستلزم مطالعه اسناد و پذیرش ریسک‌های مربوط است. برای دریافت
                  مشاوره، با کارشناسان ما در تماس باشید.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
