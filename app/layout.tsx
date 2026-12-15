import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "معلم التجويد | تعليم التجويد من المبتدئ إلى الإتقان",
  description: "منصة تعليمية لتعلّم مخارج الحروف وأحكام التجويد والتطبيق العملي والتدريب على التلاوة.",
  applicationName: "معلم التجويد"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
