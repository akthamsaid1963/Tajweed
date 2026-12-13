import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quran AI Academy | Learn, Recite, Improve",
  description: "A bilingual Quran learning experience for children and adults, with guided recitation practice and Tajweed learning."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}