import type { Metadata, Viewport } from "next";
import "@fontsource/source-serif-4/500.css";
import "@fontsource/source-serif-4/600.css";
import "@fontsource/source-serif-4/700.css";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/500.css";
import "@fontsource/source-sans-3/600.css";
import "@fontsource/source-sans-3/700.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import PageViewTracker from "@/components/PageViewTracker";
import { siteConfig } from "@/lib/site-config";
import { JsonLd, websiteJsonLd, organizationJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: {
    default: "Ajay Sahu Physics | Build clarity. Master Physics.",
    template: "%s | Ajay Sahu Physics",
  },
  description:
    "Physics for Class 11, Class 12, JEE and NEET by Ajay Sahu. Chapter-wise notes, formula sheets, practice questions and previous year questions are being rebuilt.",
  metadataBase: new URL(siteConfig.url),
  // No openGraph.url here: a page that doesn't set its own openGraph inherits
  // this whole object, so a site-wide url made every page's og:url point at
  // the homepage. Without it, shares use the page's own URL and canonical.
  openGraph: {
    title: "Ajay Sahu Physics | Build clarity. Master Physics.",
    description:
      "Physics learning resources for Class 11, Class 12, JEE and NEET — being rebuilt with independently authored content and openly licensed sources.",
    siteName: "Ajay Sahu Physics",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ajay Sahu Physics — Build clarity. Master Physics.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajay Sahu Physics | Build clarity. Master Physics.",
    // Same wording as the owner-approved og:description.
    description:
      "Physics learning resources for Class 11, Class 12, JEE and NEET — being rebuilt with independently authored content and openly licensed sources.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1f45",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <JsonLd data={websiteJsonLd()} />
        <JsonLd data={organizationJsonLd()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-navy focus:font-semibold focus:shadow-lg focus:outline-2 focus:outline-gold"
        >
          Skip to main content
        </a>
        <Analytics />
        <PageViewTracker />
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
