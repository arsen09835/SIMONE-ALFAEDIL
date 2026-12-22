import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

// Only the two visual elements requested from the supplied Alfa Restauri archive.
const root = '/assets/reference-visuals/';
const photographs = [
  { image: 'worker-welding-steel-beam.webp', alt: 'Artigiano Alfa Restauri salda una trave in acciaio', width: 1087, height: 1447 },
  { image: 'operai-trave-acciaio-pioggia.jpg', alt: 'La squadra Alfa Edil posa una trave in acciaio sotto la pioggia', width: 1600, height: 1387 },
  { image: 'gru-ponteggio-centro.jpg', alt: 'Cantiere in centro: camion con gru davanti a un palazzo con ponteggio', width: 1448, height: 1086 },
  { image: 'escavatore-cantiere-giardino.jpg', alt: 'Miniescavatore sollevato dalla gru del camion in un cantiere con giardino', width: 1448, height: 1086 },
  { image: 'tetto-travi-pianelle-cotto.jpg', alt: 'Rifacimento del tetto: travi in legno e pianelle di cotto posate a mano', width: 1448, height: 1086 },
  { image: 'ampliamento-posa-pavimento-esterno.jpg', alt: 'Ampliamento con pannelli solari e posa del pavimento esterno', width: 1448, height: 1086 },
  { image: 'stonework-in-progress.png', alt: 'Posa artigianale della pavimentazione in pietra', width: 1448, height: 1086 },
];


const heroPhotographs = [
  { image: 'home.hero-tuscan-loft.webp', alt: 'Interno toscano con parete in mattoni, travi a vista, scala e pouf blu', width: 1024, height: 1536 },
  { image: 'home.hero-brick-living-room.png', alt: 'Soggiorno con mattoni a vista, poltrone e lucernari', width: 1359, height: 2048, desktopPosition: '50% 55%' },
  { image: 'home.hero-open-plan-updated.webp', alt: 'Soggiorno e cucina contemporanea con tavolo da pranzo', width: 1448, height: 1086, position: '73.4% center' },
  { image: 'home.hero-airy-kitchen-updated.png', alt: 'Cucina moderna con mobili scuri e pianta', width: 1086, height: 1448, desktopPosition: '50% 50%' },
  { image: 'home.hero-parquet-updated.webp', alt: 'Soggiorno luminoso con parquet e divani chiari', width: 1448, height: 1086, position: '3% center', desktopPosition: 'left 55%' },
  { image: 'home.hero-taupe-kitchen-updated.webp', alt: 'Cucina con finiture in legno e accesso al balcone', width: 1086, height: 1448 },
  { image: 'home.hero-loft-staircase.webp', alt: 'Soppalco ristrutturato con parapetto in legno e lucernari', width: 1637, height: 961, position: '100% center' },
];

export function HeroProjectSlideshow() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let interval: number;
    const advance = () => {
      if (!document.hidden) {
        setActive(n => (n + 1) % heroPhotographs.length);
      }
    };
    // Keep the first photo visible for a full interval after its initial reveal.
    const start = window.setTimeout(() => {
      interval = window.setInterval(advance, 4500);
    }, 2250);
    return () => { clearTimeout(start); clearInterval(interval); };
  }, []);
  return (
    <div className="hero-project-slides" aria-label="Foto dei lavori Alfa Restauri">
      {heroPhotographs.map((item, index) => (
        <img key={item.image} className={`hero-image ${item.width > item.height ? 'hero-image-landscape' : 'hero-image-portrait'} ${index === active ? 'is-on' : ''}`}
          data-image-slot={index === 0 ? 'home.hero' : undefined}
          src={'/assets/slots/' + item.image} alt={item.alt} aria-hidden={index !== active}
          style={{ '--mobile-position': item.position ?? (item.width > item.height ? 'center' : 'center bottom'), '--desktop-position': item.desktopPosition ?? item.position ?? 'center' } as React.CSSProperties} width={item.width} height={item.height} fetchPriority={index === 0 ? 'high' : 'low'} loading="eager" />
      ))}
    </div>
  );
}

// Shared contact-underline treatment, retaining the existing link destinations.
export function WorkUnderlineLink({ href, className, children }: { href: string; className: string; children: string }) {
  return (
    <a className={`work-underline-link ${className}`} href={href}>
      <span className="work-underline-icon" aria-hidden="true"><ArrowRight size={16} strokeWidth={2.5} /></span>
      <span className="work-underline-label"><span>{children}</span><span className="work-underline-rule" aria-hidden="true" /></span>
    </a>
  );
}

export function ReferenceWorkCollage() {
  return (
    <div id="lavori" data-nav-section="lavori" className="reference-work-collage" aria-label="Tipologie di lavori">
      <div className="work-collage-tile work-collage-interior">
        <img src={root + 'collage-interni.webp'} alt="Interno ristrutturato con soppalco, travi a vista e scala" width="465" height="683" loading="lazy" />
      </div>
      <div className="work-collage-tile work-collage-bath">
        <img src={root + 'collage-bagno.webp'} alt="Bagno con vasca e rivestimenti in pietra" width="960" height="960" loading="lazy" />
      </div>
      <div className="work-collage-tile work-collage-solar">
        <img src={root + 'collage-fotovoltaico.webp'} alt="Impianto fotovoltaico sul tetto" width="1600" height="1200" loading="lazy" />
      </div>
      <WorkUnderlineLink className="work-collage-button" href="/lavori/">Vedi Lavori</WorkUnderlineLink>
    </div>
  );
}

export function ReferenceTeamSlideshow() {
  const [{ active, previous }, setSlide] = useState<{ active: number; previous: number | null }>({ active: 0, previous: null });
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const interval = window.setInterval(() => {
      if (!document.hidden) setSlide(({ active }) => ({ active: (active + 1) % photographs.length, previous: active }));
    }, 4500);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="reference-team-frame">
      <div className="reference-team-slides" aria-label="Foto della squadra al lavoro">
        {photographs.map((item, index) => (
          <img key={item.image} className={index === active ? 'is-on' : index === previous ? 'is-behind' : undefined} src={root + item.image} alt={item.alt} aria-hidden={index !== active} width={item.width} height={item.height} loading="eager" />
        ))}
      </div>
    </div>
  );
}
