import Image from "next/image";

const DOWNLOAD_URL =
  "https://www.dropbox.com/scl/fi/mu8awrwj9cg6zghfka5sy/app-release.apk?rlkey=kz6jsfxm5wxjwuiw31eypvwok&st=xxshbb8j&e=1&dl=1";

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="12" height="12">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

// SVG icons for features (added a few new ones to match IPTV terms)
const featureIcons = {
  bufferless: (
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
  ),
  switch: (
    <path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
  ),
  health: (
    <path d="M12 22s8-4.5 8-11V5l-8-3-8 3v6c0 6.5 8 11 8 11z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
  ),
  epg: (
    <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm5 15h6M12 17v4M4 10h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
  ),
  layout: (
    <path d="M4 3h6v18H4V3zm10 0h6v12h-6V3zm0 14h6v4h-6v-4z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
  ),
  search: (
    <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2-4.35-4.35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
  ),
  security: (
    <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Zm-2.5 8.5L11 13l3.5-4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
  ),
  update: (
    <path d="M4 4v5h5M4 4l2.5-2.5M20 20v-5h-5M20 20l-2.5 2.5M12 2v4m0 12v4M2 12h4m12 0h4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
  ),
  device: (
    <path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 15h4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
  ),
  personalise: (
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 4a2 2 0 1 1-2 2 2 2 0 0 1 2-2zm0 16a8 8 0 0 1-5.66-2.34L12 14l5.66 5.66A8 8 0 0 1 12 22z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
  ),
  crash: (
    <path d="M12 2v4m0 12v4M2 12h4m12 0h4M6.34 6.34l2.83 2.83m5.66 0 2.83-2.83M6.34 17.66l2.83-2.83m5.66 0 2.83 2.83" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
  ),
};

const features = [
  {
    icon: "bufferless",
    title: "Buffer‑Free Streaming",
    text: "Adaptive bitrate ensures smooth playback. No more spinning wheels — Cricfy TV adjusts quality in real time to match your connection.",
  },
  {
    icon: "switch",
    title: "Smart Stream Failover",
    text: "Every channel has backup sources. If one stream drops, the built‑in resolver instantly switches to the next without interrupting your show.",
  },
  {
    icon: "health",
    title: "Live Stream Health Checks",
    text: "Background monitoring constantly probes each source so you always get the best possible quality, automatically.",
  },
  {
    icon: "epg",
    title: "Full EPG (TV Guide)",
    text: "See what’s on now and later with a traditional program guide. Browse channels, see schedules, and plan your viewing.",
  },
  {
    icon: "layout",
    title: "Two Layouts, One App",
    text: "Switch between a clean, linear channel list or a rich grid with cards and categories — whichever feels right for your screen.",
  },
  {
    icon: "search",
    title: "Quick Channel Discovery",
    text: "Filter by category, pick your language, use the keypad to jump to a channel number, or search by name — find what you want in seconds.",
  },
  {
    icon: "security",
    title: "Enterprise‑Grade Security",
    text: "Root detection and SSL certificate pinning protect every connection from tampering and man‑in‑the‑middle attacks.",
  },
  {
    icon: "update",
    title: "Silent OTA Updates",
    text: "Cricfy TV updates itself outside app stores. New features and security patches land on your device automatically.",
  },
  {
    icon: "device",
    title: "Perfect on Phone & TV",
    text: "Auto‑rotate and 10‑foot UI optimisations mean the app feels native whether you’re holding a phone or using a remote.",
  },
  {
    icon: "personalise",
    title: "Your App, Your Way",
    text: "Light and dark themes, custom fonts, and persistent preferences. Set it up once and it sticks.",
  },
  {
    icon: "crash",
    title: "Rock‑Solid Reliability",
    text: "Crash handlers and video error boundaries keep playback going even when things go sideways. The app recovers, you keep watching.",
  },
];

const steps = [
  {
    title: "Tap the download button",
    text: "Tap “Download for Android” above to save the app-release.apk file to your device.",
  },
  {
    title: "Allow installs from this source",
    text: "Open Settings › Apps › Special access › Install unknown apps, then turn on the toggle for your browser or file manager.",
  },
  {
    title: "Open the downloaded file",
    text: "Head to your Downloads folder or notification tray and tap app-release.apk.",
  },
  {
    title: "Confirm the install",
    text: "Tap “Install” on the prompt, then wait a few seconds.",
  },
  {
    title: "Open Cricfy tv",
    text: "Tap “Open” from the install screen, or find the Cricfy tv icon in your app drawer.",
  },
  
];

const compatDevices = [
  {
    label: "Android Phones & Tablets",
    sub: "Android 7.0 and up",
    icon: (
      <path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 15h4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
    ),
  },
  {
    label: "Google TV & Android TV",
    sub: "Remote‑friendly interface",
    icon: (
      <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm5 15h6M12 17v4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
    ),
  },
  {
    label: "Amazon Firestick & Fire TV",
    sub: "Sideload‑ready APK",
    icon: (
      <path d="M12 3v11m0 0-3-3m3 3 3-3M6 21h12M8 21c0-3 1.5-5 4-5s4 2 4 5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
    ),
  },
];

const faqs = [
  {
    q: "Is Cricfy tv free to download?",
    a: "Yes. The APK is completely free — no trial period, no hidden payments. Just download and install.",
  },
  {
    q: "Is the Cricfy tv APK safe to install?",
    a: "Absolutely. The file comes directly from our official release channel, with no bundled toolbars, adware, or extra installers.",
  },
  {
    q: "Does Cricfy tv work on Amazon Firestick?",
    a: "Yes. Sideload the same APK onto any Firestick or Fire TV using a file manager, then launch it like any other app.",
  },
  {
    q: "Why isn’t Cricfy tv on the Play Store?",
    a: "We distribute via direct APK so updates can roll out instantly to every device — phones, Google TVs, and Firesticks — all at once.",
  },
  {
    q: "How do updates work?",
    a: "Cricfy tv checks for new builds on launch. When an update is available, you’ll be prompted to install it — no manual downloads needed.",
  },
  {
    q: "Does the app include an EPG?",
    a: "Yes, a full electronic program guide is built in. You can browse channels, see what’s currently playing, and check upcoming shows.",
  },
  {
    q: "What if “Install blocked” appears on my phone?",
    a: "That means unknown‑source installs are off. Go to Settings › Apps › Special access › Install unknown apps, enable it for your browser, then try again.",
  },
];

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="site-header">
        <div className="wrap">
          <a href="#top" className="brand-lockup">
            <Image src="/Cricfy.webp" alt="Cricfy tv logo" width={38} height={38} className="logo-img" priority />
            <span className="brand-name">Cricfy tv</span>
          </a>
          <nav className="header-nav" aria-label="Primary">
            <a href="#features">Features</a>
            <a href="#install">Install</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="header-cta" href={DOWNLOAD_URL}>
            Download
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="wrap hero-inner">
            <p className="eyebrow">Android • Google TV • Firestick</p>

            <div className="hero-brand">
              <Image src="/Cricfy.webp" alt="Cricfy tv app icon" width={84} height={84} className="logo-img" priority />
              <h1 className="brand-name">Cricfy tv</h1>
            </div>

            <p className="hero-tagline">Buffer‑free IPTV streaming, built for every screen you own.</p>

            <div className="hero-actions">
              <a id="download" className="download-btn" href={DOWNLOAD_URL}>
                <DownloadIcon />
                Download for Android
              </a>
              <p className="hero-meta">
                <span>v3.4.2</span>
                <span className="dot" />
                <span>18 MB</span>
                <span className="dot" />
                <span>Updated Jul 2026</span>
              </p>
            </div>

            <div className="hero-art">
            
            </div>
          </div>
        </section>

        {/* Banner */}
        <div className="banner-red">
          <p className="brand-name">Cricfy tv</p>
          <p className="banner-sub">Free to download • One APK • All your screens</p>
        </div>

        {/* About */}
        <section className="section" id="about">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">About the app</p>
              <h2 className="section-title">What makes Cricfy tv different?</h2>
            </div>

            <div className="about-grid">
              <div className="about-copy">
                <p>
                  Cricfy tv is a feature‑packed IPTV application that puts buffer‑free streaming and a full TV
                  guide on every device you own. From Android phones to Google TV boxes and Amazon Firesticks,
                  the same small APK delivers a native experience with adaptive playback, automatic stream
                  failover, and over‑the‑air updates.
                </p>
                <p>
                  Security isn’t an afterthought: root detection and SSL certificate pinning lock down every
                  connection. And with dual layouts — a simple channel list or a rich grid — you decide how
                  to browse. No bloat, no app‑store waiting, just fast, reliable IPTV.
                </p>
              </div>

              <div className="about-frame">
                <p className="eyebrow">Quick facts</p>
                <ul style={{ listStyle: "none", marginTop: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <li style={{ display: "flex", justifyContent: "space-between", fontSize: "14.5px" }}>
                    <span style={{ color: "var(--muted)" }}>Category</span>
                    <strong>IPTV &amp; Streaming</strong>
                  </li>
                  <li style={{ display: "flex", justifyContent: "space-between", fontSize: "14.5px" }}>
                    <span style={{ color: "var(--muted)" }}>Platform</span>
                    <strong>Android 7.0+</strong>
                  </li>
                  <li style={{ display: "flex", justifyContent: "space-between", fontSize: "14.5px" }}>
                    <span style={{ color: "var(--muted)" }}>Package size</span>
                    <strong>18 MB</strong>
                  </li>
                  <li style={{ display: "flex", justifyContent: "space-between", fontSize: "14.5px" }}>
                    <span style={{ color: "var(--muted)" }}>License</span>
                    <strong>Free</strong>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section section--tint" id="features">
          <div className="wrap">
            <div className="section-head center">
              <p className="eyebrow">Why people keep it installed</p>
              <h2 className="section-title">Everything you need in one IPTV app</h2>
            </div>

            <div className="features-grid">
              {features.map((f) => (
                <div className="feature-card" key={f.title}>
                  <div className="feature-icon">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      {featureIcons[f.icon]}
                    </svg>
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Install steps */}
        <section className="section" id="install">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Setup guide</p>
              <h2 className="section-title">How to download &amp; install on Android</h2>
              <p className="section-lede">
                Cricfy tv installs outside the Play Store, so Android will ask for one extra permission
                the first time. Here’s the full walkthrough.
              </p>
            </div>

            <ol className="steps-list">
              {steps.map((s, i) => (
                <li className="step" key={s.title}>
                  <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Compatibility */}
        <section className="section section--tint" id="compatibility">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Device support</p>
              <h2 className="section-title">Where Cricfy tv runs</h2>
              <p className="section-lede">
                One APK, every screen. Cricfy tv runs natively on Android phones and tablets, installs
                cleanly on Google TV and Android TV boxes, and sideloads just as easily onto Amazon
                Firestick and Fire TV devices. The same download works whether you’re holding a phone
                or a remote.
              </p>
            </div>

            <div className="compat-grid">
              {compatDevices.map((d) => (
                <div className="compat-chip" key={d.label}>
                  <span className="icon">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      {d.icon}
                    </svg>
                  </span>
                  <span>
                    <p className="label">{d.label}</p>
                    <p className="sub">{d.sub}</p>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="section section--conclusion">
          <div className="wrap">
            <div className="section-head center">
              <p className="eyebrow">Ready when you are</p>
              <h2 className="section-title">Ready to upgrade your streaming?</h2>
              <p className="section-lede">
                One APK, no store account, and a layout that feels right whether you’re on a touchscreen
                or a 10‑foot interface. Download Cricfy tv now and bring buffer‑free IPTV to every screen
                in your home.
              </p>
            </div>
            <a className="download-btn" href={DOWNLOAD_URL}>
              <DownloadIcon />
              Download for Android
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--tint" id="faq">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Still curious</p>
              <h2 className="section-title">Frequently asked questions</h2>
            </div>

            <div className="faq-list">
              {faqs.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary>
                    {item.q}
                    <span className="chev">
                      <PlusIcon />
                    </span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <Image src="/Cricfy.webp" alt="Cricfy tv logo" width={26} height={26} className="logo-img" />
            Cricfy tv
          </div>
          <ul className="footer-links">
            <li>
              <a href="#features">Features</a>
            </li>
            <li>
              <a href="#install">Install</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
          </ul>
        </div>
        <div className="wrap" style={{ marginTop: "22px" }}>
          <p className="footer-fine">
            © {new Date().getFullYear()} Cricfy tv. Cricfy tv is an independent app and isn’t
            affiliated with Google TV or Amazon Fire TV. Device names are used only to describe
            compatibility.
          </p>
        </div>
      </footer>
    </>
  );
}