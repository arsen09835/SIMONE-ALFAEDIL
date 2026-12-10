from pathlib import Path
import json, html, re, hashlib
from version_five import render as render_five, render_subpages

ROOT=Path(__file__).resolve().parent
DIST=ROOT/'dist'
COPY=json.loads((ROOT/'copy.json').read_text())
STUDIES=json.loads((ROOT/'studies.json').read_text())
CONTACT=json.loads((ROOT/'contact.json').read_text())

def esc(s): return html.escape(s,quote=True)
def content(key,tag='p',cls='',value=None):
    text=esc(COPY[key]) if value is None else value
    return f'<{tag} data-copy="{key}"'+(f' class="{cls}"' if cls else '')+'>'+text+f'</{tag}>'
def image_slot(kind):
    return f'<div class="image-slot {kind}" role="img" aria-label="Spazio per la fotografia del progetto"><div class="image-slot__well" data-image-slot></div><i class="crop crop-a" aria-hidden="true"></i><i class="crop crop-b" aria-hidden="true"></i><i class="crop crop-c" aria-hidden="true"></i><i class="crop crop-d" aria-hidden="true"></i></div>'
def cta(which):
    label=f'<span data-copy="CTA">{esc(COPY["CTA"])}</span><i class="button-vector" aria-hidden="true"></i>'
    if CONTACT['url']:
        return f'<a class="cta" data-contact data-cta="{which}" href="{esc(CONTACT["url"])}">{label}</a>'
    return f'<button type="button" class="cta" data-contact data-cta="{which}">{label}</button>'

def guarantee_rows():
    return ''.join(f'<article class="guarantee"><h3 data-copy="G{i+1}T">{esc(g["title"])}</h3><p data-copy="G{i+1}D">{esc(g["description"])}</p></article>' for i,g in enumerate(COPY['guarantees']))
def service_rows():
    out=[]
    for i,s in enumerate(COPY['services'],1):
        opened=i==1
        out.append(f'''<article class="service-row{' is-open' if opened else ''}" data-service="{i}"><h3 class="service-heading"><button class="service-trigger" id="service-trigger-{i}" type="button" aria-expanded="{'true' if opened else 'false'}" aria-controls="service-panel-{i}"><span data-copy="S{i}T">{esc(s['title'])}</span><i class="plus" aria-hidden="true"></i></button></h3><div class="service-panel" id="service-panel-{i}" role="region" aria-labelledby="service-trigger-{i}"{' hidden inert' if not opened else ''}><div class="panel-inner"><p data-copy="S{i}D">{esc(s['description'])}</p></div></div></article>''')
    return ''.join(out)

def heading_h(task):
    if task==2:
        return '<span class="headline-line">Ristrutturazioni</span> <span class="headline-line">chiavi in mano<span class="mobile-last-line"> a Firenze</span></span>'
    return '<span class="headline-line">Ristrutturazioni</span> <span class="headline-line">chiavi in mano</span> <span class="headline-line">a Firenze</span>'
def heading_i(): return '<span class="intro-line">Una casa che ti</span> <span class="intro-line">somiglia.</span>'
def heading_w(): return '<span class="why-first"><span>Chiavi in mano</span> <span>a 370°.</span></span> <span class="why-last"><span>La cura fa quel</span> <span>giro in più.</span></span>'
def heading_t(): return '<span>Quello che</span> <span>facciamo.</span>'

def render(s):
    if s['id']==5:
        return render_five(COPY, content, cta, service_rows, guarantee_rows)
    task,prompt=s['task'],s['prompt']
    hero_media=image_slot('hero-image') if task!=2 else ''
    intro_media=image_slot('intro-image') if task==2 else ''
    w3=esc(COPY['W3']).replace('un unico interlocutore','<strong>un unico interlocutore</strong>')
    preload={1:['inter-400.woff','inter-500.woff'],2:['inter-100.woff','noto-sans-400.woff'],3:['raleway-400.woff','noto-sans-400.woff'],4:['inter-400.woff','inter-500.woff'],5:['big-shoulders-display-800.woff','inter-400.woff'],6:['inter-100.woff','noto-sans-400.woff']}[s['id']]
    plane={'hero':' surface' if s['id']==4 else '', 'why':' surface' if s['id'] in [1,2,3,5] else '', 'services':' surface' if s['id']==6 else ''}
    if s['id'] in (4,5):
        hero_heading=content('S','h1','hero-title').replace('<h1 ','<h1 id="hero-title" ',1)
        hero_lead=content('H','p','hero-lead')
    else:
        hero_heading=content('H','h1','hero-title',heading_h(task)).replace('<h1 ','<h1 id="hero-title" ',1)
        hero_lead=content('S','p','hero-lead')
    intro_heading=content('I','h2','section-title',heading_i()).replace('<h2 ','<h2 id="intro-title" ',1)
    hero_section=f'<section class="hero container{plane["hero"]}" aria-labelledby="hero-title"><div class="hero-grid"><div class="hero-copy">{hero_heading}{hero_lead}{content("P","p","hero-explanation")}<div class="hero-action">{cta("hero")}</div>{content("N","p","reassurance")}</div>{hero_media}</div></section>'
    intro_css=''
    if s['id']==5:
        intro_css='<link rel="stylesheet" href="../version-five-sections.css">'
        title_lines=' <span class="headline-line">'.join(esc(part) for part in COPY['S'].split(', ',1))
        title_lines='<span class="headline-line">'+title_lines.replace(' <span',',</span> <span',1)+'</span>'
        hero_heading=content('S','h1','hero-title',title_lines).replace('<h1 ','<h1 id="hero-title" ',1)
        hero_section=f'<section class="hero hero--panorama" aria-labelledby="hero-title"><div class="hero-grid"><div class="hero-copy">{hero_heading}{hero_lead}{content("P","p","hero-explanation")}<div class="hero-action">{cta("hero")}</div>{content("N","p","reassurance")}</div></div><img class="hero-panorama" src="../assets/images/appartamento-hero.jpeg" width="1600" height="1200" alt="Soggiorno con divano, pavimento in legno e zona bar." decoding="async" fetchpriority="high"></section>'
        introduction=f'<section class="introduction section introduction--wall" aria-labelledby="intro-title"><div class="introduction-wall__copy">{intro_heading}<div class="intro-prose">{content("I1")}{content("I2")}</div></div></section>'
    elif s['id']==4:
        intro_css='<link rel="stylesheet" href="../introduction-photo.css">'
        introduction=f'<section class="introduction section container introduction--photo" aria-labelledby="intro-title"><img class="introduction-photo__image" src="../assets/images/ingresso-parete-blu.jpeg" width="1600" height="1200" alt="Porta in legno, parete blu e pavimento in legno." loading="lazy" decoding="async"><div class="introduction-photo__copy">{intro_heading}<div class="intro-prose">{content("I1")}{content("I2")}</div></div></section>'
    else:
        introduction=f'<section class="introduction section container" aria-labelledby="intro-title"><div class="intro-grid">{intro_heading}<div class="intro-prose">{content("I1")}{content("I2")}</div>{intro_media}</div></section>'
    return f'''<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="description" content="{esc(COPY['P'])}"><title>{esc(COPY['H'])} — {s['id']:02d}</title>{''.join(f'<link rel="preload" href="../assets/fonts/{f}" as="font" type="font/woff" crossorigin>' for f in preload)}<link rel="stylesheet" href="../fonts.css"><link rel="stylesheet" href="../styles.css"><link rel="stylesheet" href="../art-direction.css">{intro_css}<script src="../site.js" defer></script></head>
<body class="homepage study-{s['id']} task-{task} aesthetic-{prompt} palette-{s['palette']}" data-task="{task}" data-study="{s['id']}">
<header class="site-header"><div class="header-inner container"><div class="logo-slot" role="img" aria-label="Spazio per il logo aziendale"><i aria-hidden="true"></i><i aria-hidden="true"></i></div><a class="section-jump" href="#servizi" aria-label="Quello che facciamo."><span></span><span></span></a></div></header>
<main>
{hero_section}
{introduction}
<section class="why section container{plane['why']}" aria-labelledby="why-title"><div class="why-grid">{content('W','h2','section-title why-title',heading_w()).replace('<h2 ','<h2 id="why-title" ',1)}<div class="why-story"><div class="why-problem">{content('W1')}{content('W2')}</div><div class="why-response">{content('W3',value=w3)}</div></div>{content('G','h2','guarantee-label')}<div class="guarantees">{guarantee_rows()}</div></div></section>
<section class="services section container{plane['services']}" id="servizi" aria-labelledby="services-title"><div class="services-grid">{content('T','h2','section-title',heading_t()).replace('<h2 ','<h2 id="services-title" ',1)}<div class="accordion">{service_rows()}</div></div>{'<div class="roof-motif" aria-hidden="true"><i></i><i></i></div>' if task==1 else ''}</section>
<section class="invitation section container surface" id="sopralluogo" aria-labelledby="invitation-title"><div class="invitation-grid"><div class="invitation-copy">{content('F','h2','section-title').replace('<h2 ','<h2 id="invitation-title" ',1)}{content('FP')}</div><div class="final-action">{cta('final')}</div></div>{'<div class="roof-motif" aria-hidden="true"><i></i><i></i></div>' if task==3 else ''}</section>
</main>
<div class="mobile-contact" hidden inert>{cta('mobile')}</div>
<svg class="filter-definitions" width="0" height="0" aria-hidden="true"><filter id="paper-grain"><feTurbulence type="fractalNoise" baseFrequency="0.84" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></svg>
</body></html>'''

for s in STUDIES:
    p=DIST/f'version-{s["id"]}'/'index.html';p.parent.mkdir(parents=True,exist_ok=True);p.write_text(render(s))

cards=[]
for s in STUDIES:
    cards.append(f'''<article class="study-card"><a class="study-preview palette-{s['palette']}" href="review.html?study={s['id']}" aria-label="Open Task {s['task']} and Prompt {s['prompt']}"><div class="preview-window"><iframe src="version-{s['id']}/?thumbnail=1" title="Version {s['id']} preview" loading="lazy" tabindex="-1" inert></iframe></div><span class="preview-open">Open study</span></a><div class="card-caption"><div class="study-number">{s['id']:02d}</div><div><h2><a href="review.html?study={s['id']}">Task {s['task']} <span>×</span> Prompt {s['prompt']}</a></h2><p>{s['title']}</p><p class="study-meta">{s['layout']} <span>·</span> {s['paletteLabel']}</p></div><div class="palette-dots palette-{s['palette']}" aria-label="{s['paletteLabel']} colour palette"><i></i><i></i><i></i></div></div></article>''')

(DIST/'index.html').write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Six Homepage Studies — Firenze</title><link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="gallery.css"><script src="gallery.js" defer></script></head><body class="gallery-page"><header class="gallery-header"><a class="gallery-brand" href="index.html"><span class="registration" aria-hidden="true"></span>Homepage studies</a><span>Firenze / 2026</span></header><main class="gallery-main"><div class="gallery-intro"><div><p class="gallery-kicker">Three reading paths · Two visual systems</p><h1>Six directions.<br>One home.</h1></div><div class="gallery-note"><p>Task × Prompt</p><p>01 / 1 × 1<br>02 / 2 × 2<br>03 / 1 × 2<br>04 / 2 × 1<br>05 / 3 × 1<br>06 / 3 × 2</p></div></div><div class="gallery-grid">{''.join(cards)}</div></main><footer class="gallery-footer"><span>06 homepage versions</span><span>Original Italian copy · Figma typography · Image containers</span></footer></body></html>''')

options=''.join(f'<option value="{s["id"]}">{s["id"]:02d} / Task {s["task"]} × Prompt {s["prompt"]}</option>' for s in STUDIES)
(DIST/'review.html').write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Homepage comparison</title><link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="gallery.css"><script src="review.js" defer></script></head><body class="review-page"><header class="review-toolbar"><a class="review-back" href="index.html" aria-label="All six studies"><span class="registration" aria-hidden="true"></span><span>All studies</span></a><label class="study-select"><span class="sr-only">Select version</span><select id="study-select">{options}</select></label><div class="viewport-switch" role="group" aria-label="Preview size"><button type="button" data-width="1440" aria-pressed="true">Desktop</button><button type="button" data-width="390" aria-pressed="false">Mobile</button></div><a class="full-page" id="full-page" href="version-1/" target="_blank" rel="noopener">Full page</a></header><main class="review-stage"><div class="review-canvas"><iframe id="study-preview" title="Selected homepage version" src="version-1/"></iframe></div></main></body></html>''')

(DIST/'studies.json').write_text(json.dumps(STUDIES,ensure_ascii=False,indent=2))
(DIST/'contact-config.js').write_text('window.STUDY_CONTACT_URL='+json.dumps(CONTACT['url'])+';')
for p in DIST.glob('version-*/index.html'):
    t=p.read_text().replace('<script src="../site.js" defer>','<script src="../contact-config.js" defer></script><script src="../site.js" defer>')
    p.write_text(t)

for slug, page in render_subpages(COPY, render_five(COPY, content, cta, service_rows, guarantee_rows)).items():
    destination = DIST/'version-5'/slug/'index.html'
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(page)

# Content hashes ensure returning reviewers receive the revised styles and controls.
for p in DIST.rglob('*.html'):
    def version_asset(match):
        attribute,url=match.group(1),match.group(2)
        asset=(p.parent/url).resolve()
        if not asset.is_file():return match.group(0)
        revision=hashlib.sha256(asset.read_bytes()).hexdigest()[:12]
        return f'{attribute}="{url}?v={revision}"'
    p.write_text(re.sub(r'(href|src)="([^"?]+\.(?:css|js))"',version_asset,p.read_text()))
print('Built six complete homepage studies, comparison gallery, and responsive viewer.')
