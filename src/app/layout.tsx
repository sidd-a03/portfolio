import type { Metadata } from "next";
import { Outfit, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Preloader from "@/components/kokonutui/Preloader";
import FooterSection from "@/components/layout/FooterSection";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "@/components/ScrollToTop";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Achinta Siddhanta",
  description: "Achinta Siddhanta - Creative Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${outfit.variable} ${instrumentSerif.variable} min-h-screen flex flex-col antialiased`}
      >
        <ScrollToTop />
        <Preloader />
        <Header />
        <main className="flex-1">{children}</main>
        <FooterSection />
        <Analytics />
        <Toaster />
      </body>
    </html>
  );
}
