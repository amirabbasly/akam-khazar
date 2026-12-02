import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, Briefcase, Building2, Factory, Landmark } from "lucide-react";
import { PageHero, Reveal, StaggerGroup, StaggerItem } from "@/components/reveal";
import { CTABand } from "@/components/footer";
import { BreadcrumbJsonLd } from "@/components/seo";
import { sectors } from "@/lib/site";

export const metadata: Metadata = {
  title: "حوزه‌های سرمایه‌گذاری",
  description:
    "حوزه‌های سرمایه‌گذاری هلدینگ آکام خزر: توسعه کسب‌وکار، صنعت و تولید، املاک و مستغلات و زیرساخت؛ با تمرکز بر خلق ارزش پایدار و رشد بلندمدت.",
  alternates: { canonical: "/investment-areas" },
};

const icons = {
  briefcase: Briefcase,
  factory: Factory,
  building: Building2,
  bridge: Landmark,
};

export default function InvestmentAreasPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", href: "/" },
          { name: "حوزه‌های سرمایه‌گذاری", href: "/investment-areas" },
        ]}
      />
      <PageHero
        eyebrow="حوزه‌های سرمایه‌گذاری"
        title="چهار مسیر برای خلق ارزش"
        description="ما سرمایه را در حوزه‌هایی به کار می‌گیریم که شناخت عمیقی از آن‌ها داریم؛ حوزه‌هایی با ظرفیت رشد، تقاضای واقعی و امکان خلق ارزش پایدار."
        image="/images/sector-realestate.jpg"
        breadcrumb="حوزه‌های سرمایه‌گذاری"
      />

      <section className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="space-y-8">
            {sectors.map((sector, i) => {
              const Icon = icons[sector.icon];
              return (
                <Reveal key={sector.slug} y={60}>
                  <article className="group grid overflow-hidden rounded-[2rem] border border-ink/8 bg-white shadow-[0_15px_50px_-30px_rgba(10,34,48,0.25)] lg:grid-cols-12">
                    <div
                      className={`relative min-h-[300px] overflow-hidden lg:col-span-5 ${
                        i % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={sector.image}
                        alt={sector.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
                      <div className="absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-white/10 text-white backdrop-blur-md">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="absolute bottom-6 right-6 font-display text-xs font-bold tracking-[0.25em] text-white/70">
                        {sector.enTitle.toUpperCase()}
                      </span>
                    </div>

                    <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-14">
                      <span className="font-display text-xs font-bold text-bronze">۰{i + 1}</span>
                      <h2 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                        {sector.title}
                      </h2>
                      <p className="mt-4 text-sm leading-8 text-slate sm:text-base">
                        {sector.description}
                      </p>

                      <div className="mt-7 grid grid-cols-3 gap-4 border-y border-ink/8 py-6">
                        {sector.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                              {m.value}
                            </div>
                            <div className="mt-1 text-[0.7rem] leading-5 text-slate">{m.label}</div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap gap-3">
                        <Link
                          href={`/investment-areas/${sector.slug}`}
                          className="group/btn inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-navy-light"
                        >
                          مشاهده جزئیات
                          <ArrowLeft className="h-4 w-4 transition-transform group-hover/btn:-translate-x-1" />
                        </Link>
                        <Link
                          href="/opportunities"
                          className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:border-bronze hover:text-bronze-dark"
                        >
                          فرصت‌های این حوزه
                          <ArrowUpLeft className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-sand/50 py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "انتخاب هدفمند", d: "تمرکز بر صنایعی که مزیت رقابتی واقعی داریم"
              },
              { t: "ورود هوشمند", d: "ارزیابی دقیق پیش از هر تصمیم سرمایه‌گذاری"
              },
              { t: "همراهی فعال", d: "مشارکت در مدیریت و توسعه، نه صرفاً تأمین سرمایه"
              },
              { t: "خروج برنامه‌ریزی‌شده", d: "خلق نقدشوندگی و بازده برای همه شرکا"
              },
            ].map((x) => (
              <StaggerItem key={x.t}>
                <div className="h-full rounded-3xl border border-ink/8 bg-white p-7">
                  <h3 className="font-display text-base font-bold text-ink">{x.t}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate">{x.d}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CTABand />
    </>
  );
}
