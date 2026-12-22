import "./globals.css";
import { APP_NAME, SITE_URL, VERSION, SIZE, DOWNLOAD_URL } from "./site";

const title = `${APP_NAME} APK Download: Free IPTV App for Android & Firestick`;
const description = `Download ${APP_NAME} APK free for Android phones, Google TV and Fire OS Firestick. Live TV with a program guide, backup links and in-app updates.`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${APP_NAME}` },
  description,
  applicationName: APP_NAME,
  authors: [{ name: APP_NAME }],
  creator: APP_NAME,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: SITE_URL, siteName: APP_NAME, title, description, locale: "en_US" },
  twitter: { card: "summary", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#f97316" };

const theme = `
:root{--color-primary:#f97316;--color-primary-hover:#ea580c;--color-primary-light:#fff7ed;--color-text:#1a1a1a;--color-muted:#6b7280;--color-bg:#fff;--color-card-bg:#fafafa;--color-border:#e5e5e5}
a{color:var(--color-primary)}
a:hover{color:var(--color-primary-hover)}
.download-btn{background-color:var(--color-primary);color:#fff;border:none;transition:background-color .2s}
.download-btn:hover{background-color:var(--color-primary-hover)}
.site-header,.site-footer{background-color:var(--color-primary-light);border-color:var(--color-primary)}
.banner-red{background-color:var(--color-primary)!important}
.feature-card{border:1px solid var(--color-border);transition:border-color .2s,box-shadow .2s}
.feature-card:hover{border-color:var(--color-primary);box-shadow:0 4px 12px rgba(249,115,22,.15)}
.faq-item summary .chev{color:var(--color-primary)}
.header-cta{background-color:var(--color-primary);color:#fff;padding:.5rem 1.25rem;border-radius:6px;transition:background-color .2s}
.header-cta:hover{background-color:var(--color-primary-hover);color:#fff}
`;

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: APP_NAME,
    operatingSystem: "Android 7.0+, Google TV, Fire OS",
    applicationCategory: "MultimediaApplication",
    softwareVersion: VERSION,
    fileSize: SIZE,
    description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    downloadUrl: DOWNLOAD_URL,
  };

  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: theme }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}