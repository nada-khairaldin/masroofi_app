import type { Metadata, Viewport } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "./providers";
import { siteConfig } from "@/config/site";
import { PwaRegister } from "@/components/shared/PwaRegister";
import { OfflineIndicator } from "@/components/shared/OfflineIndicator";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#16856B" },
    { media: "(prefers-color-scheme: dark)", color: "#0B131E" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.nameEn} — Personal Expense & Monthly Budget Manager`,
    template: `%s | ${siteConfig.nameEn}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.nameEn,
  authors: [{ name: siteConfig.nameEn }],
  keywords: ["Masrofi", "Expense Manager", "Personal Budget", "Expense Tracker", "PWA", "مصروفي", "إدارة المصروفات"],
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Masrofi",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${cairo.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen bg-background font-sans antialiased text-foreground">
        <Providers>
          <OfflineIndicator />
          <PwaRegister />
          {children}
        </Providers>
      </body>
    </html>
  );
}
