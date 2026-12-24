import React from 'react';
import {texts} from './content';
import {LIVE, ContactInfo, VALID_WHATSAPP} from './components';
import {QuoteModes} from './forms-QuoteModes.jsx';
import {ContactMasthead} from './showcase';
import {COMPANY as C} from './config.js';

export function ContactPage({lang}) {
  const t = texts[lang];
  const ar = lang === 'ar';
  return (
    <main id="main" className="contact-page">
      <ContactMasthead lang={lang}/>
      <section className="section wrap quote-layout" id="quote">
        <aside className="quote-sidebar">
          <p className="eyebrow">{ar ? 'متطلبات المشروع' : 'PROJECT BRIEF'}</p>
          <h2>{ar ? 'ابدأ بطلب سريع أو موجز مفصل.' : 'Start with a quick enquiry or detailed brief.'}</h2>
          <p>{ar ? 'اختر الخيارات المناسبة لمشروعك. يمكنك البدء حتى إذا لم تكن القياسات النهائية جاهزة بعد.' : 'Choose the options that match your project. You can start even if exact measurements are not ready yet.'}</p>
          <ContactInfo lang={lang}/>
          <p className="notice" id="quote-notice">{LIVE ? t.liveNotice : t.demoNotice}</p>
          <div className="quote-tip"><strong>{ar ? 'وسائل التواصل' : 'Contact routes'}</strong><p>{ar ? 'يمكنك إرسال الطلب عبر واتساب أو البريد بعد تجهيز الموجز.' : 'Review the draft and contact the company by phone or email.'}</p></div>
          <div className="service-grid" style={{marginTop: '18px'}}>
            
            <article className="service-card"><h3>{ar ? 'البريد' : 'Email'}</h3><p>{C.email}</p></article>
            <article className="service-card"><h3>{ar ? 'الموقع' : 'Location'}</h3><p>{C.address}</p></article>
          </div>
        </aside>
        <div className="wizard-shell"><QuoteModes lang={lang}/></div>
      </section>

      <section className="wrap section faq">
        <p className="eyebrow">{ar ? 'الأسئلة الشائعة' : 'COMMON QUESTIONS'}</p>
        <h2>{ar ? 'قبل طلب عرض السعر.' : 'Before you request a quote.'}</h2>
        <details><summary>{ar ? 'هل أحتاج إلى قياسات دقيقة؟' : 'Do I need exact measurements?'}</summary><p>{ar ? 'لا. اختر النطاق التقريبي أو غير متأكد، ثم شارك الصور أو الرسومات لاحقاً عند التواصل.' : 'No. Choose an approximate range or Not sure, then share photos or drawings when you continue the conversation.'}</p></details>
        <details><summary>{ar ? 'هل السعر نهائي وفوري؟' : 'Is the quotation an instant final price?'}</summary><p>{ar ? 'لا. يجهز الموقع طلباً منظمًا، بينما يعتمد السعر النهائي على النطاق والمواد والمعاينة إن لزم.' : 'No. The website prepares a structured enquiry, while the final price depends on scope, materials and site review if required.'}</p></details>
        <details><summary>{ar ? 'هل يمكنني مشاركة الرسومات أو الصور؟' : 'Can I share drawings or photos?'}</summary><p>{ar ? 'نعم. بعد تجهيز الموجز افتح واتساب أو البريد وأرفق الملفات مباشرة مع الرسالة.' : 'You can attach drawings in your email application after contacting the company.'}</p></details>
      </section>
    </main>
  );
}
