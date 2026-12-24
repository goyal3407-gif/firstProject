from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import json,sys
R=Path(__file__).resolve().parent.parent
class Audit(HTMLParser):
 def __init__(self):super().__init__();self.h1=0;self.robots='';self.title='';self.in_title=False;self.links=[];self.canonical=False
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='h1':self.h1+=1
  if tag=='title':self.in_title=True
  if tag=='meta' and a.get('name')=='robots':self.robots=a.get('content','')
  if tag=='link' and a.get('rel')=='canonical':self.canonical=True
  for key in ('src','href','srcset','data-low','data-high'):
   if key in a and a[key]:self.links.extend([s.strip().split()[0] for s in a[key].split(',')] if key=='srcset' else [a[key]])
 def handle_endtag(self,tag):
  if tag=='title':self.in_title=False
 def handle_data(self,data):
  if self.in_title:self.title+=data
issues=[];count=0;refs=0
for p in R.rglob('*.html'):
 count+=1;a=Audit();a.feed(p.read_text(encoding='utf8'))
 if a.h1!=1 or not a.title or not a.canonical or a.robots!='noindex,nofollow':issues.append(str(p.relative_to(R))+' metadata/heading')
 for v in a.links:
  u=urlsplit(v)
  if u.scheme or not u.path:continue
  refs+=1
  if not (p.parent/unquote(u.path)).resolve().exists():issues.append(str(p.relative_to(R))+' -> '+v)
print(json.dumps({'pages':count,'references':refs,'issues':issues},indent=2));sys.exit(bool(issues))
