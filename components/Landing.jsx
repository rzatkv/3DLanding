"use client";

import { useEffect, useRef, useState } from "react";
import Scene from "./Scene";
import usePrefersReducedMotion from "./usePrefersReducedMotion";
import styles from "./Landing.module.css";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO === "true";

const navLinks = [
  { href: "#work", label: "پروژه‌ها" },
  { href: "#skills", label: "مهارت‌ها" },
  { href: "#experience", label: "تجربه" },
  { href: "#contact", label: "تماس" },
];

const projects = [
  {
    title: "LicenseManagerPro",
    status: "v3.0.16",
    description:
      "سامانهٔ مدیریت لایسنس و کلید API برای تیم‌ها؛ احراز هویت دو مرحله‌ای، ورود Google، GitHub و Telegram، محدودسازی تلاش‌های ناموفق و دموی نصب‌شدنی PWA.",
    stack: "React · FastAPI · Python · JWT",
    links: [
      { label: "گیت‌هاب", href: "https://github.com/rzatkv/LicenseManagerPro" },
      { label: "دمو", href: "https://rzatkv.github.io/LicenseManagerPro/" },
    ],
  },
  {
    title: "AutoDS",
    status: "v1.0.0",
    description:
      "مدیریت و پایش ترافیک سرورهای اختصاصی و همگام‌سازی با WHMCS؛ ۲۲۹ تست Django و ۴۱ تست Vitest، اجرا با Docker.",
    stack: "Django · DRF · Celery · React · TypeScript · MariaDB · Redis",
    links: [{ label: "گیت‌هاب", href: "https://github.com/rzatkv/AutoDS" }],
  },
  {
    title: "AutoDS-WHMCS",
    status: "v1.1.4",
    description:
      "تأمین، تعلیق، تمدید و تغییر بستهٔ سرویس ترافیک از داخل WHMCS؛ احراز هویت HMAC-SHA256 و SSO با iframe.",
    stack: "PHP · WHMCS · REST",
    links: [{ label: "گیت‌هاب", href: "https://github.com/rzatkv/AutoDS-WHMCS" }],
  },
  {
    title: "شاهکار (CRA)",
    status: "سازمانی",
    description:
      "اتصال WHMCS به سامانهٔ شاهکار برای ثبت و استعلام سرویس‌های دیتاسنتر، VPS، هاست و CDN؛ امضای EC و ذخیرهٔ رمزنگاری‌شدهٔ کلیدها.",
    stack: "PHP · WHMCS · OpenSSL",
    links: [],
  },
  {
    title: "TelegramKit",
    status: "متن‌باز",
    description:
      "فریمورک PHP برای ساخت ربات تلگرام؛ مسیریابی پیام و Callback، State Machine، Middleware، صف، کش و CLI.",
    stack: "PHP 8.2+ · Composer · PSR-4",
    links: [{ label: "گیت‌هاب", href: "https://github.com/rzatkv/TiniFramework" }],
  },
  {
    title: "SimPart",
    status: "در حال توسعه",
    description:
      "فروشگاه آنلاین سیم‌کارت و گوشی با پنل خریدار و مدیریت؛ سبد خرید، پیگیری سفارش و ویترین ویدیویی، با بک‌اند Laravel و رابط Vue.",
    stack: "Vue · Laravel · MySQL",
    links: [
      { label: "دمو", href: "https://rzatkv.github.io/SimPart/" },
      { label: "گیت‌هاب", href: "https://github.com/rzatkv/SimPart" },
    ],
  },
  {
    title: "PopUpJSClient",
    status: "متن‌باز",
    description:
      "ماژول اعلان‌های WHMCS؛ پاپ‌آپ چندرسانه‌ای، هدف‌گیری گروه کاربری، اولویت، تاریخ انقضا و رابط فارسی.",
    stack: "PHP · WHMCS · JavaScript",
    links: [
      { label: "گیت‌هاب", href: "https://github.com/rzatkv/PopUpJSClient" },
    ],
  },
];

const skills = [
  {
    icon: "backend",
    title: "بک‌اند",
    text: "Python با Django، DRF و FastAPI؛ PHP با Laravel و WHMCS؛ Node.js و Express؛ طراحی REST و OpenAPI، صف با Celery و WebSocket.",
  },
  {
    icon: "frontend",
    title: "فرانت‌اند",
    text: "React، Next.js، Vue و TypeScript؛ Tailwind، رابط راست‌به‌چپ و دسترس‌پذیر، PWA و خروجی استاتیک.",
  },
  {
    icon: "data",
    title: "داده و زیرساخت",
    text: "PostgreSQL، MariaDB و MySQL، Redis؛ Docker، Nginx و Linux؛ استقرار استاتیک، CI و بکاپ.",
  },
  {
    icon: "product",
    title: "محصول و یکپارچه‌سازی",
    text: "Provisioning در WHMCS، SSO، احراز هویت دو مرحله‌ای، امضای HMAC و EC، و اتوماسیون کارهای تکراری.",
  },
];

const experience = [
  {
    period: "۱۴۰۲ — اکنون",
    role: "بنیان‌گذار و مدیرعامل",
    org: "کیمیاگران پدیده مدرن (AlchemyVPS)",
    points: [
      "راهبری فنی محصولات شرکت و تصمیم‌گیری دربارهٔ معماری سرویس‌ها.",
      "طراحی سامانهٔ مدیریت لایسنس و کلید API برای فروش و کنترل دسترسی نرم‌افزار.",
      "ساخت ماژول‌های WHMCS برای تأمین سرویس، تغییر رمز با ایمیل و اتصال به شاهکار.",
    ],
  },
  {
    period: "۱۴۰۳ — اکنون",
    role: "توسعه‌دهندهٔ محصولات مستقل",
    org: "پروژه‌های متن‌باز و سفارشی",
    points: [
      "TelegramKit؛ فریمورک PHP برای ربات تلگرام با Router، State، Middleware و صف.",
      "AutoDS؛ پلتفرم پایش ترافیک سرورهای اختصاصی با Django، React و Docker.",
      "PopupJSClient و PasswordChangeByEmail؛ ماژول‌های WHMCS با رابط فارسی.",
    ],
  },
];

const faDigits = "۰۱۲۳۴۵۶۷۸۹";

function faNumber(value) {
  return String(value)
    .replace(/\d/g, (digit) => faDigits[digit])
    .padStart(2, "۰");
}

const apiLabels = {
  checking: "در حال بررسی API",
  online: "API متصل",
  offline: "API در دسترس نیست",
  demo: "نسخهٔ نمایشی",
};

function Icon({ name }) {
  const shapes = {
    backend: (
      <>
        <rect x="3.5" y="4" width="17" height="6" rx="1.5" />
        <rect x="3.5" y="14" width="17" height="6" rx="1.5" />
        <path d="M7.5 7h.01M7.5 17h.01M12 7h5M12 17h5" />
      </>
    ),
    frontend: (
      <>
        <rect x="3.5" y="4" width="17" height="16" rx="2" />
        <path d="M3.5 9h17" />
        <path d="M7 6.5h.01M10 6.5h.01" />
      </>
    ),
    data: (
      <>
        <ellipse cx="12" cy="6" rx="7" ry="2.5" />
        <path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" />
        <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
      </>
    ),
    product: (
      <>
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
        <path d="m6.5 6.5 2.5 2.5M15 15l2.5 2.5M17.5 6.5 15 9M9 15l-2.5 2.5" />
        <circle cx="12" cy="12" r="3" />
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

function ArrowUpRight({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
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
      const clamped = Math.min(1, Math.max(0, next));
      setProgress((previous) =>
        Math.abs(previous - clamped) < 0.005 ? previous : clamped,
      );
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
          <a href="#top" className={styles.brand} aria-label="رضا کریمی، بالای صفحه">
            <span className={styles.mark} aria-hidden="true" />
            <span className={styles.brandName}>رضا کریمی</span>
            <span className={styles.brandTag}>رزومه</span>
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
              تماس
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
          <nav
            id="mobile-menu"
            className={styles.mobileMenu}
            aria-label="ناوبری موبایل"
          >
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
              تماس
            </a>
          </nav>
        )}
      </header>

      <main id="main">
        <section id="top" className={styles.hero}>
          <div className={`${styles.wrap} ${styles.heroGrid}`}>
            <div className={styles.heroText}>
              <h1 className={styles.h1}>رضا کریمی</h1>

              <p className={styles.role}>
                برنامه‌نویس فول‌استک و بنیان‌گذار AlchemyVPS
              </p>

              <p className={styles.lead}>
                از پنل مدیریت لایسنس تا ماژول‌های WHMCS و پورتال ترافیک سرور؛
                محصول را از API تا رابط فارسی می‌سازم.
              </p>

              <div className={styles.actions}>
                <a href="#work" className={styles.btnPrimary}>
                  دیدن پروژه‌ها
                  <Arrow className={styles.btnArrow} />
                </a>
                <a
                  href="https://github.com/rzatkv"
                  className={styles.linkArrow}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  گیت‌هاب
                  <ArrowUpRight className={styles.linkArrowIcon} />
                </a>
              </div>

              <p className={styles.stackLine}>
                <span>Python</span>
                <span>Django</span>
                <span>React</span>
                <span>Next.js</span>
                <span>WHMCS</span>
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

        <section id="about" className={`${styles.section} ${styles.manifesto}`}>
          <div className={styles.wrap}>
            <h2 className={styles.srOnly}>درباره</h2>

            <WordReveal text="سامانه‌هایی می‌سازم که پشت پنل‌ها کار می‌کنند: لایسنس، ترافیک، پرداخت و اتوماسیون. برای من رابط فارسی و راست‌به‌چپ بخشی از محصول است، نه لایه‌ای که آخر کار اضافه شود." />

            <div className={styles.manifestoFoot}>
              <p className={styles.note}>
                این صفحه هم با Next.js و React Three Fiber رندر می‌شود؛{" "}
                <a
                  href="https://github.com/rzatkv/3DLanding"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  کدش در گیت‌هاب است
                </a>
                .
              </p>

              <ul className={styles.factList}>
                <li>
                  <span className={styles.factBullet} aria-hidden="true" />
                  ۸ مخزن عمومی در گیت‌هاب
                </li>
                <li>
                  <span className={styles.factBullet} aria-hidden="true" />
                  ۷ پروژهٔ انتخاب‌شده در این صفحه
                </li>
                <li>
                  <span className={styles.factBullet} aria-hidden="true" />
                  از API و پایگاه داده تا رابط فارسی
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="work" className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2 className={styles.h2}>پروژه‌های انتخاب‌شده</h2>
              <p className={styles.sectionSub}>
                هفت محصول و ماژول که طراحی، پیاده‌سازی و نگهداری‌شان کار من
                بوده است.
              </p>
            </div>

            <div className={styles.projects}>
              {projects.map((project, index) => (
                <article key={project.title} className={styles.project}>
                  <div className={styles.projectMeta}>
                    <span className={styles.projectIndex}>
                      {faNumber(index + 1)}
                    </span>
                    <span className={styles.projectStatus}>
                      {project.status}
                    </span>
                  </div>

                  <div className={styles.projectBody}>
                    <h3 className={styles.projectTitle}>
                      {project.links.length > 0 ? (
                        <a
                          href={project.links[0].href}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          {project.title}
                        </a>
                      ) : (
                        project.title
                      )}
                    </h3>
                    <p className={styles.projectDesc}>{project.description}</p>
                    <p className={styles.projectStack}>{project.stack}</p>
                  </div>

                  <div className={styles.projectLinks}>
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className={styles.projectLink}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {link.label}
                        <ArrowUpRight />
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2 className={styles.h2}>مهارت‌ها</h2>
              <p className={styles.sectionSub}>
                ابزارها را بر اساس کاری که با آن‌ها می‌کنم دسته‌بندی کرده‌ام،
                نه درصد مهارت.
              </p>
            </div>

            <div className={styles.rows}>
              {skills.map((item) => (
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

        <section id="experience" className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2 className={styles.h2}>تجربه</h2>
              <p className={styles.sectionSub}>
                از راهبری فنی شرکت تا محصولاتی که مستقل طراحی و منتشر کرده‌ام.
              </p>
            </div>

            <div className={styles.expGrid}>
              {experience.map((item) => (
                <article key={item.role} className={styles.expCard}>
                  <span className={styles.expPeriod}>{item.period}</span>
                  <h3 className={styles.expRole}>{item.role}</h3>
                  <p className={styles.expOrg}>{item.org}</p>

                  <ul className={styles.expList}>
                    {item.points.map((point) => (
                      <li key={point}>
                        <span
                          className={styles.factBullet}
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.contactGrid}>
              <div className={styles.contactIntro}>
                <h2 className={styles.h2}>برای همکاری بنویس</h2>
                <p className={styles.contactLead}>
                  اگر تیمت به کسی نیاز دارد که از API تا رابط را ببندد، فرم را
                  پر کن. پیام مستقیم به بک‌اند Node.js می‌رسد؛ در نسخهٔ نمایشی
                  فقط تأیید می‌شود و چیزی ارسال نمی‌شود.
                </p>

                <ul className={styles.contactList}>
                  <li>
                    <span className={styles.factBullet} aria-hidden="true" />
                    <a href="mailto:rzatkv@icloud.com" dir="ltr">
                      rzatkv@icloud.com
                    </a>
                  </li>
                  <li>
                    <span className={styles.factBullet} aria-hidden="true" />
                    <a
                      href="https://t.me/rzatkv"
                      target="_blank"
                      rel="noreferrer noopener"
                      dir="ltr"
                    >
                      @rzatkv
                    </a>
                  </li>
                  <li>
                    <span className={styles.factBullet} aria-hidden="true" />
                    <a
                      href="https://github.com/rzatkv"
                      target="_blank"
                      rel="noreferrer noopener"
                      dir="ltr"
                    >
                      github.com/rzatkv
                    </a>
                  </li>
                  <li>
                    <span className={styles.factBullet} aria-hidden="true" />
                    <a
                      href="https://alchemyvps.com"
                      target="_blank"
                      rel="noreferrer noopener"
                      dir="ltr"
                    >
                      alchemyvps.com
                    </a>
                  </li>
                  <li>
                    <span className={styles.factBullet} aria-hidden="true" />
                    دورکاری — بدون محدودیت شهر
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
                    placeholder="دربارهٔ نقش یا پروژه‌ات بنویس…"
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
          <span className={styles.footerBrand}>رضا کریمی</span>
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
