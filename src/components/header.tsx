"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Phone, X, ArrowLeft } from "lucide-react";
import { navigation, site } from "@/lib/site";
import { Logo } from "./logo";
import { cn } from "./cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setActiveMenu(null);
    setMobileSubmenu(null);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const transparent = isHome && !scrolled && !open;

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          transparent
            ? "bg-transparent"
            : "border-b border-ink/8 bg-cream/90 shadow-[0_8px_40px_-20px_rgba(10,34,48,0.25)] backdrop-blur-xl",
        )}
      >
        <div className="mx-auto flex h-[86px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <div className={cn(transparent ? "text-white" : "text-ink")}>
            <Logo variant={transparent ? "light" : "dark"} />
          </div>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="منوی اصلی">
            {navigation.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setActiveMenu(item.label)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.83rem] font-medium transition-colors duration-300",
                      transparent
                        ? "text-white/85 hover:text-white"
                        : "text-ink/75 hover:text-ink",
                      active && (transparent ? "text-white" : "text-bronze-dark"),
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-300",
                          activeMenu === item.label && "rotate-180",
                        )}
                      />
                    )}
                  </Link>
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-bronze"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  <AnimatePresence>
                    {item.children && activeMenu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute right-0 top-full pt-4"
                      >
                        <div className="w-[340px] overflow-hidden rounded-2xl border border-ink/8 bg-white p-2 shadow-[0_30px_80px_-30px_rgba(10,34,48,0.35)]">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="group flex items-start justify-between gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-cream"
                            >
                              <span>
                                <span className="block text-sm font-semibold text-ink">
                                  {child.label}
                                </span>
                                {child.description && (
                                  <span className="mt-0.5 block text-xs text-slate">
                                    {child.description}
                                  </span>
                                )}
                              </span>
                              <ArrowLeft className="mt-1 h-4 w-4 shrink-0 text-bronze opacity-0 transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100" />
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${site.phoneHref}`}
              className={cn(
                "hidden items-center gap-2 text-sm font-medium transition-colors 2xl:flex",
                transparent ? "text-white/85 hover:text-white" : "text-ink/75 hover:text-ink",
              )}
              dir="ltr"
            >
              <Phone className="h-4 w-4" />
              {site.phone}
            </a>
            <Link
              href="/contact"
              className={cn(
                "hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 sm:inline-flex",
                transparent
                  ? "bg-bronze text-white hover:bg-bronze-light"
                  : "bg-ink text-white hover:bg-navy-light",
              )}
            >
              درخواست همکاری
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors xl:hidden",
                transparent
                  ? "border-white/30 text-white"
                  : "border-ink/15 text-ink",
              )}
              aria-label={open ? "بستن منو" : "باز کردن منو"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm xl:hidden"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col overflow-y-auto bg-cream shadow-2xl xl:hidden"
          >
            <div className="flex h-[86px] items-center justify-between border-b border-ink/8 px-6">
              <Logo variant="dark" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink"
                aria-label="بستن منو"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 px-4 py-6" aria-label="منوی موبایل">
              {navigation.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-ink/6"
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className="flex-1 py-4 text-base font-semibold text-ink"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSubmenu((v) => (v === item.label ? null : item.label))
                        }
                        className="p-3 text-slate"
                        aria-label="زیرمنو"
                      >
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-300",
                            mobileSubmenu === item.label && "rotate-180",
                          )}
                        />
                      </button>
                    )}
                  </div>
                  <AnimatePresence>
                    {item.children && mobileSubmenu === item.label && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-3 pr-3">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setOpen(false)}
                              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-slate hover:bg-sand hover:text-ink"
                            >
                              <span className="h-1 w-1 rounded-full bg-bronze" />
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-ink/8 bg-sand/60 p-6">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-sm font-semibold text-white"
              >
                درخواست همکاری
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <div className="mt-5 space-y-2 text-sm text-slate">
                <a href={`tel:${site.phoneHref}`} className="flex items-center gap-2" dir="ltr">
                  <Phone className="h-4 w-4 text-bronze" />
                  {site.phone}
                </a>
                <p className="text-xs leading-6">{site.address}</p>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
