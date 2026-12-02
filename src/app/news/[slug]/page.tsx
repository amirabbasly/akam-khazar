import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "@/components/reveal";
import { CTABand } from "@/components/footer";
import { BreadcrumbJsonLd } from "@/components/seo";
import { news, site } from "@/lib/site";

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: `/news/${item.slug}` },
    openGraph: {
      type: "article",
      title: item.title,
      description: item.excerpt,
      url: `/news/${item.slug}`,
      images: [item.image],
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) notFound();

  const related = news.filter((n) => n.slug !== item.slug).slice(0, 3);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", href: "/" },
          { name: "اخبار و تحلیل", href: "/news" },
          { name: item.title, href: `/news/${item.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: item.title,
            description: item.excerpt,
            image: [`${site.url}${item.image}`],
            datePublished: item.date,
            inLanguage: "fa-IR",
            author: { "@type": "Organization", name: site.name },
            publisher: { "@id": `${site.url}/#organization` },
            mainEntityOfPage: `${site.url}/news/${item.slug}`,
          }),
        }}
      />

      <article>
        <header className="relative flex min-h-[64vh] items-end overflow-hidden bg-ink pb-20 pt-40">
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
                <Link href="/news">اخبار و تحلیل</Link>
                <span>/</span>
                <span className="text-bronze-light">{item.category}</span>
              </nav>
            </Reveal>
            <Reveal delay={0.08}>
              <span className="rounded-full bg-bronze px-4 py-1.5 text-xs font-bold text-white">
                {item.category}
              </span>
            </Reveal>
            <Reveal delay={0.14}>
              <h1 className="text-balance mt-6 max-w-4xl font-display text-3xl font-extrabold leading-[1.5] text-white sm:text-4xl lg:text-5xl lg:leading-[1.4]">
                {item.title}
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-white/55">
                <span className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" />
                  {item.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {item.readTime} مطالعه
                </span>
              </div>
            </Reveal>
          </div>
        </header>

        <div className="bg-cream py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <Reveal>
              <p className="border-r-4 border-bronze pr-6 font-display text-lg font-medium leading-9 text-ink/80">
                {item.excerpt}
              </p>
            </Reveal>
            <div className="mt-10 space-y-7">
              {item.content.map((p, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p className="text-base leading-10 text-slate sm:text-lg">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-ink/10 pt-8">
                <Link
                  href="/news"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-bronze-dark"
                >
                  <ArrowLeft className="h-4 w-4 rotate-180 transition-transform group-hover:translate-x-1" />
                  بازگشت به اخبار
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-light"
                >
                  ارتباط با روابط عمومی
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </article>

      <section className="bg-sand/50 py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionHeading align="right" eyebrow="مطالب مرتبط" title={<>بیشتر بخوانید</>}
          />
          <StaggerGroup className="mt-12 grid gap-7 md:grid-cols-3">
            {related.map((n) => (
              <StaggerItem key={n.slug}>
                <Link
                  href={`/news/${n.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white"
                >
                  <div className="relative h-44 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={n.image}
                      alt={n.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-xs text-slate">{n.date}</span>
                    <h3 className="mt-3 font-display text-sm font-bold leading-7 text-ink transition-colors group-hover:text-bronze-dark">
                      {n.title}
                    </h3>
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
