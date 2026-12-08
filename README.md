# رضا کریمی — رزومهٔ تعاملی

رزومه و پورتفولیوی فارسی رضا کریمی (برنامه‌نویس فول‌استک و بنیان‌گذار AlchemyVPS) روی یک صفحهٔ **Next.js** با صحنهٔ سه‌بعدی **React Three Fiber**.

**دموی آنلاین:** https://rzatkv.github.io/3DLanding/

## بخش‌ها

- هیرو با معرفی کوتاه و صحنهٔ WebGL
- پروژه‌های انتخاب‌شده: LicenseManagerPro، AutoDS، AutoDS-WHMCS، شاهرکار، TelegramKit، SimPart و PopUpJSClient
- مهارت‌ها بر اساس نوع کار، نه درصد
- تجربهٔ کاری
- راه‌های تماس و فرم پیام

## ویژگی‌ها

- چیدمان کامل فارسی و راست‌به‌چپ (RTL) با فونت‌های Vazirmatn و IBM Plex Sans Arabic
- طراحی واکنش‌گرا و دسترس‌پذیر؛ پشتیبانی از `prefers-reduced-motion`
- صحنهٔ سه‌بعدی با رندر بلادرنگ و بازگشت به حالت ایستا برای کاربرانی که حرکت کم می‌خواهند
- فرم تماس با اعتبارسنجی، و حالت نمایشی استاتیک برای GitHub Pages

## اجرا

```bash
npm install

# اجرای هم‌زمان فرانت‌اند و بک‌اند
npm run dev:all
```

یا در دو ترمینال جدا:

```bash
npm run dev      # فرانت‌اند: http://localhost:3000
npm run server   # بک‌اند:    http://localhost:4000
```

## بیلد استاتیک برای GitHub Pages

```bash
GITHUB_PAGES=true NEXT_PUBLIC_DEMO=true npm run build
```

خروجی در `out/` ساخته می‌شود؛ `basePath` روی `/3DLanding` تنظیم می‌شود و فرم در حالت نمایشی، پیام را فقط تأیید می‌کند.

## API

| متد | مسیر | توضیح |
| --- | --- | --- |
| GET | `/api/health` | وضعیت سرور |
| GET | `/api/features` | لیست امکانات |
| POST | `/api/contact` | ثبت پیام تماس |
| GET | `/api/contact` | تعداد پیام‌های ثبت‌شده |

## تماس

- ایمیل: rzatkv@icloud.com
- تلگرام: [@rzatkv](https://t.me/rzatkv)
- گیت‌هاب: [github.com/rzatkv](https://github.com/rzatkv)
- سایت: [alchemyvps.com](https://alchemyvps.com)
