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
  metadataBase: new URL("https://achinta.in"),
  title: {
    default: "Achinta Siddhanta | Full Stack Developer",
    template: "%s | Achinta Siddhanta",
  },
  description: "Portfolio of Achinta Siddhanta, a Full Stack Developer specializing in the MERN stack, Next.js",
  keywords: [
    "Achinta Siddhanta",
    "Achinta",
    "Siddhanta",
    "Academy of Technology EE",
    "AOT EE",
    "SCEE",
    "sidd-a03",
    "sidd.a03",
    "sidd_a03",
    "sidda03",
    "Full Stack Developer",
    "Creative Developer",
    "Next.js Developer",
    "MERN Stack",
    "Portfolio"
  ],
  authors: [{ name: "Achinta Siddhanta", url: "https://achinta.in" }],
  creator: "Achinta Siddhanta",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://achinta.in",
    title: "Achinta Siddhanta | Full Stack Developer",
    description: "Portfolio of Achinta Siddhanta, a Full Stack Developer specializing in modern web technologies and IoT.",
    siteName: "Achinta Siddhanta",
  },
  twitter: {
    card: "summary_large_image",
    title: "Achinta Siddhanta | Full Stack Developer",
    description: "Portfolio of Achinta Siddhanta, a Full Stack Developer.",
  },
  icons: {
    icon: [
      { url: '/assets/images/logo.png' },
    ],
    apple: [
      { url: '/assets/images/logo.png' },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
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
