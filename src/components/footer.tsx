import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone, Send } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "./social-icons";
import { navigation, sectors, site } from "@/lib/site";
import { LogoEn, LogoMark } from "./logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="blueprint-grid-dark absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-bronze/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[380px] w-[380px] rounded-full bg-navy-light/40 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 pt-20 sm:px-8 lg:px-12">
        <div className="grid gap-14 border-b border-white/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <LogoEn />
            <p className="mt-6 max-w-sm text-sm leading-8 text-white/55">
              هلدینگ سرمایه‌گذاری آکام خزر با نگاهی بلندمدت به فرصت‌های رشد و توسعه
              پایدار، در مسیر ارزش‌آفرینی برای سرمایه‌گذاران، کسب‌وکارها و جامعه گام
              برمی‌دارد.
            </p>
            <div className="mt-7 flex items-center gap-3">
              {[
                { icon: LinkedinIcon, label: "لینکدین", href: site.socials[0].href },
                { icon: InstagramIcon, label: "اینستاگرام", href: site.socials[1].href },
                { icon: Send, label: "تلگرام", href: site.socials[2].href },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-bronze hover:bg-bronze hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white">دسترسی سریع</h3>
            <ul className="mt-6 space-y-3.5">
              {navigation.slice(0, 5).map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="link-underline text-sm text-white/55 transition-colors hover:text-bronze-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">حوزه‌های سرمایه‌گذاری</h3>
            <ul className="mt-6 space-y-3.5">
              {sectors.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/investment-areas/${s.slug}`}
                    className="link-underline text-sm text-white/55 transition-colors hover:text-bronze-light"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">ارتباط با ما</h3>
            <ul className="mt-6 space-y-4 text-sm text-white/55">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" />
                <span className="leading-7">{site.address}</span>
              </li>
              <li>
                <a href={`tel:${site.phoneHref}`} className="flex items-center gap-3 hover:text-white" dir="ltr">
                  <Phone className="h-4 w-4 shrink-0 text-bronze-light" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white" dir="ltr">
                  <Mail className="h-4 w-4 shrink-0 text-bronze-light" />
                  {site.email}
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-2 rounded-full border border-bronze/50 px-5 py-2.5 text-sm font-semibold text-bronze-light transition-all hover:bg-bronze hover:text-white"
            >
              درخواست همکاری
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date())} هلدینگ سرمایه‌گذاری آکام خزر؛ کلیه حقوق محفوظ است.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white/70">حریم خصوصی</Link>
            <Link href="/terms" className="hover:text-white/70">قوانین و مقررات</Link>
            <span className="hidden items-center gap-2 sm:flex">
              <LogoMark className="h-4 w-4 text-bronze/60" />
              <span className="tracking-[0.2em]">AKAM KHAZAR</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function CTABand() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-28">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/about-hero.jpg"
          alt=""
          className="h-full w-full object-cover opacity-25"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-l from-ink via-ink/85 to-ink/70" />
      <div className="blueprint-grid-dark absolute inset-0 opacity-40" />
      <div className="noise" />
      <div className="pointer-events-none absolute left-1/4 top-0 h-72 w-72 rounded-full bg-bronze/20 blur-[110px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow text-bronze-light">همکاری با آکام خزر</span>
            <h2 className="text-balance mt-5 font-display text-3xl font-extrabold leading-[1.4] text-white sm:text-4xl lg:text-5xl">
              بیایید آینده را با هم
              <span className="gold-shimmer"> بسازیم</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
              ما به همکاری‌های بلندمدت و ایجاد ارزش مشترک باور داریم. اگر به دنبال یک
              شریک سرمایه‌گذاری حرفه‌ای و قابل اتکا هستید، یا فرصت سرمایه‌گذاری
              ارزشمندی دارید، با ما در ارتباط باشید.
            </p>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row lg:justify-end">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-bronze px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-bronze-light hover:shadow-[0_20px_50px_-15px_rgba(173,139,94,0.6)]"
            >
              درخواست همکاری
              <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1.5" />
            </Link>
            <Link
              href="/opportunities"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:border-white/60 hover:bg-white/5"
            >
              مشاهده فرصت‌ها
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
