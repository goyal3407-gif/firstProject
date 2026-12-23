import {Discover} from './editorial-pages-Discover.jsx';
import {link} from './routes.js';
import React from "react";
import {texts} from "./content";
import {ServicesMasthead,VisualServiceGrid} from "./showcase";
export function ServicesPage({lang}) { const t=texts[lang]; return (<main id={"main"} className="services-page"><ServicesMasthead lang={lang}/><section className={"section wrap"} id={"services"}><div className={"section-head"}><div><p className={"eyebrow"}>{t.expertise}</p><h2>{t.servicesTitle}</h2></div><p>{t.servicesText}</p></div><VisualServiceGrid lang={lang}/></section><section className={"cta-band"}><div className={"wrap"}><div><p className={"eyebrow"}>{lang==="ar"?"مشروعك القادم":"YOUR NEXT PROJECT"}</p><h2>{lang==="ar"?"أخبرنا بما تفكر فيه.":"Tell us what you have in mind."}</h2></div><a className={"btn"} href={link(lang,"contact.html#quote")}>{t.quote}</a></div></section><Discover lang={lang} service={null}/></main>); }
