import Image from "next/image";
import { APP_NAME, LOGO, VERSION, SIZE, UPDATED, DOWNLOAD_URL } from "./site";

const line = { strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none", stroke: "currentColor" };

function Icon({ d, size }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d={d} {...line} />
    </svg>
  );
}

const DOWNLOAD_ICON = "M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2";
const TV = "M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm5 15h6M12 17v4";
const PHONE = "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 15h4";

const features = [
  ["A TV guide that’s built in", "See what’s on now and what’s coming next, without opening another app.", TV + "M4 10h16"],
  ["Find a channel fast", "Search by name, filter by language or category, or just type the channel number.", "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2-4.35-4.35"],
  ["Copes with weak internet", "When your Wi-Fi or mobile signal dips, the picture quality adjusts to keep things playing.", "M13 2 4 14h6l-1 8 9-12h-6l1-8Z"],
  ["Backup links", "If one stream drops in the middle of a show, the app moves to another source for you.", "M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5"],
  ["Stream health checks", "The app keeps an eye on which sources are working, so dead links bother you less.", "M12 22s8-4.5 8-11V5l-8-3-8 3v6c0 6.5 8 11 8 11z"],
  ["Comfortable on any screen", "It rotates with your phone and works properly with a TV remote.", PHONE],
  ["List or grid, your call", "Stick with a simple channel list or switch to big category cards on a TV.", "M4 3h6v18H4V3zm10 0h6v12h-6V3zm0 14h6v4h-6v-4z"],
  ["Make it yours", "Pick light or dark mode and a font you find easy to read. Your choices are saved.", "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 0v20"],
  ["Update alerts", "When a new version is out, the app tells you as soon as you open it.", "M12 3v12m0-12-5 5m5-5 5 5M5 21h14"],
  ["Extra connection security", "SSL pinning and root detection help protect the app from tampering and snooping.", "M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Zm-2.5 8.5L11 13l3.5-4"],
  ["Handles playback errors", "A stream hiccup is dealt with inside the app instead of throwing you back to the home screen.", "M12 2v4m0 12v4M2 12h4m12 0h4M6 6l3 3m6 6 3 3M6 18l3-3m6-6 3-3"],
];

const devices = [
  ["Firestick and Fire TV", "Fire OS models only", DOWNLOAD_ICON],
  ["Google TV and Android TV", "Easy to use with a remote", TV],
  ["Android phones and tablets", "Android 7.0 or newer", PHONE],
];

const steps = [
  ["Download the APK", "Tap any download button on this page. The file is called app-release.apk."],
  ["Allow the install", "Open Settings › Apps › Special access › Install unknown apps and switch it on for your browser or file manager. Menu names vary a little between devices."],
  ["Open the file", "Find app-release.apk in your Downloads folder or notifications and tap it."],
  ["Press Install", "Confirm the Android prompt. It usually takes only a few seconds."],
  ["Start watching", `Tap Open, or launch ${APP_NAME} from your app list.`],
];

const faqs = [
  [`Is ${APP_NAME} free?`, "Yes. The APK is free to download and install. There’s no sign-up, trial period or hidden fee to open it."],
  [`Does ${APP_NAME} work on Firestick?`, "It works on Firestick and Fire TV devices that run Fire OS. Install it with the Downloader app or a file manager. Newer Vega OS models, such as the Fire TV Stick 4K Select, can’t install APK files."],
  ["Is this APK safe to download?", "Every download button here links straight to our own release file, app-release.apk, with no adware, toolbars or installer wrappers."],
  ["Why isn’t it on the Google Play Store?", "We share the APK directly so fixes and new versions reach phones, TV boxes and Fire OS devices at the same time."],
  ["What should I do if I see “Install blocked”?", "Android blocks apps from outside the store until you allow them. Turn on Install unknown apps for your browser or file manager, then open the APK again."],
  ["Does the app have a TV guide (EPG)?", "Yes. The built-in guide shows what’s airing now and what’s scheduled next."],
  ["How do I update the app?", "It checks for a newer version when you open it and prompts you if there is one."],
];

const nav = [["features", "Features"], ["devices", "Devices"], ["install", "How to install"], ["faq", "FAQ"]];

function Head({ eyebrow, title, children }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {children && <p className="section-lede">{children}</p>}
    </div>
  );
}

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <header className="site-header">
        <div className="wrap">
          <a href="#top" className="brand-lockup">
            <Image src={LOGO} alt={`${APP_NAME} logo`} width={38} height={38} className="logo-img" priority />
            <span className="brand-name">{APP_NAME}</span>
          </a>
          <nav className="header-nav" aria-label="Primary">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <a className="header-cta" href={DOWNLOAD_URL}>Download APK</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-split">
            <div className="hero-copy">
              <p className="eyebrow">Free download, no account needed</p>
              <h1 className="hero-title">{APP_NAME} APK for Android, Google TV &amp; Firestick</h1>
              <p className="hero-tagline">
                Watch live TV on your phone or on the big screen with one small app.
                Download it, install it and start browsing channels.
              </p>
              <div className="hero-actions">
                <a id="download" className="download-btn" href={DOWNLOAD_URL}>
                  <Icon d={DOWNLOAD_ICON} />
                  Download {APP_NAME} APK
                </a>
                <p className="hero-meta">
                  <span>v{VERSION}</span><span className="dot" />
                  <span>{SIZE}</span><span className="dot" />
                  <span>Updated {UPDATED}</span>
                </p>
              </div>
            </div>

            <aside className="hero-spec-card" aria-label="APK details">
              <div className="hero-spec-head">
                <Image src={LOGO} alt={`${APP_NAME} app icon`} width={60} height={60} className="logo-img" priority />
                <div>
                  <p className="hero-spec-name">{APP_NAME}</p>
                  <p className="hero-spec-sub">IPTV player for Android</p>
                </div>
              </div>
              <ul className="spec-list">
                {[["Version", `${VERSION} (${UPDATED})`], ["File size", SIZE], ["Requires", "Android 7.0+"], ["Price", "Free"], ["Category", "Live TV and IPTV"]].map(([k, v]) => (
                  <li key={k}><span>{k}</span><strong>{v}</strong></li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <div className="banner-red">
          <p className="brand-name">Get the APK directly, no Play Store needed</p>
          <p className="banner-sub">TV guide, backup links and picture quality that adjusts to your connection</p>
        </div>

        <section className="section" id="about">
          <div className="wrap">
            <div className="about-grid">
              <div className="about-copy">
                <p className="eyebrow">About the app</p>
                <h2 className="section-title">What is {APP_NAME}?</h2>
                <p>
                  {APP_NAME} is a free IPTV app for Android. We made it for people who want to put on
                  live TV without digging through messy menus. The same small file works on your phone,
                  tablet and TV.
                </p>
                <p>
                  It remembers how you like things set up, adjusts to slower connections and tries a
                  backup link when a stream stops working. There’s no account to create.
                </p>
              </div>
              <div className="about-highlight">
                <p className="eyebrow">Direct release</p>
                <h3>Why we share the APK ourselves</h3>
                <ul className="about-bullets">
                  <li>Every device gets the same version at the same time</li>
                  <li>No bundled installers or adware</li>
                  <li>The app checks for updates when you open it</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--tint" id="features">
          <div className="wrap">
            <Head eyebrow="Features" title="What you get with the app">
              Everything listed here comes in the same {SIZE} download. Nothing extra to unlock.
            </Head>
            <div className="features-grid">
              {features.map(([title, text, d]) => (
                <div className="feature-card" key={title}>
                  <div className="feature-icon"><Icon d={d} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="devices">
          <div className="wrap">
            <div className="compat-grid" style={{ marginTop: 0 }}>
              {devices.map(([label, sub, d]) => (
                <div className="compat-chip" key={label}>
                  <span className="icon"><Icon d={d} /></span>
                  <span>
                    <p className="label">{label}</p>
                    <p className="sub">{sub}</p>
                  </span>
                </div>
              ))}
            </div>
            <div className="devices-caption">
              <div>
                <p className="eyebrow">Supported devices</p>
                <h2 className="section-title">One APK for your phone and your TV</h2>
              </div>
              <p className="section-lede" style={{ marginTop: 0 }}>
                You don’t need separate phone and TV versions. The layout adapts whether you’re on the
                sofa with a remote or watching on your phone during a commute.
              </p>
            </div>
          </div>
        </section>

        <section className="section section--tint" id="install">
          <div className="wrap">
            <Head eyebrow="Installation guide" title={`How to install ${APP_NAME} APK`}>
              It takes a couple of minutes. Android asks you to allow the install the first time.
            </Head>
            <ol className="steps-grid">
              {steps.map(([title, text], i) => (
                <li className="step-card" key={title}>
                  <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
              <li className="step-card step-card--tip">
                <span className="step-num">TIP</span>
                <h3>On a Firestick?</h3>
                <p>Use the Downloader app to fetch the APK. This works on Fire OS models, not Vega OS ones.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="wrap faq-split">
            <Head eyebrow="FAQ" title="Questions people ask before installing" />
            <div className="faq-list">
              {faqs.map(([q, a]) => (
                <details className="faq-item" key={q}>
                  <summary>
                    {q}
                    <span className="chev"><Icon d="M12 5v14M5 12h14" size={12} /></span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="cta-bar">
              <div className="cta-bar-copy">
                <p className="eyebrow">Ready when you are</p>
                <h2 className="section-title">Download the latest {APP_NAME} APK</h2>
                <p className="section-lede">Version {VERSION}, {SIZE}, free for Android 7.0+, Google TV and Fire OS devices.</p>
              </div>
              <a className="download-btn" href={DOWNLOAD_URL}>
                <Icon d={DOWNLOAD_ICON} />
                Download free APK
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <Image src={LOGO} alt="" width={26} height={26} className="logo-img" />
            {APP_NAME}
          </div>
          <ul className="footer-links">
            {nav.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
          </ul>
        </div>
        <div className="wrap" style={{ marginTop: "22px" }}>
          <p className="footer-fine">
            © {new Date().getFullYear()} {APP_NAME}. An independent app, not affiliated with Google or Amazon.
            Their product names are used only to show which devices are compatible.
          </p>
        </div>
      </footer>
    </>
  );
}