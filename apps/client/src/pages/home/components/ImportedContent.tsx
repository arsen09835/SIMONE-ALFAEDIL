import { useEffect, useRef, useState, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { serviceOverview, serviceDetails, galleryEnvironments, galleryStates, galleryPhotos } from './importedData';

const states: Record<string, string> = galleryStates;
const environments: Record<string, string> = galleryEnvironments;

function Wipe({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`wipe-line ${className}`}><span className="wipe-ink">{children}</span></span>;
}

export function ServiceOverview() {
  return (
    <section id="servizi" className="service-overview imported-type" aria-labelledby="service-overview-title">
      <div data-reveal><h2 id="service-overview-title" className="section-title"><Wipe>Servizi</Wipe></h2></div>
      <div className="service-card-grid">
        {serviceOverview.map(service => (
          <a key={service.id} href={`/servizi/#${service.id}`} className="service-card photo-frame" data-reveal>
            <img {...service.image} loading="lazy" decoding="async" />
            <div className="service-card-content" data-fade>
              <span className="service-card-number">{service.number}</span>
              <h3>{service.title}</h3>
              <span className="service-card-link">Scopri <ArrowRight size={17} aria-hidden="true" /></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function ServicesContent() {
  return (
    <div className="service-details imported-type">
      {serviceDetails.map((service, index) => (
        <section key={service.id} id={service.id} className={`service-feature section-space ${index === 1 ? 'service-flip dark-surface' : ''}`} aria-labelledby={`service-${service.id}`}>
          <div className="page-width service-feature-row">
            <div className={`service-collage collage-${service.id}`}>
              {service.photos.map((photo, i) => <div key={photo.src} className={`service-collage-photo photo-frame c${i + 1}`} data-reveal><img {...photo} loading="lazy" decoding="async" /></div>)}
            </div>
            <div className="service-feature-copy" data-reveal>
              <span className="service-big-number" data-fade>{service.number}</span>
              {index === 0 ? <h1 id={`service-${service.id}`} className="section-title"><Wipe>{service.title}</Wipe></h1> : <h2 id={`service-${service.id}`} className="section-title"><Wipe>{service.title}</Wipe></h2>}
              <div className="section-copy" data-fade>
                {service.paragraphs.map(p => <p key={p}>{p}</p>)}
                <div><a className="visit-button alfa-gold-button" href="#sopralluogo">Richiedi un sopralluogo <ArrowRight size={17} aria-hidden="true" /></a></div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

type Photo = { src: string; thumb: string; ambiente: string; stato: string; titolo: string; w: number; h: number };
const photoName = (f: Photo) => `${f.titolo} · ${environments[f.ambiente]}, ${states[f.stato].toLowerCase()}`;
const projectPhotos = Array.from({ length: 7 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return { src: `/assets/progetti/cascina/${num}.jpg`, thumb: `/assets/progetti/cascina/thumb/${num}.jpg`, before: i >= 5 };
});

function ProjectShowcase() {
  const [active, setActive] = useState(0);
  const [compare, setCompare] = useState(50);
  const range = useRef<HTMLInputElement>(null);
  const dragPointer = useRef<number | null>(null);
  const comparison = active === 0 ? projectPhotos[6] : active === 2 ? projectPhotos[5] : null;
  const choose = (n: number) => { setActive((n + projectPhotos.length) % projectPhotos.length); setCompare(50); };
  const adjustComparison = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width) setCompare(Math.max(0, Math.min(100, Math.round((event.clientX - rect.left) / rect.width * 100))));
  };
  const beginComparison = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!comparison || !event.isPrimary || event.button !== 0 || (event.target as Element).closest('button')) return;
    dragPointer.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    range.current?.focus({ preventScroll: true });
    adjustComparison(event);
  };
  const moveComparison = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragPointer.current === event.pointerId) adjustComparison(event);
  };
  const endComparison = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragPointer.current !== event.pointerId) return;
    if (event.type === 'pointerup') adjustComparison(event);
    dragPointer.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
  return (
    <section id="progetto-cascina" className="project-showcase dark-surface section-space" aria-labelledby="project-title">
      <div className="page-width">
        <div className="project-heading" data-reveal>
          <h1 id="project-title" className="section-title"><Wipe>I nostri lavori</Wipe></h1>
          <p data-fade>Ogni cantiere è seguito dalla stessa squadra, dalla demolizione all'ultima finitura. Ecco alcuni progetti che abbiamo curato dall'inizio alla consegna, a Firenze e dintorni.</p>
        </div>
        <div className={`project-main photo-frame${comparison ? ' has-comparison' : ''}`} data-reveal onPointerDown={beginComparison} onPointerMove={moveComparison} onPointerUp={endComparison} onPointerCancel={endComparison} onLostPointerCapture={endComparison}>
          <img key={projectPhotos[active].src} src={projectPhotos[active].src} alt={`Da cascina a casa su misura — foto ${active + 1}${projectPhotos[active].before ? ', prima dei lavori' : ''}`} className="project-main-img" draggable={false} />
          {comparison && <div className="project-comparison" style={{ clipPath: `inset(0 ${100 - compare}% 0 0)` }}><img src={comparison.src} alt="Prima dei lavori" draggable={false} /></div>}
          {comparison && <><div className="project-divider" style={{ left: `${compare}%` }} aria-hidden="true" /><input ref={range} className="project-range" type="range" min="0" max="100" value={compare} onChange={e => setCompare(Number(e.target.value))} aria-label="Confronta prima e dopo i lavori" /><span className="project-handle" style={{ left: `clamp(18px, ${compare}%, calc(100% - 18px))` }} aria-hidden="true">↔</span></>}
          {projectPhotos[active].before && <span className="project-before">Prima</span>}
          <button className="project-arrow project-prev" onClick={() => choose(active - 1)} aria-label="Foto precedente"><ChevronLeft /></button>
          <button className="project-arrow project-next" onClick={() => choose(active + 1)} aria-label="Foto successiva"><ChevronRight /></button>
        </div>
        <div className="project-description" data-reveal>
          <div className="project-meta"><span className="service-big-number">02</span><div><p className="section-eyebrow">Ristrutturazione chiavi in mano</p><h2 className="section-title"><Wipe>Da cascina a casa su misura</Wipe></h2></div></div>
          <p data-fade>Una vecchia cascina progettata e trasformata in ogni dettaglio: sfruttando le altezze è nato un soppalco, e il camino, disegnato e realizzato da noi, scalda il grande ambiente d'inverno.</p>
          <div className="project-thumbnails" role="group" aria-label="Altre foto del progetto" data-fade>
            {projectPhotos.map((p, i) => <button key={p.thumb} onClick={() => choose(i)} aria-pressed={i === active} aria-label={`Foto ${i + 1}${p.before ? ', prima dei lavori' : ''}`}><img src={p.thumb} alt="" loading="lazy" />{p.before && <span>Prima</span>}</button>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function GalleryFilters() {
  const [state, setState] = useState('finito');
  const [environment, setEnvironment] = useState('tutti');
  const [selected, setSelected] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const inState = galleryPhotos.filter(f => state === 'tutti' || f.stato === state);
  const visible = inState.filter(f => environment === 'tutti' || f.ambiente === environment);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const st = params.get('stato') ?? 'finito';
    const en = params.get('ambiente') ?? 'tutti';
    const validState = states[st] || st === 'tutti' ? st : 'finito';
    setState(validState);
    if (environments[en] && galleryPhotos.some(f => (validState === 'tutti' || f.stato === validState) && f.ambiente === en)) setEnvironment(en);
  }, []);
  const update = (newState: string, newEnvironment: string) => {
    const validEnvironment = newEnvironment === 'tutti' || galleryPhotos.some(f => (newState === 'tutti' || f.stato === newState) && f.ambiente === newEnvironment) ? newEnvironment : 'tutti';
    setState(newState); setEnvironment(validEnvironment); setSelected(null);
    const params = new URLSearchParams();
    if (newState !== 'finito') params.set('stato', newState);
    if (validEnvironment !== 'tutti') params.set('ambiente', validEnvironment);
    const query = params.toString();
    history.replaceState(null, '', location.pathname + (query ? '?' + query : '') + location.hash);
  };
  useEffect(() => {
    if (!grid.current || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); obs.unobserve(entry.target); }
      });
    }, { threshold: .12 });
    grid.current.querySelectorAll('[data-reveal]').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [state, environment]);

  useEffect(() => {
    const el = dialog.current;
    if (selected !== null && el && !el.open) el.showModal();
    else if (selected === null && el?.open) el.close();
  }, [selected]);
  const advance = (n: number) => setSelected(i => i === null || visible.length === 0 ? null : (i + n + visible.length) % visible.length);
  const photo = selected === null ? null : visible[selected];
  const chip = (label: string, count: number, active: boolean, onClick: () => void, key: string) =>
    <button className="gallery-chip" type="button" aria-pressed={active} onClick={onClick} key={key}>{label} <small>{count}</small></button>;

  return (
    <section id="galleria" className="gallery-full section-space" aria-label="Filtri della galleria">
      <div className="page-width">
        <div className="gallery-filters">
          <div className="gallery-filter-row"><span>Stato</span>
            {[...Object.keys(states), 'tutti'].map(k => chip(k === 'tutti' ? 'Tutte' : states[k], galleryPhotos.filter(f => k === 'tutti' || f.stato === k).length, state === k, () => update(k, environment), k))}
          </div>
          <div className="gallery-filter-row"><span>Ambiente</span>
            {chip('Tutti', inState.length, environment === 'tutti', () => update(state, 'tutti'), 'tutti')}
            {Object.keys(environments).map(k => { const count = inState.filter(f => f.ambiente === k).length; return count ? chip(environments[k], count, environment === k, () => update(state, k), k) : null; })}
          </div>
        </div>
        <p className="gallery-count" aria-live="polite">{visible.length} foto</p>
        <div className="gallery-grid" ref={grid}>
          {visible.map((f, index) => <button className="gallery-tile photo-frame" data-reveal key={f.src} type="button" onClick={() => setSelected(index)} aria-label={`Ingrandisci: ${photoName(f)}`}>
            <img src={f.thumb} alt="" width={f.w} height={f.h} loading="lazy" decoding="async" />
            <span className="gallery-tag">{environments[f.ambiente]}</span>
          </button>)}
        </div>
      </div>
      <dialog ref={dialog} className="gallery-lightbox" aria-label="Foto ingrandita" onClose={() => setSelected(null)} onClick={e => { if (!swiped.current && e.target === e.currentTarget) setSelected(null); swiped.current = false; }} onKeyDown={e => { if (e.key === 'ArrowLeft') advance(-1); if (e.key === 'ArrowRight') advance(1); }} onPointerDown={e => { swiped.current = false; if (e.isPrimary && !(e.target as Element).closest('button')) pointer.current = { x: e.clientX, y: e.clientY }; }} onPointerUp={e => { const start = pointer.current; pointer.current = null; if (!start) return; const dx = e.clientX - start.x; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - start.y)) { swiped.current = true; advance(dx < 0 ? 1 : -1); } }} onPointerCancel={() => { pointer.current = null; }}>
        {photo && <><img src={photo.src} alt={photoName(photo)} draggable={false} /><p className="gallery-lightbox-caption">{photoName(photo)} — {selected! + 1} di {visible.length}</p></>}
        <button className="lightbox-control lightbox-close" onClick={() => setSelected(null)} aria-label="Chiudi"><X /></button>
        <button className="lightbox-control lightbox-prev" onClick={() => advance(-1)} aria-label="Foto precedente"><ChevronLeft /></button>
        <button className="lightbox-control lightbox-next" onClick={() => advance(1)} aria-label="Foto successiva"><ChevronRight /></button>
      </dialog>
    </section>
  );
}

export function GalleryContent() {
  return <div className="imported-type">
    <ProjectShowcase />
    <section className="gallery-heading dark-surface" aria-labelledby="gallery-title">
      <div className="page-width" data-reveal>
        <p className="section-eyebrow eyebrow-marker">Galleria lavori</p>
        <h2 id="gallery-title" className="section-title"><Wipe>Dal cantiere</Wipe><Wipe className="later-wipe">alla consegna</Wipe></h2>
        <p data-fade>Le foto dei nostri lavori a Firenze e dintorni. Scegli l'ambiente e lo stato dei lavori: lavori finiti, foto scattate in cantiere e com'erano gli spazi prima.</p>
      </div>
    </section>
    <GalleryFilters />
  </div>;
}
