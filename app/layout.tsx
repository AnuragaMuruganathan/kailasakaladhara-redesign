import type { Metadata, Viewport } from "next";
import { Akaya_Kanadaka, Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollFx from "@/components/ScrollFx";
import "./globals.css";

// Closest open-licence match to the Indic-style lettering in the logo (also carries Kannada, like the logo).
const display = Akaya_Kanadaka({ weight: "400", subsets: ["latin"], variable: "--f-display", display: "swap" });
// The original site's text face, kept for longer reading lines.
const text = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-text", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kailasakaladhara.com"),
  title: {
    default: "Kailasa Kaladhara | Classical Dance & Music Academy Bangalore",
    template: "%s | Kailasa Kaladhara",
  },
  description:
    "Bharatanatyam, Kathak, Kuchipudi, Carnatic music, martial arts and yoga classes in Bangalore, led by Guru Dr. K. Jayalakshmi Jithendra Bhagavat.",
  openGraph: { type: "website", siteName: "Kailasa Kaladhara", images: ["/img/stage-2269-1599.webp"] },
};

export const viewport: Viewport = { themeColor: "#120404", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollFx />
      </body>
    </html>
  );
}
