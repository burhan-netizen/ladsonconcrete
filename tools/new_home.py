# Builds the redesigned index.html from site_source.html (reviews, photos, head, schema) + home.css. Run from tools/.
import re,html,math,os
from PIL import Image
from services import S
from towns import T
os.chdir('..'); src=open('tools/site_source.html').read(); e=lambda s:html.escape(s,quote=True).replace('&#x27;',"'")
css=open('tools/home.css').read()
head=src[src.index('<head>'):src.index('<style>')]
head=re.sub(r'<link rel="preload" as="image"[^>]*>','<link rel="preload" as="image" href="assets/work/curved-driveway-carport.webp" imagesrcset="assets/work/curved-driveway-carport-sm.webp 720w, assets/work/curved-driveway-carport.webp 1050w" imagesizes="(max-width:900px) 100vw, 52vw" fetchpriority="high">',head).replace('content="#0f1417"','content="#f3f5f4"')
tail_ld=''.join(re.findall(r'<script type="application/ld\+json">.*?</script>',src[src.index('</style>'):],re.S))
figs=[]
for f in re.findall(r'<figure class="gitem.*?</figure>',src,re.S):
    im=re.search(r'<img src="([^"]+)" data-full="([^"]+)" width="(\d+)" height="(\d+)" alt="([^"]*)"',f); cat=re.search(r'data-c="([^"]+)"',f).group(1); cp=re.search(r'<figcaption>(.*?)</figcaption>',f,re.S).group(1)
    kind=re.sub('<[^>]+>','',re.search(r'<small>(.*?)</small>',cp).group(1)); title=re.sub(r'<small>.*?</small>|<[^>]+>','',cp).strip(); figs.append((cat,*im.groups(),kind,title))
print(len(figs),'photos',sorted({f[0] for f in figs}))
TOP=['curved-walkway-live-oaks','gated-entrance-driveway-sunset','covered-porch-patio-extension','wide-driveway-two-garages','steel-fabrication-shop-floor','pool-deck-two-story-home','stamped-red-patio-sunset','curved-driveway-brick-ranch','large-pole-barn-pavilion-slab']
def li(f):
    c,s,b,w,h,alt,k,t=f; n=re.sub(r'(-sm)?\.webp','',os.path.basename(s)); top=f' data-top="{TOP.index(n)+1}"' if n in TOP else ''
    return f'<li><button type="button"{top} aria-label="Enlarge photo: {t}"><img src="{s}" data-full="{b}" data-k="{c}" data-c="{k}" data-t="{t}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async"></button></li>'
revs=[(re.search(r'<b>(.*?)</b>',c).group(1),re.sub('<[^>]+>','',re.search(r'<p[^>]*>(.*?)</p>',c,re.S).group(1)).strip(),re.search(r'avatar">(.*?)<',c).group(1)) for c in re.findall(r'<li class="gr[^"]*">.*?</li>',src,re.S)]; assert len(revs)==43
first=next(i for i,r in enumerate(revs) if r[0]=='Elicia Curry')
star='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z"/></svg>'; stars=f'<span class="st" role="img" aria-label="Rated 5 out of 5">{star*5}</span>'
arw='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>'; arl=arw.replace('<path d="M4 12h16M13 5l7 7-7 7"/>','<path d="M20 12H4M11 5l-7 7 7 7"/>')
def ln(*l): return ''.join(f'<span class="ln" style="--i:{i}"><span>{x}</span></span> ' for i,x in enumerate(l))
sms='sms:+19046315038?&amp;body=Hi%20Gage%2C%20I%27d%20like%20a%20free%20estimate%20for%20a%20concrete%20project.'
# isometric slab
C,Sn=math.cos(math.pi/6),.5
P=lambda x,y,z:(round(360+(x-y)*C,1),round(330+(x+y)*Sn-z,1)); pt=lambda *p:' '.join(f'{a},{b}' for a,b in (P(*q) for q in p))
def box(x0,y0,x1,y1,z0,z1,t,l,r): return f'<polygon points="{pt((x0,y1,z0),(x1,y1,z0),(x1,y1,z1),(x0,y1,z1))}" fill="{l}"/><polygon points="{pt((x1,y0,z0),(x1,y1,z0),(x1,y1,z1),(x1,y0,z1))}" fill="{r}"/><polygon points="{pt((x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1))}" fill="{t}"/>'
def line(a,b,c,w,k=''): (x1,y1),(x2,y2)=P(*a),P(*b); return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}" class="{k}"/>'
G=-190,-150,190,150; g=-150,-110,150,110
def ring(z,c,w,k): a,b,cc,d=g; q=[(a,b,z),(cc,b,z),(cc,d,z),(a,d,z)]; return ''.join(line(q[i],q[(i+1)%4],c,w,k) for i in range(4))
stakes=''.join(line((x,y,30),(x,y,74),'#0b1216',5) for x,y in((g[0],g[1]),(g[2],g[1]),(g[2],g[3]),(g[0],g[3])))
import random; random.seed(4)
specks=''.join(f'<ellipse cx="{P(x,y,46)[0]}" cy="{P(x,y,46)[1]}" rx="{random.uniform(1.6,3.6):.1f}" ry="1.6" fill="{random.choice(["#7d898e","#c3cbcc","#6b777c"])}"/>' for x,y in((random.uniform(-142,142),random.uniform(-102,102)) for _ in range(170)))
broom=''.join(line((x,-108,84),(x,108,84),'#c9d0d0',1) for x in range(-144,150,7))
a,b,c,d=g; t=7
forms=box(a-t,b-t,c+t,b,30,88,'#54c4d2','#2b8ba6','#2b8ba6')+box(a-t,b,a,d,30,88,'#54c4d2','#2b8ba6','#23758d')
formf=box(c,b-t,c+t,d+t,30,88,'#54c4d2','#2b8ba6','#23758d')+box(a-t,d,c,d+t,30,88,'#54c4d2','#2b8ba6','#23758d')
iso=f'''<svg class="iso" viewBox="0 30 720 530" role="img" aria-label="Drawing of a slab being built up: marked ground, packed base, forms and concrete, then the finished surface with joints">
{box(*G,-40,30,'#a9b3b4','#6d797d','#59656a')}
<g class="ly">{stakes}{ring(70,'#10aebf',2.5,'dash')}</g>
<g class="ly">{box(*g,30,46,'#9aa5a8','#78858a','#667277')}{specks}</g>
<g class="ly">{forms}{box(*g,46,84,'#d5dbdb','#aab4b5','#98a3a5')}{formf}</g>
<g class="ly">{broom}<g>{line((0,-110,84),(0,110,84),'#6f7b7f',3,'jt')}{line((-150,0,84),(150,0,84),'#6f7b7f',3,'jt')}</g><polyline points="{pt((-150,110,84),(150,110,84),(150,-110,84))}" fill="none" stroke="#fff" stroke-width="2.5"/></g></svg>'''
STEPS=[("Gage comes out and measures","He looks at the ground, talks through what you want and gives you a clear written price. It's free."),("We dig, grade and pack","The part you never see. A solid base with the right slope means no puddles and fewer cracks."),("We set the forms and pour","Straight edges, the right thickness for what you'll park on it, and a crew that shows up on time."),("We finish it and clean up","Clean edges, control joints and the finish you picked. Then we haul off the mess.")]
mins=[('Bryceville','Home base',0),('Baldwin','7 min',7),('Callahan','15 min',15),('Macclenny','17 min',17),('Jacksonville','28 min',28),('Middleburg','30 min',30),('Orange Park','32 min',32),('Yulee','36 min',36),('Fernandina Beach','53 min',53),('Hilliard','Past Callahan',None)]
slug={x['name']:x['slug'] for x in T}
def tw(i,n,l,m):
    bar=f'<i style="--d:{max(2,m/53*100):.0f}%"></i>' if m is not None else '<span></span>'
    inner=f'{n}{bar}<em>{l}</em>'
    return f'<li style="--n:{i}">'+(f'<a href="/service-areas/{slug[n]}">{inner}</a>' if n in slug else f'<p>{inner}</p>')+'</li>'
faq=[(re.sub('<.*','',q),a) for q,a in re.findall(r'<div class="qa"><button[^>]*>(.*?)</button><div class="ans"><p>(.*?)</p>',src,re.S)]
form=src[src.index('<form id="mainForm"'):src.index('</form>',src.index('<form id="mainForm"'))+7]
form=form.replace('class="field','class="fd').replace('row2','r2').replace('class="opt"','class="op"').replace('class="upload"','class="up"').replace('<button class="btn btn-teal" type="submit" style="width:100%">Send My Request</button>','<button class="b" type="submit">Send my request</button>').replace('<p class="ferr" id="fErr" hidden></p>','<p class="ferr" id="fErr" role="alert" hidden></p>')
form=re.sub(r'<div class="qfoot">.*?</div>','<p class="sf">Your details go straight to Gage. He usually replies the same day.</p>',form,flags=re.S)
im=lambda k:(k[1:],k[1:]) if k[0]=='@' else (f'assets/work/{k}-sm.webp',f'assets/work/{k}.webp')
nice={'pole-barn-shop-slabs':'Pole barn and shop slabs','rv-parking-pads':'RV, carport and shed pads','tractor-work':'Bush hogging and tractor work','concrete-repair':'Concrete repair and leveling','sidewalks-walkways':'Sidewalks and walkways'}
nm=lambda s:nice.get(s['slug'],s['name'][0]+s['name'][1:].lower())
PH={'concrete-driveways':'curb-apron-driveway','driveway-extensions':'side-drive-widening'}; hk=lambda s:PH.get(s['slug'],s['hero'][0])
os.makedirs('assets/home',exist_ok=True)
def mk(k,w,h,tag,q):
    o=f'assets/home/{os.path.basename(im(k)[1])[:-5]}-{tag}.webp'; i=Image.open(im(k)[1]).convert('RGB'); r=max(w/i.width,h/i.height); r=min(r,1) if tag=='f' else r
    i=i.resize((round(i.width*r),round(i.height*r)),Image.LANCZOS); W,H=min(w,i.width),min(h,i.height); x,y=(i.width-W)//2,(i.height-H)//2; i.crop((x,y,x+W,y+H)).save(o,quality=q,method=6); return o
for l in ('logo-clear','logo-dark'): i=Image.open(f'assets/{l}.png'); i.resize((420,round(420*i.height/i.width)),Image.LANCZOS).save(f'assets/home/{l}.webp',quality=90,method=6)
fr=''.join(f'<img src="{mk(hk(s),900,1046,"f",70)}" alt="" loading="lazy" decoding="async"{" class=on" if i==0 else ""}>' for i,s in enumerate(S))
sl=''.join(f'<li><a href="/{s["slug"]}"{" class=on" if i==0 else ""}><img src="{mk(hk(s),168,124,"t",68)}" alt="" loading="lazy" width="76" height="56">{nm(s)}{arw}</a></li>' for i,s in enumerate(S))
nav=[('Services','#services'),('Our work','#work'),('Reviews','#reviews'),('Service areas','#area'),('FAQ','#faq')]; nv=''.join(f'<a href="{h}">{t}</a>' for t,h in nav)
frame=re.search(r'<iframe title="Ladson Concrete service area map.*?</iframe>',src,re.S).group(0)
say="Gage Ladson is on every job. He measures it, he pours it, and he leaves your yard the way he'd want his own left."
kinds=[('all','Best of'),('drive','Driveways'),('patio','Patios and pools'),('walk','Walkways'),('barn','Barns and shops'),('slab','Slabs'),('comm','Commercial')]
page=f'''<!doctype html>
<!--
  Ladson Concrete, Bryceville FL. Website designed and built by Mago Labs (magolabs.in).
-->
<html lang="en">
{head}<style>{css}</style>
<script>document.documentElement.classList.add('js')</script>
</head>
<body data-design="mago-labs" data-owner="magolabs.in">
<a class="skip" href="#main">Skip to content</a>
<header class="hd"><div class="w"><a class="lg" href="#main" aria-label="Ladson Concrete home"><img src="assets/home/logo-clear.webp" alt="Ladson Concrete" width="420" height="241"></a><nav class="nav" aria-label="Main">{nv}</nav><a class="ph" href="tel:+19046315038">(904) 631-5038</a><a class="b k" href="#quote">Get a free estimate</a><button class="bg" type="button" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button></div></header>
<nav class="mm" aria-label="Mobile">{nv}<a href="tel:+19046315038">Call (904) 631-5038</a></nav>
<main id="main">
<section class="hero"><div class="w"><h1 class="in">{ln('Concrete','contractor in','Jacksonville,&nbsp;FL')}</h1>
<p class="lead rv" style="--i:4">Driveways, patios, slabs and shop floors for homes, farms and businesses across Northeast Florida.</p>
<div class="act rv" style="--i:5"><a class="b" href="#quote">Get a free estimate</a><a class="tl" href="{sms}">Text Gage a photo</a></div>
<a class="rate rv" style="--i:6" href="#reviews"><b>5.0</b>{stars}<span>43 Google reviews</span></a></div>
<div class="shot"><div class="im"><img src="assets/work/curved-driveway-carport.webp" srcset="assets/work/curved-driveway-carport-sm.webp 720w, assets/work/curved-driveway-carport.webp 1050w" sizes="(max-width:900px) 100vw, 52vw" width="1050" height="1400" alt="Curved concrete driveway leading up to a brick home, poured by Ladson Concrete" fetchpriority="high"></div></div></section>

<section class="say w"><p>{' '.join(f'<span>{x}</span>' for x in say.split())}</p>
<dl class="facts"><div class="rv"><dt>17,000 sq ft</dt><dd>Our biggest projects. Front walks are welcome too.</dd></div><div class="rv" style="--i:1"><dt>43 of 43</dt><dd>Google reviews that gave us five stars.</dd></div><div class="rv" style="--i:2"><dt>$0</dt><dd>For an on-site estimate and a written price.</dd></div></dl></section>

<section class="sv w" id="services"><h2>{ln('What we pour')}</h2><div class="svg"><div class="fr" aria-hidden="true">{fr}</div><ul class="sl">{sl}</ul></div></section>

<section class="wl dk" id="work"><div class="w"><div class="top"><h2>{ln('Real jobs.','No stock photos.')}</h2><button class="tl" id="open" type="button">See all {len(figs)} photos</button></div><div class="fl" role="group" aria-label="Choose a type of job">{''.join(f'<button type="button" data-k="{k}" aria-pressed="{"true" if k=="all" else "false"}">{t}</button>' for k,t in kinds)}</div></div>
<div class="wall" role="group" aria-label="Job photos"></div>
<div class="w wf"><p aria-live="polite"></p><div class="ar"><button type="button" id="wp" aria-label="Previous photo">{arl}</button><button type="button" id="wn" aria-label="Next photo">{arw}</button></div></div></section>
<dialog id="all" class="dk" aria-label="All job photos"><div class="h"><h3>All {len(figs)} jobs</h3><button class="x" type="button">Close</button></div><ul>{''.join(li(f) for f in figs)}</ul></dialog>
<dialog id="v" class="dk" aria-label="Photo viewer"><div class="h"><span id="vc"></span><button class="x" type="button">Close</button></div><div class="m"><img alt=""></div><div class="f"><b id="vt"></b><div class="ar"><button type="button" id="vp" aria-label="Previous photo">{arl}</button><button type="button" id="vn" aria-label="Next photo">{arw}</button></div></div></dialog>

<section class="pr w" id="process"><h2>{ln('Good concrete','starts underneath')}</h2><div class="pg">{iso}<ol class="stp">{''.join(f'<li><button type="button"><b>{a}</b><span>{b}</span></button></li>' for a,b in STEPS)}</ol></div></section>

<section class="rw" id="reviews"><div class="w"><h2>{ln('43 customers.','43 five-star reviews.')}</h2><div class="rg"><div class="sg"><blockquote class="q" aria-live="polite">{e(revs[first][1])}</blockquote><div class="by"><div>{stars}<b id="rn">{e(revs[first][0])}</b><span id="rc">Google review</span></div><div class="ar"><button type="button" id="rp" aria-label="Previous review">{arl}</button><button type="button" id="rx" aria-label="Next review">{arw}</button></div></div></div>
<div><ul class="tg" data-first="{first}">{''.join(f'<li style="--n:{i}"><button type="button" aria-pressed="{"true" if i==first else "false"}" aria-label="Read the review from {e(n)}">{z}</button></li>' for i,(n,_,z) in enumerate(revs))}<li class="add" style="--n:43"><a href="https://search.google.com/local/writereview?placeid=ChIJa4y8JOEFIA8RQgNsvFh_Ga8" target="_blank" rel="noopener">Add your review</a></li></ul>
<div class="rl"><a class="tl" href="/reviews">See reviews by job</a><a class="tl" href="https://maps.app.goo.gl/L3WrAph8vT5AR4v3A" target="_blank" rel="noopener">See them on Google</a></div></div></div>
<ul id="rs" hidden>{''.join(f'<li><b>{n}</b><p>{t}</p></li>' for n,t,_ in revs)}</ul></div></section>

<section class="ae w" id="area"><h2>{ln('How far we are','from you')}</h2><div class="ag"><div><ul class="tw">{''.join(tw(i,*m) for i,m in enumerate(mins))}</ul><p class="lead" style="margin-top:22px;font-size:17px">Drive times from our base in Bryceville. Don't see your town? Call or text. If we can get a truck there, we'll pour it.</p></div><div class="mp">{frame}</div></div></section>

<section class="fq w" id="faq"><h2>{ln('Before','you pour')}</h2><div>{''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q,a in faq)}<details><summary>Do I need a permit?</summary><p>Often, where a driveway meets a public road. We put the rules for every town we serve in our <a href="/guides/driveway-permits-jacksonville-nassau">driveway and slab permit guide</a>.</p></details></div></section>

<section class="qt" id="quote"><div class="w qg"><div><h2>{ln("Let's look","at your job")}</h2><p class="lead">Tell Gage what you need. He'll call or text to set up a free estimate at your place.</p><a class="big" href="tel:+19046315038">(904) 631-5038</a><div class="sm"><a class="tl" href="{sms}">Text Gage</a><a class="tl" href="mailto:ladsonconcrete@gmail.com">ladsonconcrete@gmail.com</a></div><p style="margin-top:18px">Monday to Friday, 9 AM to 5 PM</p></div>
<div class="fm">{form}<div class="done" id="mainDone" tabindex="-1" hidden><h3>Request received</h3><p>Thanks for reaching out. Gage will look over your details and call or text you to set up your free estimate.</p></div></div></div></section>
</main>
<footer class="ft dk"><div class="w"><div class="g"><div><img src="assets/home/logo-dark.webp" alt="Ladson Concrete" loading="lazy" width="420" height="241"><p style="color:var(--mutd);margin-top:20px;max-width:21em">Owner-run by Gage Ladson. Pouring across Jacksonville and Northeast Florida.</p></div>
<div><h3>Services</h3><ul class="two">{''.join(f'<li><a href="/{s["slug"]}">{e(s["short"])}</a></li>' for s in S)}</ul></div>
<div><h3>Company</h3><ul><li><a href="#work">Our work</a></li><li><a href="/reviews">Reviews</a></li><li><a href="/service-areas">Service areas</a></li><li><a href="/guides/driveway-permits-jacksonville-nassau">Permit guide</a></li><li><a href="https://www.facebook.com/profile.php?id=100068889672768" target="_blank" rel="noopener">Facebook</a></li></ul></div>
<div><h3>Contact</h3><address><a href="tel:+19046315038">(904) 631-5038</a><br><a href="mailto:ladsonconcrete@gmail.com">ladsonconcrete@gmail.com</a><br><a href="https://www.google.com/maps/search/?api=1&amp;query=7790+Ford+Rd+Bryceville+FL+32009" target="_blank" rel="noopener">7790 Ford Rd, Bryceville, FL 32009</a></address></div></div>
<div class="e"><span>© 2026 Ladson Concrete</span><span>Website by <a href="https://magolabs.in" target="_blank" rel="noopener">Mago Labs</a></span></div></div></footer>
<nav class="mb" aria-label="Quick contact"><a href="tel:+19046315038">Call</a><a href="{sms}">Text</a><a href="#quote">Free estimate</a></nav>
{tail_ld}<script src="assets/home.js?v=1" defer></script>
</body>
</html>
'''
assert '\u2014' not in page and '\u2013' not in page
open('index.html','w').write(page); print(len(page)//1024,'KB')
