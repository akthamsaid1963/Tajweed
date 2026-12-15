import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "أكاديمية إتقان | تعليم القرآن والتجويد",
  description: "منصة تعليمية لتعلّم مخارج الحروف وأحكام التجويد والتطبيق العملي والتدريب على التلاوة.",
  applicationName: "أكاديمية إتقان"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
