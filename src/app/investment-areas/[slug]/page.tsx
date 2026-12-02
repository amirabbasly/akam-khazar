import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpLeft, Check, MapPin } from "lucide-react";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "@/components/reveal";
import { CTABand } from "@/components/footer";
import { BreadcrumbJsonLd } from "@/components/seo";
import { opportunities, sectors } from "@/lib/site";

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sector = sectors.find((s) => s.slug === slug);
  if (!sector) return {};
  return {
    title: sector.title,
    description: sector.short,
    alternates: { canonical: `/investment-areas/${sector.slug}` },
    openGraph: {
      title: `${sector.title} | هلدینگ سرمایه‌گذاری آکام خزر`,
      description: sector.short,
      url: `/investment-areas/${sector.slug}`,
      images: [sector.image],
    },
  };
}

export default async function SectorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sector = sectors.find((s) => s.slug === slug);
  if (!sector) notFound();

  const related = opportunities.filter((o) => o.sector === sector.title).slice(0, 3);
  const otherSectors = sectors.filter((s) => s.slug !== sector.slug);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", href: "/" },
          { name: "حوزه‌های سرمایه‌گذاری", href: "/investment-areas" },
          { name: sector.title, href: `/investment-areas/${sector.slug}` },
        ]}
      />

      <section className="relative flex min-h-[72vh] items-end overflow-hidden bg-ink pb-20 pt-40">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sector.image} alt={sector.title} className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-l from-ink/70 to-transparent" />
        <div className="blueprint-grid-dark absolute inset-0 opacity-35" />
        <div className="noise" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/50" aria-label="مسیر">
              <Link href="/">خانه</Link>
              <span>/</span>
              <Link href="/investment-areas">حوزه‌های سرمایه‌گذاری</Link>
              <span>/</span>
              <span className="text-bronze-light">{sector.title}</span>
            </nav>
          </Reveal>
          <Reveal delay={0.08}>
            <span className="eyebrow text-bronze-light">{sector.enTitle}</span>
          </Reveal>
          <Reveal delay={0.14}>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
              {sector.title}
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl text-base leading-9 text-white/65 sm:text-lg">
              {sector.short}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading align="right" eyebrow="نگاه ما" title={<>سرمایه‌گذاری در {sector.title}</>} />
              <Reveal delay={0.14}>
                <p className="mt-7 text-base leading-9 text-slate sm:text-lg">
                  {sector.description}
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {sector.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-sm leading-7 text-ink/75">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bronze/15 text-bronze-dark">
                        <Check className="h-3 w-3" />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal y={50}>
                <div className="rounded-[2rem] bg-ink p-8 text-white sm:p-10">
                  <h3 className="font-display text-lg font-bold">شاخص‌های این حوزه</h3>
                  <div className="mt-7 space-y-6">
                    {sector.metrics.map((m) => (
                      <div key={m.label} className="border-b border-white/10 pb-5 last:border-0 last:pb-0">
                        <div className="font-display text-3xl font-extrabold text-bronze-light">
                          {m.value}
                        </div>
                        <div className="mt-1 text-sm text-white/55">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className="group mt-8 flex items-center justify-center gap-3 rounded-full bg-bronze px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-bronze-light"
                  >
                    گفت‌وگو با کارشناسان
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand/50 py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="فعالیت‌های ما"
            title={<>زیرمجموعه‌های سرمایه‌گذاری</>}
            description={`در حوزه ${sector.title}، روی سه مسیر اصلی تمرکز داریم.`}
          />
          <StaggerGroup className="mt-16 grid gap-6 md:grid-cols-3">
            {sector.services.map((s, i) => (
              <StaggerItem key={s.title}>
                <div className="h-full rounded-3xl border border-ink/8 bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_60px_-30px_rgba(10,34,48,0.3)]">
                  <span className="font-display text-sm font-bold text-bronze">۰{i + 1}</span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-3 text-sm leading-8 text-slate">{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cream py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                align="right"
                eyebrow="فرصت‌های مرتبط"
                title={<>فرصت‌های سرمایه‌گذاری در {sector.title}</>}
              />
              <Reveal>
                <Link
                  href="/opportunities"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-bronze-dark"
                >
                  همه فرصت‌ها
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1.5" />
                </Link>
              </Reveal>
            </div>
            <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((o) => (
                <StaggerItem key={o.slug}>
                  <Link
                    href={`/opportunities/${o.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white"
                  >
                    <div className="relative h-48 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={o.image}
                        alt={o.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-bold text-ink">
                        {o.status === "open" ? "در حال پذیرش"
                          : o.status === "review" ? "در حال بررسی"
                          : "تکمیل ظرفیت"}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-base font-bold text-ink">{o.title}</h3>
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-slate">
                        <MapPin className="h-3.5 w-3.5" />
                        {o.location}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-ink/8 pt-4 text-xs">
                        <span className="text-slate">حداقل مشارکت</span>
                        <span className="font-bold text-ink">{o.minInvest}</span>
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      <section className="bg-sand/50 py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-xl font-bold text-ink">سایر حوزه‌های سرمایه‌گذاری</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {otherSectors.map((s) => (
              <Link
                key={s.slug}
                href={`/investment-areas/${s.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-ink/8 bg-white p-6 transition-all hover:border-bronze/40"
              >
                <div>
                  <h3 className="font-display text-sm font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-xs text-slate">{s.enTitle}</p>
                </div>
                <ArrowUpLeft className="h-5 w-5 text-bronze transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
