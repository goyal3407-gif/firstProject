from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
import base64,mimetypes,json,concurrent.futures
R=Path(__file__).resolve().parent.parent; O=R/'qa'; css=(R/'assets/site.css').read_text(); js=(R/'assets/business.js').read_text()+'\n'+(R/'assets/site.js').read_text(); assets={f.name:'data:'+str(mimetypes.guess_type(f)[0])+';base64,'+base64.b64encode(f.read_bytes()).decode() for f in (R/'assets').rglob('*') if f.suffix in ['.webp','.png','.ico','.svg']}
def render(p):
 s=BeautifulSoup(p.read_text(),'html.parser'); [x.decompose() for x in s.select('link[rel=stylesheet],script')]; style=s.new_tag('style');style.string=css;s.head.append(style)
 for im in s.find_all('img'):
  im['src']=assets[Path(im['src']).name]; im.attrs.pop('srcset',None);im.attrs.pop('sizes',None)
 for b in s.select('[data-finish]'):
  for k in ['data-low','data-high']:b[k]=assets[Path(b[k]).name]
 script=s.new_tag('script');script.string='(()=>{'+js+'})()';s.body.append(script);return str(s)
def sweep(group):
 results=[]
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  for f in group:
   html=render(f);rel=str(f.relative_to(R))
   for w in [390,1440]:
    try:
     errors.clear();p.set_viewport_size({'width':w,'height':850});p.set_content(html,wait_until='load',timeout=10000)
     x=p.evaluate('''()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).length})''');results.append(dict(path=rel,viewport=w,**x,errors=errors[:]))
    except Exception as e:results.append(dict(path=rel,viewport=w,error=str(e)))
  b.close()
 return results
def interactions():
 results=[]
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);p=b.new_page();p.set_default_timeout(2000)
  def load(path,w=390):p.set_viewport_size({'width':w,'height':850});p.set_content(render(R/path),wait_until='load')
  def test(name,path,fn,w=390):
   try:load(path,w);assert fn();results.append(dict(test=name,path=path,width=w,status='PASS'))
   except Exception as e:results.append(dict(test=name,path=path,width=w,status='FAIL',detail=str(e)[:600]))
  def fill(name='QA Example',phone='+971501234567',loc='Dubai'):
   for k,v in [('name',name),('phone',phone),('location',loc)]:p.locator(f'[name={k}]').fill(v)
   p.locator('[name=service]').select_option('ceilings');p.locator('[name=property]').select_option('villa');p.locator('[name=consent]').check()
  def sub():p.locator('[type=submit]').click();return p.locator('#result').is_visible()
  def valid():fill();p.locator('[name=details]').fill('QA #1 & paint');return sub() and 'QA%20%231%20%26%20paint' in p.locator('[data-mail]').get_attribute('href')
  def ws():fill(name='   ',loc='   ');return not sub()
  def phone():fill(phone='abc');return not sub()
  def date():fill();p.locator('[name=timeline]').fill('2000-01-01');return not sub()
  def dims(x,y,expected):fill();p.locator('[name=lengthM]').fill(x);p.locator('[name=widthM]').fill(y);return sub()==expected and (not expected or '24.00 m²' in p.locator('#result pre').inner_text())
  def support():
   for k,v in [('reference','QA-123'),('name','QA Example'),('phone','+971501234567'),('details','QA issue description')]:p.locator(f'[name={k}]').fill(v)
   p.locator('[name=category]').select_option('quality');p.locator('[name=consent]').check();return sub() and 'QA-123' in p.locator('#result pre').inner_text()
  def guided():
   p.locator('[data-mode=guided]').click();p.locator('[name=service]').select_option('ceilings');p.locator('[name=property]').select_option('villa');p.locator('[name=location]').fill('Dubai');p.locator('[data-next]').click();p.locator('[name=lengthM]').fill('6');p.locator('[name=widthM]').fill('4');p.locator('[name=budget]').select_option('b2');p.locator('[data-prev]').click();assert p.locator('[name=location]').input_value()=='Dubai';p.locator('[data-next]').click();assert p.locator('[name=widthM]').input_value()=='4';p.locator('[data-next]').click();p.locator('[name=name]').fill('QA Example');p.locator('[name=phone]').fill('+971501234567');p.locator('[name=consent]').check();return sub() and '24.00 m²' in p.locator('#result pre').inner_text()
  def swatch(id):
   bt=p.locator('[data-finish='+id+']');bt.click();p.locator('#finish-image').evaluate('e=>e.decode()');return bt.get_attribute('aria-pressed')=='true' and p.locator('#finish-image').get_attribute('src')==bt.get_attribute('data-high') and p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  def search(q):p.locator('#site-search').fill(q);return p.locator('#search-results article:visible').count()>0
  for l in ['en','ar']:
   test('valid draft',l+'/contact/index.html',valid);test('whitespace rejected',l+'/contact/index.html',ws);test('invalid phone rejected',l+'/contact/index.html',phone);test('past date rejected',l+'/site-inspection/index.html',date);test('paired dimensions required',l+'/plan/index.html',lambda:dims('6','',False));test('area calculation',l+'/plan/index.html',lambda:dims('6','4',True));test('support reference',l+'/support/index.html',support);test('wizard back/next/brief',l+'/contact/index.html',guided);test('search paging',l+'/search/index.html',lambda:p.locator('#search-results article:visible').count()==8);test('search synonym',l+'/search/index.html',lambda:search('drywall' if l=='en' else 'أَسْقُف'))
   for w in [390,1440]:
    for id in ['ivory','limestone','clay','charcoal']:test('finish '+id,l+'/index.html',lambda id=id:swatch(id),w)
  test('root finish clay','index.html',lambda:swatch('clay'))
  (O/'v19-interactions.json').write_text(json.dumps(results,ensure_ascii=False,indent=2));print('interactions',len(results),'failures',[x for x in results if x['status']=='FAIL'],flush=True)
  for name,path,w in [('Desktop','index.html',1440),('Mobile','index.html',390),('Arabic','ar/index.html',390),('Quote','en/contact/index.html',1440),('Services','en/services/index.html',390),('Support','en/support/index.html',1440)]:
   load(path,w);p.screenshot(path=str(O/f'V19_{name}_Preview.png'),full_page=True,animations='disabled',timeout=10000)
  load('en/index.html',1440);p.locator('[data-finish=charcoal]').click();p.locator('#finish-image').evaluate('e=>e.decode()');p.locator('[data-material]').screenshot(path=str(O/'V19_Material_Journal_Preview.png'),animations='disabled');b.close()
 return results
if __name__=='__main__':
 interactions()
 pages=sorted(R.rglob('*.html'))
 with concurrent.futures.ProcessPoolExecutor(max_workers=4) as ex: out=sum(ex.map(sweep,[pages[i::4] for i in range(4)]),[])
 (O/'v19-responsive.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));print('responsive',len(out),'issues',sum(bool(d.get('error') or d.get('errors') or d.get('broken') or d.get('width',0)>d['viewport']+1) for d in out),flush=True)
