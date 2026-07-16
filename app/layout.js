import "./globals.css";

const siteUrl = "https://www.Cricfytv-app.example";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Cricfy tv – Download the Free IPTV App (APK)",
    template: "%s | Cricfy tv",
  },
  description:
    "Download Cricfy tv free for Android phones, Google TV, and Amazon Firestick. A buffer‑free IPTV app with EPG, multiple stream sources, and OTA updates.",
  keywords: [
    "Cricfy tv",
    "Cricfy tv APK",
    "Cricfy tv download",
    "IPTV app for Android",
    "IPTV app for Google TV",
    "IPTV app for Firestick",
    "download IPTV APK",
  ],
  applicationName: "Cricfy tv",
  authors: [{ name: "Cricfy tv" }],
  creator: "Cricfy tv",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Cricfy tv",
    title: "Cricfy tv – Download the Free IPTV App (APK)",
    description:
      "Free IPTV app for Android phones, Google TV, and Amazon Firestick. Buffer‑free streaming, EPG, and automatic updates.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Cricfy tv – Download the Free IPTV App (APK)",
    description:
      "Free IPTV app for Android phones, Google TV, and Amazon Firestick. Buffer‑free streaming, EPG, and automatic updates.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f97316", // orange theme
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Cricfy tv",
    operatingSystem: "Android, Google TV, Fire OS",
    applicationCategory: "MultimediaApplication",
    description:
      "Cricfy tv is a free IPTV streaming app for Android phones, Google TV, and Amazon Firestick. It offers buffer‑free playback, EPG, and secure OTA updates.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    downloadUrl:
      "https://www.dropbox.com/scl/fi/mu8awrwj9cg6zghfka5sy/app-release.apk?rlkey=kz6jsfxm5wxjwuiw31eypvwok&st=xxshbb8j&e=1&dl=1",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is Cricfy tv free to download?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Cricfy tv is completely free to download and install, with no purchase required to get started.",
        },
      },
      {
        "@type": "Question",
        name: "Is the Cricfy tv APK safe to install?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The APK on this page is served directly from our official download link and does not contain bundled adware.",
        },
      },
      {
        "@type": "Question",
        name: "Does Cricfy tv work on Amazon Firestick?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Cricfy tv installs on Amazon Firestick and Fire TV devices using the same APK file, either sideloaded or via a file manager app.",
        },
      },
      {
        "@type": "Question",
        name: "Why can't I find Cricfy tv on the Play Store?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Cricfy tv is currently distributed as a direct APK download so updates can reach every supported device at the same time.",
        },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        {/* Inject orange theme variables – overrides any existing styles safely */}
        <style>{`
          :root {
            --color-primary: #f97316;
            --color-primary-hover: #ea580c;
            --color-primary-light: #fff7ed;
            --color-text: #1a1a1a;
            --color-muted: #6b7280;
            --color-bg: #ffffff;
            --color-card-bg: #fafafa;
            --color-border: #e5e5e5;
          }
          a {
            color: var(--color-primary);
          }
          a:hover {
            color: var(--color-primary-hover);
          }
          .download-btn {
            background-color: var(--color-primary);
            color: white;
            border: none;
            transition: background-color 0.2s;
          }
          .download-btn:hover {
            background-color: var(--color-primary-hover);
          }
          .site-header,
          .site-footer {
            background-color: var(--color-primary-light);
            border-color: var(--color-primary);
          }
          .banner-red {
            background-color: var(--color-primary) !important;
          }
          .feature-card {
            border: 1px solid var(--color-border);
            transition: border-color 0.2s, box-shadow 0.2s;
          }
          .feature-card:hover {
            border-color: var(--color-primary);
            box-shadow: 0 4px 12px rgba(249, 115, 22, 0.15);
          }
          .faq-item summary .chev {
            color: var(--color-primary);
          }
          .header-cta {
            background-color: var(--color-primary);
            color: white;
            padding: 0.5rem 1.25rem;
            border-radius: 6px;
            transition: background-color 0.2s;
          }
          .header-cta:hover {
            background-color: var(--color-primary-hover);
            color: white;
          }
        `}</style>
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}