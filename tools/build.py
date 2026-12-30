# Builds the service pages, site.css, page.js, sitemap.xml and llms.txt from index.html + services.py
import re,html,json,datetime,os
from PIL import Image
from services import S
from reviews_page import GROUPS,REPEAT,FIRST
os.chdir('..'); idx=open('index.html').read(); B='https://www.ladsonconcretefl.com'; D='2026-12-30'
e=lambda s:html.escape(s,quote=True).replace('&#x27;',"'")
css=re.search(r'<style>(.*?)</style>',idx,re.S).group(1).replace('url(assets/','url(/assets/')
open('assets/site.css','w').write(css.strip()+open('tools/page.css').read())
def absol(h,keep_quote=True):
    h=h.replace('src="assets/','src="/assets/').replace('href="#top"','href="/"')
    return re.sub(r'href="#(?!quote)(\w+)"',r'href="/#\1"',h)
grab=lambda a,b:idx[idx.index(a):idx.index(b,idx.index(a))+len(b)]
header=absol(grab('<header class="site"','</header>')); footer=absol(grab('<footer>','</footer>'))
footer,n=re.subn(r'<li><a href="https://www.google.com/maps/search[^>]*>.*?</a></li>','<li>Bryceville, FL</li>',footer); assert n==1
contact=absol(grab('<section class="contact pad" id="quote">','</section>'))
contact,n=re.subn(r'\s*<a class="cway rv d3".*?</a>','',contact,flags=re.S); assert n==1
bars=grab('<div class="mbar">','<div class="lb-cap"></div></div>')
cards={re.search(r'<b>(.*?)</b>',c).group(1):c for c in re.findall(r'<li class="gr[^"]*">.*?</li>',idx,re.S)}; assert len(cards)==43
stars=re.search(r'<div class="gr-score">.*?(<div class="stars".*?</div>)',idx,re.S).group(1)
call=re.search(r'<a class="btn btn-teal" href="tel:.*?</a>',idx[idx.index('hero-ctas'):],re.S).group(0)
text=re.search(r'<a class="btn btn-ghost" href="sms:.*?</a>',idx[idx.index('hero-ctas'):],re.S).group(0)
prof='https://maps.app.goo.gl/L3WrAph8vT5AR4v3A'
arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>'
def img(k,big=False):
    if k[0]=='@': f=k[1:]; return f,f
    f=f'assets/work/{k}.webp'; return (f if big else f'assets/work/{k}-sm.webp'),f
def tag(k,alt,big=False,attr='loading="lazy" decoding="async"'):
    s,f=img(k,big); w,h=Image.open(s).size
    return f'<img src="/{s}" data-full="/{f}" width="{w}" height="{h}" alt="{e(alt)}" {attr}>'
bys={s['slug']:s for s in S}
head0=idx[idx.index('<link rel="icon"'):idx.index('<link rel="preload"')]
for s in S:
    u=f'{B}/{s["slug"]}'; hi,ha=s['hero']; og=B+'/'+img(hi,True)[1]
    assert len(s['title'])<=62 and len(s['desc'])<=165,(s['slug'],len(s['title']),len(s['desc']))
    ld={"@context":"https://schema.org","@graph":[
     {"@type":"Service","@id":u+"#service","name":s['name'],"serviceType":s['name'],"description":s['desc'],"url":u,"image":og,
      "provider":{"@type":"GeneralContractor","@id":B+"/#business","name":"Ladson Concrete","url":B+"/","telephone":"+1-904-631-5038"},
      "areaServed":[{"@type":"City","name":c+", FL"} for c in ["Jacksonville","Bryceville","Callahan","Hilliard","Yulee","Fernandina Beach","Baldwin","Macclenny","Orange Park","Middleburg"]]},
     {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":B+"/"},{"@type":"ListItem","position":2,"name":s['name'],"item":u}]},
     {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in s['faq']]}]}
    c2=contact.replace(f'<option>{s["pick"]}</option>',f'<option selected>{s["pick"]}</option>',1); assert c2!=contact
    page=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="author" content="Mago Labs">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(s['title'])}</title>
<meta name="description" content="{e(s['desc'])}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="theme-color" content="#0f1417">
<link rel="manifest" href="/site.webmanifest">
<link rel="canonical" href="{u}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ladson Concrete">
<meta property="og:url" content="{u}">
<meta property="og:title" content="{e(s['title'])}">
<meta property="og:description" content="{e(s['desc'])}">
<meta property="og:image" content="{og}">
<meta name="twitter:card" content="summary_large_image">
{head0.strip()}
<link rel="stylesheet" href="/assets/site.css?v=2">
<script>document.documentElement.classList.add('js');window.va=window.va||function(){{(window.vaq=window.vaq||[]).push(arguments)}};</script>
<script defer src="/_vercel/insights/script.js"></script>
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
</head>
<body data-design="mago-labs" data-owner="magolabs.in">
{header}

<main>
<section class="phero" id="hero">
  <div class="wrap phero-grid">
    <div>
      <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/#services">Services</a> / {e(s['short'])}</nav>
      <h1>{s['h1']}</h1>
      <p class="sub">{e(s['sub'])}</p>
      <div class="hero-ctas"><a class="btn btn-teal" href="#quote">Get a Free Estimate</a>{call.replace('btn-teal','btn-ghost')}</div>
      <a class="gline" href="/reviews">{stars}<span>5.0 from 43 Google reviews</span></a>
    </div>
    <div class="phero-img">{tag(hi,ha,True,'fetchpriority="high"')}</div>
  </div>
</section>

<section class="pad">
  <div class="wrap">
    <div class="intro-grid">
      <h2 class="h2 rv" style="margin-top:0">{s['h2']}</h2>
      <div class="rv d1">{''.join(f'<p>{e(x)}</p>' for x in s['intro'])}</div>
    </div>
    <div class="opts">{''.join(f'<div class="ocard rv"><h3>{e(a)}</h3><p>{e(b)}</p></div>' for a,b in s['opts'])}</div>
  </div>
</section>

<section class="services pad" id="photos">
  <div class="wrap">
    <h2 class="h2 rv" style="margin-top:0">Real jobs, <em>no stock photos</em></h2>
    <div class="pgal">{''.join(f'<button type="button" class="gitem" aria-label="Enlarge photo: {e(a)}">{tag(k,a+", by Ladson Concrete in Northeast Florida")}</button>' for k,a in s['gal'])}</div>
  </div>
</section>

<section class="dark pad">
  <div class="wrap">
    <h2 class="h2 rv" style="margin-top:0">{e(s['lasth'])}</h2>
    <div class="last-grid">{''.join(f'<div class="rv"><h3>{e(a)}</h3><p>{e(b)}</p></div>' for a,b in s['last'])}</div>
    <div class="hero-ctas">{text}</div>
  </div>
</section>

<section class="pad" id="page-reviews">
  <div class="wrap">
    <div class="sec-head"><h2 class="h2 rv" style="margin-top:0">What customers <em>say</em></h2><a class="btn btn-line" href="/reviews">Read all 43 reviews</a></div>
    <ul class="prev-grid">{''.join(cards[r].replace('class="gr more"','class="gr"') for r in s['rev'])}</ul>
  </div>
</section>

<section class="faq pad" id="faq">
  <div class="wrap faq-grid">
    <div><h2 class="h2 rv" style="margin-top:0">Common <em>questions</em></h2><p class="lead">Something not covered here? Call or text Gage and ask.</p></div>
    <div>{''.join(f'<div class="qa"><button aria-expanded="false">{e(q)}<span class="pm"></span></button><div class="ans"><p>{e(a)}</p></div></div>' for q,a in s['faq'])}</div>
  </div>
</section>

<section class="pad">
  <div class="wrap">
    <h2 class="h2 rv" style="margin-top:0">Often done <em>together</em></h2>
    <div class="rel">{''.join(f'<a class="svc" href="/{r}">{tag(bys[r]["hero"][0],"")}<div class="svc-body"><h3>{e(bys[r]["name"])}</h3><span class="more">See details {arrow}</span></div></a>' for r in s['rel'])}</div>
    <p class="areas">Ladson Concrete is based in Bryceville and works across Jacksonville, Callahan, Hilliard, Yulee, Fernandina Beach, Baldwin, Macclenny, Orange Park and Middleburg.</p>
  </div>
</section>

{c2}
</main>

{footer}

{bars}
<script src="/assets/page.js?v=1" defer></script>
</body>
</html>
'''
    assert '\u2014' not in page and '\u2013' not in page,s['slug']
    open(s['slug']+'.html','w').write(page)

# ---- /reviews ----
def rc(n,t=None):
    c=cards[n].replace('class="gr more"','class="gr"')
    return c.replace('<span>Google review</span>',f'<span>Google review: {e(t)}</span>') if t else c
u=B+'/reviews'; T='Ladson Concrete Reviews | Jacksonville, FL Concrete'; DS='Read all 43 Google reviews of Ladson Concrete, sorted by job: driveways, patios, garage aprons, shop slabs and pads. Rated 5.0 on Google.'
assert len(DS)<=165
used=[n for g in GROUPS for n,_ in g['r']]+[n for n,_ in REPEAT]; assert len(set(used))==len(used)
rest=[n for n in cards if n not in used]; rest.sort(key=lambda n:(FIRST.index(n) if n in FIRST else 9,'norev' in cards[n])); assert len(rest)+len(used)==43
ld={"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":u,"url":u,"name":T,"description":DS,"about":{"@id":B+"/#business"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":B+"/"},{"@type":"ListItem","position":2,"name":"Reviews","item":u}]}]}
page=open(S[0]['slug']+'.html').read()
page=page.replace(e(S[0]['title']),e(T)).replace(e(S[0]['desc']),e(DS)).replace(B+'/'+S[0]['slug'],u)
page=re.sub(r'<script type="application/ld\+json">.*?</script>',lambda m:'<script type="application/ld+json">'+json.dumps(ld)+'</script>',page,count=1,flags=re.S)
main=f'''<main>
<section class="phero" id="hero">
  <div class="wrap phero-grid">
    <div>
      <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / Reviews</nav>
      <h1>Ladson Concrete reviews, <em>sorted by job</em></h1>
      <p class="sub">All 43 Google reviews, word for word. Find the ones about the kind of work you need, then ask Gage for a free estimate.</p>
      <div class="hero-ctas"><a class="btn btn-teal" href="#quote">Get a Free Estimate</a>{call.replace('btn-teal','btn-ghost')}</div>
    </div>
    <div class="rscore"><b>5.0</b>{stars}<p>From 43 Google reviews. Every one is five stars.</p><a class="btn btn-line" href="{prof}" target="_blank" rel="noopener">See them on Google</a></div>
  </div>
</section>

<section class="pad"><div class="wrap">
{''.join(f'''<div class="rgroup"><div><h2>{e(g['h'])}</h2><p class="rp">{e(g['p'])}</p><a class="btn btn-line" href="/{g['link']}">{e(g['cta'])}</a><figure>{tag(g['photo'][0],g['photo'][1]+', by Ladson Concrete in Northeast Florida')}<figcaption>From our job photos.</figcaption></figure></div><ul>{''.join(rc(n,t) for n,t in g['r'])}</ul></div>''' for g in GROUPS)}
</div></section>

<section class="dark pad"><div class="wrap">
  <h2 class="h2" style="margin-top:0">They called him <em>back</em></h2>
  <p class="lead">These customers have used Ladson Concrete more than once.</p>
  <ul class="rep-grid">{''.join(rc(n,t) for n,t in REPEAT)}</ul>
</div></section>

<section class="pad"><div class="wrap">
  <h2 class="h2" style="margin-top:0">More from <em>Google</em></h2>
  <ul class="gr-list open" style="margin-top:36px">{''.join(rc(n) for n in rest)}</ul>
</div></section>

{contact}
</main>'''
page=re.sub(r'<main>.*?</main>',lambda m:main,page,count=1,flags=re.S)
assert '\u2014' not in page and page.count('<li class="gr')==43
open('reviews.html','w').write(page)
sm=open('sitemap.xml').read(); sm=re.sub(r'\s*<!--svc-->.*?<!--/svc-->','',sm,flags=re.S)
sm=re.sub(r'<lastmod>[^<]*</lastmod>',f'<lastmod>{D}</lastmod>',sm,count=1)
sm=sm.replace('</urlset>','  <!--svc-->\n'+''.join(f'  <url><loc>{B}/{s["slug"]}</loc><lastmod>{D}</lastmod></url>\n' for s in S)+f'  <url><loc>{B}/reviews</loc><lastmod>{D}</lastmod></url>\n'+'  <!--/svc-->\n</urlset>')
open('sitemap.xml','w').write(sm)
l=open('llms.txt').read(); l=re.sub(r'\n- \[(?!Home).*','',l).rstrip()+''.join(f'\n- [{s["name"]}]({B}/{s["slug"]}): {s["sub"].split(". ")[0].rstrip(".")}' for s in S)+f'\n- [Reviews]({B}/reviews): all 43 Google reviews, sorted by job\n'
open('llms.txt','w').write(l); print(len(S),'pages')
