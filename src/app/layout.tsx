import type { Metadata } from "next";
import { Montserrat, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { SmoothScrolling } from "@/components/SmoothScrolling";
import { CustomCursor } from "@/components/CustomCursor";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Loader } from "@/components/Loader";
import { DeferredRobot } from "@/components/DeferredRobot";
import { CommandPalette } from "@/components/CommandPalette";
import { siteUrl } from "@/lib/site";

const wordmarkHindi = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: "600", variable: "--font-wordmark-hindi", display: "swap" });

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: "Shivam Kumar | Product, Growth & Analytics",
  description: "Shivam Kumar’s portfolio: hands-on experience in entrepreneurship, digital marketing and operations, with a focus on product, growth and analytics.",
  openGraph: {
    title: "Shivam Kumar | Product, Growth & Analytics",
    description: "Explore my work in entrepreneurship, digital marketing and operations.",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shivam Kumar",
  url: siteUrl,
  email: "mailto:shivamkr026@gmail.com",
  sameAs: ["https://linkedin.com/in/shivamkr026"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "India",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "T. John Group of Institutions",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("intro-seen"))document.documentElement.dataset.introSeen="true"}catch(e){}` }}
        />
        <link
          href="https://cdn.jsdelivr.net/npm/@fontsource-variable/google-sans-flex/index.css"
          rel="stylesheet"
        />
      </head>
      <body className={`${montserrat.variable} ${wordmarkHindi.variable} antialiased font-sans text-foreground bg-background selection:bg-foreground selection:text-background`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Loader />
          <a href="#main-content" className="skip-link">Skip to content</a>
          <CustomCursor />
          <DeferredRobot />
          <SmoothScrolling>
            <CommandPalette />
            {children}
          </SmoothScrolling>
        </ThemeProvider>
      </body>
    </html>
  );
}
