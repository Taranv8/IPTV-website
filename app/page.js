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
    title: "Smooth Playback on Any Speed",
    text: "Adaptive bitrate automatically adjusts video quality to match your Wi-Fi or mobile data, cutting down on constant buffering and pauses.",
  },
  {
    icon: "switch",
    title: "Automatic Backup Streams",
    text: "Channels come with fallback sources. If the main stream drops out, the app switches to a backup link so your show stays on.",
  },
  {
    icon: "health",
    title: "Live Source Monitoring",
    text: "Quiet checks test available streams automatically, helping the app pick a steady feed before you hit play.",
  },
  {
    icon: "epg",
    title: "Built-In TV Guide (EPG)",
    text: "Check what is airing now and see what is coming up next using a familiar program guide layout across your channels.",
  },
  {
    icon: "layout",
    title: "List or Grid View",
    text: "Browse channels the way you prefer. Stick with a quick, compact list or switch to a card grid sorted by category.",
  },
  {
    icon: "search",
    title: "Fast Search & Channel Numbers",
    text: "Narrow channels by category or language, type a name in search, or punch in a channel number on the keypad to jump straight there.",
  },
  {
    icon: "security",
    title: "Safer Connections",
    text: "Built-in SSL certificate pinning and root detection help protect your traffic from tampering and unwanted interception.",
  },
  {
    icon: "update",
    title: "Easy In-App Updates",
    text: "Because Cricfy TV is distributed directly, it checks for new versions on launch and brings bug fixes and updates straight to your screen.",
  },
  {
    icon: "device",
    title: "Made for Touchscreens & Remotes",
    text: "Auto-rotate keeps phone and tablet viewing comfortable, while the big-screen layout makes navigating on Google TV or Firestick easy with a remote.",
  },
  {
    icon: "personalise",
    title: "Custom Look & Saved Settings",
    text: "Pick light or dark mode, choose fonts you like to read, and save your layout. Your preferences stay put the next time you open the app.",
  },
  {
    icon: "crash",
    title: "Fewer Crashes, Faster Recovery",
    text: "Error handling catches playback hiccups and keeps the app steady instead of kicking you back to your home screen.",
  },
];

const steps = [
  {
    title: "Download the APK file",
    text: "Hit the “Download APK Free” button at the top of this page to save app-release.apk to your device.",
  },
  {
    title: "Turn on unknown app installs",
    text: "Open Settings › Apps › Special access › Install unknown apps, pick your browser or file manager, and flip the switch on.",
  },
  {
    title: "Open the file",
    text: "Check your browser’s Downloads folder or pull down your notification bar and tap app-release.apk.",
  },
  {
    title: "Finish installing",
    text: "Tap “Install” when Android asks you to confirm. It only takes a few seconds.",
  },
  {
    title: "Launch the app",
    text: "Tap “Open” right after setup finishes, or look for the Cricfy TV icon on your home screen or app drawer.",
  },
];

const compatDevices = [
  {
    label: "Android Phones & Tablets",
    sub: "Android 7.0 or newer",
    icon: (
      <path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 15h4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
    ),
  },
  {
    label: "Google TV & Android TV",
    sub: "Works with your TV remote",
    icon: (
      <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm5 15h6M12 17v4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
    ),
  },
  {
    label: "Amazon Firestick & Fire TV",
    sub: "Ready to sideload",
    icon: (
      <path d="M12 3v11m0 0-3-3m3 3 3-3M6 21h12M8 21c0-3 1.5-5 4-5s4 2 4 5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" />
    ),
  },
];

const faqs = [
  {
    q: "Is Cricfy TV really free to download?",
    a: "Yes. Downloading and installing the APK costs nothing, with no paid trial or surprise fee to get started.",
  },
  {
    q: "Is the Cricfy TV APK safe to install on my device?",
    a: "Yes. The download button on this page links straight to our release APK with no extra installer wrappers, toolbars, or bundled adware.",
  },
  {
    q: "Can I use Cricfy TV on Amazon Firestick or Fire TV?",
    a: "Yes. You can sideload the exact same APK onto a Firestick or Fire TV using a file manager or Downloader app, then open it like any regular app.",
  },
  {
    q: "Why isn’t Cricfy TV on the Google Play Store?",
    a: "We share the app directly as an APK so new builds and fixes go out to Android phones, Google TV, and Firestick users at the same time.",
  },
  {
    q: "How do I update Cricfy TV when a new version comes out?",
    a: "The app checks for updates automatically whenever you open it. If a newer build is ready, you will see a prompt to update right inside the app.",
  },
  {
    q: "Does Cricfy TV have a built-in TV guide (EPG)?",
    a: "Yes. There is a built-in program guide so you can scroll through channels, see what is currently playing, and check upcoming programs.",
  },
  {
    q: "My phone says “Install blocked.” How do I fix that?",
    a: "That just means installs from your browser are switched off right now. Go to Settings › Apps › Special access › Install unknown apps, allow your browser or file manager, and tap the APK again.",
  },
];

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="site-header">
        <div className="wrap">
          <a href="#top" className="brand-lockup">
            <Image src="/Cricfy.webp" alt="Cricfy TV logo" width={38} height={38} className="logo-img" priority />
            <span className="brand-name">Cricfy TV</span>
          </a>
          <nav className="header-nav" aria-label="Primary">
            <a href="#features">Features</a>
            <a href="#install">Install Guide</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="header-cta" href={DOWNLOAD_URL}>
            Download APK
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="wrap hero-inner">
            <p className="eyebrow">Android • Google TV • Firestick</p>

            <div className="hero-brand">
              <Image src="/Cricfy.webp" alt="Cricfy TV app icon" width={84} height={84} className="logo-img" priority />
              <h1 className="brand-name">Cricfy TV</h1>
            </div>

            <p className="hero-tagline">
              A lightweight IPTV app made for smooth live TV on your phone, Google TV, and Firestick, all from one free APK.
            </p>

            <div className="hero-actions">
              <a id="download" className="download-btn" href={DOWNLOAD_URL}>
                <DownloadIcon />
                Download APK Free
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
          <p className="brand-name">Cricfy TV</p>
          <p className="banner-sub">Free download • Single APK • Phones &amp; TVs</p>
        </div>

        {/* About */}
        <section className="section" id="about">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">What it is</p>
              <h2 className="section-title">Simple, dependable IPTV without the clutter</h2>
            </div>

            <div className="about-grid">
              <div className="about-copy">
                <p>
                  Cricfy TV is a free IPTV app for Android phones, tablets, Google TV boxes, and Amazon Firestick.
                  Instead of juggling different downloads for every device in your house, one 18 MB APK handles them all.
                  You get adaptive streaming that keeps up with your internet speed, backup links when a feed drops, and a full TV guide built right in.
                </p>
                <p>
                  Under the hood, every connection is locked down with SSL certificate pinning and root detection.
                  You can switch between a straightforward channel list and a visual grid whenever you like, and updates arrive straight inside the app so you never have to hunt for a new APK yourself.
                </p>
              </div>

              <div className="about-frame">
                <p className="eyebrow">App details</p>
                <ul style={{ listStyle: "none", marginTop: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <li style={{ display: "flex", justifyContent: "space-between", fontSize: "14.5px" }}>
                    <span style={{ color: "var(--muted)" }}>App type</span>
                    <strong>IPTV &amp; Live Streaming</strong>
                  </li>
                  <li style={{ display: "flex", justifyContent: "space-between", fontSize: "14.5px" }}>
                    <span style={{ color: "var(--muted)" }}>Requires</span>
                    <strong>Android 7.0 or newer</strong>
                  </li>
                  <li style={{ display: "flex", justifyContent: "space-between", fontSize: "14.5px" }}>
                    <span style={{ color: "var(--muted)" }}>File size</span>
                    <strong>18 MB</strong>
                  </li>
                  <li style={{ display: "flex", justifyContent: "space-between", fontSize: "14.5px" }}>
                    <span style={{ color: "var(--muted)" }}>Cost</span>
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
              <p className="eyebrow">What you get</p>
              <h2 className="section-title">Features built for everyday watching</h2>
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
              <p className="eyebrow">Install guide</p>
              <h2 className="section-title">How to download and install Cricfy TV APK</h2>
              <p className="section-lede">
                Since Cricfy TV isn’t listed on the Google Play Store, your phone will ask you to allow APK installs the first time.
                Follow these quick steps and you’ll be set up in a minute.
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
              <p className="eyebrow">Supported devices</p>
              <h2 className="section-title">Runs on Android phones, Google TV, and Firestick</h2>
              <p className="section-lede">
                You don’t need a separate file for every gadget at home. This single APK installs cleanly on Android phones and tablets,
                runs smoothly on Google TV and Android TV boxes, and sideloads easily onto Amazon Firestick and Fire TV.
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
              <p className="eyebrow">Get started</p>
              <h2 className="section-title">Download Cricfy TV and start watching</h2>
              <p className="section-lede">
                No account setup, no Play Store hoops, and the same compact APK fits both your pocket and your living room TV.
                Grab the latest version below.
              </p>
            </div>
            <a className="download-btn" href={DOWNLOAD_URL}>
              <DownloadIcon />
              Download APK Free
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--tint" id="faq">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Need help?</p>
              <h2 className="section-title">Common questions about Cricfy TV</h2>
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
            <Image src="/Cricfy.webp" alt="Cricfy TV logo" width={26} height={26} className="logo-img" />
            Cricfy TV
          </div>
          <ul className="footer-links">
            <li>
              <a href="#features">Features</a>
            </li>
            <li>
              <a href="#install">Install Guide</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
          </ul>
        </div>
        <div className="wrap" style={{ marginTop: "22px" }}>
          <p className="footer-fine">
            © {new Date().getFullYear()} Cricfy TV. Independent app, not affiliated with Google TV or Amazon Fire TV.
            Product names are mentioned only to show device compatibility.
          </p>
        </div>
      </footer>
    </>
  );
}