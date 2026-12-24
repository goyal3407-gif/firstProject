#!/usr/bin/env python3
"""Run against exact npm-built dist; requires Python playwright + installed browsers. No form sends."""
import argparse,http.server,threading,pathlib,json,subprocess,os,urllib.parse
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser();parser.add_argument('--browser',default='chromium',choices=['chromium','firefox','webkit']);parser.add_argument('--axe-script',default='');args=parser.parse_args()
root=pathlib.Path('dist').resolve();assert (root/'index.html').is_file(),'Run npm run build first'
base=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {COMPANY as C} from './src/config.js';console.log(JSON.stringify(C.deploymentBase))"],text=True));routes=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {routes,sitePathFor} from './src/routes.js';console.log(JSON.stringify(routes.flatMap(r=>['en','ar'].map(l=>sitePathFor(l,r.id)))))"],text=True));paths=[base]+routes
class Handler(http.server.SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(root),**kw)
 def translate_path(self,path):
  p=urllib.parse.urlsplit(path).path
  if not p.startswith(base):return str(root/'__not_found__')
  return super().translate_path('/'+p[len(base):])
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler);threading.Thread(target=server.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{server.server_port}';widths=[320,360,375,390,414,480,768,820,1024,1280,1440,1920,2560,3840];report={'browser':args.browser,'checks':0,'failed':[],'errors':[],'axe':[]}
with sync_playwright() as p:
 browser=getattr(p,args.browser).launch();page=browser.new_page(viewport={'width':1440,'height':900});page.on('pageerror',lambda e:report['errors'].append(str(e)));page.on('console',lambda e:report['errors'].append(e.text) if e.type=='error' else None);page.on('response',lambda r:report['errors'].append(f'{r.status}: {r.url}') if r.url.startswith(origin) and r.status>=400 else None)
 # No outbound requests, even if an owner inadvertently enables configured delivery.
 page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
 for path in paths:
  page.goto(origin+path,wait_until='load');page.wait_for_selector('main h1')
  for w in widths:
   page.set_viewport_size({'width':w,'height':900 if w>=768 else 844});page.wait_for_timeout(40);d=page.evaluate('''()=>({width:document.documentElement.scrollWidth,h1:document.querySelectorAll('main h1').length,links:[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(a=>a.startsWith('/'))})''');report['checks']+=1
   if d['width']>w or d['h1']!=1:report['failed'].append({'path':path,'width':w,'result':d})
   for link in d['links']:
    if link.split('?')[0].split('#')[0] not in paths:report['failed'].append({'path':path,'broken':link})
  if args.axe_script:
   page.add_script_tag(path=args.axe_script);v=page.evaluate("async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(x=>({id:x.id,impact:x.impact,nodes:x.nodes.length}))");report['axe'].append({'path':path,'violations':v});report['failed'] += [{'path':path,'axe':x} for x in v if x['impact'] in ['critical','serious']]
 browser.close()
server.shutdown();pathlib.Path('qa').mkdir(exist_ok=True);name='production-browser.json' if args.browser=='chromium' else f'production-{args.browser}.json';pathlib.Path('qa',name).write_text(json.dumps(report,indent=2));print(json.dumps({k:len(v) if isinstance(v,list) else v for k,v in report.items()}));raise SystemExit(1 if report['failed'] or report['errors'] else 0)
