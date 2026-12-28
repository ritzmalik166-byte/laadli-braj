import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Motion from "@/components/Motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";
import "./story.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.live),
  title: { default: "Laadli Group | A home in the groves of Braj", template: "%s | Laadli Group" },
  description: site.description,
  openGraph: { title: "Laadli Group | A home in the groves of Braj", description: site.description, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f7f4ec" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
