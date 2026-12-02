import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LogoMark } from "@/components/logo";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-ink px-5 pt-32">
      <div className="blueprint-grid-dark absolute inset-0 opacity-50" />
      <div className="noise" />
      <div className="relative text-center">
        <LogoMark className="mx-auto h-16 w-16 text-bronze-light" />
        <div className="mt-8 font-display text-8xl font-extrabold text-white/10">۴۰۴</div>
        <h1 className="mt-4 font-display text-2xl font-bold text-white">صفحه مورد نظر یافت نشد</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-8 text-white/55">
          ممکن است نشانی صفحه تغییر کرده باشد یا دیگر در دسترس نباشد. از طریق دکمه زیر به صفحه اصلی بازگردید.
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-3 rounded-full bg-bronze px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-bronze-light"
        >
          بازگشت به خانه
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
