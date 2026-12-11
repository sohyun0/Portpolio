import { Outfit } from "next/font/google";

import "../shared/styles/globals.css";

import type { ReactNode } from "react";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ko" className={outfit.variable}>
      <body>{children}</body>
    </html>
  );
}
