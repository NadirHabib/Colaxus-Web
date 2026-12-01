import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://colaxus.com"),
  title: {
    default: "Colaxus | Remote Staffing Agency for US & Canadian Businesses",
    template: "%s | Colaxus",
  },
  description:
    "Colaxus connects US and Canadian businesses with top-tier remote talent. From virtual assistants to full-team outsourcing — scale fast, cut costs, stay competitive.",
  keywords: [
    "remote staffing agency",
    "remote staff USA",
    "virtual assistants USA",
    "outsourcing agency Canada",
    "hire remote workers",
    "full team outsourcing",
    "remote talent agency",
    "colaxus",
  ],
  authors: [{ name: "Colaxus", url: "https://colaxus.com" }],
  creator: "Colaxus",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://colaxus.com",
    siteName: "Colaxus",
    title: "Colaxus | Remote Staffing Agency for US & Canadian Businesses",
    description:
      "Scale your team with world-class remote talent. Colaxus handles sourcing, vetting, and onboarding — so you can focus on growth.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Colaxus Remote Staffing Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Colaxus | Remote Staffing Agency",
    description:
      "Top-tier remote talent for US & Canadian businesses. Scale fast with Colaxus.",
    images: ["/og-image.png"],
    creator: "@colaxus",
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

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('colaxus-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="canonical" href="https://colaxus.com" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Colaxus",
              url: "https://colaxus.com",
              logo: "https://colaxus.com/logo.png",
              description:
                "Colaxus is a remote staffing agency connecting US and Canadian businesses with top global talent.",
              address: {
                "@type": "PostalAddress",
                addressCountry: "US",
              },
              sameAs: [
                "https://linkedin.com/company/colaxus",
                "https://twitter.com/colaxus",
                "https://instagram.com/colaxus",
                "https://facebook.com/colaxus",
                "https://youtube.com/@colaxus",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                url: "https://colaxus.com/contact",
              },
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
