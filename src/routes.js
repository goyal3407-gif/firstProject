import {COMPANY as C} from './config.js';
import {seoServices} from './seo-services.js';
import {guides,solutions} from './editorial.js';
const core=[
 ['design','design-studio','Interior design and finish studio','Explore an illustrative room, ceiling lighting, finishes and a configurable budget.','استوديو التصميم والتشطيبات','استكشف غرفة توضيحية وإضاءة السقف والتشطيبات والميزانية.'],
 ['catalogue','catalogue','Interior finishing service catalogue','Explore a printable overview of gypsum, false ceilings and painting services.','كتالوج خدمات التشطيبات','استكشف نظرة قابلة للطباعة على خدمات الجبس والأسقف والدهان.'],
 ['visit','site-inspection','Request a site inspection','Prepare a site inspection request with a preferred date and project scope.','طلب معاينة الموقع','جهز طلب معاينة الموقع بالتاريخ المفضل ونطاق المشروع.'],
 ['assistant','project-assistant','Guided interior project assistant','Find suitable interior services using a simple guided project finder.','مساعد المشروع الداخلي','اعثر على الخدمات المناسبة من خلال دليل المشروع.'],
 ['careers','careers','Careers and general interest','See whether general career enquiries are available; no current vacancies advertised.','الوظائف وإبداء الاهتمام','تحقق من توفر استفسارات التوظيف العامة دون وظائف معلنة.'],
 ['terms','terms','Website use and estimates','Read the limitations of project estimates, requests and design concepts.','استخدام الموقع والتقديرات','اقرأ حدود التقديرات والطلبات والتصاميم التوضيحية.'],
 ['index','','Technical services, gypsum & interior fit-out in Dubai','Explore gypsum partitions, false ceilings and painting for residential and commercial interiors in the UAE.','التشطيبات الداخلية والجبس والأسقف','استكشف قواطع الجبس والأسقف المستعارة والدهان للمساحات السكنية والتجارية في الإمارات.'],
 ['services','services','Technical and interior finishing services in Dubai','Compare gypsum, false ceiling and painting services and prepare a project quotation request.','خدمات التشطيبات الداخلية','قارن خدمات الجبس والأسقف المستعارة والدهان وجهز طلب عرض سعر.'],
 ['gypsum','services/gypsum','Gypsum partitions & drywall in Dubai','Explore partition systems, board layers and surface area planning for interior projects.','قواطع الجبس والجدران الجافة في دبي','استكشف أنظمة القواطع وطبقات الألواح وتخطيط مساحات الأسطح.'],
 ['ceilings','services/false-ceilings','False ceilings & lighting designs in Dubai','Explore suspended ceiling concepts, cove lighting and ceiling area planning.','الأسقف المستعارة وتصميم الإضاءة في دبي','استكشف تصاميم الأسقف المستعارة والإضاءة المخفية وتخطيط المساحة.'],
 ['painting','services/painting','Interior painting & wall finishes in Dubai','Compare paint colours and finishes, calculate surface area and prepare a painting request.','الدهان الداخلي وتشطيبات الجدران في دبي','قارن ألوان وتشطيبات الدهان واحسب مساحة السطح وجهز الطلب.'],
 ['projects','projects','Interior project gallery','Explore clearly labelled architectural concepts and approved project photographs when available.','معرض المشاريع الداخلية','استكشف التصاميم المعمارية التوضيحية وصور المشاريع المعتمدة عند توفرها.'],
 ['about','about','Our finishing approach','Learn about planning, coordination, workmanship and the approach to project handover.','نهجنا في التشطيبات','تعرف على التخطيط والتنسيق وجودة العمل ونهج تسليم المشاريع.'],
 ['contact','contact','Request a project quotation','Prepare an interior finishing enquiry with service, location, scope and contact details.','اطلب عرض سعر لمشروعك','جهز استفسار تشطيبات داخلية بالخدمة والموقع والنطاق وبيانات التواصل.'],
 ['support','support','Customer support & feedback','Prepare feedback about work quality, schedule, quotations or communication.','دعم العملاء والملاحظات','جهز ملاحظات حول جودة العمل أو الجدول أو عروض الأسعار أو التواصل.'],
 ['guides','guides','Interior finishing planning guides','Practical guidance on gypsum, ceilings, painting, renovation and quotation preparation.','أدلة تخطيط التشطيبات الداخلية','إرشادات عملية حول الجبس والأسقف والدهان والتجديد وإعداد طلبات الأسعار.'],
 ['solutions','solutions','Interior solutions by property type','Explore planning considerations for villas, offices and commercial interiors.','حلول داخلية حسب نوع العقار','استكشف اعتبارات التخطيط للفلل والمكاتب والمساحات التجارية.'],
 ['tools','tools','Interior design and project planning tools','Try a local room colour preview, budget estimator, partition planner and material guide.','أدوات تصميم وتخطيط المشاريع','جرّب معاينة لون الغرفة ومخطط الميزانية والقواطع ودليل المواد.'],
 ['search','search','Search interior finishing services and guides','Find relevant interior services, planning guides and project solutions.','ابحث عن خدمات وأدلة التشطيبات','اعثر على الخدمات والأدلة وحلول المشاريع المناسبة.'],
 ['privacy','privacy','Privacy & enquiry information','Learn how enquiry details are handled and when external email or messaging services are used.','الخصوصية ومعلومات الاستفسار','تعرف على معالجة بيانات الاستفسار واستخدام البريد والرسائل الخارجية.'],
];
export const locations=(C.locations||[]).map(x=>({id:'area-'+x.slug,slug:x.slug,kind:'location',service:'gypsum',en:{title:`Interior finishing in ${x.name}`,description:x.description,sections:x.details},ar:{title:`التشطيبات الداخلية في ${x.nameAr}`,description:x.descriptionAr,sections:x.detailsAr}}));
export const articles=[...guides,...solutions,...locations,...seoServices];
export const routes=[...core.map(([id,slug,title,description,at,ad])=>({id,slug,kind:'core',en:{title,description},ar:{title:at,description:ad}})),...articles.map(a=>({...a,slug:(a.kind==='guide'?'guides/':a.kind==='solution'?'solutions/':a.kind==='service'?'services/':'areas/')+a.slug}))];
export const routeById=id=>routes.find(r=>r.id===id);
export function pathFor(lang,id){const r=routeById(id);return '/'+(lang==='ar'?'ar':'en')+'/'+(r?.slug?r.slug+'/':'');}
export function basePath(path,base=C.deploymentBase){if(!/^\/(?:[A-Za-z0-9._-]+\/)*$/.test(base)||base.includes('..'))throw Error('Invalid deployment base');return base==='/'?path:base.slice(0,-1)+path;}
export function sitePathFor(lang,id){return basePath(pathFor(lang,id));}
export function link(lang,old){const m=/^([a-z]+)\.html(.*)$/.exec(old);return m?sitePathFor(lang,m[1])+m[2]:old;}
export function parsePath(path){const base=C.deploymentBase;if(base!=='/'&&path.startsWith(base))path='/'+path.slice(base.length);const m=/^\/(en|ar)\/(.*)$/.exec(path);if(!m)return {lang:'en',page:['/','/index.html'].includes(path)?'index':'404'};const slug=m[2].replace(/index\.html$/,'').replace(/\/$/,'');return {lang:m[1],page:routes.find(r=>r.slug===slug)?.id||'404'};}
export const languages=['en','ar'];
