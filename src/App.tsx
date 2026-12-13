import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Instagram,
  Layers3,
  MessageCircle,
  MousePointer2,
  PanelsTopLeft,
  PencilRuler,
  Phone,
  QrCode,
  SearchCheck,
  Send,
  ShoppingBag,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  content,
  locales,
  projects,
  routeSegments,
  type Locale,
  type Page,
  type SiteContent,
} from "./content";
import { supabase } from "./lib/supabase";

const pageOrder: Array<Extract<Page, "home" | "services" | "portfolio" | "about" | "pricing" | "contact">> = [
  "home",
  "services",
  "portfolio",
  "about",
  "pricing",
  "contact",
];
const serviceIcons = [
  Code2,
  MousePointer2,
  ShoppingBag,
  PanelsTopLeft,
  PencilRuler,
  QrCode,
  SearchCheck,
  Target,
];
const nextMoveIcons = [Code2, ShoppingBag, PencilRuler, Layers3];
const packageCardStyles = ["starter", "professional", "premium", "custom"] as const;
const whatsappUrl = "https://wa.me/212635410706";
const instagramUrl = "https://www.instagram.com/aveniq.bolt/";
const revealEase = [0.65, 0, 0.35, 1] as const;

function homePath(locale: Locale) {
  return `/${locale}`;
}

function pagePath(locale: Locale, page: Page) {
  const segment = routeSegments[locale][page];
  return segment ? `/${locale}/${segment}` : homePath(locale);
}

function LocaleFlag({ locale }: { locale: Locale }) {
  if (locale === "fr") {
    return (
      <svg className="language-flag" viewBox="0 0 18 12" aria-hidden="true">
        <rect width="6" height="12" fill="#002395" />
        <rect x="6" width="6" height="12" fill="#fff" />
        <rect x="12" width="6" height="12" fill="#ed2939" />
      </svg>
    );
  }

  if (locale === "en") {
    return (
      <svg className="language-flag" viewBox="0 0 18 12" aria-hidden="true">
        <rect width="18" height="12" fill="#012169" />
        <path d="M0 0 18 12M18 0 0 12" stroke="#fff" strokeWidth="3" />
        <path d="M0 0 18 12M18 0 0 12" stroke="#c8102e" strokeWidth="1.1" />
        <path d="M9 0v12M0 6h18" stroke="#fff" strokeWidth="4.4" />
        <path d="M9 0v12M0 6h18" stroke="#c8102e" strokeWidth="2.2" />
      </svg>
    );
  }

  return <img className="language-flag" src="/images/flag-saudi.svg" alt="" aria-hidden="true" />;
}

function pageFromPath(locale: Locale, path: string): Page | null {
  const normalized = path.replace(/^\/+|\/+$/g, "");
  const entry = Object.entries(routeSegments[locale]).find(
    ([, segment]) => segment === normalized,
  );
  return entry ? (entry[0] as Page) : normalized ? null : "home";
}

function preferredLocale(): Locale {
  const stored = window.localStorage.getItem("aveniq-locale");
  return locales.includes(stored as Locale)
    ? (stored as Locale)
    : navigator.language.toLowerCase().startsWith("ar")
      ? "ar"
      : navigator.language.toLowerCase().startsWith("en")
        ? "en"
        : "fr";
}

function RootRedirect() {
  return <Navigate to={homePath(preferredLocale())} replace />;
}

export default function App() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const timer = window.setTimeout(
      () => setPreloaderVisible(false),
      reduceMotion ? 0 : 1500,
    );
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/:locale/*" element={<LocalizedSite />} />
        <Route path="*" element={<NotFound locale="fr" />} />
      </Routes>
      <AnimatePresence>
        {preloaderVisible && <WebsitePreloader reduceMotion={reduceMotion} />}
      </AnimatePresence>
    </>
  );
}

function WebsitePreloader({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.div
      className="site-preloader"
      role="status"
      aria-label="Loading AVENIQ"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.7, ease: revealEase }}
    >
      <motion.img
        className="site-preloader-logo"
        src="/images/aveniq-mark.png"
        alt=""
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 1.05,
          delay: 0,
          ease: revealEase,
        }}
      />
    </motion.div>
  );
}

function LocalizedSite() {
  const { locale: localeParam, "*": remainder = "" } = useParams();
  const locale = locales.includes(localeParam as Locale)
    ? (localeParam as Locale)
    : null;
  const location = useLocation();
  const page = locale ? pageFromPath(locale, remainder) : null;

  useEffect(() => {
    if (locale && page) {
      window.localStorage.setItem("aveniq-locale", locale);
      document.documentElement.lang = locale;
      document.documentElement.dir = content[locale].dir;
      const copy = content[locale];
      const pageTitles: Record<Page, string> = {
        home: "AVENIQ — Beyond Digital.",
        services: copy.services.title,
        portfolio: copy.portfolio.title,
        about: copy.about.title,
        pricing: copy.pricing.title,
        contact: copy.contact.title,
        privacy: copy.legal.privacyTitle,
        cookies: copy.legal.cookiesTitle,
        terms: copy.legal.termsTitle,
        legal: copy.legal.noticeTitle,
      };
      const descriptions: Record<Page, string> = {
        home: copy.hero.intro,
        services: copy.services.intro,
        portfolio: copy.portfolio.intro,
        about: copy.about.body,
        pricing: copy.pricing.intro,
        contact: copy.contact.intro,
        privacy: copy.legal.placeholder,
        cookies: copy.legal.placeholder,
        terms: copy.legal.termsSupplied,
        legal: copy.legal.placeholder,
      };
      document.title =
        page === "home" ? pageTitles[page] : `${pageTitles[page]} — AVENIQ`;
      const descriptionMeta = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]',
      );
      if (descriptionMeta) descriptionMeta.content = descriptions[page];
    }
  }, [locale, page]);

  if (!locale) return <Navigate to="/fr" replace />;
  if (!page) return <NotFound locale={locale} />;

  const copy = content[locale];
  return (
    <div className={`site-shell locale-${locale}`} dir={copy.dir}>
      <Header locale={locale} page={page} copy={copy} />
      <main id="main">
        {page === "home" && <HomePage locale={locale} copy={copy} />}
        {page === "services" && (
          <StandalonePage eyebrow={copy.services.eyebrow} title={copy.services.title}>
            <ServicesSection locale={locale} copy={copy} fullPage />
            <ContactCallout locale={locale} copy={copy} />
          </StandalonePage>
        )}
        {page === "portfolio" && (
          <StandalonePage eyebrow={copy.portfolio.eyebrow} title={copy.portfolio.title}>
            <PortfolioSection copy={copy} fullPage />
            <ContactCallout locale={locale} copy={copy} />
          </StandalonePage>
        )}
        {page === "about" && (
          <StandalonePage eyebrow={copy.about.eyebrow} title={copy.about.title}>
            <AboutSection locale={locale} copy={copy} fullPage />
            <ProcessSection copy={copy} />
            <ContactCallout locale={locale} copy={copy} />
          </StandalonePage>
        )}
        {page === "pricing" && (
          <StandalonePage eyebrow={copy.pricing.eyebrow} title={copy.pricing.title}>
            <PricingSection locale={locale} copy={copy} fullPage />
            <ContactCallout locale={locale} copy={copy} />
          </StandalonePage>
        )}
        {page === "contact" && (
          <StandalonePage eyebrow={copy.contact.eyebrow} title={copy.contact.title}>
            <ContactSection copy={copy} fullPage />
          </StandalonePage>
        )}
        {["privacy", "cookies", "terms", "legal"].includes(page) && (
          <LegalPage
            locale={locale}
            page={page as Extract<Page, "privacy" | "cookies" | "terms" | "legal">}
            copy={copy}
          />
        )}
      </main>
      <Footer locale={locale} copy={copy} />
      <FloatingContact copy={copy} />
      <BackToTop />
      {location.hash && <HashScroll hash={location.hash} />}
    </div>
  );
}

function HashScroll({ hash }: { hash: string }) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [hash]);
  return null;
}

function Header({
  locale,
  page,
  copy,
}: {
  locale: Locale;
  page: Page;
  copy: SiteContent;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const navigate = useNavigate();
  const { search, hash } = useLocation();
  const home = page === "home";

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const focusTimer = window.setTimeout(() => firstMenuLinkRef.current?.focus(), 80);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      window.requestAnimationFrame(() => menuToggleRef.current?.focus());
    };
  }, [menuOpen]);

  function changeLanguage(nextLocale: Locale) {
    window.localStorage.setItem("aveniq-locale", nextLocale);
    document.documentElement.lang = nextLocale;
    document.documentElement.dir = content[nextLocale].dir;
    navigate(`${pagePath(nextLocale, page)}${search}${hash}`);
    setLanguageOpen(false);
    setMenuOpen(false);
  }

  return (
    <header
      className={`site-header ${menuOpen ? "site-header-menu-open" : ""} ${home ? "header-over-hero" : "header-light"}`}
    >
      <div className="header-inner">
        <Link
          className="brand"
          to={homePath(locale)}
          aria-label="AVENIQ"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark />
        </Link>
        <nav
          id="primary-navigation"
          className={`main-nav ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main"
        >
          {pageOrder.map((item, index) => (
            <Link
              key={item}
              ref={index === 0 ? firstMenuLinkRef : undefined}
              className={page === item ? "nav-link nav-link-active" : "nav-link"}
              to={pagePath(locale, item)}
              onClick={() => setMenuOpen(false)}
            >
              {copy.nav[item]}
            </Link>
          ))}
          <div className="mobile-nav-socials">
            <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label={copy.footer.instagram}>
              <Instagram size={22} aria-hidden="true" />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={copy.footer.whatsapp}>
              <MessageCircle size={22} aria-hidden="true" />
            </a>
          </div>
        </nav>
        <div className="header-actions">
          <div className="language-wrap">
            <button
              className="language-trigger"
              type="button"
              onClick={() => setLanguageOpen((open) => !open)}
              aria-expanded={languageOpen}
              aria-label={copy.language}
            >
              <LocaleFlag locale={locale} />
              <span>{copy.shortLanguage}</span>
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            {languageOpen && (
              <div className="language-menu">
                {locales.map((item) => (
                  <button
                    key={item}
                    className={item === locale ? "language-option selected" : "language-option"}
                    type="button"
                    lang={item}
                    onClick={() => changeLanguage(item)}
                  >
                    <span className="language-option-label">
                      <LocaleFlag locale={item} />
                      <span>{content[item].language}</span>
                    </span>
                    {item === locale && <Check size={14} aria-hidden="true" />}
                  </button>
                ))}
              </div>
            )}
          </div>
          <Link
            className="button button-red desktop-quote"
            to={`${pagePath(locale, "contact")}#contact-form`}
          >
            {copy.nav.quote}
          </Link>
          <button
            ref={menuToggleRef}
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.menu}
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={`menu-toggle-mark ${menuOpen ? "menu-toggle-mark-open" : ""}`} aria-hidden="true">
              <span className="menu-toggle-line menu-toggle-line-first" />
              <span className="menu-toggle-line menu-toggle-line-second" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

function HomePage({ locale, copy }: { locale: Locale; copy: SiteContent }) {
  return (
    <div className="home-page">
      <div className="home-visual">
        <Hero locale={locale} copy={copy} />
        <NextMoveSection locale={locale} copy={copy} />
      </div>
      <AboutSection locale={locale} copy={copy} />
      <ServicesSection locale={locale} copy={copy} />
      <PricingSection locale={locale} copy={copy} />
      <PortfolioSection copy={copy} />
      <ProcessSection copy={copy} />
      <FaqSection copy={copy} />
    </div>
  );
}

function Hero({ locale, copy }: { locale: Locale; copy: SiteContent }) {
  return (
    <section className="hero-section">
      <div className="page-width hero-content">
        <ContentBlock className="hero-copy" direction="left">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-dot" />
            {copy.hero.eyebrow}
          </p>
          <h1>{copy.hero.headline}</h1>
          <p className="hero-intro">{copy.hero.intro}</p>
          <div className="hero-actions">
            <Link className="button button-red" to={pagePath(locale, "services")}>
              {copy.hero.primary}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              className="button button-outline-light"
              to={`${pagePath(locale, "contact")}#contact-form`}
            >
              {copy.hero.secondary}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="hero-footnote">
            <span />
            {copy.hero.trust}
          </div>
        </ContentBlock>
      </div>
    </section>
  );
}

function NextMoveSection({ locale, copy }: { locale: Locale; copy: SiteContent }) {
  return (
    <section className="next-move-section">
      <div className="page-width next-move-inner">
        <div className="next-move-intro">
          <ContentBlock className="next-move-heading" direction="left">
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" />
              {copy.nextMove.eyebrow}
            </p>
            <h2 className={locale === "ar" ? "next-move-heading-arabic" : undefined}>
              {locale === "ar" ? (
                <>
                  <span>الخطوة</span>
                  <br />
                  <span>التالية</span>
                </>
              ) : (
                <>
                  THE <span>NEXT</span>
                  <br />
                  MOVE<span className="next-move-period">.</span>
                </>
              )}
            </h2>
          </ContentBlock>
          <ContentBlock className="next-move-summary" delay={0.08} direction="right">
            <p>{copy.nextMove.description}</p>
            <Link
              className="button button-red next-move-cta"
              to={`${pagePath(locale, "contact")}#contact-form`}
            >
              {copy.nextMove.cta}
            </Link>
          </ContentBlock>
        </div>
        <div className="next-move-services">
          {copy.nextMove.services.map((service, index) => {
            const Icon = nextMoveIcons[index];
            return (
              <ContentBlock
                className="next-move-card-wrap"
                key={service.id}
                delay={index * 0.09}
                direction={index % 2 === 0 ? "left" : "right"}
              >
                <Link
                  className={`next-move-card next-move-card-${service.id}`}
                  to={`${pagePath(locale, "contact")}?service=${service.id}#contact-form`}
                  aria-label={`${copy.nextMove.select}: ${service.title}`}
                >
                  <span className="next-move-card-top">
                    <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                    <ArrowUpRight
                      className="next-move-card-arrow"
                      size={18}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="next-move-card-title">{service.title}</span>
                  <span className="next-move-card-description">{service.description}</span>
                  <span className="next-move-card-action">
                    {copy.nextMove.select}
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </ContentBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  intro,
  light = false,
  align = "center",
  direction = "up",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  light?: boolean;
  align?: "center" | "left";
  direction?: "left" | "right" | "up";
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const offset =
    direction === "left"
      ? { x: -64, y: 0 }
      : direction === "right"
        ? { x: 64, y: 0 }
        : { x: 0, y: 56 };
  const itemVariants = {
    hidden: reduceMotion ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...offset },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.95,
        ease: revealEase,
      },
    },
  };

  return (
    <motion.div
      className={`section-heading ${align === "left" ? "heading-left" : ""}`}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: reduceMotion ? 0 : 0.075 },
        },
      }}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.p className={`eyebrow ${light ? "eyebrow-light" : ""}`} variants={itemVariants}>
        {eyebrow}
      </motion.p>
      <motion.h2 variants={itemVariants}>{title}</motion.h2>
      {intro && (
        <motion.p className="section-intro" variants={itemVariants}>
          {intro}
        </motion.p>
      )}
    </motion.div>
  );
}

function ContentBlock({
  children,
  className = "",
  delay = 0,
  direction = "up",
  hoverY,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "left" | "right" | "up";
  hoverY?: number;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const initialOffset =
    direction === "left"
      ? { x: -64, y: 0 }
      : direction === "right"
        ? { x: 64, y: 0 }
        : { x: 0, y: 56 };

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      whileHover={
        hoverY !== undefined && !reduceMotion
          ? { y: hoverY, transition: { duration: 0.18 } }
          : undefined
      }
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: reduceMotion ? 0 : 0.95,
        delay: reduceMotion ? 0 : delay,
        ease: revealEase,
      }}
    >
      {children}
    </motion.div>
  );
}

function AboutSection({
  locale,
  copy,
  fullPage = false,
}: {
  locale: Locale;
  copy: SiteContent;
  fullPage?: boolean;
}) {
  return (
    <section className={`section about-section ${fullPage ? "section-page" : ""}`} id="about">
      <div className="page-width about-grid">
        <div className="about-copy">
          <SectionHeading
            eyebrow={copy.about.eyebrow}
            title={copy.about.title}
            align="left"
            direction="left"
          />
          <ContentBlock className="about-copy-body" direction="left">
            <p className="body-copy">{copy.about.body}</p>
            <ul className="check-list">
              {copy.about.points.map((point) => (
                <li key={point}>
                  <span className="check-mark">
                    <Check size={14} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Link className="text-link" to={pagePath(locale, "about")}>
              {copy.about.cta}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </ContentBlock>
        </div>
        <AboutVisual alt={copy.about.imageAlt} />
      </div>
    </section>
  );
}

function AboutVisual({ alt }: { alt: string }) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      className="about-visual"
      initial={reduceMotion ? false : { opacity: 0, x: 64 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.95, ease: revealEase }}
    >
      <motion.img
        className="about-visual-image"
        src="/images/aveniq-about-workspace.png"
        alt={alt}
        loading="lazy"
        decoding="async"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 0.95, ease: revealEase }}
      />
    </motion.div>
  );
}

function ServicesSection({
  locale,
  copy,
  fullPage = false,
}: {
  locale: Locale;
  copy: SiteContent;
  fullPage?: boolean;
}) {
  return (
    <section className={`section services-section ${fullPage ? "section-page" : ""}`} id="services">
      <div className="page-width">
        <SectionHeading
          eyebrow={copy.services.eyebrow}
          title={copy.services.title}
          intro={copy.services.intro}
        />
        <div className="services-grid">
          {copy.services.items.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <ContentBlock
                key={service.title}
                className="service-card"
                delay={index * 0.09}
                direction={index % 2 === 0 ? "left" : "right"}
                hoverY={-2}
              >
                <span className="service-icon">
                  <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-card-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </ContentBlock>
            );
          })}
        </div>
        {!fullPage && (
          <ContentBlock className="section-action" delay={0.12}>
            <Link className="button button-dark" to={pagePath(locale, "services")}>
              {copy.services.cta}
            </Link>
          </ContentBlock>
        )}
      </div>
    </section>
  );
}

function PricingSection({
  locale,
  copy,
  fullPage = false,
}: {
  locale: Locale;
  copy: SiteContent;
  fullPage?: boolean;
}) {
  return (
    <section className={`section pricing-section ${fullPage ? "section-page" : ""}`} id="pricing">
      <div className="page-width">
        {fullPage ? (
          <ContentBlock className="pricing-intro-reveal">
            <p className="pricing-page-intro">{copy.pricing.intro}</p>
          </ContentBlock>
        ) : (
          <SectionHeading
            eyebrow={copy.pricing.eyebrow}
            title={copy.pricing.title}
            intro={copy.pricing.intro}
          />
        )}
        <div className="pricing-grid">
          {copy.pricing.packages.map((plan, index) => (
            <ContentBlock
              key={plan.name}
              className={`price-card price-card-${packageCardStyles[index]} ${index === 2 ? "price-card-featured" : ""}`}
              delay={index * 0.09}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              {index === 2 && (
                <span className="popular-ribbon">
                  <span>{copy.pricing.popular}</span>
                </span>
              )}
              <div className="price-card-header">
                <div className="price-card-top">
                  <h3>{plan.name}</h3>
                  <p>{plan.description}</p>
                </div>
              </div>
              <div className="price-card-body">
                <div className="price-card-value">
                  {plan.price ? (
                    <>
                      <span className="price-currency">MAD</span>
                      <strong>{plan.price}</strong>
                    </>
                  ) : (
                    <strong className="custom-price">{copy.pricing.customPrice}</strong>
                  )}
                </div>
                <ul className="feature-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  className="button button-dark price-cta"
                  to={`${pagePath(locale, "contact")}?plan=${encodeURIComponent(plan.name)}#contact-form`}
                >
                  {copy.pricing.choose}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </ContentBlock>
          ))}
        </div>
        <ContentBlock className="conditions-panel" delay={0.1}>
          <div className="conditions-heading">
            <span className="conditions-icon">
              <Check size={16} aria-hidden="true" />
            </span>
            <h3>{copy.pricing.conditionsTitle}</h3>
          </div>
          <ul className="conditions-list">
            {copy.pricing.conditions.map((condition) => (
              <li key={condition}>{condition}</li>
            ))}
          </ul>
          <p className="conditions-note">{copy.pricing.note}</p>
        </ContentBlock>
      </div>
    </section>
  );
}

function PortfolioSection({
  copy,
  fullPage = false,
}: {
  copy: SiteContent;
  fullPage?: boolean;
}) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className={`section portfolio-section ${fullPage ? "section-page" : ""}`} id="portfolio">
      <div className="page-width">
        <SectionHeading
          eyebrow={copy.portfolio.eyebrow}
          title={copy.portfolio.title}
          intro={copy.portfolio.intro}
        />
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <ContentBlock
              key={project.url}
              className={`project-card project-card-${index + 1}`}
              delay={index * 0.09}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <a
                className="project-preview"
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${copy.portfolio.visit}: ${project.host}`}
              >
                <motion.div
                  className="project-preview-image"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: reduceMotion ? 0 : 0.95, ease: revealEase }}
                >
                  <img
                    src={`https://s.wordpress.com/mshots/v1/${encodeURIComponent(project.url)}?w=1200`}
                    alt={`${project.host} website preview`}
                    loading="lazy"
                    decoding="async"
                  />
                </motion.div>
                <span className="project-preview-overlay">
                  <span>{project.index} / 05</span>
                  <ArrowUpRight size={23} aria-hidden="true" />
                </span>
              </a>
              <div className="project-caption">
                <div>
                  <span className="project-category">{copy.portfolio.labels[index]}</span>
                  <h3>{project.host}</h3>
                </div>
                <a
                  className="project-visit"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${copy.portfolio.visit}: ${project.host}`}
                >
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </ContentBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection({ copy }: { copy: SiteContent }) {
  return (
    <section className="section process-section" id="process">
      <div className="page-width">
        <SectionHeading
          eyebrow={copy.workflow.eyebrow}
          title={copy.workflow.title}
          light
        />
        <div className="process-grid">
          {copy.workflow.steps.map((step, index) => (
            <ContentBlock
              className="process-step"
              key={step.title}
              delay={index * 0.09}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <div className="process-number">
                <span>0{index + 1}</span>
                <span className="process-number-line" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </ContentBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection({ copy }: { copy: SiteContent }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section className="section faq-section" id="faq">
      <div className="page-width">
        <SectionHeading eyebrow={copy.faq.eyebrow} title={copy.faq.title} />
        <div className="faq-list">
          {copy.faq.items.map((item, index) => {
            const open = openIndex === index;
            return (
              <ContentBlock
                className={`faq-item ${open ? "faq-item-open" : ""}`}
                key={item.question}
                delay={index * 0.07}
              >
                <button
                  className="faq-question"
                  type="button"
                  aria-expanded={open}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="faq-number">0{index + 1}</span>
                  <span>{item.question}</span>
                  <span className="faq-toggle">{open ? <X size={17} /> : <span>+</span>}</span>
                </button>
                {open && (
                  <p className="faq-answer" id={`faq-answer-${index}`}>
                    {item.answer}
                  </p>
                )}
              </ContentBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactCallout({
  locale,
  copy,
}: {
  locale: Locale;
  copy: SiteContent;
}) {
  return (
    <section className="contact-callout">
      <div className="page-width callout-inner">
        <ContentBlock className="callout-copy" direction="left">
          <p className="eyebrow eyebrow-light">{copy.contact.eyebrow}</p>
          <h2>{copy.contact.title}</h2>
        </ContentBlock>
        <ContentBlock className="callout-action" direction="right">
          <Link className="button button-white" to={`${pagePath(locale, "contact")}#contact-form`}>
            {copy.nav.quote}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </ContentBlock>
      </div>
    </section>
  );
}

function ContactSection({
  copy,
  fullPage = false,
}: {
  copy: SiteContent;
  fullPage?: boolean;
}) {
  return (
    <section className={`section contact-section ${fullPage ? "section-page" : ""}`} id="contact">
      <div className="page-width contact-grid">
        <div className="contact-copy">
          <SectionHeading
            eyebrow={copy.contact.eyebrow}
            title={copy.contact.title}
            intro={copy.contact.intro}
            align="left"
            direction="left"
          />
          <ContentBlock className="contact-details" direction="left">
            <div className="contact-direct">
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                <span className="contact-icon"><WhatsAppLogo /></span>
                <span>
                  <small>{copy.contact.whatsapp}</small>
                  <strong>+212 635-410706</strong>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={instagramUrl} target="_blank" rel="noreferrer">
                <span className="contact-icon">
                  <Instagram size={17} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span>
                  <small>{copy.contact.instagram}</small>
                  <strong>@aveniq.bolt</strong>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <p className="contact-brand-note">AVENIQ <span>— Beyond Digital.</span></p>
          </ContentBlock>
        </div>
        <ContentBlock className="contact-form-panel" direction="right">
          <ContactForm copy={copy} />
          <p className="privacy-note">{copy.contact.privacyNote}</p>
        </ContentBlock>
      </div>
      <span className="contact-watermark" aria-hidden="true">A</span>
    </section>
  );
}

function WhatsAppLogo() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.438-9.886 9.892-9.886 2.642.001 5.123 1.03 6.99 2.898a9.83 9.83 0 0 1 2.892 6.997c-.003 5.45-4.44 9.883-9.891 9.883m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c-.001 2.096.547 4.142 1.588 5.946L0 24l6.335-1.661a11.88 11.88 0 0 0 5.709 1.453h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.478-8.411Z" />
    </svg>
  );
}

function ContactForm({
  copy,
}: {
  copy: SiteContent;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "config">("idle");
  const [errorText, setErrorText] = useState("");
  const startedAt = useRef(Date.now());
  const { search } = useLocation();
  const selectedPlan = new URLSearchParams(search).get("plan");
  const selectedServiceId = new URLSearchParams(search).get("service");
  const selectedService = copy.nextMove.services.find(
    (service) => service.id === selectedServiceId,
  );

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    if (String(values.get("website") ?? "").trim()) return;
    if (Date.now() - startedAt.current < 1200) {
      setErrorText(copy.contact.failure);
      setStatus("error");
      return;
    }
    if (!supabase) {
      setStatus("config");
      return;
    }

    setStatus("sending");
    setErrorText("");
    const { error } = await supabase.from("contact_submissions").insert({
      name: String(values.get("name") ?? "").trim(),
      phone: String(values.get("phone") ?? "").trim() || null,
      email: String(values.get("email") ?? "").trim(),
      service: String(values.get("service") ?? "") || null,
      message: String(values.get("message") ?? "").trim(),
    });

    if (error) {
      console.error("Contact form submission failed:", error.message);
      setErrorText(copy.contact.failure);
      setStatus("error");
      return;
    }

    form.reset();
    startedAt.current = Date.now();
    setStatus("success");
  }

  const notice =
    status === "success"
      ? copy.contact.success
      : status === "config"
        ? copy.contact.config
        : status === "error"
          ? errorText
          : "";

  return (
    <form
      className="contact-form"
      onSubmit={submitForm}
      id="contact-form"
    >
      <div className="form-heading">
        <span className="form-kicker">AVENIQ / CONTACT</span>
        <h2>{copy.contact.formTitle}</h2>
      </div>
      {selectedPlan && (
        <p className="selected-plan">
          <span>{copy.pricing.selected}</span>
          <strong>{selectedPlan}</strong>
        </p>
      )}
      {selectedService && (
        <p className="selected-plan">
          <span>{copy.contact.serviceSelected}</span>
          <strong>{selectedService.title}</strong>
        </p>
      )}
      <label className="honeypot-field" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="form-row">
        <label>
          <span>{copy.contact.name}</span>
          <input name="name" type="text" autoComplete="name" required minLength={2} maxLength={120} />
        </label>
        <label>
          <span>{copy.contact.phone}</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </label>
      </div>
      <label>
        <span>{copy.contact.email}</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        <span>{copy.contact.serviceLabel}</span>
        <select name="service" defaultValue={selectedService?.id ?? ""}>
          <option value="">{copy.contact.servicePlaceholder}</option>
          {copy.nextMove.services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>{copy.contact.message}</span>
        <textarea name="message" rows={4} required minLength={10} maxLength={5000} />
      </label>
      <button className="button button-dark form-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? copy.contact.sending : copy.contact.submit}
        <ArrowRight size={16} aria-hidden="true" />
      </button>
      <p
        className={`form-notice ${status === "error" || status === "config" ? "form-notice-error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {notice}
      </p>
    </form>
  );
}

function StandalonePage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="interior-page">
      <section className="interior-hero">
        <ContentBlock className="page-width interior-hero-inner" direction="left">
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1>{title}</h1>
          <span className="interior-rule" />
        </ContentBlock>
      </section>
      {children}
    </div>
  );
}

function LegalPage({
  locale,
  page,
  copy,
}: {
  locale: Locale;
  page: Extract<Page, "privacy" | "cookies" | "terms" | "legal">;
  copy: SiteContent;
}) {
  const titleMap = {
    privacy: copy.legal.privacyTitle,
    cookies: copy.legal.cookiesTitle,
    terms: copy.legal.termsTitle,
    legal: copy.legal.noticeTitle,
  };
  return (
    <div className="interior-page legal-page">
      <section className="interior-hero">
        <ContentBlock className="page-width interior-hero-inner" direction="left">
          <p className="eyebrow eyebrow-light">AVENIQ / LEGAL</p>
          <h1>{titleMap[page]}</h1>
          <span className="interior-rule" />
        </ContentBlock>
      </section>
      <section className="section">
        <ContentBlock className="page-width legal-content" direction="left">
          <div className="legal-placeholder">
            <span className="legal-alert"><Sparkles size={18} /></span>
            <div>
              <h2>{copy.legal.placeholderTitle}</h2>
              <p>{copy.legal.placeholder}</p>
            </div>
          </div>
          <div className="legal-details">
            <p>{copy.legal.owner}</p>
            <p>{copy.legal.registration}</p>
            <p>{copy.legal.address}</p>
            <p>{copy.legal.email}</p>
          </div>
          {page === "terms" && (
            <div className="legal-terms">
              <h2>{copy.legal.termsSuppliedTitle}</h2>
              <p>{copy.legal.termsSupplied}</p>
              <ul className="conditions-list">
                {copy.pricing.conditions.map((condition) => (
                  <li key={condition}>{condition}</li>
                ))}
              </ul>
            </div>
          )}
          <Link className="text-link" to={homePath(locale)}>
            <ArrowLeft size={16} aria-hidden="true" />
            {copy.legal.back}
          </Link>
        </ContentBlock>
      </section>
    </div>
  );
}

function Footer({ locale, copy }: { locale: Locale; copy: SiteContent }) {
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="brand brand-footer" to={homePath(locale)} aria-label="AVENIQ">
              <BrandMark />
              <span className="footer-brand-name">AVENIQ</span>
            </Link>
            <p>{copy.footer.description}</p>
          </div>
          <div className="footer-navigation">
            <FooterLinks
              locale={locale}
              copy={copy}
              title={copy.footer.pages}
              pages={["home", "about", "portfolio", "pricing", "contact"]}
            />
            <div className="footer-links">
              <h3>{copy.footer.legal}</h3>
              {(["terms", "privacy", "cookies", "legal"] as const).map((page) => (
                <Link key={page} to={pagePath(locale, page)}>
                  {copy.legal[`${page === "privacy" ? "privacy" : page === "cookies" ? "cookies" : page === "terms" ? "terms" : "notice"}Title`]}
                </Link>
              ))}
            </div>
          </div>
          <div className="footer-links footer-services">
            <h3>{copy.footer.services}</h3>
            {copy.services.items.map((service) => (
              <Link key={service.title} to={`${pagePath(locale, "services")}#services`}>
                {service.title}
              </Link>
            ))}
          </div>
          <div className="footer-contact">
            <h3>{copy.footer.contact}</h3>
            <a className="footer-contact-link" href="tel:+212635410706">
              <span className="footer-contact-icon">
                <Phone size={20} aria-hidden="true" />
              </span>
              <span className="footer-contact-copy">
                <span className="footer-contact-label">{copy.footer.phone}</span>
                <bdi className="footer-contact-value" dir="ltr">+212 635-410706</bdi>
              </span>
            </a>
            <a className="footer-contact-link" href={whatsappUrl} target="_blank" rel="noreferrer">
              <span className="footer-contact-icon">
                <MessageCircle size={20} aria-hidden="true" />
              </span>
              <span className="footer-contact-copy">
                <span className="footer-contact-label">{copy.footer.whatsapp}</span>
                <bdi className="footer-contact-value" dir="ltr">+212 635-410706</bdi>
              </span>
            </a>
            <a className="footer-contact-link" href={instagramUrl} target="_blank" rel="noreferrer">
              <span className="footer-contact-icon">
                <Instagram size={20} aria-hidden="true" />
              </span>
              <span className="footer-contact-copy">
                <span className="footer-contact-label">{copy.footer.instagram}</span>
                <bdi className="footer-contact-value" dir="ltr">@aveniq.bolt</bdi>
              </span>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} AVENIQ. {copy.footer.rights}</span>
          <div className="footer-bottom-socials">
            <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label={copy.footer.instagram}>
              <Instagram size={18} aria-hidden="true" />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={copy.footer.whatsapp}>
              <MessageCircle size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({
  locale,
  copy,
  title,
  pages,
}: {
  locale: Locale;
  copy: SiteContent;
  title: string;
  pages: Page[];
}) {
  return (
    <div className="footer-links">
      <h3>{title}</h3>
      {pages.map((page) => (
        <Link key={page} to={pagePath(locale, page)}>
          {copy.nav[page as keyof typeof copy.nav]}
        </Link>
      ))}
    </div>
  );
}

function FloatingContact({ copy }: { copy: SiteContent }) {
  return (
    <a
      className="floating-contact"
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={copy.contact.whatsapp}
      title={copy.contact.whatsapp}
    >
      <Send size={19} aria-hidden="true" />
    </a>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 560);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <button
      className={`back-to-top ${visible ? "back-to-top-visible" : ""}`}
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      tabIndex={visible ? 0 : -1}
    >
      <ArrowDown size={17} aria-hidden="true" />
    </button>
  );
}

function NotFound({ locale }: { locale: Locale }) {
  const copy = content[locale];
  return (
    <div className="not-found-page" dir={copy.dir}>
      <Link className="brand" to={homePath(locale)} aria-label="AVENIQ">
        <BrandMark />
      </Link>
      <span className="not-found-code">404</span>
      <p className="eyebrow">{copy.notFound.eyebrow}</p>
      <h1>{copy.notFound.title}</h1>
      <p>{copy.notFound.text}</p>
      <Link className="button button-red" to={homePath(locale)}>
        {copy.notFound.cta}
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}

function BrandMark() {
  return (
    <img
      className="brand-symbol"
      src="/images/aveniq-mark.png"
      alt=""
      aria-hidden="true"
      width="48"
      height="36"
    />
  );
}
