import {link} from './routes.js';
import React from 'react';
import {texts} from './content';
import {AboutList, Steps} from './components';
import {AboutMasthead, ConceptImage} from './showcase';
import {COMPANY as C} from './config.js';

export function AboutPage({lang}) {
  const t = texts[lang];
  const ar = lang === 'ar';
  return (
    <main id="main" className="about-page">
      <AboutMasthead lang={lang}/>
      <section id="about" className="section wrap about">
        <div className="about-visual"><ConceptImage category="painting" lang={lang}/></div>
        <div>
          <p className="eyebrow">{t.aboutKicker}</p>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>
          <AboutList lang={lang}/>
          <a className="btn dark" href={link(lang, 'contact.html#quote')}>{t.talk}</a>
        </div>
      </section>

      <section className="section wrap">
        <div className="wizard-shell" style={{padding: '24px'}}>
          <p className="eyebrow">{ar ? 'ملف الشركة' : 'COMPANY PROFILE'}</p>
          <h2>{ar ? (C.nameAr || C.name) : C.name}</h2>
          <div className="service-grid">
            <article className="service-card"><h3>{ar ? 'المدير المسؤول' : 'Owner / Managing Director'}</h3><p>{ar ? `${C.ownerNameAr || C.ownerName} — ${C.ownerTitleAr || C.ownerTitle}` : `${C.ownerName} — ${C.ownerTitle}`}</p></article>
            {C.licenceVerified && C.licence && <article className="service-card"><h3>{ar ? 'الرخصة' : 'Licence'}</h3><p>{C.licence}</p></article>}
            <article className="service-card"><h3>{ar ? 'الموقع' : 'Location'}</h3><p>{C.address}</p></article>
          </div>
          <div className="notice" style={{marginTop: '18px'}}>{ar ? 'الخدمات المقدمة تشمل الجبس والأسقف المستعارة والدهانات وورق الجدران والتشطيبات والدعم الفني للمشاريع السكنية والتجارية.' : 'Services include gypsum, false ceilings, painting, wallpaper, decorative finishes and technical support for residential and commercial interiors.'}</div>
        </div>
      </section>

      <section className="section process-section" id="process">
        <div className="wrap">
          <div className="section-head"><div><p className="eyebrow">{t.processKicker}</p><h2>{t.processTitle}</h2></div></div>
          <Steps lang={lang}/>
        </div>
      </section>

      <section className="section wrap">
        <p className="eyebrow">{ar ? 'من نخدم' : 'WHO WE WORK WITH'}</p>
        <h2>{ar ? 'حلول تناسب نوع المشروع.' : 'Solutions shaped around the project type.'}</h2>
        <div className="service-grid">
          <article className="service-card"><h3>{ar ? 'المنازل والفلل' : 'Homes & villas'}</h3><p>{ar ? 'أسقف جبسية ودهانات وتشطيبات داخلية وتحسينات فراغية للمشاريع السكنية.' : 'Gypsum ceilings, paint finishes and interior improvements for residential spaces.'}</p></article>
          <article className="service-card"><h3>{ar ? 'المكاتب والمحلات' : 'Offices & retail'}</h3><p>{ar ? 'قواطع خفيفة وتشطيبات منظمة ومسارات عمل مناسبة للمساحات التجارية.' : 'Light partitions, coordinated finishes and practical workflows for commercial spaces.'}</p></article>
          <article className="service-card"><h3>{ar ? 'المقاولون والاستشاريون' : 'Contractors & consultants'}</h3><p>{ar ? 'مراجعة الرسومات والكميات ومواد التشطيب قبل التنفيذ.' : 'Review of drawings, quantities and finish requirements before execution.'}</p></article>
        </div>
        <div className="notice">{ar ? 'تعتمد الأسعار والبرامج الزمنية النهائية على النطاق الفعلي للمشروع والمواد المطلوبة وظروف الموقع.' : 'Final pricing and timelines depend on the confirmed scope, materials and site conditions.'}</div>
      </section>

      <section className="cta-band"><div className="wrap"><div><p className="eyebrow">{ar ? 'مشروعك القادم' : 'YOUR NEXT PROJECT'}</p><h2>{ar ? 'أخبرنا بما تحتاجه.' : 'Tell us what you need.'}</h2></div><a className="btn" href={link(lang, 'contact.html#quote')}>{t.quote}</a></div></section>
    </main>
  );
}
