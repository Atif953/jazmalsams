import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE_META } from "@/config/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.url),
  title: {
    default: "JAZMALSAMS (JZS) — Enterprise Software, Cloud & 24/7 AMC Engineering",
    template: "%s | JAZMALSAMS (JZS)",
  },
  description:
    "Architectural software engineering, scalable cloud infrastructure, enterprise AI automation, and 24/7 AMC managed support by JAZMALSAMS (JZS), an operating division of Gradorra Private Limited.",
  openGraph: {
    type: "website",
    siteName: "JAZMALSAMS (JZS)",
    title: "JAZMALSAMS (JZS) — Enterprise Software, Cloud & 24/7 AMC Engineering",
    description:
      "Architectural software engineering, scalable cloud infrastructure, enterprise AI automation, and 24/7 AMC managed support.",
    url: SITE_META.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#FAFAFA] font-sans text-[#09090B] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#09090B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
