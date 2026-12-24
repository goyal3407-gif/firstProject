from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
import json,base64,mimetypes
R=Path(__file__).resolve().parent.parent; pages=sorted(R.rglob('*.html')); cache={}; css=(R/'assets/site.css').read_text(); js=(R/'assets/site.js').read_text(); errors=[]; refs=0
for p in pages:
 s=BeautifulSoup(p.read_text(),'html.parser');assert len(s.find_all('h1'))==1
 for tag in s.find_all(['a','link','script','img']):
  for key in ['href','src','srcset']:
   if not tag.has_attr(key):continue
   for val in ([v.strip().split()[0] for v in tag[key].split(',')] if key=='srcset' else [tag[key]]):
    u=urlsplit(val)
    if u.scheme or not u.path:continue
    refs+=1
    if not (p.parent/u.path).resolve().exists():errors.append([str(p),val])
def render(p):
 if p in cache:return cache[p]
 s=BeautifulSoup(p.read_text(),'html.parser'); [x.decompose() for x in s.select('link,script')]; style=s.new_tag('style');style.string=css;s.head.append(style)
 for im in s.find_all('img'):
  f=(p.parent/im['src']).resolve(); im['src']='data:'+str(mimetypes.guess_type(f)[0])+';base64,'+base64.b64encode(f.read_bytes()).decode();im.attrs.pop('srcset',None);im.attrs.pop('sizes',None)
 script=s.new_tag('script');script.string='(()=>{'+js+'})()';s.body.append(script);cache[p]=str(s);return cache[p]
checks=0;issues=[];runtime=[];tests=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':1440,'height':960});page.on('pageerror',lambda e:runtime.append(str(e)))
 def load(path,w=None):
  if w:page.set_viewport_size({'width':w,'height':960})
  page.set_content(render(R/path),wait_until='load')
 for w in [390,1440]:
  for p in pages:
   load(p.relative_to(R),w);d=page.evaluate('''()=>({w:document.documentElement.scrollWidth,v:innerWidth,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).length})''');checks+=1
   if d['w']>d['v']+1 or d['broken']:issues.append([str(p.relative_to(R)),w,d])
 for w in [320,768,1024,1920,2560]:
  for path in ['index.html','ar/index.html','en/services/index.html','en/contact/index.html','ar/plan/index.html']:
   load(path,w);checks+=1
   if page.evaluate('document.documentElement.scrollWidth>innerWidth+1'):issues.append([path,w,'overflow'])
 for path,w,fn in [('index.html',1440,'V18_Desktop_Preview.png'),('index.html',390,'V18_Mobile_Preview.png'),('ar/index.html',390,'V18_Arabic_Preview.png'),('en/services/false-ceilings/index.html',1440,'V18_Service_Preview.png'),('en/contact/index.html',1440,'V18_Quote_Preview.png')]:
  load(path,w);page.screenshot(path=str(R/'qa'/fn),full_page=False)
 # New page for each interaction (set_content may preserve global lexical variables across document writes)
 def fresh(path):
  global page
  page.close();page=b.new_page(viewport={'width':390,'height':850});page.on('pageerror',lambda e:runtime.append(str(e)));load(path)
 fresh('index.html');page.locator('#menu-toggle').click();assert page.locator('#mobile-menu').evaluate('(e)=>e.open');page.keyboard.press('Escape');assert not page.locator('#mobile-menu').evaluate('(e)=>e.open');tests.append('Mobile menu open/Escape')
 fresh('en/plan/index.html');page.locator('[name=service]').select_option('ceilings');page.locator('[name=name]').fill('QA Example');page.locator('[name=phone]').fill('+971501234567');page.locator('[name=location]').fill('Dubai');page.locator('[name=lengthM]').fill('6');page.locator('[name=widthM]').fill('4');page.locator('input[type=checkbox]').check();page.locator('button[type=submit]').click();assert page.locator('#result').is_visible();assert '24.00 m²' in page.locator('#result pre').inner_text();assert page.locator('[data-whatsapp]').get_attribute('href').startswith('https://wa.me/971563014178?text=');tests.append('Project brief / area / email and WhatsApp draft (not sent)')
 fresh('en/projects/index.html');page.locator('#compare-range').fill('75');assert '75%' in page.locator('.compare .after').get_attribute('style');tests.append('Comparison slider')
 fresh('index.html');page.locator('[data-layer=frame]').click();assert page.locator('.diagram').get_attribute('data-stage')=='frame';tests.append('Assembly controls')
 fresh('ar/search/index.html');page.locator('#site-search').fill('أسقف');assert page.locator('#search-results article:visible').count()>0;tests.append('Arabic search');b.close()
report=dict(html_files=len(pages),local_references_checked=refs,static_errors=errors,responsive_checks=checks,responsive_issues=issues,runtime_errors=runtime,interaction_tests=tests,method='Chromium inline local HTML/CSS/JS and image data harness; no HTTP navigation.');(R/'qa/results.json').write_text(json.dumps(report,indent=2,ensure_ascii=False));print(json.dumps(report,ensure_ascii=False))
