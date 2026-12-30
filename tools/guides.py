# Guides (/guides/<slug>). body is HTML. Every rule links to the office page it came from. Read 30 Dec 2026.
JROW="https://www.jacksonville.gov/departments/public-works/development-services-division/review-group-(fka-dmg)/do-i-need-a-right-of-way-permit"
JRES="https://www.jacksonville.gov/departments/public-works/building-inspection-division/commercial-permits/residential-permits"
NROW="https://www.nassaucountyfl.com/FAQ.asp?TID=15"
NBUL="https://www.nassaucountyfl.com/DocumentCenter/View/30078/Bulletin-01-2025-Work-not-Requiring-a-Permit-09-02-2025?bidId="
FB="https://www.fbfl.us/DocumentCenter/View/16367/CHAPTER-4_August-2025?bidId="
CAL="https://www.townofcallahan-fl.gov/zoning-permits/"
HIL="https://www.townofhilliard.com/town-hall/page/building-official-permitting"
BAL="https://baldwinfl.govoffice2.com/index.asp?SEC=989BD37A-6DA4-49F8-A566-4D52BFF1E945"
CDR="https://www.claycountygov.com/government/planning-and-zoning/applications/driveway-permit"
CBL="https://www.claycountygov.com/government/building"
OP="https://www.townoforangepark.com/p/business/building-inspections--permitting"
MAC="https://macclenny.webpropsites.com/building-zoning/"
BAK="https://www.bakercountyfl.org/communitydevelopment.php"
HB="https://www.floridabuilding.org/fbc/commission/FBC_0426/Commission/Summary_HB-803.pdf"
S811="https://sunshine811.com/when-can-i-dig"
a=lambda u,t:f'<a href="{u}" target="_blank" rel="noopener">{t}</a>'
ROWS=[
("Jacksonville","Yes, for any work in a city road, right-of-way or easement.","The city lists patio slabs as work that needs no building permit.",a(JROW,"Right-of-way rules")+a(JRES,"No-permit list")),
("Nassau County, including Bryceville and Yulee","Yes. The part in the right-of-way must be at least 6 inches of reinforced concrete.","No, if it's uncovered, on your own lot and no more than 30 inches above the ground.",a(NROW,"Driveway rules")+a(NBUL,"No-permit list")),
("Fernandina Beach","Ask the city. The county may ask for the city's approval too.","Yes, if it covers more than 150 square feet on a residential lot. Lot coverage limits apply as well.",a(FB,"City code, chapter 4")),
("Callahan","Ask the town. Outside town limits, it's Nassau County.","Ask the town.",a(CAL,"Town permits page")),
("Hilliard","Ask the town. Outside town limits, it's Nassau County.","Ask the town's Building Official.",a(HIL,"Town Building Official")),
("Baldwin","Ask the town. It has its own permit application.","Ask the town.",a(BAL,"Town forms")),
("Clay County, including Middleburg","Yes, to connect, replace or repair a driveway in the county right-of-way. Listed at $175 for a new driveway.","Ask the Building Division.",a(CDR,"Driveway permits")+a(CBL,"Building Division")),
("Orange Park","Ask the town. Many Orange Park addresses are outside it and follow Clay County.","Ask the town.",a(OP,"Town Building Division")),
("Macclenny","Yes. Driveways and culverts are both on the city's permit list.","Ask the Building Department.",a(MAC,"City Building Department")),
("Baker County","The county's fee list includes a $59 permit for culverts and driveways, plus a small state fee.","Ask Community Development.",a(BAK,"County fees")),
]
TABLE='<div class="ptable" role="table" aria-label="Permit rules by place"><div class="pr ph" role="row"><span role="columnheader">Where you live</span><span role="columnheader">Driveway where it meets the road</span><span role="columnheader">Patio or slab on your own lot</span><span role="columnheader">Official page</span></div>'+''.join(f'<div class="pr" role="row"><b role="rowheader">{w}</b><span role="cell" data-l="Driveway at the road">{d}</span><span role="cell" data-l="Patio or slab">{p}</span><span role="cell" class="pl" data-l="Official page">{l}</span></div>' for w,d,p,l in ROWS)+'</div>'
G=[
dict(slug="driveway-permits-jacksonville-nassau",crumb="Driveway permits",
 title="Do You Need a Driveway Permit in Jacksonville, FL?",
 desc="When a driveway, patio or slab needs a permit in Jacksonville, Nassau, Clay and Baker counties, with a link to each office's own rules.",
 h1="Do you need a permit <em>for a driveway or slab?</em>",
 sub="In most of Northeast Florida, yes for the part of a driveway that meets a public road, and often no for a plain patio on your own lot. Here's how it works in each place we pour.",
 hero=("curb-apron-driveway","Concrete driveway poured from curb to garage"),
 toc=[("where","Rules by town and county"),("line","The line that decides it"),("yes","When a slab does need one"),("law","The $7,500 rule"),("who","Who gets the permit"),("before","Before you pour")],
 body=f'''
<h2 id="where">Rules by town and county</h2>
<p>We read each office's own page in December 2026. Where a page didn't give a clear answer, we've said to ask, because a guess can cost you a torn-out driveway.</p>
{TABLE}
<p class="note">Your mailing address can be misleading. Plenty of Callahan, Hilliard, Orange Park and Fernandina Beach addresses are outside the town or city, so the county's rules apply. The county property appraiser's website will show which one you're in.</p>

<h2 id="line">The line that decides it</h2>
<p>Most of the confusion comes from one strip of ground. The land next to a public road, often including the ditch and the first several feet of what looks like your front yard, is usually public right-of-way. The grass is yours to mow, but the city or county controls what gets built there.</p>
<p>So one driveway can fall under two sets of rules. The last stretch by the road needs a right-of-way permit. The rest, up by the house, may not need anything.</p>
<ul>
<li><b>City or county road:</b> get the permit from that city or county.</li>
<li><b>State road:</b> on a highway such as US-1, US-301 or US-90, the Florida Department of Transportation is usually in charge. Jacksonville's own page sends you to FDOT for those.</li>
<li><b>Private road:</b> Jacksonville says no city right-of-way permit is needed. Your HOA or road agreement may still have a say.</li>
</ul>

<h2 id="yes">When a slab does need a permit</h2>
<p>A flat, uncovered slab on your own lot is the easy case. These change the answer:</p>
<ul>
<li><b>It will hold a building.</b> A slab for a garage, carport or metal building is normally part of that building's permit. Farm buildings can be treated differently under state law, so ask first.</li>
<li><b>It gets a roof or a screen.</b> Once a patio is covered or enclosed, it stops being a plain slab.</li>
<li><b>It sits high.</b> Nassau County's exemption stops at 30 inches above the ground beside it.</li>
<li><b>You're in a flood zone.</b> Exemptions often don't apply there.</li>
<li><b>Your lot is nearly full.</b> Some cities limit how much of a lot can be paved. Many Fernandina Beach residential zones stop at 60%.</li>
</ul>
<p>No permit doesn't mean no rules. Setbacks, easements and drainage still count.</p>

<h2 id="law">The $7,500 rule that started in July 2026</h2>
<p>A new Florida law, {a(HB,"House Bill 803")}, says local governments may not require a building permit for work under $7,500 on a single-family home's lot. It has limits:</p>
<ul>
<li>It doesn't cover structural, electrical or plumbing work, among others.</li>
<li>It doesn't cover property that is partly or fully in a flood hazard area.</li>
<li>It isn't automatic. You or your contractor must send the local building office a written request, with the contract or other proof of the price.</li>
<li>You can't split one job into smaller ones to stay under the limit.</li>
<li>It's about building permits. {a(CBL,"Clay County")} says right-of-way and zoning permits are still required.</li>
</ul>
<p>In short, it may help with a small patio. It won't get you out of the permit for a driveway at the road.</p>

<h2 id="who">Who gets the permit</h2>
<p>Ask every contractor, us included, one question before you sign: who is getting the permit, and in whose name?</p>
<p>{a(JROW,"Jacksonville")} is blunt about this. Whoever pulls a right-of-way permit is responsible for the work, and the city warns homeowners that a contractor who asks them to pull it may not be bonded.</p>
<p>Skipping it can be expensive. Jacksonville's right-of-way rules allow a fine of up to $250, and each day can count as a new offense. {a(BAK,"Baker County")} charges double the permit fee for a first offense. In Nassau County, a driveway that doesn't meet the rules has to be fixed or taken out of the right-of-way.</p>

<h2 id="before">Before you pour</h2>
<ol>
<li><b>Find out who controls your road.</b> City, county, state or private.</li>
<li><b>Call the office and describe the job.</b> Give them the address, the size, and if it touches the road or a ditch.</li>
<li><b>Ask about the culvert.</b> If your drive crosses a ditch, the office decides the pipe size. That sets the height of the concrete.</li>
<li><b>Check with your HOA.</b> Its approval is separate from any permit.</li>
<li><b>Have the lines marked.</b> Florida law says to contact {a(S811,"Sunshine 811")} at least two full business days before digging. Call 811.</li>
<li><b>Keep the approved permit on site.</b> Nassau County asks for it to be there during the work.</li>
</ol>
''',
 faq=[("Do I need a permit to replace my driveway in Jacksonville?","If any of the work is in a city road, right-of-way or easement, yes, you need a right-of-way permit. That usually means the section by the street. If your road is a state road or a private road, the city's right-of-way permit doesn't apply."),
 ("Do I need a permit for a concrete patio in Jacksonville?","The City of Jacksonville lists patio slabs as work that doesn't need a building permit. Adding a roof, a screen room, electrical or plumbing changes that."),
 ("Do I need a permit for a driveway in Nassau County?","Yes, where it connects to or crosses the public right-of-way. The county lists uncovered patio slabs and driveways outside the right-of-way as exempt from a building permit, as long as they're no more than 30 inches above the ground beside them."),
 ("How thick does the driveway have to be at the road?","Nassau County requires at least 6 inches of reinforced 3,000 psi concrete on the connection. Other places set their own standard, so check before you get prices."),
 ("How much does a driveway permit cost?","It varies. In December 2026, Clay County listed $175 for a new driveway and $150 for a change or upgrade, and Baker County listed $59 plus a small state fee. Ask your office for today's price.")],
 rel=["concrete-driveways","concrete-patios","concrete-slabs"]),
]
