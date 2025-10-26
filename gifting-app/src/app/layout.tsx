import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Gifted Studio — Bespoke Gifting Experiences",
  description:
    "Discover curated gifts, experiential escapes, and concierge services designed to make every moment unforgettable.",
  openGraph: {
    title: "Gifted Studio",
    description:
      "Curated gifting intelligence for humans, teams, and brands with taste.",
    url: "https://agentic-95365b69.vercel.app",
    siteName: "Gifted Studio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1511288599420-4c4b799c140d?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gifted Studio",
    description:
      "A modern gifting studio crafting sensory-rich experiences for every occasion.",
    images: [
      "https://images.unsplash.com/photo-1511288599420-4c4b799c140d?auto=format&fit=crop&w=1600&q=80",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}> 
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
