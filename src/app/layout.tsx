import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { description, site } from "@/content/site";
import { clinicSchema, inCity } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { Footer } from "@/components/layout/Footer";
import { QuickContact } from "@/components/layout/QuickContact";
import { MotionProvider } from "@/components/MotionProvider";
import { JsonLd } from "@/components/ui/JsonLd";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap", weight: ["500", "600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.doctor.name}: Pulmonologist & Lung Specialist${inCity} | ${site.clinic}`,
    template: `%s | ${site.clinic}`,
  },
  description,
  applicationName: site.clinic,
  alternates: { canonical: "/" },
  openGraph: { siteName: site.clinic, type: "website", locale: "en_IN", url: "/" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#102a43", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="sr-only z-[100] rounded-full bg-navy px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <JsonLd data={clinicSchema()} />
        <MotionProvider>
          <TopBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <QuickContact />
        </MotionProvider>
      </body>
    </html>
  );
}
