import type { Metadata } from "next";
import { BarChart3, ClipboardCheck, FileSearch, Handshake, Leaf, Search, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { PageHero, Reveal, SectionHeading, StaggerGroup, StaggerItem } from "@/components/reveal";
import { CTABand } from "@/components/footer";
import { BreadcrumbJsonLd } from "@/components/seo";

export const metadata: Metadata = {
  title: "رویکرد سرمایه‌گذاری",
  description:
    "رویکرد سرمایه‌گذاری هلدینگ آکام خزر: شناسایی فرصت، ارزیابی و تصمیم‌گیری، توسعه و خلق ارزش؛ همراه با معیارهای شفاف و تعهد به توسعه پایدار.",
  alternates: { canonical: "/approach" },
};

const steps = [
  {
    icon: Search,
    n: "۰۱",
    title: "شناسایی فرصت",
    text: "با پایش مستمر روندهای اقتصادی و صنایع هدف، فرصت‌هایی را شناسایی می‌کنیم که ظرفیت خلق ارزش بلندمدت دارند. در این مرحله، شناخت بازار، اندازه تقاضا و مزیت رقابتی پروژه بررسی می‌شود.",
    bullets: ["پایش روندهای کلان و صنایع",
      "شبکه‌سازی با فعالان و بنیان‌گذاران",
      "غربالگری اولیه بر اساس معیارهای سبد",
    ],
  },
  {
    icon: ClipboardCheck,
    n: "۰۲",
    title: "ارزیابی و تصمیم‌گیری",
    text: "هر فرصت از جنبه‌های مالی، حقوقی، فنی، بازار و ریسک به‌صورت همه‌جانبه ارزیابی می‌شود. کمیته سرمایه‌گذاری با استقلال نظر، تصمیم نهایی را بر اساس داده و تحلیل اتخاذ می‌کند.",
    bullets: ["ارزیابی دقیق مالی، حقوقی و فنی",
      "مدل‌سازی سناریوها و بازده",
      "تصویب در کمیته سرمایه‌گذاری",
    ],
  },
  {
    icon: TrendingUp,
    n: "۰۳",
    title: "توسعه و خلق ارزش",
    text: "پس از ورود، در کنار تیم اجرایی می‌مانیم: از طراحی برنامه رشد و تأمین مالی تکمیلی تا بهبود فرآیندها و آماده‌سازی برای خروج موفق.",
    bullets: ["تدوین نقشه راه رشد",
      "بهبود بهره‌وری و حاکمیت",
      "توسعه بازار و آماده‌سازی خروج",
    ],
  },
];

const criteria = [
  { icon: BarChart3, title: "پتانسیل رشد", text: "بازار در حال رشد یا ظرفیت افزایش سهم"
  },
  { icon: ShieldCheck, title: "ریسک کنترل‌شده", text: "ریسک متناسب با بازده و افق سرمایه"
  },
  { icon: Users, title: "تیم توانمند", text: "مدیریت باتجربه و متعهد"
  },
  { icon: Handshake, title: "هم‌راستایی منافع", text: "ساختار عادلانه برای همه شرکا"
  },
  { icon: Leaf, title: "اثر پایدار", text: "توجه به ابعاد اجتماعی و زیست‌محیطی"
  },
  { icon: FileSearch, title: "شفافیت اطلاعات", text: "دسترسی به داده‌های قابل اتکا"
  },
];

export default function ApproachPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", href: "/" },
          { name: "رویکرد ما", href: "/approach" },
        ]}
      />
      <PageHero
        eyebrow="رویکرد ما"
        title="از فرصت تا ارزش؛ یک مسیر نظام‌مند"
        description="ما سرمایه‌گذاری را یک فرآیند می‌دانیم، نه یک اتفاق. هر تصمیم در چارچوبی مشخص از پژوهش، ارزیابی و همراهی فعال گرفته می‌شود."
        image="/images/about-facade.jpg"
        breadcrumb="رویکرد ما"
      />

      <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
        <div className="blueprint-grid-dark absolute inset-0 opacity-50" />
        <div className="noise" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            light
            eyebrow="چرخه ارزش‌آفرینی"
            title={<>سه گام تا خلق ارزش پایدار</>}
          />
          <div className="mt-20 space-y-8">
            {steps.map((step) => (
              <Reveal key={step.n} y={50}>
                <div className="grid items-center gap-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10 lg:grid-cols-12 lg:p-12">
                  <div className="lg:col-span-2">
                    <div className="flex items-center gap-5 lg:flex-col lg:items-start">
                      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-bronze/15 text-bronze-light">
                        <step.icon className="h-7 w-7" />
                      </span>
                      <span className="font-display text-5xl font-extrabold text-white/10">
                        {step.n}
                      </span>
                    </div>
                  </div>
                  <div className="lg:col-span-6">
                    <h3 className="font-display text-2xl font-bold text-white">{step.title}</h3>
                    <p className="mt-4 text-sm leading-8 text-white/55 sm:text-base">
                      {step.text}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <ul className="space-y-3">
                      {step.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-3 text-sm text-white/70">
                          <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="criteria" className="scroll-mt-28 bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="معیارهای سرمایه‌گذاری"
            title={<>چه فرصت‌هایی را انتخاب می‌کنیم؟</>}
            description="پیش از ورود به هر پروژه، شش معیار اصلی را می‌سنجیم تا مطمئن شویم ارزش‌آفرینی پایدار و برای همه ذی‌نفعان ممکن است."
          />
          <StaggerGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {criteria.map((c) => (
              <StaggerItem key={c.title}>
                <div className="flex h-full items-start gap-5 rounded-3xl border border-ink/8 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-bronze/40">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bronze/12 text-bronze-dark">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">{c.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate">{c.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section id="sustainability" className="scroll-mt-28 bg-sand/50 py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="right"
                eyebrow="توسعه پایدار"
                title={<>بازده مالی در کنار مسئولیت اجتماعی</>}
                description="ما معتقدیم پروژه‌ای ارزشمند است که علاوه بر بازده مناسب، به اشتغال، محیط زیست و توسعه منطقه نیز کمک کند."
              />
              <Reveal delay={0.18}>
                <ul className="mt-8 space-y-4">
                  {[
                    "ایجاد اشتغال مستقیم و غیرمستقیم در مناطق",
                      "کاهش شدت انرژی و استفاده از منابع تجدیدپذیر",
                      "حمایت از تأمین‌کنندگان و تولیدکنندگان داخلی",
                      "گزارش‌دهی شفاف از عملکرد ESG"
                    ].map((x) => (
                      <li key={x} className="flex items-start gap-3 text-sm leading-7 text-ink/75">
                        <Leaf className="mt-1 h-4 w-4 shrink-0 text-bronze" />
                        {x}
                      </li>
                    ))}
                </ul>
              </Reveal>
            </div>
            <Reveal y={60}>
              <div className="relative overflow-hidden rounded-[2rem]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sector-infra.jpg"
                  alt="توسعه پایدار"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                <div className="absolute bottom-6 right-6 left-6 grid grid-cols-3 gap-3">
                  {[
                    { v: "۲٬۴۰۰+", l: "اشتغال"
                    },
                    { v: "۱۸٪", l: "کاهش انرژی"
                    },
                    { v: "۴",
                      l: "حوزه اثر"
                    },
                  ].map((x) => (
                    <div key={x.l} className="rounded-xl bg-white/10 p-4 text-center backdrop-blur-md">
                      <div className="font-display text-lg font-extrabold text-white">{x.v}</div>
                      <div className="mt-1 text-[0.65rem] text-white/60">{x.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
