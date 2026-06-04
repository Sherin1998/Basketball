import type { Metadata } from "next";
import { Bebas_Neue, Inter, Inter_Tight } from "next/font/google";
import { brand } from "@/lib/design-system";
import { Footer } from "@/components/Footer";
import { HashScrollOnLoad } from "@/components/HashScrollOnLoad";
import { SupportWidget } from "@/components/support/SupportWidget";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${brand.name} | Engineered for Champions`,
  description: brand.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${inter.variable} ${interTight.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <HashScrollOnLoad />
        {children}
        <Footer />
        <SupportWidget />
      </body>
    </html>
  );
}
