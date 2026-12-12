import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Afri Funded | Funding Africa's Trading Talent",
  description:
    "A Pan-African proprietary trading platform designed for ambitious traders in Nigeria, Ghana and South Africa.",
  applicationName: "Afri Funded",
  keywords: [
    "Afri Funded",
    "prop trading",
    "Nigeria",
    "Ghana",
    "South Africa",
    "trading evaluation",
    "MetaTrader 5"
  ],
  openGraph: {
    title: "Afri Funded — Africa's Talent. Global Ambition.",
    description:
      "Structured trading programmes with an African identity and a technology-led experience.",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030405"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
