import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero, Reveal, StaggerGroup, StaggerItem } from "@/components/reveal";
import { BreadcrumbJsonLd } from "@/components/seo";
import { ContactForm } from "@/components/contact-form";
import { faqs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "راه‌های ارتباط با هلدینگ سرمایه‌گذاری آکام خزر؛ آدرس دفتر مرکزی نوشهر، تلفن، ایمیل و فرم درخواست همکاری و سرمایه‌گذاری.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const { subject } = await searchParams;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", href: "/" },
          { name: "تماس با ما", href: "/contact" },
        ]}
      />
      <PageHero
        eyebrow="تماس با ما"
        title="بیایید گفت‌وگو را شروع کنیم"
        description="برای بررسی فرصت‌های سرمایه‌گذاری، معرفی پروژه یا هر پرسش دیگری، از راه‌های زیر با ما در ارتباط باشید."
        image="/images/contact-office.jpg"
        breadcrumb="تماس با ما"
      />

      <section className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: MapPin,
                title: "دفتر مرکزی",
                lines: [site.address],
              },
              {
                icon: Phone,
                title: "تلفن تماس",
                lines: [site.phone],
                href: `tel:${site.phoneHref}`,
                ltr: true,
              },
              {
                icon: Mail,
                title: "ایمیل",
                lines: [site.email],
                href: `mailto:${site.email}`,
                ltr: true,
              },
              {
                icon: Clock,
                title: "ساعات کاری",
                lines: [site.workingHours],
              },
            ].map((c) => (
              <StaggerItem key={c.title}>
                <div className="h-full rounded-3xl border border-ink/8 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-bronze/40">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-bronze-light">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 font-display text-sm font-bold text-ink">{c.title}</h2>
                  {c.lines.map((line) =>
                    c.href ? (
                      <a
                        key={line}
                        href={c.href}
                        dir={c.ltr ? "ltr" : undefined}
                        className="mt-3 block text-sm leading-7 text-slate hover:text-bronze-dark"
                      >
                        {line}
                      </a>
                    ) : (
                      <p key={line} className="mt-3 text-sm leading-7 text-slate">
                        {line}
                      </p>
                    ),
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7" y={50}>
              <div className="rounded-[2rem] border border-ink/8 bg-white p-8 sm:p-10">
                <span className="eyebrow">فرم تماس</span>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-ink">
                  درخواست خود را ثبت کنید
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate">
                  فرم زیر را تکمیل کنید تا در اولین فرصت با شما تماس بگیریم.
                </p>
                <div className="mt-8">
                  <ContactForm defaultSubject={subject} />
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" y={50} delay={0.1}>
              <div className="h-full overflow-hidden rounded-[2rem] border border-ink/8 bg-white">
                <div className="relative h-full min-h-[420px]">
                  <iframe
                    title="موقعیت دفتر آکام خزر"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=51.45%2C36.60%2C51.55%2C36.68&layer=mapnik"
                    className="absolute inset-0 h-full w-full border-0 grayscale-[0.3]"
                    loading="lazy"
                  />
                  <div className="absolute bottom-5 right-5 left-5 rounded-2xl bg-ink/90 p-5 text-white backdrop-blur">
                    <div className="font-display text-sm font-bold">دفتر مرکزی آکام خزر</div>
                    <p className="mt-2 text-xs leading-6 text-white/60">{site.address}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-sand/50 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <span className="eyebrow justify-center">پرسش‌های متداول</span>
            <h2 className="mt-5 font-display text-3xl font-extrabold text-ink">
              پاسخ پرسش‌های پرتکرار
            </h2>
          </div>
          <div className="mt-12 space-y-4">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <details className="group rounded-2xl border border-ink/8 bg-white p-6 transition-colors open:border-bronze/40">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-sm font-bold text-ink">
                    {f.q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/12 text-bronze transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-sm leading-8 text-slate">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
