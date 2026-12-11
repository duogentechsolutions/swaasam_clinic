import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import { site, description } from "@/content/site";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const title = `${site.doctor.name} | ${site.doctor.title} | ${site.clinic}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title,
    description,
    siteName: site.clinic,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#f3efe8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <noscript>
          <style>{`.loader{display:none!important}[data-reveal],[data-reveal] *,.hero *{opacity:1!important;transform:none!important;clip-path:none!important}.draw .ln{stroke-dashoffset:0!important}.scrub .sw{opacity:1!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
