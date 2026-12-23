import React from "react";
import {texts} from "./content";
import {SupportForm} from './forms-SupportForm.jsx';
import {SupportMasthead} from "./showcase";
export function SupportPage({lang}) { const t=texts[lang]; return (<main id={"main"} className="support-page"><SupportMasthead lang={lang}/><section className={"section wrap quote-layout"}><aside className={"quote-sidebar"}><h2>{lang==="ar"?"نحن هنا للاستماع.":"We are here to listen."}</h2><p>{lang==="ar"?"اختر المشكلة واشرح ما حدث وأخبرنا بكيفية التواصل معك.":"Choose the issue, describe what happened and tell us how to reach you."}</p><p className={"notice"}>{lang==="ar"?"راجع شكواك واختر طريقة الإرسال المتاحة. لا يتم إنشاء تذكرة إلكترونية.":"Review your complaint and choose an available delivery channel. No online ticket is created."}</p></aside><div className={"wizard-shell"}><SupportForm lang={lang}/></div></section></main>); }
