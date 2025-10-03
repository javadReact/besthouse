import {peyda} from "@/app/ui/fonts";
import "@/app/ui/globals.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "بهترین خانه - صفحه اصلی",
  description: "در این جا به دنبال بهترین مسکن برای خودتان باشید....",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={peyda.className}>
        {children}
      </body>
    </html>
  );
}
