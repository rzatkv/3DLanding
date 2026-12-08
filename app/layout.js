import { IBM_Plex_Sans_Arabic, Vazirmatn } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans_Arabic({
  variable: "--font-display",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const vazirmatn = Vazirmatn({
  variable: "--font-body",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata = {
  title: "رضا کریمی — برنامه‌نویس فول‌استک",
  description:
    "رضا کریمی — برنامه‌نویس فول‌استک و بنیان‌گذار AlchemyVPS. ساخت سامانه‌های لایسنس، ترافیک سرور و ماژول‌های WHMCS با Python، React و PHP.",
  keywords: [
    "رضا کریمی",
    "برنامه‌نویس فول استک",
    "Django",
    "FastAPI",
    "React",
    "Next.js",
    "PHP",
    "WHMCS",
    "AlchemyVPS",
  ],
  openGraph: {
    title: "رضا کریمی — برنامه‌نویس فول‌استک",
    description:
      "از API تا رابط فارسی: لایسنس، ترافیک سرور، ماژول‌های WHMCS و محصولات وب.",
    type: "website",
    locale: "fa_IR",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${plex.variable} ${vazirmatn.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
