import "./globals.css";

import UserNav from "@/components/layout/UserNav";
import SiteFooter from "@/components/layout/SiteFooter";
import { Bodoni_Moda } from "next/font/google";

const SITE_URL = "https://www.credoetalent.com";
const SITE_NAME = "Credoe Talent Solutions";

const DEFAULT_TITLE =
  "Executive Search & Leadership Recruitment | Credoe Talent Solutions";

const DEFAULT_DESCRIPTION =
  "Credoe Talent Solutions partners with organizations to identify exceptional executives and leadership talent through strategic executive search, leadership recruitment, talent assessment, and recruitment solutions.";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bodoni",
  display: "swap",
});

// Global Structured Data: Organization + Website
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description: DEFAULT_DESCRIPTION,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logos/Golden%20C%20with%20Swoosh%20Logo.png`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en-US",
    },
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: DEFAULT_TITLE,
    template: "%s | Credoe Talent Solutions",
  },

  description: DEFAULT_DESCRIPTION,

  applicationName: SITE_NAME,
  creator: SITE_NAME,
  publisher: SITE_NAME,

  authors: [
    {
      name: SITE_NAME,
      url: SITE_URL,
    },
  ],

  category: "Business and Professional Services",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: [
      {
        url: "/logos/Golden%20C%20with%20Swoosh%20Logo.png",
      },
    ],
    shortcut: [
      {
        url: "/logos/Golden%20C%20with%20Swoosh%20Logo.png",
      },
    ],
    apple: [
      {
        url: "/logos/Golden%20C%20with%20Swoosh%20Logo.png",
      },
    ],
  },

  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },

  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
  },

  referrer: "strict-origin-when-cross-origin",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${bodoni.variable} flex min-h-full flex-col`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        <UserNav />

        {children}

        <SiteFooter />
      </body>
    </html>
  );
}
