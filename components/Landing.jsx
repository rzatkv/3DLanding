"use client";

import { useEffect, useRef, useState } from "react";
import Scene from "./Scene";
import usePrefersReducedMotion from "./usePrefersReducedMotion";
import styles from "./Landing.module.css";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO === "true";

const navLinks = [
  { href: "#capabilities", label: "امکانات" },
  { href: "#process", label: "روش کار" },
  { href: "#contact", label: "تماس" },
];

const capabilities = [
  {
    icon: "scene",
    title: "صحنه‌های زنده",
    text: "با WebGL و React Three Fiber؛ هر شیء در مرورگر رندر می‌شود، نه در ویدیو.",
  },
  {
    icon: "rtl",
    title: "فارسی، از پایه",
    text: "چیدمان راست‌به‌چپ، تایپوگرافی فارسی و متن واقعی؛ نه ترجمهٔ ماشینی.",
  },
  {
    icon: "speed",
    title: "بارگذاری سبک",
    text: "خروجی استاتیک Next.js با بارگذاری تدریجی صحنه؛ اولین قاب سریع می‌آید.",
  },
  {
    icon: "stack",
    title: "بک‌اند آماده",
    text: "فرم تماس و داده‌ها روی یک API سبک Node.js می‌نشینند.",
  },
];

const steps = [
  {
    number: "۰۱",
    title: "گفت‌وگو",
    text: "هدف، مخاطب و یک اقدام اصلی را روشن می‌کنیم.",
  },
  {
    number: "۰۲",
    title: "ساخت",
    text: "صحنه، تایپوگرافی و فرم را در یک سیستم می‌سازیم.",
  },
  {
    number: "۰۳",
    title: "تحویل",
    text: "روی موبایل و دسکتاپ تست می‌کنیم و منتشر می‌کنیم.",
  },
];

const apiLabels = {
  checking: "در حال بررسی API",
  online: "API متصل",
  offline: "API در دسترس نیست",
  demo: "نسخهٔ نمایشی",
};

function Icon({ name }) {
  const shapes = {
    scene: (
      <>
        <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
        <path d="M4 7.5 12 12l8-4.5" />
        <path d="M12 12v9" />
      </>
    ),
    rtl: (
      <>
        <path d="M4 7h11" />
        <path d="M4 12h8" />
        <path d="M4 17h11" />
        <path d="M19 5v14" />
      </>
    ),
    speed: (
      <>
        <path d="M12 21a9 9 0 1 1 9-9" />
        <path d="M12 12l4-4" />
        <path d="M3 12h2" />
      </>
    ),
    stack: (
      <>
        <rect x="4" y="4" width="16" height="6" rx="1.5" />
        <rect x="4" y="14" width="16" height="6" rx="1.5" />
        <path d="M8 7h.01M8 17h.01" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  );
}

function Arrow({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </svg>
  );
}

function WordReveal({ text }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced) {
      setProgress(1);
      return;
    }

    const element = ref.current;
    if (!element) return;

    let frame = 0;

    const measure = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const start = viewport * 0.9;
      const span = Math.max(viewport * 0.5, rect.height);
      const next = (start - rect.top) / span;
      setProgress(Math.min(1, Math.max(0, next)));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  const words = text.split(" ");
  const total = words.length;

  return (
    <p ref={ref} className={styles.reveal} aria-label={text}>
      {words.map((word, index) => {
        const local = Math.min(1, Math.max(0, progress * 1.45 - index / total));
        return (
          <span
            key={`${word}-${index}`}
            aria-hidden="true"
            style={{ opacity: 0.5 + local * 0.5 }}
          >
            {word}
            {index < total - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}

export default function Landing() {
  const [mounted, setMounted] = useState(false);
  const [apiState, setApiState] = useState("checking");
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (DEMO_MODE) {
      setApiState("demo");
      return;
    }

    const controller = new AbortController();

    fetch(`${API_BASE}/api/health`, { signal: controller.signal })
      .then((res) => setApiState(res.ok ? "online" : "offline"))
      .catch(() => setApiState("offline"));

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));

    if (errors[name]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[name];
        return next;
      });
    }
  }

  function validate() {
    const next = {};

    if (!form.name.trim()) next.name = "نام را بنویس.";
    if (!form.email.trim()) {
      next.email = "ایمیل را بنویس.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "ایمیل معتبر نیست؛ @ را چک کن.";
    }
    if (!form.message.trim()) {
      next.message = "کوتاه بنویس چه پروژه‌ای داری.";
    }

    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const found = validate();
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus({ type: "error", message: "چند فیلد را باید اصلاح کنی." });
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }

    if (DEMO_MODE) {
      setStatus({
        type: "success",
        message:
          "این نسخهٔ نمایشی است و پیام واقعاً ارسال نشد. برای تست کامل، پروژه را همراه با بک‌اند اجرا کن.",
      });
      setForm({ name: "", email: "", message: "" });
      return;
    }

    setStatus({ type: "loading", message: "در حال ارسال…" });

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "ارسال پیام ناموفق بود.");
      }

      setStatus({ type: "success", message: data.message });
      setForm({ name: "", email: "", message: "" });
      setApiState("online");
    } catch {
      setStatus({
        type: "error",
        message:
          "اتصال به سرور برقرار نشد. بک‌اند را اجرا کن و دوباره تلاش کن.",
      });
    }
  }

  return (
    <div className={styles.page}>
      <a href="#main" className={styles.skip}>
        رفتن به محتوا
      </a>

      <header className={styles.nav}>
        <div className={`${styles.wrap} ${styles.navInner}`}>
          <a href="#top" className={styles.brand} aria-label="مجسم، بالای صفحه">
            <span className={styles.mark} aria-hidden="true" />
            <span className={styles.brandName}>مجسم</span>
            <span className={styles.brandTag}>استودیو</span>
          </a>

          <nav className={styles.navLinks} aria-label="ناوبری اصلی">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.navActions}>
            <a href="#contact" className={styles.navCta}>
              شروع پروژه
            </a>
            <button
              type="button"
              className={styles.menuBtn}
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-menu" className={styles.mobileMenu}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={styles.mobileLink}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className={styles.mobileCta}
              onClick={() => setMenuOpen(false)}
            >
              شروع پروژه
            </a>
          </div>
        )}
      </header>

      <main id="main">
        <section id="top" className={styles.hero}>
          <div className={`${styles.wrap} ${styles.heroGrid}`}>
            <div className={styles.heroText}>
              <h1 className={styles.h1}>
                صحنه‌های سه‌بعدی
                <br />
                <span className={styles.h1Second}>برای وب.</span>
              </h1>

              <p className={styles.lead}>
                صحنه‌هایی که در مرورگر زنده‌اند، با حرکت مخاطب جواب می‌دهند و
                روی موبایل روان اجرا می‌شوند.
              </p>

              <div className={styles.actions}>
                <a href="#contact" className={styles.btnPrimary}>
                  شروع پروژه
                  <Arrow className={styles.btnArrow} />
                </a>
                <a href="#capabilities" className={styles.linkArrow}>
                  دیدن امکانات
                  <Arrow className={styles.linkArrowIcon} />
                </a>
              </div>

              <p className={styles.stackLine}>
                <span>React Three Fiber</span>
                <span>Next.js</span>
                <span>Node.js</span>
              </p>
            </div>

            <div
              className={styles.sceneWrap}
              role="img"
              aria-label="مجسمهٔ فلزی پیچ‌خورده با یک حلقهٔ مشکی و یک حلقهٔ نارنجی"
            >
              <div className={styles.sceneFallback} aria-hidden="true" />
              {mounted && (
                <div className={styles.sceneCanvas}>
                  <Scene still={reduced} />
                </div>
              )}
              <span className={styles.sceneCaption} aria-hidden="true">
                WebGL · رندر بلادرنگ
              </span>
            </div>
          </div>
        </section>

        <section id="manifesto" className={`${styles.section} ${styles.manifesto}`}>
          <div className={styles.wrap}>
            <WordReveal text="این صفحه ویدیو نیست. هر چیزی که می‌بینی همان لحظه در مرورگر رندر می‌شود؛ با حرکت نشانگر می‌چرخد و روی موبایل هم روان می‌ماند." />

            <div className={styles.manifestoFoot}>
              <p className={styles.note}>
                هر چیزی که می‌بینی با کد رندر می‌شود: نور، جنس، حرکت و سایه.
              </p>

              <ul className={styles.factList}>
                <li>
                  <span className={styles.factBullet} aria-hidden="true" />
                  بدون ویدیو، رندر بلادرنگ
                </li>
                <li>
                  <span className={styles.factBullet} aria-hidden="true" />
                  بدون تصویر سنگین، بارگذاری تدریجی
                </li>
                <li>
                  <span className={styles.factBullet} aria-hidden="true" />
                  بدون ترجمه، فارسی از خط اول
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="capabilities" className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2 className={styles.h2}>چه می‌سازیم</h2>
              <p className={styles.sectionSub}>
                یک سیستم واحد برای صحنه، متن و فرم؛ نه چند افکت پراکنده.
              </p>
            </div>

            <div className={styles.rows}>
              {capabilities.map((item) => (
                <article key={item.title} className={styles.row}>
                  <span className={styles.rowIcon}>
                    <Icon name={item.icon} />
                  </span>
                  <h3 className={styles.rowTitle}>{item.title}</h3>
                  <p className={styles.rowText}>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2 className={styles.h2}>روش کار</h2>
              <p className={styles.sectionSub}>
                سه مرحله، از اولین گفت‌وگو تا انتشار.
              </p>
            </div>

            <div className={styles.processGrid}>
              {steps.map((step) => (
                <article key={step.number} className={styles.step}>
                  <span className={styles.stepNumber}>{step.number}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.contactGrid}>
              <div className={styles.contactIntro}>
                <h2 className={styles.h2}>پروژه‌ات را بگو</h2>
                <p className={styles.contactLead}>
                  فرم را پر کن؛ پیام مستقیم به بک‌اند Node.js می‌رسد. اگر نسخهٔ
                  نمایشی باشد، فقط تأیید می‌شود و چیزی ارسال نمی‌شود.
                </p>

                <ul className={styles.contactList}>
                  <li>
                    <span className={styles.factBullet} aria-hidden="true" />
                    پاسخ در کمتر از ۲۴ ساعت
                  </li>
                  <li>
                    <span className={styles.factBullet} aria-hidden="true" />
                    تهران، ایران
                  </li>
                  <li>
                    <span className={styles.factBullet} aria-hidden="true" />
                    همکاری از راه دور
                  </li>
                </ul>

                <p className={styles.apiLine} data-state={apiState}>
                  <span className={styles.apiDot} aria-hidden="true" />
                  {apiLabels[apiState]}
                </p>
              </div>

              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.field}>
                  <label htmlFor="name">نام</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="نام و نام خانوادگی"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    required
                  />
                  {errors.name && (
                    <p id="name-error" className={styles.fieldError}>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="email">ایمیل</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={errors.email ? "true" : undefined}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    required
                  />
                  {errors.email && (
                    <p id="email-error" className={styles.fieldError}>
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="message">پیام</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="دربارهٔ پروژه‌ات بنویس…"
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={errors.message ? "true" : undefined}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    required
                  />
                  {errors.message && (
                    <p id="message-error" className={styles.fieldError}>
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className={styles.submit}
                  disabled={status.type === "loading"}
                >
                  {status.type === "loading" ? "در حال ارسال…" : "ارسال پیام"}
                  {status.type !== "loading" && (
                    <Arrow className={styles.btnArrow} />
                  )}
                </button>

                {status.type !== "idle" && (
                  <p
                    className={
                      status.type === "success"
                        ? styles.statusSuccess
                        : status.type === "error"
                          ? styles.statusError
                          : styles.statusLoading
                    }
                    role={status.type === "error" ? "alert" : "status"}
                  >
                    {status.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.wrap} ${styles.footerInner}`}>
          <span className={styles.footerBrand}>مجسم</span>
          <span>© ۱۴۰۵</span>
          {DEMO_MODE && (
            <span className={styles.demoTag}>نسخهٔ نمایشی استاتیک</span>
          )}
          <span>ساخته‌شده با Next.js، Three.js و Node.js</span>
        </div>
      </footer>
    </div>
  );
}
