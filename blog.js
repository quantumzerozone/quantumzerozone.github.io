// Blog button + recent posts. Appears once blog/posts.json has posts.
(async()=>{
  let posts;
  try{posts=await (await fetch('blog/posts.json',{cache:'no-cache'})).json()}catch(e){}
  if(!Array.isArray(posts))posts=[];
  const L={en:{nav:'Blog',h:'Latest from our blog',all:'Visit the blog'},ar:{nav:'المدونة',h:'أحدث مقالاتنا',all:'زيارة المدونة'}};
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  const style=el('style','',`
  nav a.blog-btn{color:var(--teal);border:1px solid var(--teal);border-radius:6px;padding:0 12px}
  #blog ul{list-style:none;display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
  #blog li a{display:block;height:100%;padding:22px;border-radius:16px;border:1px solid var(--line);background:linear-gradient(145deg,#17243d,#0e1629);text-decoration:none;transition:transform .25s,border-color .25s}
  #blog li a:hover{transform:translateY(-5px);border-color:var(--teal)}
  #blog time{font-size:.8rem;color:var(--teal)}#blog h3{color:#fff;margin:8px 0}#blog .more{text-align:center}`);
  document.head.append(style);
  const link=el('a');link.href='blog/';link.className='blog-btn';document.querySelector('nav').append(link);
  const sec=el('section'),h=el('h2'),list=el('ul'),more=el('p','more'),all=el('a','btn');
  sec.id='blog';all.href='blog/';more.append(all);sec.append(h,list,more);
  document.getElementById('contact').before(sec);
  function show(){
    const lang=document.documentElement.lang==='ar'?'ar':'en',t=L[lang];
    link.textContent=t.nav;h.textContent=t.h;all.textContent=t.all;
    const recent=posts.filter(p=>p.lang===lang&&String(p.url).startsWith('blog/'))
      .sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,3);
    list.replaceChildren(...recent.map(p=>{
      const li=el('li'),a=el('a');a.href=p.url;
      a.append(el('time','',p.date),el('h3','',p.title),el('p','',p.summary));
      li.append(a);return li;
    }));
    list.hidden=!recent.length;sec.hidden=!recent.length;
  }
  show();
  new MutationObserver(show).observe(document.documentElement,{attributeFilter:['lang']});
})();
