import os,re,json,shutil,html,datetime,glob
BASE=os.environ.get('SITE_URL','').rstrip('/');OUT='_site';e=html.escape
shutil.rmtree(OUT,ignore_errors=True);os.makedirs(OUT+'/blog/posts')
for f in ['index.html','style.css','content.js','fx.js','app.js','blog.js']: shutil.copy(f,OUT)
shutil.copytree('images',OUT+'/images')
def write(p,s): open(f'{OUT}/{p}','w',encoding='utf-8').write(s)
def meta(title,desc,url,kind,data):
    j=json.dumps(data,ensure_ascii=False).replace('<','\\u003c')
    return f'<meta property="og:type" content="{kind}"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{BASE}/{url}"><meta property="og:image" content="{BASE}/images/logo.png"><meta name="twitter:card" content="summary"><script type="application/ld+json">{j}</script>'
ORG={'@type':'Organization','name':'Quantum Zero Zone','url':BASE+'/','logo':BASE+'/images/logo.png'}
def page(title,desc,lang,body,up,url,extra=''):
    d='rtl' if lang=='ar' else 'ltr'
    return f'''<!doctype html><html lang="{lang}" dir="{d}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)}</title><meta name="description" content="{e(desc)}"><link rel="canonical" href="{BASE}/{url}"><link rel="icon" href="{up}images/logo.png"><link rel="stylesheet" href="{up}style.css">{extra or meta(title,desc,url,"website",{"@context":"https://schema.org","@type":"WebPage","name":title,"publisher":ORG})}</head><body><main><p style="padding-top:28px"><a href="{up}{'ar.html' if lang=='ar' else 'index.html'}">Quantum Zero Zone</a> · <a href="{up}blog/">Blog</a></p>{body}</main></body></html>'''
posts=[]
for path in glob.glob('blog/content/*.txt'):
    head,_,text=open(path,encoding='utf-8-sig').read().replace('\r','').partition('\n\n')
    m=dict((k.strip().lower(),v.strip()) for k,_,v in (l.partition(':') for l in head.split('\n')))
    if not m.get('title') or not text.strip(): print('skipped',path);continue
    lang='ar' if m.get('lang')=='ar' else 'en'
    slug=re.sub(r'[^\w-]+','-',os.path.basename(path)[:-4]).strip('-').lower()
    date=m.get('date') or datetime.date.today().isoformat()
    blocks=[b.strip() for b in text.split('\n\n') if b.strip()]
    plain=[b for b in blocks if not b.startswith('## ')]
    summary=m.get('summary') or (plain[0][:150] if plain else m['title'])
    body=''.join(f'<h2>{e(b[3:])}</h2>' if b.startswith('## ') else f'<p style="margin-bottom:18px">{e(b)}</p>' for b in blocks)
    url=f'blog/posts/{slug}.html'
    write(url,page(m['title'],summary,lang,f'<article style="max-width:70ch;padding:40px 0"><h1>{e(m["title"])}</h1><p>{e(date)}</p>{body}</article>','../../',url,meta(m['title'],summary,url,'article',{'@context':'https://schema.org','@type':'BlogPosting','headline':m['title'],'description':summary,'datePublished':date,'inLanguage':lang,'author':ORG,'publisher':ORG,'mainEntityOfPage':f'{BASE}/{url}'})))
    posts.append(dict(title=m['title'],summary=summary,date=date,lang=lang,url=url))
posts.sort(key=lambda p:p['date'],reverse=True)
write('blog/posts.json',json.dumps(posts,ensure_ascii=False))
items=''.join(f'<li dir="auto" style="margin-bottom:24px"><a href="posts/{os.path.basename(p["url"])}"><h3>{e(p["title"])}</h3></a><p>{e(p["date"])} · {e(p["summary"])}</p></li>' for p in posts)
write('blog/index.html',page('Blog | Quantum Zero Zone','Crypto safety articles from Quantum Zero Zone.','en',f'<h1 style="padding-top:40px">Blog</h1><ul style="list-style:none">{items or "<li>Coming soon.</li>"}</ul>','../','blog/'))
# separate Arabic address for search engines
alt=f'<link rel="alternate" hreflang="en" href="{BASE}/"><link rel="alternate" hreflang="ar" href="{BASE}/ar.html">'
src=open('index.html',encoding='utf-8').read()
def head(s,url):
    t=re.search(r'<title>(.*?)</title>',s).group(1);d=re.search(r'name="description" content="([^"]*)',s).group(1)
    return s.replace('</head>',alt+f'<link rel="canonical" href="{BASE}/{url}">'+meta(t,d,url,'website',dict(ORG,**{'@context':'https://schema.org'}))+'</head>')
write('index.html',head(src,''))
ar=src.replace('<html lang="en">','<html lang="ar" dir="rtl" data-force="ar">')
ar=re.sub(r'<title>.*?</title>','<title>Quantum Zero Zone | تحليل البلوكشين والأمن السيبراني</title>',ar)
ar=re.sub(r'(name="description" content=")[^"]*',r'\1تحليل البلوكشين والأمن السيبراني: تتبّع المعاملات والاستجابة للحوادث وأمان المحافظ.',ar)
write('ar.html',head(ar,'ar.html'))
write('404.html',page('Page not found | Quantum Zero Zone','Page not found.','en','<h1 style="padding-top:40px">Page not found</h1>',BASE+'/','404.html','<meta name="robots" content="noindex">'))
urls=['','ar.html','blog/']+[p['url'] for p in posts]
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{BASE}/{u}</loc></url>' for u in urls)+'</urlset>')
write('robots.txt',f'User-agent: *\nAllow: /\nSitemap: {BASE}/sitemap.xml\n')
