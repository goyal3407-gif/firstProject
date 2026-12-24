import {ServiceBrief} from './service-brief.jsx';
import {basePath} from './routes.js';
import {Discover} from './editorial-pages-Discover.jsx';
import {link} from './routes.js';
import {GypsumStudio} from './studios-GypsumStudio.jsx';
import {AreaCalculator} from './studios-AreaCalculator.jsx';
import React from "react";
import {texts} from "./content";
import {ServiceMasthead} from "./showcase";
export function GypsumPage({lang}) { const t=texts[lang]; return (<main id={"main"} className="gypsum-page"><ServiceMasthead lang={lang} category="gypsum"/><GypsumStudio lang={lang}/><AreaCalculator lang={lang} category="gypsum"/><section className={"section wrap editorial-grid"}><img className={"detail-image"} src={basePath("/assets/partition.svg")} alt={lang==="ar"?"رسم توضيحي":"Illustrated concept"}/><div><p className={"eyebrow"}>{lang==="ar"?"جهّز متطلباتك":"PREPARE YOUR BRIEF"}</p><h2>{lang==="ar"?"ما نحتاجه لإعداد عرض السعر.":"What we need to quote."}</h2><ul className={"check-list"}><li>{lang==="ar"?"نوع اللوح وسماكته":"Board type and thickness"}</li><li>{lang==="ar"?"ارتفاع الجدار وطوله":"Wall height and length"}</li><li>{lang==="ar"?"المتطلبات الصوتية والحريق":"Acoustic and fire requirements"}</li></ul><a className={"btn dark"} href={link(lang,"contact.html?service=gypsum#quote")}>{t.quote}</a></div></section><ServiceBrief lang={lang} category="gypsum"/><section className={"cta-band"}><div className={"wrap"}><div><p className={"eyebrow"}>{lang==="ar"?"مشروعك القادم":"YOUR NEXT PROJECT"}</p><h2>{lang==="ar"?"أخبرنا بما تفكر فيه.":"Tell us what you have in mind."}</h2></div><a className={"btn"} href={link(lang,"contact.html#quote")}>{t.quote}</a></div></section><Discover lang={lang} service={"gypsum"}/></main>); }
