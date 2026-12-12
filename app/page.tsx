 "use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  CircleHelp,
  Compass,
  Globe2,
  GraduationCap,
  Layers,
  LockKeyhole,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Wallet,
  X,
  Zap
} from "lucide-react";

type CountryCode = "NG" | "GH" | "ZA";

const markets: {
  code: CountryCode;
  name: string;
  currency: string;
  symbol: string;
  flag: string;
  description: string;
}[] = [
  {
    code: "NG",
    name: "Nigeria",
    currency: "NGN",
    symbol: "₦",
    flag: "🇳🇬",
    description: "Nigerian Naira"
  },
  {
    code: "GH",
    name: "Ghana",
    currency: "GHS",
    symbol: "GH₵",
    flag: "🇬🇭",
    description: "Ghanaian Cedi"
  },
  {
    code: "ZA",
    name: "South Africa",
    currency: "ZAR",
    symbol: "R",
    flag: "🇿🇦",
    description: "South African Rand"
  }
];

const navItems = [
  ["Home", "#home"],
  ["Programmes", "#programmes"],
  ["How it works", "#how-it-works"],
  ["Trading rules", "#rules"],
  ["Rewards", "#rewards"],
  ["Leaderboard", "#leaderboard"],
  ["Academy", "#academy"]
];

const faqs = [
  {
    q: "What is Afri Funded?",
    a: "Afri Funded is being developed as a Pan-African proprietary trading platform offering structured trading programmes and performance-based reward opportunities. Programme terms and the operating model will be published before applications open."
  },
  {
    q: "Which countries will Afri Funded serve?",
    a: "The initial markets are Nigeria, Ghana and South Africa, with programme pricing and account denomination designed separately for NGN, GHS and ZAR."
  },
  {
    q: "Will Afri Funded support MetaTrader 5?",
    a: "MetaTrader 5 is the intended primary trading platform, subject to final broker and server integration. Supported platforms and instruments will be confirmed before launch."
  },
  {
    q: "Are the evaluation accounts live or simulated?",
    a: "The final operating model will clearly distinguish simulated evaluation accounts, any simulated funded stage and any live trading arrangements. The applicable agreement will explain the exact structure."
  },
  {
    q: "When will programme prices and rules be available?",
    a: "Prices, account sizes and programme-specific trading rules are being configured. They will be displayed transparently before a trader can purchase a programme."
  }
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a className={"brand" + (compact ? " brand-compact" : "")} href="#home" aria-label="Afri Funded home">
      <span className="brand-mark">
        <img src="/afri-mark.webp" alt="" />
      </span>
      <span className="brand-copy">
        <span className="brand-name"><b>AFRI</b><strong>FUNDED</strong></span>
        {!compact && <span className="brand-tagline">FUNDING AFRICA&apos;S TRADING TALENT</span>}
      </span>
    </a>
  );
}

const marketSlides: { code: CountryCode; name: string; currency: string; flag: string }[] = [
  { code: "NG", name: "Nigeria", currency: "NGN", flag: "🇳🇬" },
  { code: "GH", name: "Ghana", currency: "GHS", flag: "🇬🇭" },
  { code: "ZA", name: "South Africa", currency: "ZAR", flag: "🇿🇦" }
];

type MarketInstrument = {
  symbol: string;
  name: string;
  category: string;
  tone: "gold" | "green" | "blue";
};

const instrumentRows: MarketInstrument[][] = [
  [
    { symbol: "XAUUSD", name: "Gold / US Dollar", category: "METALS", tone: "gold" },
    { symbol: "XAGUSD", name: "Silver / US Dollar", category: "METALS", tone: "green" },
    { symbol: "XAUEUR", name: "Gold / Euro", category: "METALS", tone: "gold" },
    { symbol: "XPTUSD", name: "Platinum", category: "METALS", tone: "blue" },
    { symbol: "XPDUSD", name: "Palladium", category: "METALS", tone: "gold" },
    { symbol: "EURUSD", name: "Euro / US Dollar", category: "FOREX", tone: "blue" },
    { symbol: "GBPUSD", name: "Pound / US Dollar", category: "FOREX", tone: "green" },
    { symbol: "USDJPY", name: "US Dollar / Yen", category: "FOREX", tone: "blue" },
    { symbol: "USDCHF", name: "US Dollar / Swiss Franc", category: "FOREX", tone: "blue" },
    { symbol: "AUDUSD", name: "Australian Dollar / US Dollar", category: "FOREX", tone: "green" },
    { symbol: "USDCAD", name: "US Dollar / Canadian Dollar", category: "FOREX", tone: "blue" },
    { symbol: "NZDUSD", name: "New Zealand Dollar / US Dollar", category: "FOREX", tone: "green" },
    { symbol: "EURGBP", name: "Euro / Pound", category: "FOREX", tone: "blue" },
    { symbol: "EURJPY", name: "Euro / Yen", category: "FOREX", tone: "blue" },
    { symbol: "GBPJPY", name: "Pound / Yen", category: "FOREX", tone: "green" },
    { symbol: "AUDJPY", name: "Australian Dollar / Yen", category: "FOREX", tone: "green" },
    { symbol: "EURAUD", name: "Euro / Australian Dollar", category: "FOREX", tone: "blue" },
    { symbol: "GBPAUD", name: "Pound / Australian Dollar", category: "FOREX", tone: "green" },
    { symbol: "USDZAR", name: "US Dollar / Rand", category: "FOREX", tone: "green" },
    { symbol: "EURZAR", name: "Euro / Rand", category: "FOREX", tone: "green" },
    { symbol: "USDMXN", name: "US Dollar / Mexican Peso", category: "FOREX", tone: "blue" },
    { symbol: "USDTRY", name: "US Dollar / Turkish Lira", category: "FOREX", tone: "blue" },
    { symbol: "USDNOK", name: "US Dollar / Norwegian Krone", category: "FOREX", tone: "blue" },
    { symbol: "USDSEK", name: "US Dollar / Swedish Krona", category: "FOREX", tone: "blue" },
    { symbol: "USDSGD", name: "US Dollar / Singapore Dollar", category: "FOREX", tone: "blue" },
    { symbol: "USDCNH", name: "US Dollar / Offshore Yuan", category: "FOREX", tone: "blue" }
  ],
  [
    { symbol: "BTCUSD", name: "Bitcoin / US Dollar", category: "CRYPTO", tone: "gold" },
    { symbol: "ETHUSD", name: "Ethereum / US Dollar", category: "CRYPTO", tone: "blue" },
    { symbol: "BTCUSDT", name: "Bitcoin / Tether", category: "CRYPTO", tone: "gold" },
    { symbol: "ETHBTC", name: "Ethereum / Bitcoin", category: "CRYPTO", tone: "blue" },
    { symbol: "LTCUSD", name: "Litecoin / US Dollar", category: "CRYPTO", tone: "blue" },
    { symbol: "XRPUSD", name: "XRP / US Dollar", category: "CRYPTO", tone: "green" },
    { symbol: "ADAUSD", name: "Cardano / US Dollar", category: "CRYPTO", tone: "blue" },
    { symbol: "SOLUSD", name: "Solana / US Dollar", category: "CRYPTO", tone: "green" },
    { symbol: "US30", name: "Wall Street 30", category: "INDICES", tone: "blue" },
    { symbol: "US500", name: "S&P 500", category: "INDICES", tone: "blue" },
    { symbol: "USTEC", name: "US Tech 100", category: "INDICES", tone: "blue" },
    { symbol: "UK100", name: "UK 100", category: "INDICES", tone: "blue" },
    { symbol: "DE30", name: "Germany 40", category: "INDICES", tone: "blue" },
    { symbol: "FR40", name: "France 40", category: "INDICES", tone: "blue" },
    { symbol: "JP225", name: "Japan 225", category: "INDICES", tone: "blue" },
    { symbol: "AUS200", name: "Australia 200", category: "INDICES", tone: "blue" },
    { symbol: "HK50", name: "Hong Kong 50", category: "INDICES", tone: "blue" },
    { symbol: "UKOIL", name: "Brent Crude", category: "ENERGIES", tone: "gold" },
    { symbol: "USOIL", name: "WTI Crude", category: "ENERGIES", tone: "gold" },
    { symbol: "XNGUSD", name: "Natural Gas", category: "ENERGIES", tone: "green" },
    { symbol: "AAPL", name: "Apple", category: "STOCKS", tone: "blue" },
    { symbol: "TSLA", name: "Tesla", category: "STOCKS", tone: "green" },
    { symbol: "NVDA", name: "NVIDIA", category: "STOCKS", tone: "green" },
    { symbol: "AMZN", name: "Amazon", category: "STOCKS", tone: "gold" },
    { symbol: "META", name: "Meta Platforms", category: "STOCKS", tone: "blue" },
    { symbol: "MSFT", name: "Microsoft", category: "STOCKS", tone: "blue" }
  ]
];

function MarketTicker() {
  return (
    <section className="markets-ticker-section" id="instruments" aria-labelledby="instrument-heading">
      <div className="page-container">
        <div className="ticker-heading">
          <div>
            <span className="section-kicker"><i className="live-indicator" /> MARKET WATCH · INSTRUMENT PREVIEW</span>
            <h2 id="instrument-heading">A world of markets.<br /><em>One African platform.</em></h2>
          </div>
          <p>From major currency pairs and precious metals to indices, energies, stocks and digital assets.</p>
        </div>
      </div>
      <div className="ticker-viewport" aria-label="Illustrative trading instrument symbols">
        {instrumentRows.map((row, rowIndex) => (
          <div className={`ticker-lane ticker-lane-${rowIndex + 1}`} key={rowIndex}>
            <div className="ticker-track">
              {[...row, ...row].map((instrument, index) => (
                <div className="instrument-pill" data-tone={instrument.tone} key={`${instrument.symbol}-${index}`} aria-hidden={index >= row.length}>
                  <span className="instrument-glow" />
                  <span className="instrument-copy">
                    <b>{instrument.symbol}</b>
                    <small>{instrument.name}</small>
                  </span>
                  <span className="instrument-category">{instrument.category}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="page-container ticker-footer">
        <span><i className="ticker-foot-dot" /> Symbol preview only. Final instrument availability will be confirmed against the connected MT5 server.</span>
        <a href="#programmes">Explore programmes <ArrowUpRight size={14} /></a>
      </div>
    </section>
  );
}

function MarketShowcase({
  selectedCountry,
  onSelectCountry
}: {
  selectedCountry: CountryCode;
  onSelectCountry: (code: CountryCode) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % marketSlides.length);
    }, 6200);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const selectedIndex = marketSlides.findIndex((slide) => slide.code === selectedCountry);
    if (selectedIndex >= 0) setActiveIndex(selectedIndex);
  }, [selectedCountry]);

  const moveSlide = (direction: number) => {
    setActiveIndex((current) => (current + direction + marketSlides.length) % marketSlides.length);
  };

  return (
    <div
      className="market-showcase"
      role="region"
      aria-label="Afri Funded country showcase. Swipe or use the controls to explore Nigeria, Ghana and South Africa."
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const delta = event.changedTouches[0]?.clientX - touchStartX.current;
        if (Math.abs(delta) > 42) moveSlide(delta < 0 ? 1 : -1);
        touchStartX.current = null;
      }}
    >
      {marketSlides.map((slide, index) => (
        <div
          key={slide.code}
          className={`market-slide market-slide-${slide.code.toLowerCase()}${index === activeIndex ? " is-active" : ""}`}
          aria-hidden={index !== activeIndex}
        >
          <div className="market-slide-art" role="img" aria-label={`${slide.name} cultural and cityscape artwork`} />
          <div className="market-slide-shade" />
        </div>
      ))}

      <div className="showcase-device-stage" aria-hidden="true">
        <div className="showcase-device-aura" />
        <div className="showcase-phone">
          <div className="showcase-phone-screen">
            <div className="showcase-phone-status"><span>AFRI FUNDED</span><span>● ● ●</span></div>
            <div className="showcase-phone-heading">
              <small>MARKET WATCH · PREVIEW</small>
              <strong>XAUUSD</strong>
              <span>GOLD / US DOLLAR</span>
            </div>
            <div className="showcase-phone-chart">
              <svg viewBox="0 0 260 112" role="presentation">
                <defs>
                  <linearGradient id="phoneChartFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#d8b14f" stopOpacity=".32" />
                    <stop offset="100%" stopColor="#d8b14f" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 85 L18 78 L34 82 L49 61 L65 68 L82 49 L99 57 L115 35 L132 46 L149 29 L166 42 L183 25 L201 34 L218 15 L238 24 L260 7 L260 112 L0 112 Z" fill="url(#phoneChartFill)" />
                <path d="M0 85 L18 78 L34 82 L49 61 L65 68 L82 49 L99 57 L115 35 L132 46 L149 29 L166 42 L183 25 L201 34 L218 15 L238 24 L260 7" fill="none" stroke="#e4c36c" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M0 99 H260 M0 64 H260 M0 29 H260" stroke="rgba(255,255,255,.09)" strokeDasharray="3 5" />
                <circle cx="260" cy="7" r="4" fill="#36bd7a" />
              </svg>
            </div>
            <div className="showcase-phone-data">
              <div><small>INSTRUMENT</small><b>METALS</b></div>
              <div><small>PLATFORM</small><b>MT5 · PLANNED</b></div>
            </div>
            <div className="showcase-phone-watchlist">
              <span><i className="watch-dot watch-gold" /> XAUUSD <small>GOLD</small></span>
              <span><i className="watch-dot watch-green" /> GBPUSD <small>FOREX</small></span>
              <span><i className="watch-dot watch-blue" /> BTCUSD <small>CRYPTO</small></span>
            </div>
            <div className="showcase-phone-nav"><span>OVERVIEW</span><span>MARKETS</span><span>PROFILE</span></div>
          </div>
        </div>
        <div className="showcase-floating-card showcase-card-risk">
          <span className="showcase-card-icon"><ShieldCheck size={14} /></span>
          <b>RISK MONITOR</b>
          <small>Built around clear rules</small>
        </div>
        <div className="showcase-floating-card showcase-card-markets">
          <span className="showcase-card-icon"><Activity size={14} /></span>
          <b>GLOBAL MARKETS</b>
          <small>Forex · Metals · Indices</small>
        </div>
      </div>

      <div className="market-showcase-top">
        <span><i className="live-indicator" /> AFRI FUNDED · MARKET SPOTLIGHT</span>
        <strong>0{activeIndex + 1} / 03</strong>
      </div>

      <div className="market-showcase-controls" aria-label="Market carousel controls">
        <button type="button" onClick={() => moveSlide(-1)} aria-label="Previous market">
          <ChevronLeft size={16} />
        </button>
        <div className="market-showcase-dots">
          {marketSlides.map((slide, index) => (
            <button
              key={slide.code}
              type="button"
              className={index === activeIndex ? "active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${slide.name}`}
              aria-pressed={index === activeIndex}
            />
          ))}
        </div>
        <button type="button" onClick={() => moveSlide(1)} aria-label="Next market">
          <ChevronRight size={16} />
        </button>
      </div>

      <button
        type="button"
        className="market-showcase-select"
        onClick={() => onSelectCountry(marketSlides[activeIndex].code)}
      >
        {selectedCountry === marketSlides[activeIndex].code ? "CURRENT MARKET" : `SET ${marketSlides[activeIndex].name.toUpperCase()}`}
        <ArrowUpRight size={13} />
      </button>
      <div className="market-showcase-progress" key={activeIndex} />
    </div>
  );
}

export default function HomePage() {
  const [country, setCountry] = useState<CountryCode>("NG");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountAmount, setAccountAmount] = useState("1000000");
  const [riskPercent, setRiskPercent] = useState(5);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [menuCountryOpen, setMenuCountryOpen] = useState(false);

  const activeMarket = markets.find((market) => market.code === country) ?? markets[0];
  const calculatedRisk = useMemo(() => {
    const amount = Number(accountAmount);
    return Number.isFinite(amount) && amount > 0 ? (amount * riskPercent) / 100 : 0;
  }, [accountAmount, riskPercent]);

  useEffect(() => {
    const selectors = [
      ".section-heading", ".market-card", ".programme-card", ".journey-step",
      ".difference-card", ".rules-copy", ".calculator-card", ".dashboard-copy",
      ".dashboard-mock", ".rewards-panel", ".community-card", ".faq-item", ".final-cta"
    ];
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selectors.join(",")));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("motion-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("motion-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    elements.forEach((element) => {
      element.classList.add("motion-reveal");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const selectCountry = (code: CountryCode) => {
    setCountry(code);
    setMenuCountryOpen(false);
  };

  return (
    <main id="home" className="site-shell">
      <div className="announcement">
        <span className="announcement-dot" />
        BUILT FOR AFRICA&apos;S NEXT GENERATION OF TRADERS
        <span className="announcement-divider" />
        <span>NGN <i>·</i> GHS <i>·</i> ZAR</span>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a key={label} href={href}>{label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <div className="country-control">
              <button className="country-trigger" onClick={() => setMenuCountryOpen(!menuCountryOpen)} aria-expanded={menuCountryOpen}>
                <span>{activeMarket.flag}</span>
                <span>{activeMarket.currency}</span>
                <ChevronDown size={14} />
              </button>
              {menuCountryOpen && (
                <div className="country-menu">
                  {markets.map((market) => (
                    <button key={market.code} onClick={() => selectCountry(market.code)} className={country === market.code ? "selected" : ""}>
                      <span>{market.flag}</span>
                      <span><b>{market.name}</b><small>{market.currency} · {market.description}</small></span>
                      {country === market.code && <Check size={15} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <a className="login-link" href="#portal">Log in</a>
            <a className="button button-gold button-small header-cta" href="#programmes">Start challenge <ArrowUpRight size={15} /></a>
            <button className="mobile-menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close navigation" : "Open navigation"}>
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="mobile-nav">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMobileOpen(false)}>{label}<ArrowUpRight size={15} /></a>
            ))}
            <a className="button button-gold" href="#programmes" onClick={() => setMobileOpen(false)}>Start challenge <ArrowRight size={16} /></a>
          </div>
        )}
      </header>

      <section className="hero-section">
        <div className="hero-background-glow" />
        <div className="hero-pattern" />
        <div className="hero-inner page-container">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-star"><Sparkles size={13} /></span> THE HOME OF AFRICAN TRADING AMBITION</div>
            <h1 className="hero-title">
              <span>FUNDING</span>
              <span>AFRICA&apos;S</span>
              <em>TRADING</em>
              <em>TALENT</em>
            </h1>
            <p className="hero-lede">
              A Pan-African proprietary trading experience built to unlock opportunity, elevate discipline and connect ambitious traders to a world of possibilities.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="#programmes">Explore programmes <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#how-it-works"><span className="play-mark">▶</span> How it works</a>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars"><span>🇳🇬</span><span>🇬🇭</span><span>🇿🇦</span></div>
              <div><strong>Rooted in Africa.</strong><small>Designed for three home markets.</small></div>
            </div>
          </div>
          <div
            className="hero-visual hero-visual-immersive"
            onPointerMove={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - bounds.left) / bounds.width - 0.5;
              const y = (event.clientY - bounds.top) / bounds.height - 0.5;
              event.currentTarget.style.setProperty("--pointer-x", `${x * 18}px`);
              event.currentTarget.style.setProperty("--pointer-y", `${y * 14}px`);
            }}
            onPointerLeave={(event) => {
              event.currentTarget.style.setProperty("--pointer-x", "0px");
              event.currentTarget.style.setProperty("--pointer-y", "0px");
            }}
          >
            <div className="hero-3d-scene" aria-hidden="true">
              <div className="scene-aura scene-aura-gold" />
              <div className="scene-aura scene-aura-green" />
              <div className="scene-orbit scene-orbit-one"><span className="orbit-beacon beacon-gold" /></div>
              <div className="scene-orbit scene-orbit-two"><span className="orbit-beacon beacon-green" /></div>
              <div className="scene-cube cube-gold">
                <span className="cube-face cube-front" /><span className="cube-face cube-back" />
                <span className="cube-face cube-right" /><span className="cube-face cube-left" />
                <span className="cube-face cube-top" /><span className="cube-face cube-bottom" />
              </div>
              <div className="scene-cube cube-blue">
                <span className="cube-face cube-front" /><span className="cube-face cube-back" />
                <span className="cube-face cube-right" /><span className="cube-face cube-left" />
                <span className="cube-face cube-top" /><span className="cube-face cube-bottom" />
              </div>
              <div className="scene-sphere sphere-gold" />
              <div className="scene-sphere sphere-green" />
              <div className="scene-light-beam" />
              <div className="scene-data-chip chip-market"><span className="live-indicator" /><b>3 MARKETS</b><small>ONE AFRICAN VISION</small></div>
              <div className="scene-data-chip chip-tech"><Activity size={12} /><b>SMARTER BY DESIGN</b></div>
              <div className="scene-particles">
                <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
              </div>
            </div>
            <MarketShowcase selectedCountry={country} onSelectCountry={selectCountry} />
            <div className="visual-bottom-card">
              <div className="visual-card-icon"><Globe2 size={19} /></div>
              <div><small>ONE PLATFORM</small><strong>Three African markets</strong></div>
              <div className="visual-card-arrow"><ArrowUpRight size={18} /></div>
            </div>
          </div>
        </div>
        <div className="hero-footer page-container">
          <span>01 — OUR VISION</span>
          <span className="hero-footer-line" />
          <span>SCROLL TO EXPLORE <span className="scroll-arrow">↓</span></span>
        </div>
      </section>

      <section className="intro-strip">
        <div className="page-container intro-strip-inner">
          <div><span className="strip-icon"><ShieldCheck size={18} /></span><span><b>Transparent by design</b><small>Clear programme standards</small></span></div>
          <div><span className="strip-icon"><Globe2 size={18} /></span><span><b>Made for African markets</b><small>NGN · GHS · ZAR</small></span></div>
          <div><span className="strip-icon"><Activity size={18} /></span><span><b>Technology-led experience</b><small>Built for disciplined trading</small></span></div>
        </div>
      </section>

      <MarketTicker />

      <section className="section markets-section" id="markets">
        <div className="page-container">
          <div className="section-heading heading-split">
            <div>
              <span className="section-kicker">OUR FIRST THREE MARKETS</span>
              <h2>One platform.<br /><em>Three African markets.</em></h2>
            </div>
            <p>A connected experience with locally denominated programmes. Select your market to set your preferred currency throughout the experience.</p>
          </div>
          <div className="market-grid">
            {markets.map((market, index) => (
              <button key={market.code} className={"market-card market-" + market.code.toLowerCase() + (country === market.code ? " active" : "")} onClick={() => selectCountry(market.code)}>
                <span className="market-index">0{index + 1} / MARKET</span>
                <span className="market-flag">{market.flag}</span>
                <span className="market-name">{market.name}</span>
                <span className="market-currency">{market.currency} <b>{market.symbol}</b></span>
                <span className="market-description">{market.description}</span>
                <span className="market-select">{country === market.code ? "Selected market" : "Select market"} <ArrowUpRight size={15} /></span>
              </button>
            ))}
          </div>
          <div className="market-note"><span className="note-check"><Check size={13} /></span> Your selected market is <b>{activeMarket.name}</b>. Final programme pricing will be configured independently for {activeMarket.currency} before launch.</div>
        </div>
      </section>

      <section className="section programmes-section" id="programmes">
        <div className="page-container">
          <div className="section-heading centered-heading">
            <span className="section-kicker">FIND YOUR TRADING PATH</span>
            <h2>Built around your <em>ambition.</em></h2>
            <p>Explore the programme formats being developed for the Afri Funded ecosystem. Final availability, account sizes, pricing and rules will be published before sales open.</p>
          </div>
          <div className="programme-grid">
            <article className="programme-card">
              <div className="programme-top"><span className="programme-number">01</span><span className="programme-label">EVALUATION</span></div>
              <div className="programme-icon"><Target size={25} /></div>
              <h3>One-Step<br />Evaluation</h3>
              <p>A focused evaluation path for traders who prefer a single-stage performance assessment.</p>
              <div className="programme-divider" />
              <div className="programme-detail"><span>Structure</span><b>Single-stage format</b></div>
              <div className="programme-detail"><span>Account sizes</span><b>To be announced</b></div>
              <div className="programme-detail"><span>Rules & pricing</span><b>Configured before launch</b></div>
              <a href="#rules" className="programme-link">Explore programme format <ArrowRight size={16} /></a>
            </article>
            <article className="programme-card programme-featured">
              <div className="featured-ribbon">FEATURED FORMAT</div>
              <div className="programme-top"><span className="programme-number">02</span><span className="programme-label">EVALUATION</span></div>
              <div className="programme-icon"><Layers size={25} /></div>
              <h3>Two-Step<br />Evaluation</h3>
              <p>A structured, two-stage journey designed to assess performance and trading discipline.</p>
              <div className="programme-divider" />
              <div className="programme-detail"><span>Structure</span><b>Two-stage format</b></div>
              <div className="programme-detail"><span>Account sizes</span><b>To be announced</b></div>
              <div className="programme-detail"><span>Rules & pricing</span><b>Configured before launch</b></div>
              <a href="#rules" className="programme-link">Explore programme format <ArrowRight size={16} /></a>
            </article>
            <article className="programme-card">
              <div className="programme-top"><span className="programme-number">03</span><span className="programme-label">DIRECT FUNDING</span></div>
              <div className="programme-icon"><Zap size={25} /></div>
              <h3>Instant / Direct<br />Funding</h3>
              <p>A potential direct-access format, subject to the final operating model and risk framework.</p>
              <div className="programme-divider" />
              <div className="programme-detail"><span>Structure</span><b>Subject to confirmation</b></div>
              <div className="programme-detail"><span>Availability</span><b>Not yet confirmed</b></div>
              <div className="programme-detail"><span>Rules & pricing</span><b>Configured before launch</b></div>
              <a href="#how-it-works" className="programme-link">Understand the journey <ArrowRight size={16} /></a>
            </article>
          </div>
          <div className="programme-footnote"><LockKeyhole size={14} /> No programme is available for purchase in this preview. Final terms will be visible before checkout.</div>
        </div>
      </section>

      <section className="section journey-section" id="how-it-works">
        <div className="page-container">
          <div className="section-heading heading-split">
            <div><span className="section-kicker">A CLEAR PATH FORWARD</span><h2>Your journey.<br /><em>Made simple.</em></h2></div>
            <p>From choosing a programme to requesting a performance reward, every stage should be understandable, traceable and supported by clear information.</p>
          </div>
          <div className="journey-line">
            {[
              { n:"01", icon:Compass, title:"Choose your programme", text:"Select a programme format and account configuration that fits your trading approach." },
              { n:"02", icon:Wallet, title:"Complete your purchase", text:"Review the full terms, local-currency price and supported payment options before checkout." },
              { n:"03", icon:Activity, title:"Start trading", text:"Receive your account details through a secure channel once payment and provisioning are verified." },
              { n:"04", icon:Target, title:"Meet the objectives", text:"Work towards the published performance objectives while respecting every risk limit." },
              { n:"05", icon:Trophy, title:"Become reward-eligible", text:"Complete the applicable checks and request rewards in line with your programme agreement." }
            ].map((step) => {
              const Icon = step.icon;
              return <article className="journey-step" key={step.n}><div className="journey-step-top"><span>{step.n}</span><div className="journey-icon"><Icon size={21} /></div></div><h3>{step.title}</h3><p>{step.text}</p></article>;
            })}
          </div>
          <p className="journey-disclaimer">The final customer journey and reward eligibility will follow Afri Funded&apos;s published programme terms. Evaluation and funded-stage account types will be clearly identified.</p>
        </div>
      </section>

      <section className="section difference-section">
        <div className="page-container">
          <div className="section-heading centered-heading">
            <span className="section-kicker">THE AFRI FUNDED DIFFERENCE</span>
            <h2>African identity.<br /><em>Global standards.</em></h2>
            <p>More than a trading interface: a connected ecosystem designed around access, transparency and trader development.</p>
          </div>
          <div className="difference-grid">
            {[
              { icon:Globe2, title:"African accessibility", text:"A local-market experience with independent NGN, GHS and ZAR programme configurations." },
              { icon:Activity, title:"Technology-led oversight", text:"A platform designed for clear performance views, account monitoring and traceable decisions." },
              { icon:ShieldCheck, title:"Transparent standards", text:"Programme-specific rules, risk limits and reward conditions presented before purchase." },
              { icon:CircleDollarSign, title:"Local-currency experience", text:"Currency-aware browsing and checkout designed to prevent pricing and denomination mismatches." },
              { icon:TrendingUp, title:"Performance insights", text:"A trader workspace planned around progress, risk awareness and useful trading statistics." },
              { icon:GraduationCap, title:"Trader development", text:"An expanding academy for risk management, trading discipline and platform education." }
            ].map((item) => {
              const Icon = item.icon;
              return <article className="difference-card" key={item.title}><div className="difference-icon"><Icon size={21} /></div><h3>{item.title}</h3><p>{item.text}</p><span className="difference-arrow"><ArrowUpRight size={16} /></span></article>;
            })}
          </div>
        </div>
      </section>

      <section className="section rules-section" id="rules">
        <div className="page-container rules-layout">
          <div className="rules-copy">
            <span className="section-kicker">CLARITY BEFORE COMMITMENT</span>
            <h2>Know your limits.<br /><em>Trade with purpose.</em></h2>
            <p>Trading rules should never be hidden in fine print. Afri Funded is being designed to make programme objectives, drawdown calculations and trading conditions easier to understand before a trader commits.</p>
            <div className="rules-list">
              <div><Check size={15} /> Programme-specific objectives</div>
              <div><Check size={15} /> Daily and maximum drawdown explanations</div>
              <div><Check size={15} /> Trading-day and holding conditions</div>
              <div><Check size={15} /> Clear reward eligibility requirements</div>
            </div>
            <a className="text-link" href="#faq">Explore common questions <ArrowRight size={16} /></a>
          </div>
          <div className="calculator-card">
            <div className="calculator-heading"><div><span className="section-kicker">ILLUSTRATIVE TOOL</span><h3>Risk limit calculator</h3></div><span className="calculator-chip">DEMO</span></div>
            <p className="calculator-description">See how a percentage translates into an amount in your selected currency. This is an educational example, not an Afri Funded programme rule.</p>
            <label className="field-label" htmlFor="account-amount">Example account amount <span>{activeMarket.currency}</span></label>
            <div className="amount-input-wrap"><span>{activeMarket.symbol}</span><input id="account-amount" inputMode="numeric" value={accountAmount} onChange={(event) => setAccountAmount(event.target.value.replace(/[^0-9]/g, ""))} aria-label="Example account amount" /></div>
            <div className="range-heading"><label className="field-label" htmlFor="risk-range">Example percentage</label><strong>{riskPercent}%</strong></div>
            <input id="risk-range" className="risk-range" type="range" min="1" max="20" value={riskPercent} onChange={(event) => setRiskPercent(Number(event.target.value))} />
            <div className="range-scale"><span>1%</span><span>20%</span></div>
            <div className="calculated-result"><span>Illustrative amount</span><strong>{activeMarket.symbol}{calculatedRisk.toLocaleString("en-US", { maximumFractionDigits: 2 })}</strong><small>{activeMarket.currency} · Based on your selected example</small></div>
            <div className="calculator-warning"><ShieldCheck size={15} /> Actual limits will be taken from the selected programme&apos;s published rules.</div>
          </div>
        </div>
      </section>

      <section className="section dashboard-section" id="portal">
        <div className="page-container dashboard-layout">
          <div className="dashboard-copy">
            <span className="section-kicker">THE TRADER EXPERIENCE</span>
            <h2>Your trading.<br /><em>In clear view.</em></h2>
            <p>The Afri Funded trader portal is planned as one connected workspace for account details, performance, risk awareness, rewards and support.</p>
            <div className="dashboard-benefits">
              <div><span><Activity size={17} /></span><div><b>Performance centre</b><small>Equity, balance history and progress.</small></div></div>
              <div><span><ShieldCheck size={17} /></span><div><b>Risk monitoring</b><small>Programme-specific risk information.</small></div></div>
              <div><span><Wallet size={17} /></span><div><b>Rewards centre</b><small>Eligibility and request tracking.</small></div></div>
            </div>
            <a className="button button-outline" href="#roadmap">Explore platform roadmap <ArrowRight size={16} /></a>
          </div>
          <div className="dashboard-mock">
            <div className="mock-window-bar"><div className="window-dots"><i /><i /><i /></div><span>AFRI FUNDED / TRADER OVERVIEW</span><span className="mock-preview-label">CONCEPT PREVIEW</span></div>
            <div className="mock-body">
              <aside className="mock-sidebar"><div className="mock-mini-brand"><span>AF</span><b>AFRI FUNDED</b></div><div className="mock-side-active"><Activity size={14} /> Overview</div><div><Layers size={14} /> My accounts</div><div><TrendingUp size={14} /> Performance</div><div><Wallet size={14} /> Rewards</div><div><Users size={14} /> Referrals</div><div><CircleHelp size={14} /> Support</div><div className="mock-sidebar-bottom"><span /> Secure workspace</div></aside>
              <div className="mock-content">
                <div className="mock-welcome"><div><small>TRADER WORKSPACE</small><h3>Good day, Trader</h3><p>Your progress, in one place.</p></div><span className="mock-avatar">AF</span></div>
                <div className="mock-stats">
                  <div><small>ACCOUNT BALANCE</small><b>— —</b><span>Awaiting account connection</span></div>
                  <div><small>EQUITY</small><b>— —</b><span>Live data not connected</span></div>
                  <div><small>ACCOUNT STATUS</small><b className="mock-status">Preview</b><span>Illustrative interface</span></div>
                </div>
                <div className="mock-chart-card"><div className="mock-chart-head"><div><small>PERFORMANCE OVERVIEW</small><b>Account performance</b></div><span>DEMO VIEW</span></div><div className="mock-chart"><div className="chart-y-labels"><i>100</i><i>75</i><i>50</i><i>25</i></div><svg viewBox="0 0 520 150" preserveAspectRatio="none"><defs><linearGradient id="chartArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#cda64b" stopOpacity=".25" /><stop offset="100%" stopColor="#cda64b" stopOpacity="0" /></linearGradient></defs><path d="M0 126 C35 122 38 104 68 110 S105 87 133 96 S171 74 194 84 S235 65 261 71 S302 43 329 56 S365 32 391 43 S425 22 449 31 S486 12 520 16 L520 150 L0 150Z" fill="url(#chartArea)" /><path d="M0 126 C35 122 38 104 68 110 S105 87 133 96 S171 74 194 84 S235 65 261 71 S302 43 329 56 S365 32 391 43 S425 22 449 31 S486 12 520 16" fill="none" stroke="#cda64b" strokeWidth="2.4" /></svg></div><div className="mock-chart-axis"><span>START</span><span>PERFORMANCE DATA WILL APPEAR HERE</span><span>NOW</span></div></div>
                <div className="mock-bottom-row"><div><small>PROFIT TARGET</small><b>Programme-linked</b><span>Displayed when account is connected</span></div><div><small>DRAWDOWN MONITOR</small><b>Rule-aware</b><span>Calculated by the risk engine</span></div></div>
              </div>
            </div>
            <div className="mock-overlay-note"><Sparkles size={14} /> Illustrative interface — no live trader data</div>
          </div>
        </div>
      </section>

      <section className="section rewards-section" id="rewards">
        <div className="page-container rewards-panel">
          <div className="rewards-glow" />
          <div className="rewards-copy"><span className="section-kicker">RECOGNISING DISCIPLINED PERFORMANCE</span><h2>Your performance<br />deserves <em>recognition.</em></h2><p>Reward eligibility, verification and payment status should be easy to understand. The future rewards centre will give traders a clear view of each request, from submission to completion.</p><a className="button button-gold" href="#how-it-works">Understand the process <ArrowRight size={16} /></a></div>
          <div className="reward-steps"><div className="reward-step"><span className="reward-step-icon"><BadgeCheck size={18} /></span><div><b>Eligibility confirmed</b><small>Programme conditions met</small></div><span className="step-number">01</span></div><div className="reward-step"><span className="reward-step-icon"><LockKeyhole size={18} /></span><div><b>Verification review</b><small>Required checks completed</small></div><span className="step-number">02</span></div><div className="reward-step"><span className="reward-step-icon"><Wallet size={18} /></span><div><b>Payment processing</b><small>Request status visible</small></div><span className="step-number">03</span></div><div className="reward-step"><span className="reward-step-icon"><Check size={18} /></span><div><b>Reward completed</b><small>Verified record in history</small></div><span className="step-number">04</span></div><div className="reward-footnote">Only verified and permissioned reward records will be published.</div></div>
        </div>
      </section>

      <section className="section community-section" id="leaderboard">
        <div className="page-container community-grid">
          <article className="community-card leaderboard-card"><div className="community-card-top"><span className="section-kicker">THE AFRICAN TRADING COMMUNITY</span><Trophy size={21} /></div><h2>One continent.<br /><em>Many stories.</em></h2><p>A future leaderboard built around verified performance, fair ranking periods and trader-controlled public profiles.</p><div className="leaderboard-preview"><div className="leaderboard-head"><b>LEADERBOARD PREVIEW</b><span>COMING SOON</span></div><div className="leader-row"><span>—</span><span className="leader-flag">🇳🇬</span><span>Trader profile</span><small>Awaiting verified data</small></div><div className="leader-row"><span>—</span><span className="leader-flag">🇬🇭</span><span>Trader profile</span><small>Awaiting verified data</small></div><div className="leader-row"><span>—</span><span className="leader-flag">🇿🇦</span><span>Trader profile</span><small>Awaiting verified data</small></div></div><a className="text-link" href="#roadmap">See what&apos;s being built <ArrowRight size={16} /></a></article>
          <article className="community-card academy-card" id="academy"><div className="academy-graphic"><div className="academy-orbit" /><div className="academy-book"><BookOpen size={38} /></div><span className="academy-star star-a">✳</span><span className="academy-star star-b">✦</span></div><span className="section-kicker">AFRI FUNDED ACADEMY</span><h2>Learn with purpose.<br /><em>Grow with discipline.</em></h2><p>Trading fundamentals, risk management, psychology and MT5 education—built into a growing learning centre for African traders.</p><a className="text-link" href="#roadmap">Explore the academy roadmap <ArrowRight size={16} /></a></article>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="page-container faq-layout">
          <div className="faq-intro"><span className="section-kicker">GOOD QUESTIONS. CLEAR ANSWERS.</span><h2>Let&apos;s make<br /><em>things clear.</em></h2><p>We believe traders should understand the platform, programme terms and operating model before making a decision.</p><a className="text-link" href="mailto:hello@afrifunded.com">Contact the team <ArrowUpRight size={16} /></a></div>
          <div className="faq-list">
            {faqs.map((faq, index) => <div className={"faq-item" + (activeFaq === index ? " open" : "")} key={faq.q}><button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}><span>{faq.q}</span><span className="faq-toggle">{activeFaq === index ? "−" : "+"}</span></button>{activeFaq === index && <p>{faq.a}</p>}</div>)}
          </div>
        </div>
      </section>

      <section className="section final-cta-section" id="roadmap">
        <div className="page-container final-cta">
          <div className="cta-pattern" />
          <span className="section-kicker">THE NEXT CHAPTER STARTS HERE</span>
          <h2>Africa&apos;s talent.<br /><em>Ready for the world.</em></h2>
          <p>We&apos;re building a trading ecosystem shaped by African ambition and powered by thoughtful technology.</p>
          <a className="button button-gold" href="#home">Back to the beginning <ArrowUpRight size={17} /></a>
          <div className="cta-bottom"><span>AFRI FUNDED</span><span>FUNDING AFRICA&apos;S TRADING TALENT</span></div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-container footer-main">
          <div className="footer-brand"><Logo /><p>A Pan-African proprietary trading platform concept for ambitious traders across Nigeria, Ghana and South Africa.</p></div>
          <div className="footer-column"><b>Explore</b><a href="#programmes">Programmes</a><a href="#how-it-works">How it works</a><a href="#rules">Trading rules</a><a href="#rewards">Rewards</a></div>
          <div className="footer-column"><b>Discover</b><a href="#leaderboard">Leaderboard</a><a href="#academy">Academy</a><a href="#faq">FAQs</a><a href="mailto:hello@afrifunded.com">Contact</a></div>
          <div className="footer-column footer-market"><b>Initial markets</b>{markets.map((market) => <button key={market.code} onClick={() => selectCountry(market.code)}>{market.flag} {market.name} <span>{market.currency}</span></button>)}</div>
        </div>
        <div className="page-container footer-bottom"><span>© {new Date().getFullYear()} Afri Funded. All rights reserved.</span><span>Designed for Africa. Built for ambition.</span></div>
        <div className="page-container footer-disclaimer">Afri Funded is a developing platform concept. Programme availability, account structures, pricing, trading rules, payment methods, rewards and platform integrations are subject to confirmation and will be published before launch. Nothing on this preview should be interpreted as an offer of financial services, a guarantee of performance or a representation that live trading infrastructure is connected.</div>
      </footer>
    </main>
  );
}
