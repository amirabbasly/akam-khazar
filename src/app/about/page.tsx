import type { Metadata } from "next";
import { Eye, Flag, HeartHandshake, Scale, Shield, Users } from "lucide-react";
import { PageHero, Reveal, SectionHeading, StaggerGroup, StaggerItem } from "@/components/reveal";
import { CTABand } from "@/components/footer";
import { BreadcrumbJsonLd } from "@/components/seo";

export const metadata: Metadata = {
  title: "معرفی هلدینگ",
  description:
    "آشنایی با هلدینگ سرمایه‌گذاری آکام خزر؛ هویت، چشم‌انداز، ارزش‌ها، حاکمیت شرکتی و پیام مدیریت. هلدینگی با نگاه بلندمدت به توسعه سرمایه‌گذاری‌های راهبردی.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "معرفی هلدینگ سرمایه‌گذاری آکام خزر",
    description: "هویت، چشم‌انداز و ارزش‌های هلدینگ سرمایه‌گذاری آکام خزر",
    url: "/about",
    images: ["/images/about-hero.jpg"],
  },
};

const values = [
  {
    icon: Eye,
    title: "چشم‌انداز",
    text: "تبدیل شدن به یکی از هلدینگ‌های سرمایه‌گذاری پیشرو و قابل اعتماد در توسعه اقتصادی منطقه، با تمرکز بر ارزش‌آفرینی پایدار.",
  },
  {
    icon: Flag,
    title: "رسالت",
    text: "شناسایی و توسعه فرصت‌های سرمایه‌گذاری ارزش‌آفرین با تکیه بر تخصص، شفافیت و مشارکت بلندمدت با ذی‌نفعان.",
  },
  {
    icon: HeartHandshake,
    title: "اعتمد و مشارکت",
    text: "ما به روابط بلندمدت باور داریم؛ روابطی که بر پایه اعتماد، صداقت و تعهد متقابل شکل می‌گیرد.",
  },
  {
    icon: Scale,
    title: "انصاف و پاسخ‌گویی",
    text: "تصمیم‌های ما بر مبنای انصاف، منافع جمعی و پاسخ‌گویی شفاف به سرمایه‌گذاران و جامعه است.",
  },
  {
    icon: Shield,
    title: "مدیریت ریسک",
    text: "با نگاه محافظه‌کارانه و تحلیل همه‌جانبه، سرمایه را در مسیر رشد مطمئن هدایت می‌کنیم.",
  },
  {
    icon: Users,
    title: "توسعه سرمایه انسانی",
    text: "موفقیت هلدینگ حاصل توانمندی افراد است؛ ما در رشد و بالندگی تیم خود سرمایه‌گذاری می‌کنیم.",
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", href: "/" },
          { name: "معرفی هلدینگ", href: "/about" },
        ]}
      />
      <PageHero
        eyebrow="درباره آکام خزر"
        title="هلدینگی برای ساختن آینده"
        description="هلدینگ سرمایه‌گذاری آکام خزر با بیش از یک دهه تجربه، در مسیر شناسایی فرصت‌های ارزش‌آفرین و توسعه سرمایه‌گذاری‌های راهبردی فعالیت می‌کند."
        image="/images/about-hero.jpg"
        breadcrumb="معرفی هلدینگ"
      />

      <section className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-24">
            <div>
              <SectionHeading
                align="right"
                eyebrow="ما که هستیم"
                title={<>از یک ایده تا هلدینگی چندصنعتی</>}
              />
              <Reveal delay={0.16}>
                <div className="mt-7 space-y-5 text-base leading-9 text-slate">
                  <p>
                    هلدینگ سرمایه‌گذاری آکام خزر با هدف سرمایه‌گذاری هدفمند در بخش‌های
                    مولد اقتصاد تأسیس شد. ما از ابتدا باور داشتیم که سرمایه‌گذاری موفق،
                    ترکیبی از شناخت عمیق بازار، صبر استراتژیک و همراهی واقعی با
                    کسب‌وکارهاست.
                  </p>
                  <p>
                    امروز آکام خزر در چهار حوزه توسعه کسب‌وکار، صنعت و تولید، املاک و
                    مستغلات و زیرساخت فعالیت می‌کند. سبد سرمایه‌گذاری ما از شرکت‌های
                    نوپا تا پروژه‌های بزرگ مقیاس را در بر می‌گیرد و در همه آن‌ها، خلق
                    ارزش پایدار را دنبال می‌کنیم.
                  </p>
                  <p>
                    ما سرمایه‌گذاران، بنیان‌گذاران و شرکای تجاری خود را همراه بلندمدت
                    می‌دانیم و موفقیت خود را در گروی رشد و موفقیت آن‌ها می‌بینیم.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal y={60}>
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/about-facade.jpg"
                    alt="دفتر مرکزی هلدینگ آکام خزر"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -right-4 max-w-[240px] rounded-2xl bg-ink p-6 text-white shadow-2xl sm:-right-8">
                  <div className="font-display text-2xl font-extrabold text-bronze-light">۴</div>
                  <div className="mt-1 text-xs leading-6 text-white/60">
                    حوزه راهبردی سرمایه‌گذاری با تیم‌های تخصصی
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="vision" className="scroll-mt-28 bg-sand/50 py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="چشم‌انداز و ارزش‌ها"
            title={<>آنچه مسیر ما را می‌سازد</>}
            description="ارزش‌های ما شعار نیستند؛ معیار تصمیم‌گیری روزمره ما در انتخاب پروژه، رفتار با شرکا و آینده‌نگری هستند."
          />
          <StaggerGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="group h-full rounded-3xl border border-ink/8 bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-bronze/40 hover:shadow-[0_25px_60px_-30px_rgba(10,34,48,0.3)]">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-bronze-light transition-colors duration-500 group-hover:bg-bronze group-hover:text-white">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold text-ink">{v.title}</h3>
                  <p className="mt-3 text-sm leading-8 text-slate">{v.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section id="message" className="scroll-mt-28 bg-ink py-24 sm:py-32">
        <div className="blueprint-grid-dark absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="relative mx-auto max-w-sm">
                  <div className="absolute -inset-4 rounded-[2rem] border border-bronze/25" />
                  <div className="overflow-hidden rounded-[2rem] bg-navy">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/contact-office.jpg"
                      alt="پیام مدیرعامل"
                      className="aspect-[4/5] w-full object-cover opacity-90"
                    />
                  </div>
                  <div className="absolute -bottom-6 right-6 rounded-xl bg-bronze px-5 py-3 text-white shadow-xl">
                    <div className="font-display text-sm font-bold">سید اسمائیل حسینی</div>
                    <div className="mt-0.5 text-[0.65rem] text-white/80">مدیرعامل هلدینگ</div>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <SectionHeading light align="right" eyebrow="پیام مدیریت" title={<>سرمایه‌گذاری یعنی اعتماد به آینده</>} />
              <Reveal delay={0.14}>
                <blockquote className="mt-8 space-y-5 border-r-2 border-bronze pr-6 text-base leading-9 text-white/65">
                  <p>
                    در آکام خزر، ما به سرمایه به چشم ابزاری برای ساختن نگاه می‌کنیم؛
                    ساختن کسب‌وکارهای ارزشمند، پروژه‌های ماندگار و آینده‌ای که در آن
                    رشد اقتصادی با مسئولیت اجتماعی همراه باشد.
                  </p>
                  <p>
                    تجربه این سال‌ها به ما آموخته که موفقیت در سرمایه‌گذاری، حاصل
                    تصمیم‌های هیجانی نیست؛ حاصل پژوهش، صبر، کار تیمی و احترام به
                    حقوق همه ذی‌نفعان است. ما این مسیر را با جدیت ادامه می‌دهیم و از
                    همراهی شما سپاسگزاریم.
                  </p>
                </blockquote>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="governance" className="scroll-mt-28 bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <SectionHeading
              align="right"
              eyebrow="حاکمیت شرکتی"
              title={<>شفافیت، ستون اعتماد ماست</>}
              description="هلدینگ آکام خزر با پایبندی به اصول حاکمیت شرکتی، حقوق سهامداران، افشای به‌موقع اطلاعات و پاسخ‌گویی را در تمام سطوح اجرا می‌کند."
            />
            <StaggerGroup className="grid gap-5 sm:grid-cols-2">
              {[
                { t: "هیئت‌مدیره", d: "ترکیبی از متخصصان باتجربه برای نظارت راهبردی"
                },
                { t: "کمیته حسابرسی", d: "نظارت بر صحت گزارش‌ها و کنترل‌های داخلی"
                },
                { t: "کمیته سرمایه‌گذاری", d: "ارزیابی مستقل فرصت‌ها پیش از تصمیم"
                },
                { t: "مدیریت ریسک", d: "شناسایی و پایش مستمر ریسک‌های سبد"
                },
              ].map((g) => (
                <StaggerItem key={g.t}>
                  <div className="rounded-2xl border border-ink/8 bg-white p-6">
                    <h3 className="font-display text-sm font-bold text-ink">{g.t}</h3>
                    <p className="mt-2 text-xs leading-6 text-slate">{g.d}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
