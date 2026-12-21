import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, ClipboardList, House, Menu, MessagesSquare, Phone, Ruler, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { copy, contact } from './copy';
import { HeroProjectSlideshow, ReferenceTeamSlideshow, WorkUnderlineLink } from './components/ReferenceVisuals';
import './homepage.css';

const advantageIcons = [ClipboardList, MessagesSquare, Ruler, House] as const;

type BlankPage = 'servizi' | 'lavori' | 'richiedi-un-sopralluogo';

function WipeLine({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`wipe-line ${className}`}><span className="wipe-ink">{children}</span></span>;
}

export default function Index({ blankPage }: { blankPage?: BlankPage } = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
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
  const visitLinkLabel = 'Richiedi il nostro sopralluogo';
  return (
    <div ref={site} className={blankPage ? 'alfa-site blank-page' : 'alfa-site home-page'}>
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
          <a className="header-call sheen-cta" href={contact.phone}><Phone size={16} aria-hidden="true" /><span className="header-call-label">{copy.call}</span><span className="header-phone-number">+39 392 970 9615</span><ArrowUpRight size={16} aria-hidden="true" /></a>
          <button type="button" className="menu-toggle sheen-cta sheen-icon-only" aria-label={menuOpen ? 'Chiudi navigazione' : 'Apri navigazione'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      {blankPage ? <main className="blank-page-content" /> : <main>
        <section id="home" className="hero page-width" data-nav-section="home" aria-labelledby="hero-title">
          <span className="hero-rooftops" aria-hidden="true" />
          <div className="hero-visual" data-scroll-photo>
            <div className="hero-photo photo-frame">
              <HeroProjectSlideshow />
            </div>
            <p className="hero-email hero-tail">Preferisci tramite email? Scrivici a <a href={contact.gmail} target="_blank" rel="noreferrer">alfaedilfirenze@alfaedil.it</a></p>
          </div>
          <div className="hero-copy">
            <p className="hero-eyebrow eyebrow-marker">{copy.heroService}</p>
            <h1 id="hero-title" className="hero-title" aria-label={copy.heroTitle}>
              <WipeLine className="hero-line-one">Immagina la Casa che desideri.</WipeLine>
              <WipeLine className="hero-line-two">La realizziamo <span className="light-title">noi!</span></WipeLine>
            </h1>
            <div className="hero-tail hero-details">
              <div className="hero-message-box">
                <p>{copy.heroBody}</p>
                <h3>{copy.heroFollowup}<br />{copy.heroFollowupEnd}</h3>
              </div>
              <p><a className="hero-visit-link" href="/richiedi-un-sopralluogo/">{visitLinkLabel}</a>{copy.heroContact.slice(visitLinkLabel.length)}</p>
              <div className="hero-actions">
                <a className="visit-button hero-call-button sheen-cta" href={contact.phone}><Phone size={18} aria-hidden="true" /><span>CHIAMA</span></a>
                <WorkUnderlineLink className="hero-works-button" href="/lavori/">Vedi lavori</WorkUnderlineLink>
              </div>
            </div>
          </div>
        </section>

        <section id="una-casa" className="introduction page-width section-space" aria-labelledby="intro-title">
          <div className="intro-feature-grid">
            <div className="intro-text-column">
              <div className="intro-reading" data-reveal>
                <h2 id="intro-title" className="section-title"><WipeLine>{copy.introTitle}</WipeLine></h2>
                <div className="section-copy" data-fade>
                  <p>{copy.introOne}</p>
                  <p>{copy.introTwo}</p>
                </div>
              </div>
              <section className="advantages-section" aria-label="Vantaggi" data-reveal>
                <div className="advantages-list" data-fade>
                  {copy.advantageItems.map((item, index) => {
                    const Icon = advantageIcons[index];
                    return (
                      <article className="advantage-item" key={item.title}>
                        <Icon className="advantage-icon" size={30} strokeWidth={1.45} aria-hidden="true" />
                        <h3>{item.title}</h3><p>{item.body}</p>
                      </article>
                    );
                  })}
                </div>
              </section>
            </div>
            <div className="intro-photo photo-frame" data-reveal data-scroll-photo>
              <img src="/assets/reference-visuals/intro-sculptural-partition.png" alt="Divisorio scultoreo con nicchie espositive realizzato in un interno" width="966" height="1629" loading="lazy" />
            </div>
          </div>
        </section>

        <section id="opzioni-comuni" className="common-options-section section-space" aria-labelledby="common-options-title">
          <div className="page-width">
            <div className="options-intro" data-reveal>
              <h2 id="common-options-title" className="section-title"><WipeLine>{copy.optionsTitle}</WipeLine></h2>
              <div className="section-copy" data-fade><p>{copy.optionsIntroOne}</p><p>{copy.optionsIntroTwo}</p></div>
            </div>
            <div className="common-options-grid">
              <article className="common-option" data-reveal>
                <h3>{copy.optionsTwoTitle}</h3><div data-fade><p>{copy.optionsTwoBody}</p></div>
              </article>
              <article className="common-option" data-reveal>
                <h3>{copy.optionsThreeTitle}</h3><div data-fade><p>{copy.optionsThreeQuote}</p><p>{copy.optionsThreeBody}</p></div>
              </article>
              <article className="common-option" data-reveal>
                <h3>{copy.optionsOneTitle}</h3><div data-fade><p>{copy.optionsOneBody}</p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="why-section section-space page-width" aria-labelledby="why-title">
          <div className="why-layout">
            <div className="why-photo photo-frame" data-reveal data-scroll-photo><ReferenceTeamSlideshow /></div>
            <div className="why-copy" data-reveal>
              <p className="section-eyebrow eyebrow-marker">{copy.whyLabel}</p>
              <h2 id="why-title" className="section-title">
                <WipeLine>Chiavi in mano a <strong>370°.</strong></WipeLine>
                <WipeLine className="later-wipe"><span className="light-title">La cura fa quel giro in più.</span></WipeLine>
              </h2>
              <div className="section-copy" data-fade><p>{copy.whyIntro}</p><p>{copy.whyEnergy}</p><p>{copy.whyThree}</p></div>
            </div>
          </div>
        </section>

        <div id="servizi" className="services-anchor" aria-hidden="true" />
        <section id="sopralluogo" className="final-section" aria-labelledby="final-title">
          <div className="page-width final-inner" data-reveal>
            <p className="section-eyebrow eyebrow-marker">CONTATTACI</p>
            <h2 id="final-title" className="section-title"><WipeLine>{copy.finalTitle}</WipeLine></h2>
            <div className="final-bottom" data-fade>
              <div className="section-copy contact-copy">
                <h3>{copy.finalIntro}</h3><h3>{copy.finalPrompt}</h3>
              </div>
              <div className="contact-actions">
                <a className="visit-button sheen-cta" href={contact.phone}><Phone size={18} aria-hidden="true" /><span>Chiama</span></a>
                <a className="visit-button sheen-cta" href={contact.whatsapp} target="_blank" rel="noreferrer"><img src="/assets/whatsapp-contact.svg" width="22" height="22" alt="" /><span>Scrivi su WhatsApp</span></a>
              </div>
              <p className="contact-email">preferisci tramite email? Scrivici a <a href={contact.gmail} target="_blank" rel="noreferrer">alfaedilfirenze@alfaedil.it</a></p>
            </div>
          </div>
        </section>
      </main>}

      <footer className="site-footer"><div className="page-width footer-inner"><a href={homeHref} aria-label="Alfa Restauri Firenze — HOME"><img src="/assets/slots/brand.logo.png" width="140" height="70" alt="Alfa Restauri Firenze" /></a><span>{copy.service}</span><a className="footer-top sheen-cta sheen-icon-only" href={homeHref} aria-label="Torna a HOME"><ArrowUpRight size={24} aria-hidden="true" /></a></div></footer>
      <a className="whatsapp-float sheen-cta" href={contact.whatsapp} target="_blank" rel="noreferrer" aria-label="Richiedi Sopralluogo tramite WhatsApp"><FaWhatsapp size={28} aria-hidden="true" /><span>Richiedi<br />Sopralluogo</span></a>
    </div>
  );
}
