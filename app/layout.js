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
  title: "مجسم — استودیوی صحنه‌های سه‌بعدی",
  description:
    "صحنه‌های سه‌بعدی زنده برای وب؛ رندر بلادرنگ با WebGL، خروجی سبک Next.js و بک‌اند Node.js.",
  keywords: [
    "تجربه سه بعدی",
    "وب سه بعدی",
    "Next.js",
    "React Three Fiber",
    "Node.js",
    "فارسی",
  ],
  openGraph: {
    title: "مجسم — استودیوی صحنه‌های سه‌بعدی",
    description:
      "صحنه‌های سه‌بعدی زنده برای وب؛ رندر بلادرنگ با WebGL، خروجی سبک Next.js و بک‌اند Node.js.",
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
