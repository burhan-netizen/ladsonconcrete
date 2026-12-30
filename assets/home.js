(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const track=(n,d)=>{try{window.va&&window.va('event',{name:n,data:d})}catch(e){}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"],a[href^="sms:"],a[href^="mailto:"]');if(a)track(a.href.startsWith('tel:')?'Call tap':a.href.startsWith('sms:')?'Text tap':'Email tap',{where:location.pathname})});
const look=(els,fn,t=.2)=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);fn(e.target)}}),{threshold:t});els.forEach(x=>x&&o.observe(x))};
look($$('.rv,.ln,.tg,.tw'),x=>x.classList.add('in'),.12);
// header, hero drift, statement fill
const hd=$('.hd'),mb=$('.mb'),hi=$('.shot img'),sw=$$('.say p span'),sp=$('.say p');let tick=0;
const onS=()=>{tick=0;const y=scrollY,h=innerHeight;hd.classList.toggle('s',y>30);mb.classList.toggle('on',y>h*.55);
 if(!calm){if(y<h*1.2)hi.style.translate='0 '+(-y*.07)+'px';const r=sp.getBoundingClientRect(),k=(h*.86-r.top)/(h*.5+r.height*.6);sw.forEach((s,i)=>s.classList.toggle('on',i/sw.length<k))}};
addEventListener('scroll',()=>{tick||(tick=requestAnimationFrame(onS))},{passive:true});onS();
const bg=$('.bg'),menu=o=>{D.classList.toggle('mo',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu')};
bg.onclick=()=>menu(!D.classList.contains('mo'));$$('.mm a').forEach(a=>a.addEventListener('click',()=>menu(false)));addEventListener('keydown',e=>{if(e.key==='Escape'&&D.classList.contains('mo')){menu(false);bg.focus()}});
// services
const fi=$$('.fr img'),sl=$$('.sl a');let cur=0;
const pick=i=>{if(i===cur)return;fi.forEach(x=>x.classList.remove('was','go'));fi[cur].classList.remove('on');fi[cur].classList.add('was');const n=fi[i];n.classList.add('on');void n.offsetWidth;n.classList.add('go');sl[cur].classList.remove('on');sl[i].classList.add('on');cur=i};
sl.forEach((a,i)=>{a.addEventListener('pointerenter',e=>e.pointerType!=='touch'&&pick(i));a.addEventListener('focus',()=>pick(i))});
look([$('.sv')],()=>fi.forEach(i=>i.loading='eager'),.01);
// slab wall
const pics=$$('#all li button').map(b=>{const m=$('img',b);return{b,sm:m.getAttribute('src'),big:m.dataset.full,t:m.dataset.t,k:m.dataset.k,c:m.dataset.c,alt:m.alt}});
const wall=$('.wall'),cnt=$('.wf p');let set=[],slabs=[],act=0,cat='all',start=0;
const poly=(p,v)=>'polygon('+p.map(([a,b])=>v?`${b}px ${a}px`:`${a}px ${b}px`).join(',')+')';
const lay=()=>{const W=wall.clientWidth,H=wall.clientHeight,v=W<700,L=v?H:W,X=v?W:H,n=slabs.length,sl=v?X*.1:X*.2,gap=v?4:6,A=L*(v?.5:n>6?.42:.46),o=(L-A)/(n-1);let p=0;
 slabs.forEach((s,i)=>{const w=i===act?A:o,a=(i?p+gap/2:-X),b=(i===n-1?L+X:p+w-gap/2),h=sl/2;p+=w;
  s.style.clipPath=poly([[a+h,0],[b+h,0],[b-h,X],[a-h,X]],v);
  const P=s.firstElementChild,S=v?A+sl*1.2:Math.max(A+sl*1.2,H*.72),mid=p-w/2;
  if(v){P.style.width='100%';P.style.height=S+'px';P.style.transform=`translateY(${Math.min(Math.max(mid-S/2,i===act?-99:-S/2),i===act&&i===n-1?L-S+40:1e4)}px)`}else{P.style.height='100%';P.style.width=S+'px';P.style.transform=`translateX(${mid-S/2}px)`}
  s.lastElementChild.style.transform=v?`translateY(${Math.min(0,p-L+(i===n-1?0:-sl*.55))}px)`:`translateX(${Math.max(0,p-w-(i?sl*.42:0))}px)`;
  s.classList.toggle('on',i===act);s.setAttribute('aria-label',(i===act?'Enlarge photo: ':'Show photo: ')+set[i].t)});
 cnt.textContent=`${act+1} of ${slabs.length}`};
const go=i=>{act=(i+slabs.length)%slabs.length;lay()};
const fill=k=>{cat=k;const v=wall.clientWidth<700,pool=k==='all'?pics.filter(p=>p.b.dataset.top).sort((a,b)=>a.b.dataset.top-b.b.dataset.top):pics.filter(p=>p.k.split(' ').includes(k));set=pool.slice(0,v?6:9);act=Math.min(v?1:k==='all'?3:2,set.length-1);
 wall.innerHTML='';slabs=set.map((p,i)=>{const b=document.createElement('button');b.className='sb';b.type='button';b.innerHTML=`<span class="p"><img alt="" src="${p.big}" decoding="async"></span><span class="c">${p.t}<small>${p.c}</small></span>`;
  let tm;b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')tm=setTimeout(()=>i!==act&&go(i),90)});b.addEventListener('pointerleave',()=>clearTimeout(tm));b.onclick=()=>i===act?view(pics.indexOf(p)):go(i);
  b.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();go(act+d);slabs[act].focus()}};wall.append(b);return b});
 lay();if(!calm)slabs.forEach((s,i)=>s.animate([{opacity:0,translate:v?'0 0':`0 ${i%2?-9:9}%`},{opacity:1,translate:'0 0'}],{duration:900,delay:i*55,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));
 $$('.fl button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))};
$$('.fl button').forEach(b=>b.onclick=()=>fill(b.dataset.k));$('#wp').onclick=()=>go(act-1);$('#wn').onclick=()=>go(act+1);
let made=0;look([wall],()=>{made=1;fill('all')},.05);let rw=innerWidth;addEventListener('resize',()=>{if(!made||innerWidth===rw)return;(rw<700)!==(innerWidth<700)?fill(cat):lay();rw=innerWidth});
// photo viewer
const all=$('#all'),v=$('#v'),vi=$('.m img',v);let at=0;
const show=i=>{at=(i+pics.length)%pics.length;const p=pics[at];vi.src=p.big;vi.alt=p.alt;$('#vt').textContent=p.t;$('#vc').textContent=`${at+1} of ${pics.length}`;if(!calm)vi.animate([{opacity:0,transform:'scale(1.03)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.22,1,.36,1)'})};
function view(i){show(i);v.showModal();track('Photo open',{photo:pics[i].t})}
pics.forEach((p,i)=>p.b.onclick=()=>view(i));$('#open').onclick=()=>all.showModal();$$('.x').forEach(b=>b.onclick=()=>b.closest('dialog').close());$('#vp').onclick=()=>show(at-1);$('#vn').onclick=()=>show(at+1);
v.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)});let tx=0;v.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});v.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(at+(d<0?1:-1))});
// process
const ly=$$('.iso .ly'),st=$$('.stp li');let run=[];const step=n=>{ly.forEach((g,i)=>g.classList.toggle('on',i<=n));st.forEach((l,i)=>l.classList.toggle('on',i<=n))};
st.forEach((l,i)=>$('button',l).onclick=()=>{run.forEach(clearTimeout);step(i)});calm?step(3):look([$('.iso')],()=>{run=[0,1,2,3].map(i=>setTimeout(()=>step(i),250+i*950))},.35);
// reviews
const src=$$('#rs li').map(l=>({n:$('b',l).textContent,t:$('p',l).textContent,z:l.dataset.z})),q=$('.q'),tl=$$('.tg button');let ri=+$('.tg').dataset.first;
const rev=(i,f)=>{ri=(i+src.length)%src.length;const r=src[ri],L=r.t.length;q.className='q'+(L>330?' l':L>170?' m':'');q.innerHTML='';r.t.split(/\s+/).forEach((w,n)=>{const e=document.createElement('i');e.textContent=w;e.style.setProperty('--n',Math.min(n,46));q.append(e,' ')});
 $('#rn').textContent=r.n;$('#rc').textContent=`Google review ${ri+1} of ${src.length}`;tl.forEach((b,k)=>b.setAttribute('aria-pressed',k===ri));if(f&&innerWidth<900){const y=$('.sg').getBoundingClientRect();if(y.top<76)scrollBy({top:y.top-96,behavior:calm?'auto':'smooth'})}};
tl.forEach((b,i)=>b.onclick=()=>rev(i,1));$('#rp').onclick=()=>rev(ri-1);$('#rx').onclick=()=>rev(ri+1);rev(ri);look([$('.sg')],()=>rev(ri),.3);
// estimate form
const mf=$('#mainForm'),photos=[],pin=$('#f-photos'),th=$('#fThumbs'),err=$('#fErr');
const shrink=file=>new Promise((res,rej)=>{const url=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.78))};im.onerror=rej;im.src=url});
const draw=()=>{th.innerHTML='';photos.forEach((p,i)=>{const s=document.createElement('span');s.innerHTML='<img alt=""><button type="button" aria-label="Remove photo">✕</button>';$('img',s).src=p.data;$('button',s).onclick=()=>{photos.splice(i,1);draw()};th.append(s)})};
pin.onchange=async()=>{for(const f of [...pin.files]){if(photos.length>=5)break;if(!f.type.startsWith('image/'))continue;try{photos.push({name:f.name.replace(/\.[^.]+$/,'')+'.jpg',data:await shrink(f)})}catch(e){}}pin.value='';draw()};
mf.type.onchange=()=>{const o=mf.type.value==='Other';$('#f-other-box').hidden=!o;o&&mf.other.focus()};
const bad=(f,m)=>{err.textContent=m;err.hidden=false;f.setAttribute('aria-invalid','true');f.style.borderColor='#a3241d';f.focus()};
$$('input',mf).forEach(i=>i.addEventListener('input',()=>{i.style.borderColor='';i.removeAttribute('aria-invalid');err.hidden=true}));
mf.onsubmit=e=>{e.preventDefault();const n=$('#f-name'),p=$('#f-phone');if(!n.value.trim())return bad(n,'Please add your name so Gage knows who to ask for.');if(p.value.replace(/\D/g,'').length<10)return bad(p,'Please add a 10-digit phone number so Gage can reach you.');
 const b=$('button[type=submit]',mf);err.hidden=true;b.disabled=true;b.textContent=photos.length?'Uploading photos...':'Sending...';const o=mf.other.value.trim();
 fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source:'Page: '+location.pathname,type:mf.type.value==='Other'?'Other'+(o?': '+o:''):mf.type.value,name:n.value,phone:p.value,town:mf.town.value,when:mf.when.value,email:mf.email.value,msg:mf.msg.value,company:mf.company.value,photos:photos.map(x=>({name:x.name,data:x.data}))})})
 .then(r=>{if(!r.ok)throw 0;track('Lead',{form:location.pathname,type:mf.type.value,photos:photos.length});mf.hidden=true;const d=$('#mainDone');d.hidden=false;d.focus()})
 .catch(()=>{b.disabled=false;b.textContent='Send my request';err.innerHTML='Your request didn\'t send. Please call or text Gage at <a href="tel:+19046315038"><b>(904) 631-5038</b></a>.';err.hidden=false})};
})();
