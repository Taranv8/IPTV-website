import "./globals.css";

const siteUrl = "https://cricfytv.shop";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Cricfy TV APK Download – Free IPTV App for Android & Firestick",
    template: "%s | Cricfy TV",
  },
  description:
    "Download Cricfy TV APK free for Android, Google TV, and Firestick. Smooth live IPTV with a built-in TV guide, backup streams, and easy updates.",
  keywords: [
    "Cricfy TV",
    "Cricfy TV APK",
    "Cricfy TV download",
    "Cricfy TV for Firestick",
    "Cricfy TV for Google TV",
    "free IPTV app Android",
    "IPTV APK download",
    "live TV app for Android",
    "Android TV IPTV app",
  ],
  applicationName: "Cricfy TV",
  authors: [{ name: "Cricfy TV" }],
  creator: "Cricfy TV",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Cricfy TV",
    title: "Cricfy TV APK Download – Free IPTV App for Android & Firestick",
    description:
      "Get the latest Cricfy TV APK free for Android phones, Google TV, and Amazon Firestick. Built-in TV guide, backup stream links, and simple in-app updates.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Cricfy TV APK Download – Free IPTV App for Android & Firestick",
    description:
      "Get the latest Cricfy TV APK free for Android phones, Google TV, and Amazon Firestick. Built-in TV guide, backup stream links, and simple in-app updates.",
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
    name: "Cricfy TV",
    operatingSystem: "Android, Google TV, Fire OS",
    applicationCategory: "MultimediaApplication",
    softwareVersion: "3.4.2",
    fileSize: "18MB",
    description:
      "Cricfy TV is a free IPTV app for Android phones, tablets, Google TV, and Amazon Firestick with adaptive streaming, backup stream links, a built-in TV guide (EPG), and in-app updates.",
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
        name: "Is Cricfy TV really free to download?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Downloading and installing the APK costs nothing, with no paid trial or surprise fee to get started.",
        },
      },
      {
        "@type": "Question",
        name: "Is the Cricfy TV APK safe to install on my device?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The download button on this page links straight to our release APK with no extra installer wrappers, toolbars, or bundled adware.",
        },
      },
      {
        "@type": "Question",
        name: "Can I use Cricfy TV on Amazon Firestick or Fire TV?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. You can sideload the exact same APK onto a Firestick or Fire TV using a file manager or Downloader app, then open it like any regular app.",
        },
      },
      {
        "@type": "Question",
        name: "Why isn’t Cricfy TV on the Google Play Store?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We share the app directly as an APK so new builds and fixes go out to Android phones, Google TV, and Firestick users at the same time.",
        },
      },
      {
        "@type": "Question",
        name: "How do I update Cricfy TV when a new version comes out?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The app checks for updates automatically whenever you open it. If a newer build is ready, you will see a prompt to update right inside the app.",
        },
      },
      {
        "@type": "Question",
        name: "Does Cricfy TV have a built-in TV guide (EPG)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. There is a built-in program guide so you can scroll through channels, see what is currently playing, and check upcoming programs.",
        },
      },
      {
        "@type": "Question",
        name: "My phone says “Install blocked.” How do I fix that?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "That just means installs from your browser are switched off right now. Go to Settings › Apps › Special access › Install unknown apps, allow your browser or file manager, and tap the APK again.",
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
