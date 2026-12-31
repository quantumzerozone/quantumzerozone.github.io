const T={
en:{title:"Blockchain analysis and cybersecurity",about:"About",services:"Services",team:"Team",reviews:"Reviews",contact:"Contact",
h1:"Trace. Analyze. Protect.",lead:"We follow funds on the blockchain, respond to incidents and help keep wallets and transactions safe.",cta:"Contact us",
aboutT:"Law and engineering on one team",aboutP:"Quantum Zero Zone is a blockchain analysis and cybersecurity firm led by a lawyer and a cybersecurity and software engineer. We work with custom tools, language models and agents that we train and develop ourselves.",
s:[["Blockchain analysis","We study on-chain activity to show how addresses and funds are connected."],["Transaction tracing","We follow the path of funds from wallet to wallet and document it."],["Incident response","After a hack or scam, we help you contain the damage and collect evidence."],["Wallet and transaction safety","We check risks before and after you move funds, using our own tools."]],
how:"How we work",steps:[["Tell us","Describe what happened or what you need."],["We investigate","Our team analyzes the wallets and transactions."],["You get a report","Clear findings and suggested next steps."]],
rate:"out of 5 on Google reviews",see:"See them on Google",shot:"Review screenshot",soon:"To be added",loc:"Based in",exp:"Experience",cert:"Certifications",
talk:"Talk to us",mail:"Email us",tg:"Message us on Telegram",warn:"We will never ask for your seed phrase or private keys."},
ar:{title:"تحليل البلوكشين والأمن السيبراني",about:"من نحن",services:"خدماتنا",team:"الفريق",reviews:"آراء العملاء",contact:"تواصل",
h1:"نتتبّع. نحلّل. نحمي.",lead:"نتتبّع الأموال على البلوكشين، ونستجيب للحوادث، ونساعد في حماية المحافظ والمعاملات.",cta:"تواصل معنا",
aboutT:"القانون والهندسة في فريق واحد",aboutP:"Quantum Zero Zone شركة لتحليل البلوكشين والأمن السيبراني، يقودها محامٍ ومهندس في الأمن السيبراني والبرمجيات. نعمل بأدوات خاصة ونماذج لغوية ووكلاء ذكاء اصطناعي ندرّبهم ونطوّرهم بأنفسنا.",
s:[["تحليل البلوكشين","ندرس النشاط على السلسلة لنوضّح الروابط بين العناوين والأموال."],["تتبّع المعاملات","نتتبّع مسار الأموال من محفظة إلى أخرى ونوثّقه."],["الاستجابة للحوادث","بعد الاختراق أو الاحتيال، نساعدك على الحد من الضرر وجمع الأدلة."],["أمان المحافظ والمعاملات","نفحص المخاطر قبل تحويل الأموال وبعده بأدواتنا الخاصة."]],
how:"كيف نعمل",steps:[["أخبرنا","صف ما حدث أو ما تحتاجه."],["نحقّق","يحلّل فريقنا المحافظ والمعاملات."],["تستلم تقريرًا","نتائج واضحة وخطوات مقترحة."]],
rate:"من 5 في تقييمات Google",see:"شاهدها على Google",shot:"لقطة من رأي عميل",soon:"ستُضاف قريبًا",loc:"المقر",exp:"الخبرة",cert:"الشهادات",
talk:"تحدّث معنا",mail:"راسلنا بالبريد",tg:"راسلنا على تيليغرام",warn:"لن نطلب منك أبدًا عبارة الاسترداد أو المفاتيح الخاصة."}};

const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
function detect(){
  const fixed=document.documentElement.dataset.force; if(T[fixed])return fixed;
  const q=new URLSearchParams(location.search).get('lang'); if(T[q])return q;
  try{const s=localStorage.getItem('lang');if(T[s])return s}catch(e){}
  for(const l of navigator.languages||[navigator.language]){const c=(l||'').slice(0,2);if(T[c])return c}
  return 'en';
}
function render(lang){
  if(!T[lang])lang='en';
  const t=T[lang],d=document.documentElement;
  d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';document.title='Quantum Zero Zone | '+t.title;
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
  const pair=([h,p])=>{const x=el('li');x.append(el('h3','',h),el('p','',p));return x};
  $('cards').replaceChildren(...t.s.map(pair));
  $('steps').replaceChildren(...t.steps.map(pair));
  const people=[...SITE.team],rows=[];
  for(let i=0,n=1;i<people.length;n=Math.min(n+1,i<3?2:3)){rows.push(people.slice(i,i+n));i+=n}
  $('team-list').replaceChildren(...rows.map(row=>{const ul=el('ul','tier');ul.append(...row.map(m=>{
    const c=el('li','person rv'),name=m.name?.[lang]||t.soon,face=el('div','face');
    if(m.photo){const i=el('img');i.src=m.photo;i.alt=name;face.append(i)}else face.append(el('b','','Ø'));
    c.append(face,el('h3','',name),el('p','role',m.role[lang]));return c}));return ul}));
  floaters(lang);
  if($('score')){
    $('score').textContent=SITE.rating;
    $('fill').style.width=SITE.rating/5*100+'%';
    $('google').hidden=!SITE.googleUrl;$('google').href=SITE.googleUrl||'#';
  }
  const r=SITE.regional[lang]||{};
  $('mail').href='mailto:'+(r.email||SITE.email);
  $('tg').href='https://t.me/'+(r.telegram||SITE.telegram);
  window.fx?.();
}
function floaters(lang){
  let box=$('floaters');
  if(!box){
    box=el('div');box.id='floaters';
    const old=$('atom')||$('bubbles')||document.querySelector('.marquee');
    old?old.replaceWith(box):$('reviews').append(box);
  }
  const list=SITE.reviews||[];
  cancelAnimationFrame(floaters.id);floaters.io?.disconnect();
  $('reviews').hidden=!list.length;
  const link=document.querySelector('nav a[href="#reviews"]');
  if(link)link.hidden=!list.length;
  box.replaceChildren();
  if(!list.length)return;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const items=list.map((r,i)=>{
    const c=el('div','float t'+i%3),head=el('div','head'),who=el('div'),text=el('p','txt',r.review);
    const s=el('div','stars','★★★★★'),f=el('span','','★★★★★');
    f.style.width=r.stars/5*100+'%';s.dir='ltr';s.append(f);
    const name=el('b','',r.name);name.dir=text.dir='auto';
    who.append(name,s);
    head.append(el('i','',Array.from(r.name.trim())[0]),who,el('em','',r.stars));
    c.append(head,text);c.tabIndex=0;box.append(c);
    const angle=Math.random()*6.28,speed=18+Math.random()*22;
    return {c,x:0,y:0,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,held:false};
  });
  const place=o=>{
    o.x=Math.max(0,Math.min(o.x,box.clientWidth-o.c.offsetWidth));
    o.y=Math.max(0,Math.min(o.y,box.clientHeight-o.c.offsetHeight));
    o.c.style.transform=`translate3d(${o.x}px,${o.y}px,0)`;
  };
  const cols=Math.max(2,Math.floor(box.clientWidth/230)),rows=Math.ceil(list.length/cols);
  box.style.height=Math.max(440,rows*100)+'px';
  items.forEach((o,i)=>{ // start spread out
    o.x=(i%cols+Math.random()*.4)*box.clientWidth/cols;
    o.y=(Math.floor(i/cols)+Math.random()*.5)*box.clientHeight/rows;
    place(o);
    const hold=on=>{o.held=on;o.c.classList.toggle('on',on);place(o)};
    o.c.onpointerenter=e=>{if(e.pointerType==='mouse')hold(true)};
    o.c.onpointerleave=e=>{if(e.pointerType==='mouse')hold(false)};
    o.c.onfocus=()=>hold(true); // keyboard, and touch on phones
    o.c.onblur=()=>hold(false);
  });
  let seen=false,last=performance.now();
  floaters.io=new IntersectionObserver(e=>seen=e[0].isIntersecting);
  floaters.io.observe(box);
  if(calm)return;
  (function frame(now){
    const dt=Math.min(now-last,50)/1000;last=now;
    if(seen){
      const W=box.clientWidth,H=box.clientHeight;
      for(const o of items){
        if(o.held)continue;
        o.x+=o.vx*dt;o.y+=o.vy*dt;
        if(o.x<=0)o.vx=Math.abs(o.vx);if(o.x>=W-o.c.offsetWidth)o.vx=-Math.abs(o.vx);
        if(o.y<=0)o.vy=Math.abs(o.vy);if(o.y>=H-o.c.offsetHeight)o.vy=-Math.abs(o.vy);
        o.c.style.transform=`translate3d(${o.x}px,${o.y}px,0)`;
      }
    }
    floaters.id=requestAnimationFrame(frame);
  })(last);
}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{try{localStorage.setItem('lang',b.dataset.lang)}catch(e){}render(b.dataset.lang)});
render(detect());