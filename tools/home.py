# One-time homepage edits: heading, title, links to service pages.
import re
from services import S
p=open('../index.html').read()
def rep(a,b,n=1):
    global p
    assert p.count(a)==n,(p.count(a),a[:80]); p=p.replace(a,b)
rep('<title>Ladson Concrete | Concrete Contractor in Jacksonville, FL | Driveways, Patios &amp; Slabs</title>','<title>Concrete Contractor in Jacksonville, FL | Ladson Concrete</title>')
rep('<h1 class="rv d1"><span class="line">Concrete poured</span><span class="line">right.</span><span class="line teal">The first time.</span></h1>','<h1 class="rv d1"><span class="line">Concrete</span> <span class="line">contractor in</span> <span class="line teal">Jacksonville, FL</span></h1>')
rep('<p class="sub rv d2">Driveways, patios,','<p class="sub rv d2"><b style="color:#fff">Concrete poured right. The first time.</b> Driveways, patios,')
for pick,slug,t in [('Driveway','concrete-driveways','See driveways'),('Patio','concrete-patios','See patios'),('Sidewalk','sidewalks-walkways','See walkways'),('Slab','pole-barn-shop-slabs','See slabs'),('Steps','concrete-steps','See steps'),('Commercial','commercial-concrete','See commercial work'),('Tractor work','tractor-work','See tractor work')]:
    pat=re.compile(r'(<a class="svc[^"]*" )href="#quote" data-pick="'+pick+r'"(.*?<span class="more">)[^<]*',re.S)
    p,n=pat.subn(lambda m:m.group(1)+f'href="/{slug}"'+m.group(2)+t+' ',p,count=1); assert n==1,pick
i=p.index('<!-- SPOTLIGHT -->'); j=p.rindex('    </div>\n  </div>\n</section>',0,i)
chips=''.join(f'<a href="/{s["slug"]}">{s["name"].replace("&","&amp;")}</a>' for s in S)
p=p[:j]+'    </div>\n    <nav class="svc-links rv" aria-label="All services"><b>All services</b>'+chips+'</nav>\n  </div>\n</section>'+p[j+len('    </div>\n  </div>\n</section>'):]
rep('/* spotlight */','''.svc-links{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:28px}
.svc-links b{margin-right:6px}
.svc-links a{background:#fff;border:1px solid var(--line);border-radius:999px;padding:10px 16px;font-size:15px;font-weight:650;text-decoration:none}
.svc-links a:hover{border-color:var(--teal);color:var(--teal-ink)}

/* spotlight */''')
p,n=re.subn(r'(<h4>Services</h4><ul>).*?(</ul>)',lambda m:m.group(1)+''.join(f'<li><a href="/{s["slug"]}">{s["short"].replace("&","&amp;")}</a></li>' for s in S)+m.group(2),p,count=1); assert n==1
open('../index.html','w').write(p)
