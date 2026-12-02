import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import {
  AboutPreview,
  ApproachSection,
  InvestmentAreas,
  MarqueeStrip,
  NewsPreview,
  WhyUs,
} from "@/components/home/sections";
import { CTABand } from "@/components/footer";
import { Skyline } from "@/components/skyline";

export const metadata: Metadata = {
  title: "هلدینگ سرمایه‌گذاری آکام خزر | سرمایه‌گذاری امروز، ارزش‌آفرینی فردا",
  description:
    "هلدینگ سرمایه‌گذاری آکام خزر؛ سرمایه‌گذاری در توسعه کسب‌وکار، صنعت و تولید، املاک و مستغلات و زیرساخت با نگاهی بلندمدت و رویکردی حرفه‌ای.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <AboutPreview />
      <InvestmentAreas />
      <ApproachSection />
      <section className="relative overflow-hidden bg-ink" aria-label="افق شهر">
        <div className="mx-auto max-w-[1440px] px-5 pt-4 sm:px-8 lg:px-12">
          <Skyline className="h-[240px] w-full sm:h-[320px] lg:h-[380px]" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent" />
      </section>
      <WhyUs />
      <NewsPreview />
      <CTABand />
    </>
  );
}
