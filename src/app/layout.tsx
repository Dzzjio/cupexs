import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Geologica } from "next/font/google";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Header } from "@/components/Header";
import { SITE_URL } from "@/data/site";
import "./globals.css";

const geologica = Geologica({ subsets: ["latin"], variable: "--font-geologica", display: "swap" });

const description =
  "An international science tournament where student teams tackle real-world challenges through experiments. Tbilisi, Georgia, July 2027.";

// Link previews need an image URL on the host that really serves this site.
// Vercel sets this to the custom domain once it is connected, and to *.vercel.app until then.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const metadataBase = new URL(productionHost ? `https://${productionHost}` : SITE_URL);

export const metadata: Metadata = {
  metadataBase,
  title: { default: "CupExS 2027, Cup of Experimental Science", template: "%s | CupExS" },
  description,
  openGraph: { siteName: "CupExS", type: "website", locale: "en" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geologica.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <noscript><style>{".count-live{display:none!important}.count-space{visibility:visible!important}"}</style></noscript>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollToTop />
        <Analytics />
      </body>
    </html>
  );
}
