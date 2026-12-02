"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { stats } from "@/lib/site";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-tower.jpg"
          alt="برج مدرن آکام خزر"
          className="h-[115%] w-full object-cover object-center"
          fetchPriority="high"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-l from-ink/92 via-ink/55 to-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="blueprint-grid-dark absolute inset-0 opacity-30" />
      <div className="noise" />

      {/* decorative architectural frame */}
      <div className="pointer-events-none absolute inset-y-24 left-6 hidden w-px bg-gradient-to-b from-transparent via-bronze/40 to-transparent lg:block" />
      <div className="pointer-events-none absolute inset-y-24 right-6 hidden w-px bg-gradient-to-b from-transparent via-bronze/40 to-transparent lg:block" />
      <motion.div
        className="pointer-events-none absolute left-10 top-1/3 hidden h-24 w-24 rounded-full border border-bronze/25 lg:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-bronze" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-32 pt-36 sm:px-8 lg:px-12 lg:pt-40"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-bronze-light" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-bronze-light" />
            </span>
            <span className="text-xs font-medium text-white/75">
              سرمایه‌گذاری امروز، ارزش‌آفرینی فردا
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance font-display text-[2.6rem] font-extrabold leading-[1.3] text-white sm:text-6xl sm:leading-[1.25] lg:text-[4.6rem] lg:leading-[1.22]"
          >
            افق تازه‌ای برای
            <br />
            <span className="gold-shimmer">سرمایه‌گذاری</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl text-base leading-9 text-white/65 sm:text-lg"
          >
            هلدینگ سرمایه‌گذاری آکام خزر با نگاهی بلندمدت و رویکردی حرفه‌ای، در مسیر
            شناسایی فرصت‌های ارزش‌آفرین، توسعه سرمایه‌گذاری‌های راهبردی و ایجاد رشد
            پایدار در اقتصاد کشور گام برمی‌دارد.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/investment-areas"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-bronze px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-bronze-light hover:shadow-[0_20px_50px_-15px_rgba(173,139,94,0.65)]"
            >
              حوزه‌های سرمایه‌گذاری
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1.5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/50 hover:bg-white/10"
            >
              آشنایی با هلدینگ
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-ink/45 px-6 py-7 text-center sm:py-8">
              <div className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                {s.value.toLocaleString("fa-IR")}
                <span className="text-bronze-light">{s.suffix}</span>
              </div>
              <div className="mt-2 text-xs text-white/50 sm:text-sm">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-[0.6rem] tracking-[0.3em]">SCROLL</span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
