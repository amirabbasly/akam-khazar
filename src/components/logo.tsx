import Link from "next/link";

type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
  showText?: boolean;
};

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 4L56 18V46L32 60L8 46V18L32 4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.35"
      />
      <path
        d="M32 12L49 22V42L32 52L15 42V22L32 12Z"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <path
        d="M20 42L32 18L44 42"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path d="M24.5 33H39.5" stroke="currentColor" strokeWidth="3" />
      <path
        d="M11 47C17 44 23 44 29 47C35 50 41 50 47 47C50 45.5 52.5 45 55 45"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function Logo({ variant = "dark", className = "", showText = true }: LogoProps) {
  const color = variant === "dark" ? "text-ink" : "text-white";
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${color} ${className}`}
      aria-label="هلدینگ سرمایه‌گذاری آکام خزر - صفحه اصلی"
    >
      <LogoMark className="h-11 w-11 shrink-0 transition-transform duration-700 group-hover:rotate-[30deg]" />
      {showText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.05rem] font-extrabold tracking-tight">
            آکام خزر
          </span>
          <span
            className={`mt-1.5 text-[0.58rem] font-medium tracking-[0.02em] ${
              variant === "dark" ? "text-slate" : "text-white/60"
            }`}
          >
            هلدینگ سرمایه‌گذاری
          </span>
        </span>
      )}
    </Link>
  );
}

export function LogoEn({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoMark className="h-10 w-10 text-bronze-light" />
      <div className="leading-none">
        <div className="font-display text-sm font-bold tracking-[0.22em] text-white">
          AKAM KHAZAR
        </div>
        <div className="mt-1.5 text-[0.5rem] tracking-[0.32em] text-white/50">
          INVESTMENT HOLDING
        </div>
      </div>
    </div>
  );
}
