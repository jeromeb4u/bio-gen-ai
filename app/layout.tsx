import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BioGenAI — Your First Impression. Generated.",
  description:
    "AI-powered bio generator for TikTok, YouTube, Instagram & Twitter. Optimized for algorithms, emoji placement, and your specific niche.",
  keywords: ["AI bio generator", "social media bio", "TikTok bio", "YouTube bio", "Instagram bio", "Twitter bio"],
  openGraph: {
    title: "BioGenAI — Your First Impression. Generated.",
    description: "Generate platform-perfect bios in seconds. Optimized for algorithm keywords, emoji placement, and your niche.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}