import os,re,glob,json,random,datetime,urllib.request
today=datetime.date.today()
# 1. publish drafts you left in place for 2+ days (set AUTO_PUBLISH=false to stop)
if os.environ.get('AUTO_PUBLISH')!='false':
    for p in glob.glob('blog/drafts/*.txt'):
        name=os.path.basename(p)
        try: age=(today-datetime.date.fromisoformat(name[:10])).days
        except ValueError: continue
        if age>=2:
            s=open(p,encoding='utf-8-sig').read()
            open('blog/content/'+name,'w',encoding='utf-8').write(re.sub(r'(?m)^date:.*$',f'date: {today}',s,count=1));os.remove(p)
# 2. write the next draft
lang='ar' if today.weekday()==3 else 'en'
used=[]
for p in glob.glob('blog/content/*.txt')+glob.glob('blog/drafts/*.txt'):
    used+=re.findall(r'(?m)^title:\s*(.+)$',open(p,encoding='utf-8-sig').read())
topics=[l.strip() for l in open('blog/topics.txt',encoding='utf-8') if l.strip()]
prompt=f'''You write for the blog of Quantum Zero Zone, a blockchain analysis and cybersecurity firm.
Language: {'Modern Standard Arabic' if lang=='ar' else 'English'}. Topic: {random.choice(topics)}.
Take a fresh, specific angle. Do not repeat these titles: {used[-30:]}
Style: a practitioner talking to a worried non-expert. Open with the reader's real situation, not a definition. Short sentences, concrete steps, plain words. No cliches like "in today's digital world", "delve", "crucial", no summary paragraph that repeats the article.
Accuracy: no invented statistics, cases, clients, quotes or tool names. No promises of recovering funds. Say when something depends on the situation.
SEO: title under 60 characters using the words people search; summary of 120-155 characters; descriptive subheadings; 600-900 words; no keyword stuffing.
Return JSON: {{"title":"","summary":"","body":""}}. In body, separate blocks with a blank line and start subheadings with "## ". No other markdown.'''
model=os.environ.get('AI_MODEL') or 'gemini-3.8-flash'
req=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',
    data=json.dumps({'contents':[{'parts':[{'text':prompt}]}],'generationConfig':{'responseMimeType':'application/json'}}).encode(),
    headers={'Content-Type':'application/json','x-goog-api-key':os.environ['AI_API_KEY']})
parts=json.load(urllib.request.urlopen(req,timeout=180))['candidates'][0]['content']['parts']
d=json.loads(''.join(p.get('text','') for p in parts))
one=lambda s:' '.join(s.split())
assert len(d['body'])>1500 and d['title'],'draft too short, skipped'
open(f'blog/drafts/{today}-{lang}.txt','w',encoding='utf-8').write(f"title: {one(d['title'])}\nsummary: {one(d['summary'])}\nlang: {lang}\ndate: {today}\n\n{d['body'].strip()}\n")
