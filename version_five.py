"""Version 5: EarthBlock-inspired composition with the supplied Italian copy."""
import html


def render(copy, content, cta, service_rows, guarantee_rows):
    esc = lambda value: html.escape(value, quote=True)
    photo = lambda name, alt, width, height: (
        f'<img src="../assets/images/{name}" width="{width}" height="{height}" '
        f'alt="{alt}" decoding="async">'
    )
    placeholders = ''.join(
        f'<span class="collage-slot collage-slot--{kind}" aria-hidden="true"><i></i></span>'
        for kind in ('large', 'upper', 'lower')
    )
    why_copy = esc(copy['W3']).replace('un unico interlocutore', '<strong>un unico interlocutore</strong>')
    return f'''<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="description" content="{esc(copy['P'])}"><title>{esc(copy['H'])} — 05</title><link rel="preload" href="../assets/fonts/public-sans-light.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="../assets/fonts/public-sans-bold.font" as="font" crossorigin><link rel="stylesheet" href="../styles.css"><link rel="stylesheet" href="../art-direction.css"><link rel="stylesheet" href="../version-five-earth.css"><link rel="stylesheet" href="../version-five-hero-panel.css"><script src="../site.js" defer></script><script src="../version-five-earth.js" defer></script></head>
<body class="homepage study-5 task-3 aesthetic-1 palette-calm-dark" data-task="3" data-study="5">
<header class="site-header">
<div class="header-top"><div class="header-inner container"><div class="logo-slot" role="img" aria-label="Spazio per il logo aziendale"><i aria-hidden="true"></i><i aria-hidden="true"></i></div>{content('H','p','header-location')}<a class="header-call" href="tel:+393929709615" aria-label="Chiama il +39 392 970 9615"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5Z"/></svg><span>Chiama</span></a></div></div>
<nav class="header-nav" aria-label="Navigazione principale"><a href="./">HOME</a><a href="servizi/">SERVIZI</a><a href="lavori-svolti/">LAVORI SVOLTI</a></nav>
</header>
<main>
<section class="hero hero--earth hero--photo-panel" id="home" aria-labelledby="hero-title"><img class="hero-backdrop" src="../assets/images/hero-appartamento.jpeg" width="1600" height="1200" alt="" aria-hidden="true" decoding="async" fetchpriority="high"><div class="earth-hero-shell"><div class="earth-hero-copy">{content('S','h1','hero-title').replace('<h1 ','<h1 id="hero-title" ',1)}{content('P','p','hero-explanation')}<div class="hero-action">{cta('hero')}</div></div></div>
<svg class="hero-bottom-edge" viewBox="0 0 1425 95" aria-hidden="true" focusable="false">
  <path class="hero-edge-fill" d="M-1 9.26 L343.05 90.95 L1416.06 5.94 L1426 8.42 V96 H-1 Z"/>
  <path class="hero-edge-line" d="M-1 9.26 L343.05 90.95 L1416.06 5.94 L1426 8.42" vector-effect="non-scaling-stroke"/>
</svg>
</section>
<section class="introduction section container introduction--earth" aria-labelledby="intro-title"><div class="earth-intro-copy">{content('I','h2','section-title').replace('<h2 ','<h2 id="intro-title" ',1)}<div class="intro-prose">{content('I1')}{content('I2')}</div></div></section>
<section class="why section container surface why--earth" aria-labelledby="why-title"><div class="why-grid"><div class="earth-why-heading"><p class="earth-eyebrow">Perché scegliere noi</p><span class="why-orbit" aria-hidden="true"><i></i></span>{content('W','h2','section-title why-title').replace('<h2 ','<h2 id="why-title" ',1)}</div><div class="why-story"><div class="why-problem">{content('W1')}{content('W2')}</div><div class="why-response">{content('W3',value=why_copy)}</div></div>{content('G','h2','guarantee-label')}<div class="guarantees">{guarantee_rows()}</div></div></section>
<section class="services section container earth-collage-section" id="servizi" aria-labelledby="services-label"><details class="services-directory"><summary class="golden-collage golden-collage--left">{placeholders}<h2 class="collage-label" id="services-label">servizi</h2></summary><div class="service-directory-content">{content('T','h2','section-title').replace('<h2 ','<h2 id="services-title" ',1)}<div class="accordion">{service_rows()}</div></div></details></section>
<section class="projects section container earth-collage-section" id="lavori" aria-labelledby="projects-title"><div class="golden-collage golden-collage--right">{placeholders}<h2 class="collage-label" id="projects-title">i nostri lavori</h2></div></section>
<section class="invitation section container surface" id="sopralluogo" aria-labelledby="invitation-title"><div class="invitation-grid"><div class="invitation-copy">{content('F','h2','section-title').replace('<h2 ','<h2 id="invitation-title" ',1)}{content('FP')}</div><div class="final-action">{cta('final')}</div></div><div class="roof-motif" aria-hidden="true"><i></i><i></i></div></section>
</main>
<a class="whatsapp-widget" href="https://wa.me/393929709615" target="_blank" rel="noopener noreferrer" aria-label="Scrivici su WhatsApp al +39 392 970 9615"><svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M27.2 4.8A15.7 15.7 0 0 0 2.5 23.7L.3 31.7l8.2-2.2a15.7 15.7 0 0 0 18.7-24.7ZM16 28.9c-2.4 0-4.7-.7-6.7-1.9l-.5-.3-4.9 1.3 1.3-4.8-.3-.5A13 13 0 1 1 16 28.9Zm7.1-9.7c-.4-.2-2.3-1.1-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.5-.2.3-.5.3-.9.1-1.1-.5-2.2-1.2-3.1-2-.9-.8-1.6-1.7-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7.4-.7c.1-.2 0-.5 0-.7l-1.2-2.8c-.3-.7-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.9.9-1.4 2-1.4 3.2 0 1.9 1.4 3.7 1.6 4 .2.2 2.8 4.3 6.7 6 1 .4 1.7.7 2.2.8.9.3 1.7.2 2.3.2.7-.1 2.3-.9 2.6-1.8.3-.9.3-1.7.2-1.8-.1-.2-.4-.3-.8-.5Z"/></svg></a>
<div class="mobile-contact" hidden inert>{cta('mobile')}</div>
<svg class="filter-definitions" width="0" height="0" aria-hidden="true"><filter id="paper-grain"><feTurbulence type="fractalNoise" baseFrequency="0.84" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></svg>
</body></html>'''


def render_subpages(copy, homepage):
    """Reuse the approved header, assets, contacts, and supplied service copy."""
    import re
    head, body = homepage.split('<main>', 1)
    main, footer = body.split('</main>', 1)
    services = main.split('<div class="accordion">', 1)[1].split('</details>', 1)[0]
    services = '<div class="accordion">' + services.removesuffix('</div>')
    projects = main.split('<section class="projects ', 1)[1].split('</section>', 1)[0]
    projects = projects[projects.index('<div class="golden-collage'):]
    projects = projects.replace('<h2 class="collage-label" id="projects-title">i nostri lavori</h2>', '')
    invitation = '<section class="invitation ' + main.split('<section class="invitation ', 1)[1]
    pages = {}
    for slug, title, contents in (
        ('servizi', 'Servizi', services),
        ('lavori-svolti', 'Lavori svolti', projects),
    ):
        page_head = head.replace('<title>', '<title>' + title + ' — ', 1)
        page_head = page_head.replace('palette-calm-dark"', 'palette-calm-dark subpage"', 1)
        page_head = page_head.replace('<script src="../site.js"', '<link rel="stylesheet" href="../version-five-pages.css"><script src="../site.js"', 1)
        page_head = page_head.replace('href="./"', 'href="../"')
        page_head = page_head.replace('href="servizi/"', 'href="../servizi/"')
        page_head = page_head.replace('href="lavori-svolti/"', 'href="../lavori-svolti/"')
        page_head = page_head.replace('href="../' + slug + '/"', 'aria-current="page" href="../' + slug + '/"')
        page = page_head + '<main><section class="subpage-content container" aria-labelledby="page-title"><h1 id="page-title">' + title + '</h1>' + contents + '</section>' + invitation + '</main>' + footer
        page = re.sub(r'(href|src)="\.\./(assets/|[^"/]+\.(?:css|js))', r'\1="../../\2', page)
        pages[slug] = page
    return pages
