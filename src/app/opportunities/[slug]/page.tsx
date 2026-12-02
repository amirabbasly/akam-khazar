import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Download,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "@/components/reveal";
import { CTABand } from "@/components/footer";
import { BreadcrumbJsonLd } from "@/components/seo";
import { opportunities } from "@/lib/site";

export function generateStaticParams() {
  return opportunities.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = opportunities.find((o) => o.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `/opportunities/${item.slug}` },
    openGraph: {
      title: `${item.title} | فرصت‌های سرمایه‌گذاری آکام خزر`,
      description: item.summary,
      url: `/opportunities/${item.slug}`,
      images: [item.image],
    },
  };
}

const statusMap = {
  open: { label: "در حال پذیرش", className: "bg-emerald-600"
  },
  review: { label: "در حال بررسی", className: "bg-amber-600"
  },
  closed: { label: "تکمیل ظرفیت", className: "bg-slate"
  },
};

export default async function OpportunityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = opportunities.find((o) => o.slug === slug);
  if (!item) notFound();

  const details = [
    { icon: Wallet, label: "حداقل مشارکت", value: item.minInvest },
    { icon: CalendarDays, label: "افق سرمایه‌گذاری", value: item.horizon },
    { icon: TrendingUp, label: "بازده مورد انتظار", value: item.returnRate },
    { icon: ShieldCheck, label: "سطح ریسک", value: item.risk },
  ];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", href: "/" },
          { name: "فرصت‌های سرمایه‌گذاری", href: "/opportunities" },
          { name: item.title, href: `/opportunities/${item.slug}` },
        ]}
      />

      <section className="relative flex min-h-[66vh] items-end overflow-hidden bg-ink pb-20 pt-40">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/35" />
        <div className="blueprint-grid-dark absolute inset-0 opacity-35" />
        <div className="noise" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/50">
              <Link href="/">خانه</Link>
              <span>/</span>
              <Link href="/opportunities">فرصت‌های سرمایه‌گذاری</Link>
              <span>/</span>
              <span className="text-bronze-light">{item.title}</span>
            </nav>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex flex-wrap items-center gap-3">
              <span className={`rounded-full px-4 py-1.5 text-xs font-bold text-white ${statusMap[item.status].className}`}>
                {statusMap[item.status].label}
              </span>
              <span className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs text-white backdrop-blur">
                {item.sector}
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.14}>
            <h1 className="mt-5 font-display text-4xl font-extrabold text-white sm:text-5xl">
              {item.title}
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 flex items-center gap-2 text-sm text-white/60">
              <MapPin className="h-4 w-4" />
              {item.location}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionHeading align="right" eyebrow="معرفی فرصت" title={<>{item.title}</>} />
              <Reveal delay={0.14}>
                <p className="mt-6 text-base leading-9 text-slate sm:text-lg">{item.summary}</p>
                <p className="mt-5 text-base leading-9 text-slate">
                  این فرصت در چارچوب راهبرد سرمایه‌گذاری هلدینگ آکام خزر و پس از
                  ارزیابی‌های اولیه مالی، حقوقی و فنی انتخاب شده است. جزئیات کامل
                  شامل طرح توجیهی، ساختار مشارکت، زمان‌بندی و شرایط خروج، پس از
                  ثبت درخواست و احراز شرایط در اختیار سرمایه‌گذاران قرار می‌گیرد.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <h3 className="mt-12 font-display text-xl font-bold text-ink">
                  ویژگی‌های کلیدی
                </h3>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    "موقعیت جغرافیایی و بازار هدف",
                      "قراردادهای بلندمدت و جریان نقدی",
                      "تیم اجرایی باتجربه",
                      "ساختار حقوقی شفاف",
                      "گزارش‌دهی دوره‌ای به سرمایه‌گذاران",
                      "سناریوهای خروج مشخص"
                    ].map((x) => (
                      <li key={x} className="flex items-start gap-3 text-sm leading-7 text-ink/75">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-bronze" />
                        {x}
                      </li>
                    ))}
                </ul>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-12 rounded-3xl border border-bronze/25 bg-bronze/5 p-7">
                  <div className="flex items-start gap-4">
                    <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-bronze-dark" />
                    <div>
                      <h4 className="font-display text-base font-bold text-ink">
                        ریسک و شفافیت
                      </h4>
                      <p className="mt-2 text-sm leading-8 text-slate">
                        هر سرمایه‌گذاری با ریسک همراه است. ارقام بازده، پیش‌بینی‌هایی
                        بر اساس فرض‌های طرح توجیهی هستند و تضمین بازده محسوب نمی‌شوند.
                        پیش از تصمیم، حتماً مستندات کامل را مطالعه و با مشاور خود مشورت
                        کنید.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-4">
              <Reveal y={50}>
                <div className="sticky top-28 rounded-[2rem] bg-ink p-8 text-white">
                  <h3 className="font-display text-lg font-bold">شرایط مشارکت</h3>
                  <div className="mt-7 space-y-5">
                    {details.map((d) => (
                      <div
                        key={d.label}
                        className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 last:border-0"
                      >
                        <span className="flex items-center gap-2 text-xs text-white/50">
                          <d.icon className="h-4 w-4 text-bronze-light" />
                          {d.label}
                        </span>
                        <span className="text-sm font-bold">{d.value}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={`/contact?subject=${encodeURIComponent(item.title)}`}
                    className="group mt-8 flex items-center justify-center gap-3 rounded-full bg-bronze px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-bronze-light"
                  >
                    درخواست دریافت طرح
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  </Link>
                  <button
                    type="button"
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm text-white/70 transition-colors hover:bg-white/5"
                  >
                    <Download className="h-4 w-4" />
                    دانلود خلاصه طرح
                  </button>
                  <p className="mt-5 flex items-center justify-center gap-2 text-[0.65rem] text-white/40">
                    <Clock className="h-3.5 w-3.5" />
                    پاسخ‌گویی در کمتر از یک روز کاری
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand/50 py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="فرآیند مشارکت" title={<>از درخواست تا سرمایه‌گذاری</>}
          />
          <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "۱", t: "ثبت درخواست", d: "تکمیل فرم و معرفی اولیه"
              },
              { n: "۲", t: "جلسه آشنایی", d: "گفت‌وگو با کارشناس سرمایه‌گذاری"
              },
              { n: "۳", t: "دریافت اسناد", d: "طرح توجیهی و قرارداد"
              },
              { n: "۴", t: "عقد قرارداد", d: "ورود رسمی به پروژه"
              },
            ].map((s) => (
              <StaggerItem key={s.n}>
                <div className="relative h-full rounded-3xl border border-ink/8 bg-white p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-bronze-light">
                    {s.n}
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold text-ink">{s.t}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate">{s.d}</p>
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
