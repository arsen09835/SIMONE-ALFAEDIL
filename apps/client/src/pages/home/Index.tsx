import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { GalleryContent, ServiceOverview, ServicesContent } from './components/ImportedContent';
import { ReferenceTeamSlideshow } from './components/ReferenceVisuals';
import { copy, contact } from './copy';
import './homepage.css';
import './payne-inspired.css';

type BlankPage = 'servizi' | 'lavori' | 'richiedi-un-sopralluogo';

export function WipeLine({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`wipe-line ${className}`}><span className="wipe-ink">{children}</span></span>;
}

function FinalCTA() {
  return (
    <section id="sopralluogo" className="final-section" aria-labelledby="final-title">
          <div className="page-width final-inner" data-reveal>
            <p className="section-eyebrow eyebrow-marker">CONTATTACI</p>
            <h2 id="final-title" className="section-title"><WipeLine>{copy.finalTitle}</WipeLine></h2>
            <div className="final-bottom" data-fade>
              <div className="section-copy contact-copy">
                <h3>{copy.finalIntro}</h3><h3>{copy.finalPrompt}</h3>
              </div>
              <div className="contact-actions">
                <a className="visit-button alfa-gold-button" href={contact.phone}><Phone size={18} aria-hidden="true" /><span>Chiama</span></a>
                <a className="visit-button alfa-gold-button" href={contact.whatsapp} target="_blank" rel="noreferrer"><FaWhatsapp size={22} aria-hidden="true" /><span>Scrivi su WhatsApp</span></a>
              </div>
              <p className="contact-email">preferisci tramite email? Scrivici a <a href={contact.gmail} target="_blank" rel="noreferrer">alfaedilfirenze@alfaedil.it</a></p>
            </div>
          </div>
        </section>
  );
}

const recentWorks = [
  { title: 'Da cascina a casa su misura', image: '/assets/progetti/cascina/thumb/01.jpg', alt: 'Ristrutturazione di una cascina con soppalco', href: '/lavori/#progetto-cascina' },
  { title: 'Rifacimento del bagno', image: '/assets/thumb/bagno/finito/bagno-gres-pietra-doccia-vetro.jpg', alt: 'Bagno ristrutturato con rivestimenti in pietra e doccia in vetro', href: '/lavori/?ambiente=bagno#galleria' },
  { title: 'Scale in ferro su misura', image: '/assets/thumb/scale/finito/scala-ferro-parapetto-vetro.jpg', alt: 'Scala in ferro con parapetto in vetro', href: '/lavori/?ambiente=scale#galleria' },
] as const;

function RecentWorks() {
  return (
    <section id="lavori-recenti" className="recent-works section-space" aria-labelledby="recent-works-title">
      <div className="page-width">
        <div className="recent-works-heading" data-reveal>
          <h2 id="recent-works-title" className="section-title"><WipeLine>Lavori recenti</WipeLine></h2>
          <a className="visit-button alfa-gold-button" href="/lavori/">Vedi la galleria lavori <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="recent-works-grid">
          {recentWorks.map(work => <a key={work.href} className="recent-work-card" href={work.href}>
            <div className="recent-work-photo photo-frame" data-reveal><img src={work.image} alt={work.alt} loading="lazy" decoding="async" /></div>
            <div className="recent-work-caption" data-reveal><h3>{work.title}</h3><ArrowUpRight size={21} aria-hidden="true" /></div>
          </a>)}
        </div>
      </div>
    </section>
  );
}

export default function Index({ blankPage }: { blankPage?: BlankPage } = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedAdvantage, setExpandedAdvantage] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>(blankPage ?? 'home');
  const site = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = site.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animated = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    const photoFrames = Array.from(root.querySelectorAll<HTMLElement>('[data-scroll-photo]'));
    let frame = 0;
    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    const update = () => {
      const maximum = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${maximum > 0 ? window.scrollY / maximum : 0})`;
      if (reduced) return;
      photoFrames.forEach(element => {
        const rect = element.getBoundingClientRect();
        // Scale the outer photo, not the photograph itself. The base image is never zoomed.
        const position = element.classList.contains('hero-visual')
          ? clamp(window.scrollY / (element.offsetHeight + 80))
          : clamp((window.innerHeight * .42 - rect.top) / (element.offsetHeight + window.innerHeight * .42));
        element.style.setProperty('--photo-scale', (1 - position * .16).toFixed(4));
      });
    };
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    if (location.hash) requestAnimationFrame(() => { document.getElementById(location.hash.slice(1))?.scrollIntoView(); });
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.getAttribute('data-nav-section') || 'home');
      });
    }, { rootMargin: '-15% 0px -65% 0px' });
    root.querySelectorAll('[data-nav-section]').forEach(el => navObserver.observe(el));

    // Progressive enhancement: content is always visible with motion disabled or JS unavailable.
    let revealObserver: IntersectionObserver | undefined;
    if (!reduced && 'IntersectionObserver' in window) {
      root.classList.add('motion-ready');
      revealObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-revealed');
          revealObserver?.unobserve(entry.target);
        }
      }, { threshold: .12, rootMargin: '0px 0px -5% 0px' });
      animated.forEach(el => revealObserver?.observe(el));
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      navObserver.disconnect();
      revealObserver?.disconnect();
      root.classList.remove('motion-ready');
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const homeHref = blankPage ? '/#home' : '#home';
  return (
    <div ref={site} className={blankPage ? `alfa-site ${blankPage === "servizi" ? "content-page services-page" : blankPage === "lavori" ? "content-page gallery-page" : "blank-page"}` : 'alfa-site home-page'}>
      {!blankPage && <div className="page-loader" aria-hidden="true">
        <div className="loader-mark">
          <div className="loader-dots"><i /><i /><i /></div>
          <img src="/assets/slots/brand.logo.png" width="154" height="77" alt="" />
        </div>
      </div>}
      <div ref={progress} className="reading-progress" aria-hidden="true" />
      <header className="site-header">
        <div className="header-inner">
          <a href={homeHref} className="brand" onClick={closeMenu} aria-label="Alfa Restauri Firenze — HOME">
            <img data-image-slot="brand.logo" src="/assets/slots/brand.logo.png" alt="Alfa Restauri Firenze" width="154" height="77" />
          </a>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navigazione principale">
            <a href={homeHref} onClick={closeMenu} aria-current={activeSection === 'home' ? 'location' : undefined}>HOME</a>
            <a href="/servizi/" onClick={closeMenu} aria-current={activeSection === 'servizi' ? 'location' : undefined}>SERVIZI</a>
            <a href="/lavori/" onClick={closeMenu} aria-current={activeSection === 'lavori' ? 'location' : undefined}>GALLERIA LAVORI</a>
          </nav>
          <button type="button" className="menu-toggle sheen-cta sheen-icon-only" aria-label={menuOpen ? 'Chiudi navigazione' : 'Apri navigazione'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        <div className="header-contact-bar">
          <a href="mailto:alfaedilfirenze@alfaedil.it"><Mail size={15} aria-hidden="true" /><span>alfaedilfirenze@alfaedil.it</span></a>
          <a href={contact.phone}><Phone size={15} aria-hidden="true" /><span>+39 392 970 9615</span></a>
        </div>
      </header>

      {blankPage === "servizi" ? <main><ServicesContent /><FinalCTA /></main> : blankPage === "lavori" ? <main><GalleryContent /><FinalCTA /></main> : blankPage ? <main className="blank-page-content" aria-label="Richiedi un sopralluogo" /> : <main>
        <section id="home" className="hero page-width" data-nav-section="home" aria-labelledby="hero-title">
          <div className="hero-visual">
            <div className="hero-photo photo-frame">
              <img src="/assets/slots/home.hero-tuscan-loft.webp" alt="Soggiorno ristrutturato con mattoni a vista, travi in legno, scala e pouf blu" width="1024" height="1536" fetchPriority="high" />
            </div>
          </div>
          <div className="hero-copy">
            <div className="hero-worker-photo" aria-hidden="true">
              <img src="/assets/slots/home.hero-welding.webp" alt="" width="1600" height="1600" fetchPriority="high" />
            </div>
            <div className="hero-content-inner">
              <p className="hero-eyebrow">{copy.service}</p>
              <h1 id="hero-title" className="hero-title">
                <span className="hero-heading-part"><span>{copy.heroTitle}</span></span>
                <span className="hero-heading-part"><span>{copy.heroSubtitle}</span></span>
              </h1>
              <div className="hero-details">
                <p className="hero-statement">{copy.heroBody}<strong className="hero-statement-cta">{copy.heroBodyCTA}</strong></p>
                <div className="hero-actions">
                  <a className="visit-button hero-call-button alfa-gold-button" href={contact.phone}><Phone size={17} aria-hidden="true" /><span>CHIAMA</span></a>
                  <a className="visit-button hero-works-button alfa-gold-button" href="#lavori-recenti"><span>Vedi lavori</span><ArrowRight size={17} aria-hidden="true" /></a>
                </div>
                <p className="hero-contact-note">{copy.heroContact}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="home-services service-overview-section section-space" data-nav-section="servizi">
          <div className="page-width"><ServiceOverview /></div>
        </div>

        <section id="una-casa" data-nav-section="home" className="introduction page-width section-space" aria-labelledby="intro-title">
          <div className="intro-reading">
            <div className="intro-text-column" data-reveal>
              <div className="intro-head">
                <p className="section-eyebrow">{copy.introLabel}</p>
                <h2 id="intro-title" className="section-title"><WipeLine>{copy.introTitle}</WipeLine></h2>
              </div>
              <div className="section-copy" data-fade>
                <p className="intro-desktop-paragraph">{copy.introOne}</p>
                <p className="intro-desktop-paragraph">{copy.introTwo}</p>
                <p>Fornire <strong>lavori di qualità senza contestazioni</strong> {copy.introThree}</p>
              </div>
            </div>
            <div className="intro-team-photo photo-frame" data-reveal data-scroll-photo>
              <ReferenceTeamSlideshow />
            </div>
          </div>
          <section className="advantages-section" aria-label="I nostri punti di forza">
            <div className="advantages-list">
              {copy.advantageItems.map((item, index) => {
                const expanded = expandedAdvantage === index;
                const panelId = `advantage-description-${index + 1}`;
                return (
                  <article className="advantage-item" key={item.title} data-reveal data-expanded={expanded}>
                    <h3>
                      <span className="advantage-desktop-title">{item.title}</span>
                      <button type="button" className="advantage-toggle" aria-expanded={expanded} aria-controls={panelId} onClick={() => setExpandedAdvantage(expanded ? null : index)}>
                        <span>{item.title}</span><ChevronDown size={20} aria-hidden="true" />
                      </button>
                    </h3>
                    <div data-fade><div id={panelId} className="advantage-body"><div className="advantage-body-clip"><p>{item.body}</p></div></div></div>
                  </article>
                );
              })}
            </div>
          </section>
        </section>

        <RecentWorks />

        <FinalCTA />
      </main>}

      <footer className="site-footer"><div className="page-width footer-inner"><a href={homeHref} aria-label="Alfa Restauri Firenze — HOME"><img src="/assets/slots/brand.logo.png" width="140" height="70" alt="Alfa Restauri Firenze" /></a><span>{copy.service}</span><a className="footer-top sheen-cta sheen-icon-only" href={homeHref} aria-label="Torna a HOME"><ArrowUpRight size={24} aria-hidden="true" /></a></div></footer>
      <a className="whatsapp-float alfa-gold-button" href={contact.whatsapp} target="_blank" rel="noreferrer" aria-label="Richiedi Sopralluogo tramite WhatsApp"><FaWhatsapp size={28} aria-hidden="true" /><span>Richiedi<br />Sopralluogo</span></a>
    </div>
  );
}
