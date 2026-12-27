import type { Metadata } from "next";
import Header from "@/app/_components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fieldnotes | Student Journal",
  description: "開発とデザインの学びを記録する学生ブログ",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ja"><body><Header />{children}
    <footer className="site-footer"><div className="container footer-inner"><strong>Fieldnotes</strong><span>STUDENT JOURNAL · 学びの記録</span></div></footer>
  </body></html>;
}

