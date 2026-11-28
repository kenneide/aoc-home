"""Build the static website and PDF from centralized public copy and factual identity data."""
from pathlib import Path
from html import escape as e
import json, shutil, subprocess, sys
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
ROOT=Path(__file__).resolve().parent.parent
cv=json.loads((ROOT/'content/cv.json').read_text())
copy=json.loads((ROOT/'content/site.json').read_text())
shared=copy['shared']; homepage=copy['home']; labels=copy['cv']
company=json.loads((ROOT/'design/company.json').read_text())
linkedin='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.4-.76 1.36-1.56 2.8-1.56 3 0 3.57 1.98 3.57 4.55v5.26Z"/></svg>'
def social(): return f'<a class="social" aria-label="{e(shared['linkedin'])}" href="{cv["linkedin"]}">{linkedin}<span>{e(shared['linkedin'])}</span></a>'
def shell(title,desc,body,prefix='',is_cv=False,not_found=False, practice_route=None, practice_assets='', practice_module=None):
    origin=copy['site']['origin']
    url=origin+('/cv/' if is_cv else '/')
    metadata='<meta name="robots" content="noindex">' if not_found else f'<link rel="canonical" href="{url}"><meta property="og:url" content="{url}">'
    if practice_route:
        url=origin+practice_route
        metadata=f'<meta name="robots" content="noindex"><link rel="canonical" href="{url}"><meta property="og:url" content="{url}">'
    extra_head=f'<link rel="stylesheet" href="{practice_assets}practice.css">' if practice_route else ''
    if practice_route:
        module=practice_module or ('app.mjs' if practice_assets else 'language.mjs')
        extra_head+=f'<script type="module" src="{practice_assets}{module}"></script>'
        return f'''<!doctype html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)}</title><meta name="description" content="{e(desc)}">{metadata}<script src="{prefix}theme.js"></script><link rel="stylesheet" href="{prefix}design/tokens.css">{extra_head}</head>
<body class="practice-page"><a class="skip" href="#main">Naar de inhoud</a><header class="settings">{language_switch}<button type="button" class="theme-toggle" hidden aria-pressed="false">Donkere modus</button></header>{body}</body></html>'''
    language='nl' if practice_route else 'en'
    page_class=' class="practice-page"' if practice_route else ''
    metadata+=f'''<meta property="og:type" content="website"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{origin}/assets/social-preview.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{e(copy['site']['imageAlt'])}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{e(title)}"><meta name="twitter:description" content="{e(desc)}"><meta name="twitter:image" content="{origin}/assets/social-preview.png">'''

    return f'''<!doctype html>
<html lang="{language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)}</title><meta name="description" content="{e(desc)}">{metadata}<link rel="icon" href="{prefix}assets/favicon.ico" sizes="any"><link rel="icon" href="{prefix}assets/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="{prefix}assets/apple-touch-icon.png"><meta name="theme-color" content="#f6f5ef"><script src="{prefix}theme.js"></script><link rel="icon" href="{prefix}assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="{prefix}assets/fonts/SpaceGrotesk.ttf" as="font" type="font/ttf" crossorigin><link rel="stylesheet" href="{prefix}design/tokens.css"><link rel="stylesheet" href="{prefix}styles.css">{extra_head}</head>
<body{page_class}><a class="skip" href="#main">{e(shared['skipLink'])}</a><header><img class="spectrum" src="{prefix}assets/spectrum.svg" alt="" width="1280" height="48"><div class="wrap header-row"><a class="brand" href="{prefix or './'}">{e(shared['brandName'])}<span>{e(shared['brandSuffix'])}</span></a><nav aria-label="{e(shared['navigationLabel'])}"><a href="{ './' if is_cv else prefix+'cv/'}" {'aria-current="page"' if is_cv else ''}>{e(shared['cvLink'])}</a>{social()}<button class="theme-toggle" type="button" aria-pressed="false" hidden>{e(shared['themeToggle'])}</button></nav></div></header>
{body}
<footer><img class="spectrum" src="{prefix}assets/spectrum.svg" alt="" width="1280" height="48"><div class="wrap footer-row"><strong>{e(company['name'])}</strong><div class="footer-links"><a href="mailto:{cv['email']}">{cv['email']}</a><a href="{e(company['kvk']['url'])}">{e(shared['registryLabel'])} {company['kvk']['number']} ↗</a></div></div></footer></body></html>'''
def project(item):
    return f'<article><h3><a href="{e(item["url"])}">{e(item["title"])} <span aria-hidden="true">↗</span></a></h3><p>{e(item["description"])}</p></article>'
talk = json.loads((ROOT/'projects/what-becomes-worth-building/talk.json').read_text())
projects = [*homepage['projects'], {
    'title': talk['title'],
    'url': 'projects/what-becomes-worth-building/',
    'description': talk['subtitle'],
}]
home=f'''<main id="main" class="wrap"><section class="hero" aria-labelledby="headline"><div><p class="eyebrow">{e(homepage['eyebrow'])}</p><h1 id="headline">{'<br>'.join(e(line) for line in homepage['headline'])}</h1><p class="intro">{e(homepage['intro'])}</p><a class="button" href="mailto:{e(company['inquiriesEmail'])}">{e(homepage['contactLink'])} <span aria-hidden="true">↗</span></a></div><div><div class="hero-art"><img src="assets/bands.svg" width="1280" height="640" alt=""></div><div class="art-caption" aria-hidden="true">{''.join('<span>'+e(caption)+'</span>' for caption in homepage['artCaptions'])}</div></div></section><div class="hero-meta"><span>{e(homepage['location'])}</span><a href="cv/">{e(homepage['experienceLink'])} <span aria-hidden="true">↗</span></a></div><section class="projects" aria-labelledby="projects-heading" id="projects"><p class="eyebrow">{e(homepage['projectsEyebrow'])}</p><h2 id="projects-heading">{e(homepage['projectsHeading'])}</h2><div class="project-list">{''.join(project(item) for item in projects)}</div></section></main>'''
def job(item):
    date,title,employer,place,description=item
    return f'<article class="job"><time>{e(date)}</time><h3>{e(title)}</h3><p class="employer">{e(employer)}</p><p class="place">{e(place)}</p><p>{e(description)}</p></article>'
cvbody=f'''<main id="main" class="wrap"><section class="cv-heading" aria-labelledby="cv-name"><div><p class="eyebrow">{e(labels['eyebrow'])}</p><h1 id="cv-name">{e(cv['name'])}</h1><p class="intro">{cv['title']}<br>{cv['qualification']}</p><div class="cv-contact"><span>{cv['location']}</span><a href="mailto:{cv['email']}">{cv['email']}</a><a href="{cv['linkedin']}">{e(shared['linkedin'])} ↗</a></div></div><a class="button" href="../assets/AlanOCinneide_CV.pdf" download>{e(labels['downloadLink'])} <span>{e(labels['downloadFormat'])} ↓</span></a></section><div class="cv-body"><h2>{e(labels['profileHeading'])}</h2><p class="profile">{e(cv['profile'])}</p><h2>{e(labels['experienceHeading'])}</h2><div class="jobs">{''.join(job(x) for x in cv['experience'])}</div><h2>{e(labels['educationHeading'])}</h2><div>{job(cv['education'])}</div><h2>{e(labels['referencesHeading'])}</h2><p class="references">{e(cv['references'])}</p></div></main>'''
(ROOT/'index.html').write_text(shell(company['name'], homepage['description'], home))
(ROOT/'cv/index.html').write_text(shell(labels['pageTitle'],cv['profile'],cvbody,'../',True))
# PDF: two deliberate pages, using the same content as the website.
pdfmetrics.registerFont(TTFont('Space',str(ROOT/'assets/fonts/SpaceGrotesk.ttf')))
out=ROOT/'output/pdf/AlanOCinneide_CV.pdf';out.parent.mkdir(parents=True,exist_ok=True)
c=canvas.Canvas(str(out),pagesize=A4,invariant=True);c.setTitle(labels['pdfTitle']);c.setAuthor(cv['name'])
W,H=A4; ink=HexColor('#20231d'); muted=HexColor('#5d6257')
colours=['#e5312c','#038bcd','#009037','#b2c906','#96845c','#ffffff','#f7a800','#ffee16']
style=ParagraphStyle('body',fontName='Space',fontSize=10.4,leading=15.5,textColor=ink)
def para(text,x,y,width,size=10.4,leading=15.5,color=ink):
    s=ParagraphStyle('p',parent=style,fontSize=size,leading=leading,textColor=color)
    obj=Paragraph(text,s);_,h=obj.wrap(width,H);obj.drawOn(c,x,y-h);return y-h

def frame(page):
    c.setFillColor(HexColor('#f6f5ef'));c.rect(0,0,W,H,fill=1,stroke=0)
    for i,color in enumerate(colours):
        c.setFillColor(HexColor(color));c.rect(i*W/8,H-18,W/8,18,fill=1,stroke=0);c.rect(i*W/8,0,W/8,10,fill=1,stroke=0)
    c.setFillColor(muted);c.setFont('Space',8)
    c.drawString(42,29,company['name']);c.drawRightString(W-42,29,f"{labels['pdfPageLabel']} / {page:02d}")
    c.linkURL(company['kvk']['url'],(42,24,200,39),relative=0)

def label(text,y):
    c.setFillColor(ink);c.setFont('Space',8.5);c.drawString(42,y,text.upper());return y-22

def pdfjob(item,y):
    date,title,employer,place,description=item
    y=para(e(date),42,y,124,8.5,12,muted)
    top=y+12
    right=para(e(title),181,top,W-223,13,17)
    right=para(e(employer),181,right-3,W-223,10.4,15)
    right=para(e(place),181,right-2,W-223,8.5,12,muted)
    right=para(e(description),181,right-9,W-223)
    y=min(y,right)-20
    c.setStrokeColor(HexColor('#d8d9ce'));c.line(42,y+7,W-42,y+7)
    return y
frame(1)
y=para(e(cv['name']),42,H-57,W-84,35,40)
y=para(e(cv['title']+' / '+cv['qualification'].replace(' · ',' - ')),42,y-8,W-84,12,17)
y=para(e(cv['location']),42,y-12,W-84,9,13,muted)
y=para(f'<link href="mailto:{cv["email"]}">{cv["email"]}</link>   /   <link href="{cv["linkedin"]}">{e(shared['linkedin'])}</link>',42,y-3,W-84,9,13)
y=para(e(cv['profile']),42,y-26,W-84,13,19)
y=label(labels['experienceHeading'],y-35)
for item in cv['experience'][:3]:y=pdfjob(item,y)
if y<58:raise ValueError('First PDF page overflow')
c.showPage();frame(2)
y=label(labels['continuedHeading'],H-65)
for item in cv['experience'][3:]:y=pdfjob(item,y)
y=label(labels['educationHeading'],y-10)
y=pdfjob(cv['education'],y)
y=para(e(labels['referencesHeading'])+': '+e(cv['references']),42,y-3,W-84,9,13,muted)
if y<58:raise ValueError('Second PDF page overflow')
c.save()
# Publish allowlist; never copy source CV, content files or working documents.
dist=ROOT/'dist';shutil.rmtree(dist,ignore_errors=True);dist.mkdir()
for name in ['index.html','styles.css','theme.js','assets','design','cv']:
    source=ROOT/name; dest=dist/name
    if source.is_dir():shutil.copytree(source,dest)
    else:shutil.copy2(source,dest)
practice_dir=dist/'wiskunde'
practice_dir.mkdir()
for name in ['app.mjs', 'graph.mjs', 'language.mjs', 'lesson.mjs', 'maths.mjs', 'session.mjs', 'stories.mjs', 'practice.css', 'render-math.mjs', 'algebra.mjs', 'algebra-bank.mjs', 'algebra-session.mjs', 'share.mjs', 'linear-link.mjs']:
    shutil.copy2(ROOT/'wiskunde'/name,practice_dir/name)
practice_route='/wiskunde/'
language_switch='''    <div id="languages" role="group" aria-label="Taal">
      <button type="button" id="nl" lang="nl" aria-pressed="true">Nederlands</button>
      <button type="button" id="en" lang="en" aria-pressed="false">English</button>
    </div>
'''
practice_source=ROOT/'wiskunde'
practice_sections=[
    {
        'slug': 'lineaire-formules-en-vergelijkingen',
        'title': ('Lineaire formules en vergelijkingen', 'Linear formulas and equations'),
        'description': ('Oefen lineaire formules en vergelijkingen.', 'Practise linear formulas and equations.'),
        'module': 'app.mjs',
        'extra_actions': '<button type="button" id="previous-question" disabled></button>',
        'extra_panel': (practice_source/'linear-graph.html').read_text(encoding='utf-8'),
    },
    {
        'slug': 'rekenen-met-letters',
        'title': ('Rekenen met Letters', 'Algebra with Letters'),
        'description': ('Oefen met haakjes, breuken, machten en wetenschappelijke notatie.',
                        'Practise brackets, fractions, powers and scientific notation.'),
        'module': 'algebra.mjs',
        'section_class': 'algebra',
        'instruction': '<p id="instruction"></p>',
    },
]

def practice_card(section):
    slug=e(section['slug'])
    nl,en=map(e, section['title'])
    desc_nl,desc_en=map(e, section['description'])
    return (f'<li class="question"><h2><a href="{slug}/" data-nl="{nl}" data-en="{en}">{nl}</a></h2>'
            f'<p data-nl="{desc_nl}" data-en="{desc_en}">{desc_nl}</p></li>')

practice_index=f'''<main id="main" class="wrap practice">
  <div class="practice-heading"><h1 id="practice-title">Wiskunde oefenen</h1></div>
  <ul class="practice-index">
    {''.join(map(practice_card, practice_sections))}
  </ul>
</main>'''
(practice_dir/'index.html').write_text(shell(
    'Wiskunde oefenen', 'Oefen wiskunde.', practice_index,
    '../', practice_route=practice_route), encoding='utf-8')

practice_template=(practice_source/'page.html').read_text(encoding='utf-8')
for section in practice_sections:
    slug=section['slug']
    title=section['title'][0]
    body=practice_template.format(title=e(title), **{
        slot: section.get(slot, '') for slot in
        ('section_class', 'instruction', 'extra_actions', 'extra_panel')
    })
    directory=practice_dir/slug
    directory.mkdir()
    (directory/'index.html').write_text(shell(
        title, section['description'][0], body, '../../',
        practice_route=f'{practice_route}{slug}/', practice_assets='../',
        practice_module=section['module']), encoding='utf-8')
shutil.copy2(out,dist/'assets/AlanOCinneide_CV.pdf')
tracked_pdf=ROOT/'assets/AlanOCinneide_CV.pdf'
if not tracked_pdf.exists() or tracked_pdf.read_bytes()!=out.read_bytes():
    shutil.copy2(out,tracked_pdf)
(dist/'.nojekyll').touch()
# Disable Cloudflare Pages' implicit SPA fallback for missing files.
missing=copy['notFound']
missing_body=f'''<main id="main" class="wrap error-page"><p class="eyebrow">404</p><h1>{e(missing['title'])}</h1><p class="intro">{e(missing['description'])}</p><div class="error-links"><a class="button" href="/">{e(missing['homeLink'])}</a><a href="/cv/">{e(missing['cvLink'])}</a><a href="mailto:{e(company['inquiriesEmail'])}">{e(missing['contactLink'])}</a></div></main>'''
(dist/'404.html').write_text(shell(missing['title']+' — '+company['name'],missing['description'],missing_body,'/',not_found=True))
origin=copy['site']['origin']
(dist/'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {origin}/sitemap.xml\n')
(dist/'sitemap.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{origin}/</loc></url><url><loc>{origin}/cv/</loc></url><url><loc>{origin}/projects/what-becomes-worth-building/</loc></url></urlset>')
(dist/'_headers').write_text('/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n')

subprocess.run([sys.executable, str(ROOT/'scripts/presentation.py'), '--publish'], check=True)
print('Built homepage, CV, two-page PDF and presentation in dist/')
