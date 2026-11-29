import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Moon, Sun } from 'lucide-react';
import { Language, projects, services, translations } from '@/data';

type Theme = 'dark' | 'light';
type Page = 'home' | 'projects' | 'services' | 'pricing' | 'contact' | 'faq';

const pageIndexes: Page[] = ['home', 'services', 'projects', 'pricing', 'contact'];
const languages: Language[] = ['fr', 'en', 'ar'];
const projectCategories = ['Web', 'Branding', 'Social'] as const;
const whatsappNumber = '212718738080';
const whatsappDisplay = '+212 718 738080';
const instagramHandle = '@noviq.digital_';
const instagramUrl = 'https://instagram.com/noviq.digital_';
function Logo() {
  return <img className="logo" src="/aveniq-logo-transparent.png" alt="Aveniq" />;
}

function WhatsAppIcon() {
  return (
    <svg className="contact-icon whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.875 1.213 3.074c.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.987 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.89c0 2.096.547 4.141 1.588 5.945L.057 24l6.335-1.662a11.933 11.933 0 0 0 5.653 1.441h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.398z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="contact-icon instagram-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle className="instagram-dot" cx="17.5" cy="6.5" r="1" />
    </svg>
  );
}

function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('aveniq-lang');
    return languages.includes(saved as Language) ? saved as Language : 'fr';
  });
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('aveniq-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [page, setPage] = useState<Page>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileLanguageOpen, setMobileLanguageOpen] = useState(false);
  const mobileLanguagePickerRef = useRef<HTMLDivElement>(null);
  const mobileLanguageToggleRef = useRef<HTMLButtonElement>(null);
  const t = translations[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    localStorage.setItem('aveniq-lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  useEffect(() => {
    localStorage.setItem('aveniq-theme', theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.title = t.metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.metaDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.metaTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t.metaDescription);
  }, [t]);

  useEffect(() => {
    if (!mobileLanguageOpen) return;

    const picker = mobileLanguagePickerRef.current;
    const firstOption = picker?.querySelector<HTMLButtonElement>('[role="menuitem"]');
    firstOption?.focus();

    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !picker?.contains(event.target)) {
        setMobileLanguageOpen(false);
      }
    };

    const onFocusIn = (event: FocusEvent) => {
      if (event.target instanceof Node && !picker?.contains(event.target)) {
        setMobileLanguageOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileLanguageOpen(false);
        mobileLanguageToggleRef.current?.focus();
        return;
      }

      const options = Array.from(picker?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? []);
      const activeIndex = options.indexOf(document.activeElement as HTMLButtonElement);
      if (activeIndex < 0) return;

      let nextIndex = activeIndex;
      if (event.key === 'ArrowDown') nextIndex = (activeIndex + 1) % options.length;
      if (event.key === 'ArrowUp') nextIndex = (activeIndex - 1 + options.length) % options.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = options.length - 1;
      if (nextIndex !== activeIndex) {
        event.preventDefault();
        options[nextIndex]?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileLanguageOpen]);

  const navigate = (next: Page) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand-button" onClick={() => navigate('home')} aria-label={t.homeLinkLabel}>
          <Logo />
          <span>aveniq</span>
        </button>
        <nav className="nav-links" aria-label={t.primaryNavLabel}>
          {t.nav.slice(0, 4).map((label, index) => {
            const target = pageIndexes[index];
            return (
              <button
                type="button"
                key={target}
                aria-current={page === target ? 'page' : undefined}
                onClick={() => navigate(target)}
              >
                {label}
              </button>
            );
          })}
        </nav>
        <div className="header-actions">
          <div className="header-tool-group">
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={t.themeLabel}
              aria-pressed={theme === 'dark'}
            >
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={t.menuLabel}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen(open => !open)}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
              >
                <line x1="6" y1="9" x2="18" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="6" y1="15" x2="18" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="language-picker" role="group" aria-label={t.languageLabel}>
            {languages.map((code, index) => (
              <span className="language-option" key={code}>
                {index > 0 && <span aria-hidden="true">/</span>}
                <button
                  type="button"
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                >
                  {code.toUpperCase()}
                </button>
              </span>
            ))}
          </div>
          <div className="mobile-language-picker" ref={mobileLanguagePickerRef}>
            <button
              type="button"
              className="mobile-language-toggle"
              ref={mobileLanguageToggleRef}
              aria-label={t.languageLabel}
              aria-haspopup="menu"
              aria-expanded={mobileLanguageOpen}
              aria-controls="mobile-language-menu"
              onClick={() => setMobileLanguageOpen(open => !open)}
            >
              {lang.toUpperCase()}
              <ChevronDown size={13} aria-hidden="true" />
            </button>
            <div
              className="mobile-language-menu"
              id="mobile-language-menu"
              role="menu"
              aria-label={t.languageLabel}
              hidden={!mobileLanguageOpen}
            >
              {languages.filter(code => code !== lang).map(code => (
                <button
                  type="button"
                  role="menuitem"
                  key={code}
                  onClick={() => {
                    setLang(code);
                    setMobileLanguageOpen(false);
                    mobileLanguageToggleRef.current?.focus();
                  }}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="header-contact" onClick={() => navigate('contact')}>
            {t.nav[4]}
          </button>
        </div>
        <nav
          className="mobile-menu"
          id="mobile-navigation"
          aria-label={t.menuLabel}
          hidden={!mobileMenuOpen}
        >
          {t.nav.map((label, index) => {
            const target = pageIndexes[index];
            return (
              <button
                type="button"
                key={target}
                aria-current={page === target ? 'page' : undefined}
                onClick={() => {
                  navigate(target);
                  setMobileMenuOpen(false);
                }}
              >
                {label}
              </button>
            );
          })}
        </nav>
      </header>

      <main key={page} className="page-content">
        {page === 'home' && <Home t={t} lang={lang} navigate={navigate} />}
        {page === 'projects' && <Projects t={t} lang={lang} />}
        {page === 'services' && <Services t={t} lang={lang} />}
        {page === 'pricing' && <Pricing t={t} lang={lang} />}
        {page === 'contact' && <Contact t={t} />}
        {page === 'faq' && <FAQ t={t} />}
      </main>

      <Footer t={t} navigate={navigate} />
    </div>
  );
}

function Home({
  t,
  lang,
  navigate,
}: {
  t: typeof translations[Language];
  lang: Language;
  navigate: (page: Page) => void;
}) {
  return (
    <>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <h1>{t.heroTitle}</h1>
          <p className="hero-text">{t.heroText}</p>
          <div className="hero-actions">
            <button type="button" className="button button-primary" onClick={() => navigate('projects')}>
              {t.heroPrimary}
            </button>
            <button type="button" className="text-link" onClick={() => navigate('contact')}>
              {t.heroSecondary}
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <img className="hero-logo" src="/aveniq-logo-transparent.png" alt={t.logoAlt} />
        </div>
      </section>

      <section className="marquee" dir="ltr" aria-label={t.marqueeWords.join(', ')}>
        <div className="marquee-track">
          {[0, 1].map(copy => (
            <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
              {t.marqueeWords.map(word => (
                <span className="marquee-item" key={word}>
                  <span className="marquee-separator" aria-hidden="true">/</span>
                  {word}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="section-wrap home-projects" aria-labelledby="home-projects-title">
        <div className="section-heading">
          <h2 id="home-projects-title">{t.projectsTitle}</h2>
          <button type="button" className="text-link" onClick={() => navigate('projects')}>
            {t.heroPrimary}
          </button>
        </div>
        <div className="projects-grid projects-grid--home">
          {projects.slice(0, 3).map((project, index) => (
            <ProjectItem key={project.id} project={project} lang={lang} index={index} />
          ))}
        </div>
      </section>

      <section className="section-wrap process-section">
        <div className="process-intro">
          <h2>{t.processTitle}</h2>
        </div>
        <div className="process-steps">
          {t.processSteps.map(step => (
            <article className="process-step" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function ProjectItem({
  project,
  lang,
  index,
}: {
  project: typeof projects[number];
  lang: Language;
  index: number;
}) {
  const t = translations[lang];
  const imageNote = 'imageNote' in project && project.imageNote ? project.imageNote[lang] : undefined;
  const projectCategory = projectCategories.find(category => category === project.category);
  if (!projectCategory) throw new Error(`Unknown project category: ${project.category}`);

  return (
    <article className={`project-item project-item--${index + 1}`}>
      <a className="project-image-link" href={project.url} target="_blank" rel="noopener noreferrer">
        <img src={project.image} alt={`${project.title}: ${project.description[lang]}`} loading="lazy" />
      </a>
      <div className="project-details">
        <p className="project-type">{t.projectTypes[projectCategory]} <span aria-hidden="true">·</span> {project.year}</p>
        <h3>{project.title}</h3>
        <p>{project.description[lang]}</p>
        {imageNote && <p className="project-note">{imageNote}</p>}
        <a className="text-link project-link" href={project.url} target="_blank" rel="noopener noreferrer">
          {t.projectLink}
        </a>
      </div>
    </article>
  );
}

function Projects({ t, lang }: { t: typeof translations[Language]; lang: Language }) {
  return (
    <section className="section-wrap page-section" aria-labelledby="projects-title">
      <div className="page-intro">
        <h1 id="projects-title">{t.projectsTitle}</h1>
        <p>{t.projectsIntro}</p>
      </div>
      <div className="projects-grid projects-grid--all">
        {projects.map((project, index) => (
          <ProjectItem key={project.id} project={project} lang={lang} index={index} />
        ))}
      </div>
    </section>
  );
}

function Services({ t, lang }: { t: typeof translations[Language]; lang: Language }) {
  return (
    <section className="section-wrap page-section" aria-labelledby="services-title">
      <div className="page-intro">
        <h1 id="services-title">{t.servicesTitle}</h1>
        <p>{t.servicesIntro}</p>
      </div>
      <div className="services-list">
        {services.map(service => (
          <article className="service-row" key={service.id}>
            <div className="service-description">
              <h2>{service.title[lang]}</h2>
              <p>{service.text[lang]}</p>
            </div>
            <p className="service-price">{t.from} {service.price}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Pricing({ t, lang }: { t: typeof translations[Language]; lang: Language }) {
  return (
    <section className="section-wrap page-section" aria-labelledby="pricing-title">
      <div className="page-intro">
        <h1 id="pricing-title">{t.pricingTitle}</h1>
        <p>{t.pricingIntro}</p>
      </div>
      <div className="pricing-table-wrap">
        <table className="pricing-table">
          <thead>
            <tr>
              <th scope="col">{t.offer}</th>
              <th scope="col">{t.details}</th>
              <th scope="col">{t.price}</th>
              <th scope="col"><span className="visually-hidden">{t.order}</span></th>
            </tr>
          </thead>
          <tbody>
            {services.map(service => {
              const message = encodeURIComponent(`${t.order}: ${service.title[lang]}`);
              const href = `https://wa.me/${whatsappNumber}?text=${message}`;
              return (
                <tr key={service.id}>
                  <th scope="row" data-label={t.offer}>{service.title[lang]}</th>
                  <td data-label={t.details}>
                    <p>{service.text[lang]}</p>
                    <ul>
                      {service.includes[lang].map(item => <li key={item}>{item}</li>)}
                    </ul>
                  </td>
                  <td className="pricing-value" data-label={t.price}>{t.from} {service.price}</td>
                  <td data-label={t.order}><a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{t.order}</a></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Contact({ t }: { t: typeof translations[Language] }) {
  const [submitError, setSubmitError] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = t.contactWhatsapp(
      String(formData.get('name')),
      String(formData.get('message')),
      String(formData.get('email')),
    );
    const popup = window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
    if (!popup) {
      setSubmitError(true);
      return;
    }
    popup.opener = null;
    setSubmitError(false);
  };

  return (
    <section className="section-wrap page-section contact-page" aria-labelledby="contact-title">
      <div className="page-intro">
        <h1 id="contact-title">{t.contactTitle}</h1>
        <p>{t.contactText}</p>
        <div className="contact-options">
          <a
            className="contact-option"
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(t.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.contactWhatsappLabel} ${whatsappDisplay}`}
          >
            <WhatsAppIcon />
            <span><strong>{t.contactWhatsappLabel}</strong><small>{whatsappDisplay}</small></span>
          </a>
          <a
            className="contact-option"
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.contactInstagramLabel} ${instagramHandle}`}
          >
            <InstagramIcon />
            <span><strong>{t.contactInstagramLabel}</strong><small>{instagramHandle}</small></span>
          </a>
        </div>
      </div>
      <form className="quote-form" onSubmit={submit}>
        <label>
          {t.contactName}
          <input required name="name" autoComplete="name" />
        </label>
        <label>
          {t.contactEmail}
          <input required type="email" name="email" autoComplete="email" />
        </label>
        <label>
          {t.contactMessage}
          <textarea required name="message" rows={5} />
        </label>
        <button className="button button-primary" type="submit">{t.contactSend}</button>
        {submitError && <p className="form-error" role="alert">{t.contactPopupBlocked}</p>}
      </form>
    </section>
  );
}

function FAQ({ t }: { t: typeof translations[Language] }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="section-wrap page-section faq-page" aria-labelledby="faq-title">
      <div className="page-intro"><h1 id="faq-title">{t.faqTitle}</h1></div>
      <div className="faq-list">
        {t.faq.map((item, index) => {
          const answerId = `faq-answer-${index}`;
          return (
            <article className="faq-item" key={item.q}>
              <h2>
                <button
                  type="button"
                  aria-expanded={open === index}
                  aria-controls={answerId}
                  onClick={() => setOpen(open === index ? -1 : index)}
                >
                  {item.q}
                </button>
              </h2>
              <p id={answerId} hidden={open !== index}>{item.a}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Footer({
  t,
  navigate,
}: {
  t: typeof translations[Language];
  navigate: (page: Page) => void;
}) {
  return (
    <footer className="site-footer">
      <span>© 2026 Aveniq</span>
      <div className="footer-links">
        <a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(t.whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.footerWhatsapp} ${whatsappDisplay}`}
        >
          <WhatsAppIcon />
          <span>{t.footerWhatsapp}</span>
        </a>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.footerInstagram} ${instagramHandle}`}
        >
          <InstagramIcon />
          <span>{t.footerInstagram}</span>
        </a>
        <button type="button" onClick={() => navigate('faq')}>{t.footerFaq}</button>
      </div>
    </footer>
  );
}

export default App;
