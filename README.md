# سه‌بعدی — 3D Landing

یک لندینگ‌پیج سه‌بعدی فارسی با **Next.js**، **React Three Fiber (Three.js)** و بک‌اند **Node.js / Express**.

## ✨ ویژگی‌ها

- صحنهٔ سه‌بعدی تعاملی (کریستال نئون، ستاره‌ها و ذرات درخشان) با واکنش به حرکت ماوس
- چیدمان کامل فارسی و راست‌به‌چپ (RTL) با فونت وزیرمتن
- طراحی واکنش‌گرا برای موبایل، تبلت و دسکتاپ
- بک‌اند Express با API سلامت، امکانات و فرم تماس
- فرم تماس متصل به بک‌اند با اعتبارسنجی سمت سرور

## 🚀 اجرا

```bash
# نصب وابستگی‌ها
npm install

# اجرای هم‌زمان فرانت‌اند و بک‌اند
npm run dev:all
```

یا در دو ترمینال جدا:

```bash
npm run dev      # فرانت‌اند: http://localhost:3000
npm run server   # بک‌اند:    http://localhost:4000
```

## 🔌 API

| متد | مسیر | توضیح |
| --- | --- | --- |
| GET | `/api/health` | وضعیت سرور |
| GET | `/api/features` | لیست امکانات |
| POST | `/api/contact` | ثبت پیام تماس |
| GET | `/api/contact` | تعداد پیام‌های ثبت‌شده |

نمونهٔ درخواست:

```bash
curl -X POST http://localhost:4000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"رضا","email":"reza@example.com","message":"سلام"}'
```

## ⚙️ تنظیمات

فایل `.env.example` را به `.env.local` کپی کنید و در صورت نیاز آدرس API را تغییر دهید:

```bash
cp .env.example .env.local
```

## 🧱 ساختار پروژه

```
app/                 # App Router (layout، page، استایل‌های سراسری)
components/          # Landing، صحنهٔ سه‌بعدی و استایل‌ها
server/index.mjs     # بک‌اند Express
```

## 📦 ساخت برای پروداکشن

```bash
npm run build
npm start
```

---

ساخته‌شده با ❤️ و Three.js
