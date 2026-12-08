import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      process.env.FRONTEND_URL,
    ].filter(Boolean),
  })
);
app.use(express.json());

/** داده‌های نمونهٔ امکانات که می‌تواند به فرانت‌اند سرو شود */
const features = [
  { id: 1, title: "موتور سه‌بعدی", icon: "🧊" },
  { id: 2, title: "سرعت بالا", icon: "⚡" },
  { id: 3, title: "کاملاً واکنش‌گرا", icon: "📱" },
  { id: 4, title: "بک‌اند Node.js", icon: "🛠️" },
  { id: 5, title: "انیمیشن نرم", icon: "🎞️" },
  { id: 6, title: "فارسی و راست‌به‌چپ", icon: "🌐" },
];

/** پیام‌های دریافتی (در حافظه — برای نمونه) */
const contacts = [];

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "3d-landing-api",
    uptime: process.uptime(),
    time: new Date().toISOString(),
  });
});

app.get("/api/features", (_req, res) => {
  res.json({ ok: true, features });
});

app.get("/api/contact", (_req, res) => {
  res.json({ ok: true, count: contacts.length });
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ ok: false, error: "نام، ایمیل و پیام الزامی هستند." });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
    return res
      .status(400)
      .json({ ok: false, error: "آدرس ایمیل معتبر نیست." });
  }

  contacts.push({
    id: contacts.length + 1,
    name: String(name).trim(),
    email: String(email).trim(),
    message: String(message).trim(),
    at: new Date().toISOString(),
  });

  res.json({
    ok: true,
    message: "پیام شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم.",
  });
});

app.use((_req, res) => {
  res.status(404).json({ ok: false, error: "مسیر مورد نظر یافت نشد." });
});

app.listen(PORT, () => {
  console.log(`✅ API running at http://localhost:${PORT}`);
});
