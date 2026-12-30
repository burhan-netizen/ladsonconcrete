(function(){
  const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
  const hdr=$('header.site');addEventListener('scroll',()=>hdr.classList.toggle('scrolled',scrollY>10),{passive:true});
  const burger=$('.burger');burger.addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');burger.setAttribute('aria-expanded',o)});
  $$('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu-open')));
  const tt=$('.totop');tt.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));addEventListener('scroll',()=>tt.classList.toggle('on',scrollY>700),{passive:true});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(el=>io.observe(el));
  const track=(name,data)=>{try{window.va&&window.va('event',{name,data})}catch(e){}};
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"],a[href^="sms:"]');if(a)track(a.href.startsWith('tel:')?'Call tap':'Text tap',{where:location.pathname})});
  $$('.qa button').forEach(b=>b.addEventListener('click',()=>{const q=b.parentElement,a=$('.ans',q),o=q.classList.toggle('open');b.setAttribute('aria-expanded',o);a.style.maxHeight=o?a.scrollHeight+'px':0}));
  // photos
  const items=$$('.pgal .gitem'),lb=$('.lb'),li=$('img',lb),cap=$('.lb-cap',lb);let idx=0;
  const show=i=>{idx=(i+items.length)%items.length;const im=$('img',items[idx]);li.src=im.dataset.full;li.alt=im.alt;cap.textContent=im.alt.split(', by Ladson')[0]+'  ('+(idx+1)+' of '+items.length+')'};
  const close=()=>{lb.classList.remove('on');document.body.style.overflow='';items[idx].focus()};
  items.forEach((it,i)=>it.addEventListener('click',()=>{show(i);lb.classList.add('on');document.body.style.overflow='hidden'}));
  $('.close',lb).onclick=close;$('.prev',lb).onclick=()=>show(idx-1);$('.next',lb).onclick=()=>show(idx+1);lb.addEventListener('click',e=>{if(e.target===lb)close()});
  addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
  document.addEventListener('contextmenu',e=>{if(e.target.closest('img,video'))e.preventDefault()});
  // estimate form
  const mf=$('#mainForm'),photos=[],pin=$('#f-photos'),thumbs=$('#fThumbs'),err=$('#fErr');
  const shrink=file=>new Promise((res,rej)=>{const url=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.78))};im.onerror=rej;im.src=url});
  const draw=()=>{thumbs.innerHTML='';photos.forEach((ph,i)=>{const sp=document.createElement('span');sp.innerHTML='<img alt=""><button type="button" aria-label="Remove photo">✕</button>';$('img',sp).src=ph.data;$('button',sp).onclick=()=>{photos.splice(i,1);draw()};thumbs.appendChild(sp)})};
  pin.addEventListener('change',async()=>{for(const f of [...pin.files]){if(photos.length>=5)break;if(!f.type.startsWith('image/'))continue;try{photos.push({name:f.name.replace(/\.[^.]+$/,'')+'.jpg',data:await shrink(f)})}catch(e){}}pin.value='';draw()});
  $$('input',mf).forEach(i=>i.addEventListener('input',()=>i.style.borderColor=''));
  mf.type.addEventListener('change',()=>{const o=mf.type.value==='Other';$('#f-other-box').hidden=!o;if(o)mf.other.focus()});
  mf.addEventListener('submit',e=>{e.preventDefault();const n=$('#f-name'),p=$('#f-phone');
    if(!n.value.trim()){n.focus();n.style.borderColor='#d9534f';return}if(p.value.replace(/\D/g,'').length<10){p.focus();p.style.borderColor='#d9534f';return}
    const btn=$('button[type=submit]',mf);err.hidden=true;btn.disabled=true;btn.textContent=photos.length?'Uploading photos...':'Sending...';
    const o=mf.other.value.trim();
    fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source:'Page: '+location.pathname,type:mf.type.value==='Other'?'Other'+(o?': '+o:''):mf.type.value,name:n.value,phone:p.value,town:mf.town.value,when:mf.when.value,email:mf.email.value,msg:mf.msg.value,company:mf.company.value,photos:photos.map(x=>({name:x.name,data:x.data}))})})
      .then(r=>{if(!r.ok)throw 0;track('Lead',{form:location.pathname,type:mf.type.value,photos:photos.length});mf.hidden=true;$('#mainDone').hidden=false})
      .catch(()=>{btn.disabled=false;btn.textContent='Send My Request';err.innerHTML='Something went wrong sending your request. Please call or text Gage at <a href="tel:+19046315038"><b>(904) 631-5038</b></a>.';err.hidden=false})});
})();
