"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";

const subjects = [
  "درخواست همکاری",
  "سرمایه‌گذاری در فرصت‌ها",
  "معرفی پروژه به هلدینگ",
  "روابط عمومی و رسانه",
  "سایر موارد",
];

export function ContactForm({ defaultSubject }: { defaultSubject?: string }) {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: defaultSubject && subjects.includes(defaultSubject)
      ? defaultSubject
      : subjects[0],
    message: "",
    consent: false,
  });

  const update = (k: string, v: string | boolean) =>
    setForm((f) => ({ ...f, [k]: v }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    setTimeout(() => setState("done"), 1200);
  }

  if (state === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-[2rem] border border-emerald-600/20 bg-emerald-50 p-10 text-center"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="mt-6 font-display text-xl font-bold text-ink">
          درخواست شما ثبت شد
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-8 text-slate">
          از اعتماد شما سپاسگزاریم. کارشناسان ما در کمتر از یک روز کاری با شما
          تماس خواهند گرفت.
        </p>
        <button
          type="button"
          onClick={() => {
            setState("idle");
            setForm({ ...form, message: "" });
          }}
          className="mt-7 rounded-full border border-ink/15 px-6 py-2.5 text-sm font-semibold text-ink hover:border-bronze"
        >
          ارسال پیام جدید
        </button>
      </motion.div>
    );
  }

  const input = "w-full rounded-xl border border-ink/12 bg-white px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-slate/60 focus:border-bronze focus:ring-4 focus:ring-bronze/10";

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-xs font-semibold text-ink">
            نام و نام خانوادگی *
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={input}
            placeholder="نام کامل"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-xs font-semibold text-ink">
            شماره تماس *
          </label>
          <input
            id="phone"
            required
            inputMode="tel"
            dir="ltr"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={`${input} text-left`}
            placeholder="0912 000 0000"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-2 block text-xs font-semibold text-ink">
            ایمیل
          </label>
          <input
            id="email"
            type="email"
            dir="ltr"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={`${input} text-left`}
            placeholder="name@example.com"
          />
        </div>
        <div>
          <label htmlFor="subject" className="mb-2 block text-xs font-semibold text-ink">
            موضوع *
          </label>
          <select
            id="subject"
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            className={input}
          >
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-xs font-semibold text-ink">
          توضیحات *
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className={`${input} resize-none`}
          placeholder="درباره درخواست خود بنویسید..."
        />
      </div>

      <label className="flex items-start gap-3 text-xs leading-6 text-slate">
        <input
          type="checkbox"
          required
          checked={form.consent}
          onChange={(e) => update("consent", e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-ink/20 accent-[#ad8b5e]"
        />
        با ارسال این فرم، با سیاست حریم خصوصی هلدینگ آکام خزر موافقم و رضایت می‌دهم
        کارشناسان برای پاسخ‌گویی با من تماس بگیرند.
      </label>

      <button
        type="submit"
        disabled={state === "loading"}
        className="group inline-flex items-center justify-center gap-3 rounded-full bg-bronze px-9 py-4 text-sm font-bold text-white transition-all hover:bg-bronze-light disabled:opacity-70"
      >
        {state === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            در حال ارسال...
          </>
        ) : (
          <>
            ارسال درخواست
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}
