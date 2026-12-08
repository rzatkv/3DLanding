import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata = {
  title: "لندینگ سه‌بعدی | تجربه‌ای متفاوت از وب",
  description:
    "یک لندینگ‌پیج سه‌بعدی فارسی، ساخته‌شده با Next.js، React Three Fiber و بک‌اند Node.js.",
  keywords: ["لندینگ سه بعدی", "Next.js", "React", "Three.js", "Node.js", "فارسی"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body>{children}</body>
    </html>
  );
}
