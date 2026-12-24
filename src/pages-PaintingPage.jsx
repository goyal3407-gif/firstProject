import {ServiceBrief} from './service-brief.jsx';
import {basePath} from './routes.js';
import {Discover} from './editorial-pages-Discover.jsx';
import {link} from './routes.js';
import {PaintStudio} from './studios-PaintStudio.jsx';
import {AreaCalculator} from './studios-AreaCalculator.jsx';
import React from "react";
import {texts} from "./content";
import {ServiceMasthead} from "./showcase";
export function PaintingPage({lang}) { const t=texts[lang]; return (<main id={"main"} className="painting-page"><ServiceMasthead lang={lang} category="painting"/><PaintStudio lang={lang}/><AreaCalculator lang={lang} category="painting"/><section className={"section wrap editorial-grid"}><img className={"detail-image"} src={basePath("/assets/finish.svg")} alt={lang==="ar"?"رسم توضيحي":"Illustrated concept"}/><div><p className={"eyebrow"}>{lang==="ar"?"جهّز متطلباتك":"PREPARE YOUR BRIEF"}</p><h2>{lang==="ar"?"ما نحتاجه لإعداد عرض السعر.":"What we need to quote."}</h2><ul className={"check-list"}><li>{lang==="ar"?"حالة السطح الحالي":"Existing surface condition"}</li><li>{lang==="ar"?"مساحة الجدران التقريبية":"Approximate wall area"}</li><li>{lang==="ar"?"نوع الدهان والملمس واللون":"Paint type, texture and colour"}</li></ul><a className={"btn dark"} href={link(lang,"contact.html?service=painting#quote")}>{t.quote}</a></div></section><ServiceBrief lang={lang} category="painting"/><section className={"cta-band"}><div className={"wrap"}><div><p className={"eyebrow"}>{lang==="ar"?"مشروعك القادم":"YOUR NEXT PROJECT"}</p><h2>{lang==="ar"?"أخبرنا بما تفكر فيه.":"Tell us what you have in mind."}</h2></div><a className={"btn"} href={link(lang,"contact.html#quote")}>{t.quote}</a></div></section><Discover lang={lang} service={"painting"}/></main>); }
