"use client";

import { useEffect, useState } from "react";
import Scene from "./Scene";
import styles from "./Landing.module.css";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO === "true";

const features = [
  {
    icon: "🧊",
    title: "موتور سه‌بعدی",
    text: "رندر بلادرنگ با WebGL و React Three Fiber برای یک تجربهٔ واقعاً زنده.",
  },
  {
    icon: "⚡",
    title: "سرعت بالا",
    text: "بهینه‌شده با Next.js و رندر سمت سرور؛ سریع حتی روی اینترنت ضعیف.",
  },
  {
    icon: "📱",
    title: "کاملاً واکنش‌گرا",
    text: "تجربه‌ای بی‌نقص روی موبایل، تبلت و دسکتاپ با چیدمان هوشمند.",
  },
  {
    icon: "🛠️",
    title: "بک‌اند Node.js",
    text: "API سبک و سریع برای فرم تماس و مدیریت داده‌ها روی Express.",
  },
  {
    icon: "🎞️",
    title: "انیمیشن نرم",
    text: "حرکت‌های طبیعی، تعامل با ماوس و افکت‌های پارالاکس بدون افت فریم.",
  },
  {
    icon: "🌐",
    title: "فارسی و راست‌به‌چپ",
    text: "پشتیبانی کامل از زبان فارسی، فونت وزیرمتن و چیدمان RTL.",
  },
];

const showcase = [
  {
    title: "کریستال نئون",
    desc: "شیء سه‌بعدی زنده با متریال اعوجاجی و نورپردازی رنگی.",
    className: styles.showA,
  },
  {
    title: "کهکشان دیجیتال",
    desc: "هزاران ستاره و ذرات درخشان در فضایی بی‌کران.",
    className: styles.showB,
  },
  {
    title: "موج نور",
    desc: "ریتم نرم رنگ‌ها و سایه‌ها برای حس عمق و حرکت.",
    className: styles.showC,
  },
];

const navLinks = [
  { href: "#home", label: "خانه" },
  { href: "#features", label: "امکانات" },
  { href: "#showcase", label: "نمونه‌کار" },
  { href: "#contact", label: "تماس" },
];

export default function Landing() {
  const [mounted, setMounted] = useState(false);
  const [apiState, setApiState] = useState("checking");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "idle", message: "" });

  useEffect(() => {
    setMounted(true);

    if (DEMO_MODE) {
      setApiState("demo");
      return;
    }

    const controller = new AbortController();

    fetch(`${API_BASE}/api/health`, { signal: controller.signal })
      .then((res) => (res.ok ? setApiState("online") : setApiState("offline")))
      .catch(() => setApiState("offline"));

    return () => controller.abort();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (DEMO_MODE) {
      setStatus({
        type: "success",
        message:
          "این نسخهٔ نمایشی است و پیام واقعاً ارسال نشد. برای تست کامل، پروژه را لوکال همراه با بک‌اند اجرا کنید.",
      });
      setForm({ name: "", email: "", message: "" });
      return;
    }

    setStatus({ type: "loading", message: "در حال ارسال..." });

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
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "اتصال به سرور برقرار نشد. مطمئن شوید بک‌اند در حال اجراست.",
      });
    }
  }

  const apiLabel = {
    checking: "در حال بررسی API",
    online: "API متصل است",
    offline: "API در دسترس نیست",
    demo: "نسخهٔ نمایشی (استاتیک)",
  }[apiState];

  const apiBadgeClass =
    apiState === "online"
      ? styles.apiOnline
      : apiState === "demo"
        ? styles.apiDemo
        : styles.apiOffline;

  return (
    <div className={styles.page}>
      <div className={styles.bgGlow} aria-hidden="true" />
      <div className={styles.bgGrid} aria-hidden="true" />

      <header className={styles.nav}>
        <div className={styles.navInner}>
          <a href="#home" className={styles.brand}>
            <span className={styles.brandMark}>۳</span>
            <span>
              سه‌بعدی
              <small className={styles.brandSub}>3D Landing</small>
            </span>
          </a>

          <nav className={styles.navLinks} aria-label="ناوبری اصلی">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className={styles.navCta}>
            شروع کنید
          </a>
        </div>
      </header>

      <main>
        <section id="home" className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>
              <span className={styles.badgeDot} />
              تجربه‌ای متفاوت از وب
            </span>

            <h1 className={styles.title}>
              دنیای خودت را
              <br />
              <span className={styles.gradient}>سه‌بعدی</span> بساز
            </h1>

            <p className={styles.subtitle}>
              یک لندینگ‌پیج فارسی، مدرن و تعاملی که با Next.js، Three.js و
              بک‌اند Node.js ساخته شده است. سریع، واکنش‌گرا و آمادهٔ اجرا.
            </p>

            <div className={styles.actions}>
              <a href="#contact" className={styles.btnPrimary}>
                همین حالا شروع کن
                <span aria-hidden="true">←</span>
              </a>
              <a href="#features" className={styles.btnGhost}>
                مشاهدهٔ امکانات
              </a>
            </div>

            <dl className={styles.heroStats}>
              <div className={styles.stat}>
                <dt>فریم بر ثانیه</dt>
                <dd className={styles.statValue}>۶۰</dd>
              </div>
              <div className={styles.stat}>
                <dt>واکنش‌گرا</dt>
                <dd className={styles.statValue}>۱۰۰٪</dd>
              </div>
              <div className={styles.stat}>
                <dt>در دسترس</dt>
                <dd className={styles.statValue}>۲۴/۷</dd>
              </div>
            </dl>
          </div>

          <div className={styles.sceneWrap}>
            <div className={styles.sceneGlow} aria-hidden="true" />
            {mounted ? (
              <div className={styles.sceneCanvas}>
                <Scene />
              </div>
            ) : (
              <div className={styles.sceneFallback} aria-hidden="true" />
            )}
            <span className={styles.sceneHint}>برای چرخش، ماوس را حرکت بده</span>
          </div>
        </section>

        <section id="features" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>امکانات</span>
            <h2 className={styles.sectionTitle}>
              هرچیزی که برای یک لندینگ حرفه‌ای لازم داری
            </h2>
            <p className={styles.sectionDesc}>
              ترکیبی از تکنولوژی‌های مدرن که سرعت، زیبایی و کارایی را هم‌زمان
              به تو می‌دهد.
            </p>
          </div>

          <div className={styles.features}>
            {features.map((feature) => (
              <article key={feature.title} className={styles.featureCard}>
                <span className={styles.featureIcon}>{feature.icon}</span>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureText}>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="showcase" className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>نمونه‌کار</span>
            <h2 className={styles.sectionTitle}>صحنه‌هایی که می‌توانی بسازی</h2>
            <p className={styles.sectionDesc}>
              هر صحنه با نور، رنگ و حرکت سفارشی‌سازی می‌شود تا با هویت برند تو
              هماهنگ باشد.
            </p>
          </div>

          <div className={styles.showcaseGrid}>
            {showcase.map((item) => (
              <article
                key={item.title}
                className={`${styles.showcaseCard} ${item.className}`}
              >
                <div className={styles.showcaseVisual} aria-hidden="true">
                  <span />
                </div>
                <div className={styles.showcaseBody}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className={styles.section}>
          <div className={styles.contact}>
            <div className={styles.contactInfo}>
              <span className={styles.eyebrow}>تماس</span>
              <h2 className={styles.sectionTitle}>بیا با هم شروع کنیم</h2>
              <p className={styles.sectionDesc}>
                فرم را پر کن تا پیامت مستقیم به بک‌اند Node.js برسد. این بخش یک
                نمونهٔ واقعی از اتصال فرانت‌اند و API است.
              </p>

              <ul className={styles.contactList}>
                <li>
                  <span aria-hidden="true">✉️</span> hello@3dlanding.dev
                </li>
                <li>
                  <span aria-hidden="true">📍</span> تهران، ایران
                </li>
                <li>
                  <span aria-hidden="true">⚡</span> پاسخ‌گویی در کمتر از ۲۴ ساعت
                </li>
              </ul>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label htmlFor="name">نام</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="نام شما"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="email">ایمیل</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="message">پیام</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="دربارهٔ پروژه‌ات بنویس..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className={styles.submit}
                disabled={status.type === "loading"}
              >
                {status.type === "loading" ? "در حال ارسال..." : "ارسال پیام"}
              </button>

              {status.type !== "idle" && status.type !== "loading" && (
                <p
                  className={
                    status.type === "success" ? styles.success : styles.error
                  }
                  role="status"
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span className={styles.footerBrand}>سه‌بعدی</span>
          <p>
            ساخته‌شده با <strong>Next.js</strong>، <strong>Three.js</strong> و{" "}
            <strong>Node.js</strong>
          </p>
          <span className={`${styles.apiBadge} ${apiBadgeClass}`}>
            <span className={styles.apiDot} />
            {apiLabel}
          </span>
        </div>
      </footer>
    </div>
  );
}
