"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Briefcase,
  Building2,
  Factory,
  Landmark,
  Search,
  ClipboardCheck,
  TrendingUp,
  ShieldCheck,
  Users,
  Leaf,
  CheckCircle2,
} from "lucide-react";
import { sectors, news } from "@/lib/site";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "../reveal";

const sectorIcons = {
  briefcase: Briefcase,
  factory: Factory,
  building: Building2,
  bridge: Landmark,
};

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-bronze/8 blur-[120px]" />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <Reveal y={60}>
              <div className="relative">
                <div className="absolute -inset-4 -z-10 translate-x-6 translate-y-6 rounded-[2rem] border border-bronze/25" />
                <div className="overflow-hidden rounded-[2rem]">
                  <motion.img
                    src="/images/about-facade.jpg"
                    alt="نمای معماری مدرن هلدینگ آکام خزر"
                    className="aspect-[4/3] w-full object-cover"
                    initial={{ scale: 1.15 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="absolute -bottom-8 -left-4 w-56 rounded-2xl bg-ink p-6 text-white shadow-2xl sm:-left-8"
                >
                  <div className="font-display text-3xl font-extrabold text-bronze-light">۱۸+</div>
                  <div className="mt-1 text-xs leading-6 text-white/60">
                    سال تجربه در سرمایه‌گذاری و توسعه کسب‌وکار
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.55, duration: 0.8 }}
                  className="absolute -top-6 right-6 flex h-24 w-24 items-center justify-center rounded-full border border-bronze/30 bg-cream/95 text-center shadow-xl backdrop-blur"
                >
                  <span className="font-display text-[0.65rem] font-bold leading-5 text-ink">
                    نگاه
                    <br />
                    بلندمدت
                  </span>
                </motion.div>
              </div>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              align="right"
              eyebrow="معرفی آکام خزر"
              title={
                <>
                  هلدینگی که با نگاه
                  <span className="text-bronze-dark"> بلندمدت </span>
                  به آینده می‌نگرد
                </>
              }
              description="هلدینگ سرمایه‌گذاری آکام خزر با بهره‌گیری از تیم متخصص و تجربه اجرایی، در چهار حوزه راهبردی فعالیت می‌کند. ما فرصت‌ها را با دقت می‌شناسیم، با معیارهای حرفه‌ای ارزیابی می‌کنیم و در کنار شرکای خود، ارزش پایدار خلق می‌کنیم."
            />
            <Reveal delay={0.2}>
              <ul className="mt-8 space-y-4">
                {[
                  "تصمیم‌های سرمایه‌گذاری مبتنی بر پژوهش و داده",
                  "همراهی فعال در توسعه و رشد شرکت‌های سبد",
                  "تعهد به شفافیت، حاکمیت شرکتی و منافع ذی‌نفعان",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-7 text-ink/75">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-bronze" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.28}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-navy-light"
                >
                  بیشتر درباره ما
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                </Link>
                <Link
                  href="/approach"
                  className="inline-flex items-center gap-3 rounded-full border border-ink/15 px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:border-bronze hover:text-bronze-dark"
                >
                  رویکرد سرمایه‌گذاری
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function InvestmentAreas() {
  return (
    <section className="relative bg-sand/50 py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="حوزه‌های سرمایه‌گذاری"
          title={<>تمرکز بر حوزه‌های منتخب و آینده‌دار</>}
          description="با هدف خلق ارزش پایدار، نوآوری و توسعه سرمایه‌گذاری‌های راهبردی"
        />

        <StaggerGroup className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {sectors.map((sector) => {
            const Icon = sectorIcons[sector.icon];
            return (
              <StaggerItem key={sector.slug}>
                <Link
                  href={`/investment-areas/${sector.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_10px_40px_-20px_rgba(10,34,48,0.15)]"
                >
                  <div className="relative h-56 overflow-hidden">
                    <motion.img
                      src={sector.image}
                      alt={sector.title}
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
                    <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors duration-500 group-hover:bg-bronze">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="absolute bottom-4 left-5 text-[0.6rem] font-medium tracking-[0.25em] text-white/60">
                      {sector.enTitle.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-ink">{sector.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-slate">{sector.short}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-bronze-dark">
                      مشاهده جزئیات
                      <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1.5" />
                    </span>
                  </div>
                  <span className="absolute bottom-0 right-0 h-1 w-0 bg-bronze transition-all duration-700 group-hover:w-full" />
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <Reveal delay={0.2}>
          <div className="mt-12 text-center">
            <Link
              href="/investment-areas"
              className="group inline-flex items-center gap-3 rounded-full border border-ink/15 bg-white px-8 py-3.5 text-sm font-semibold text-ink transition-all hover:border-bronze hover:text-bronze-dark"
            >
              مشاهده همه حوزه‌ها
              <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const steps = [
  {
    icon: Search,
    title: "شناسایی فرصت",
    en: "01",
    text: "بررسی روندها و شناسایی فرصت‌های سرمایه‌گذاری ارزش‌آفرین با نگاهی آینده‌نگر.",
  },
  {
    icon: ClipboardCheck,
    title: "ارزیابی و تصمیم‌گیری",
    en: "02",
    text: "تحلیل جامع و چندبعدی فرصت‌ها و اتخاذ تصمیم‌های سرمایه‌گذاری بر پایه تخصص و معیارهای حرفه‌ای.",
  },
  {
    icon: TrendingUp,
    title: "توسعه و خلق ارزش",
    en: "03",
    text: "همراهی فعال در توسعه کسب‌وکارها، بهبود عملکرد و خلق ارزش پایدار برای ذی‌نفعان.",
  },
];

export function ApproachSection() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="blueprint-grid-dark absolute inset-0 opacity-60" />
      <div className="noise" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-bronze/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-navy-light/50 blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          light
          eyebrow="رویکرد ما"
          title={<>رویکرد ما به ارزش‌آفرینی</>}
          description="مسیر نظام‌مند سرمایه‌گذاری، از شناسایی فرصت‌ها تا توسعه و خلق ارزش پایدار"
        />

        <div className="relative mt-20">
          <div className="absolute right-[16.6%] left-[16.6%] top-10 hidden h-px bg-gradient-to-l from-bronze/60 via-bronze/30 to-bronze/60 lg:block" />
          <StaggerGroup className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {steps.map((step) => (
              <StaggerItem key={step.title} className="relative text-center">
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
                  <span className="absolute inset-0 rounded-full border border-bronze/30" />
                  <motion.span
                    className="absolute inset-0 rounded-full border border-bronze/40"
                    animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                  />
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy text-bronze-light">
                    <step.icon className="h-6 w-6" />
                  </span>
                  <span className="absolute -left-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-bronze font-display text-xs font-bold text-white">
                    {step.en}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-xl font-bold text-white">{step.title}</h3>
                <p className="mx-auto mt-4 max-w-sm text-sm leading-8 text-white/55">{step.text}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 grid gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm sm:grid-cols-3 sm:p-10">
            {[
              { icon: ShieldCheck, title: "مدیریت ریسک", text: "ارزیابی دقیق ریسک در تمام مراحل"
              },
              { icon: Users, title: "هم‌راستایی منافع", text: "مشارکت واقعی با بنیان‌گذاران و شرکا"
              },
              { icon: Leaf, title: "توسعه پایدار", text: "توجه به اثر اقتصادی، اجتماعی و زیست‌محیطی"
              },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bronze/15 text-bronze-light">
                  <f.icon className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="font-display text-sm font-bold text-white">{f.title}</h4>
                  <p className="mt-1.5 text-xs leading-6 text-white/50">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function WhyUs() {
  const items = [
    { n: "۰۱", title: "تخصص و تجربه", text: "تیمی از متخصصان مالی، صنعتی و حقوقی با سابقه اجرای پروژه‌های موفق"
    },
    { n: "۰۲", title: "نگاه بلندمدت", text: "تمرکز بر خلق ارزش پایدار به جای سودهای کوتاه‌مدت"
    },
    { n: "۰۳", title: "شفافیت و اعتماد", text: "گزارش‌دهی منظم و حاکمیت شرکتی در تمام مراحل سرمایه‌گذاری"
    },
    { n: "۰۴", title: "شبکه شرکا", text: "دسترسی به شبکه گسترده‌ای از شرکای تجاری، مالی و بین‌المللی"
    },
  ];
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              align="right"
              eyebrow="چرا آکام خزر"
              title={<>شریک قابل اعتماد برای سرمایه‌گذاری‌های بزرگ</>}
              description="ما خود را شریک سرمایه‌گذاران می‌دانیم، نه صرفاً مدیر سرمایه."
            />
            <Reveal delay={0.2}>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-3 text-sm font-bold text-bronze-dark"
              >
                آشنایی با هویت هلدینگ
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1.5" />
              </Link>
            </Reveal>
          </div>
          <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {items.map((item) => (
              <StaggerItem key={item.n}>
                <div className="group h-full rounded-3xl border border-ink/8 bg-white p-8 transition-all duration-500 hover:border-bronze/40 hover:shadow-[0_25px_60px_-30px_rgba(10,34,48,0.3)]">
                  <span className="font-display text-sm font-bold text-bronze">{item.n}</span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

export function NewsPreview() {
  const items = news.slice(0, 3);
  return (
    <section className="bg-sand/40 py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="right"
            eyebrow="اخبار و تحلیل"
            title={<>تازه‌ترین رویدادها و دیدگاه‌ها</>}
          />
          <Reveal>
            <Link
              href="/news"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-bronze-dark"
            >
              همه اخبار
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1.5" />
            </Link>
          </Reveal>
        </div>

        <StaggerGroup className="mt-14 grid gap-7 md:grid-cols-3">
          {items.map((item) => (
            <StaggerItem key={item.slug}>
              <Link
                href={`/news/${item.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_10px_40px_-25px_rgba(10,34,48,0.2)]"
              >
                <div className="relative h-52 overflow-hidden">
                  <motion.img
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
  );
}

export function MarqueeStrip() {
  const words = [
    "توسعه کسب‌وکار",
    "صنعت و تولید",
    "املاک و مستغلات",
    "زیرساخت",
    "سرمایه‌گذاری خطرپذیر",
    "توسعه پایدار",
  ];
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden border-y border-ink/8 bg-cream py-6" dir="ltr">
      <div className="animate-marquee flex w-max items-center gap-10">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-lg font-bold text-ink/70">{w}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" className="text-bronze">
              <path d="M8 0L16 8L8 16L0 8L8 0Z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
