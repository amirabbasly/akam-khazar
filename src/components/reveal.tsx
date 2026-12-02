"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import Link from "next/link";

const ease = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
};

export function StaggerGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  );
}

export function CountUp({ to, suffix = "", duration = 2 }: { to: number; suffix?: string; duration?: number }) {
  return (
    <motion.span
      className="tabular-nums"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <motion.span
        initial={{ y: 18, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration, ease }}
      >
        {to.toLocaleString("fa-IR")}
        {suffix}
      </motion.span>
    </motion.span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "right";
  light?: boolean;
}) {
  return (
    <div
      className={`max-w-3xl ${
        align === "center" ? "mx-auto text-center" : "text-right"
      }`}
    >
      <Reveal>
        <span
          className={`eyebrow ${
            align === "center" ? "justify-center" : "" 
          } ${light ? "text-bronze-light" : ""}`}
        >
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`text-balance mt-5 font-display text-[1.9rem] font-extrabold leading-[1.35] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.3] ${
            light ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-5 text-base leading-8 sm:text-lg ${
              light ? "text-white/60" : "text-slate"
            } ${align === "center" ? "mx-auto max-w-2xl" : "max-w-xl"}`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  breadcrumb: string;
}) {
  return (
    <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-ink pb-16 pt-40 sm:pb-20 lg:min-h-[68vh]">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-l from-ink/70 via-transparent to-transparent" />
      <div className="blueprint-grid-dark absolute inset-0 opacity-40" />
      <div className="noise" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/50" aria-label="مسیر">
            <Link href="/">خانه</Link>
            <span>/</span>
            <span className="text-bronze-light">{breadcrumb}</span>
          </nav>
        </Reveal>
        <Reveal delay={0.08}>
          <span className="eyebrow text-bronze-light">{eyebrow}</span>
        </Reveal>
        <Reveal delay={0.14}>
          <h1 className="text-balance mt-4 max-w-4xl font-display text-4xl font-extrabold leading-[1.3] text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.22}>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}


