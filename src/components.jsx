import {basePath, link, sitePathFor as pathFor} from './routes.js';
import React, {useEffect, useRef, useState} from 'react';
import {COMPANY as C} from './config';
import {texts, services, examples, steps, about} from './content';
import {emailReady, validPhone} from './delivery.js';
import {conceptAssets} from './showcase';
import {ResponsivePhoto} from './images.jsx';

export const VALID_WHATSAPP = typeof C.whatsapp === 'string' && /^[1-9]\d{7,14}$/.test(C.whatsapp);
export const validEmail = s => typeof s === 'string' && /^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(s);
export const LIVE = Boolean(C.liveMode && (VALID_WHATSAPP || validPhone(C.phone) || validEmail(C.email) || emailReady(false) || emailReady(true)));
export const HAS_PROJECTS = Array.isArray(C.projects) && C.projects.length > 0;
const validUrl = s => { try { return new URL(s).protocol === 'https:'; } catch { return false; } };
const tName = lang => (lang === 'ar' ? C.shortNameAr || C.nameAr || C.shortName || C.name : C.shortName || C.name || 'INTERIOR WORKS');
const fullBrandName = lang => (lang === 'ar' ? C.nameAr || C.name : C.name || C.shortName);
const allPhones = [C.phone, ...(Array.isArray(C.secondaryPhones) ? C.secondaryPhones : [])].filter(Boolean);
const unique = arr => [...new Set(arr.filter(Boolean))];

export function Header({lang, setLang, page}) {
  const t = texts[lang];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const nav = document.getElementById('navigation');
    const menu = document.getElementById('menu');
    if (!nav || !menu) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusable = () => [menu, ...nav.querySelectorAll('a[href],summary,button:not([disabled])')].filter(el => el.getClientRects().length);
    focusable()[1]?.focus();
    const key = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        menu.focus();
      } else if (e.key === 'Tab') {
        const a = focusable();
        if (!a.includes(document.activeElement) || (!e.shiftKey && document.activeElement === a.at(-1)) || (e.shiftKey && document.activeElement === a[0])) {
          e.preventDefault();
          (e.shiftKey ? a.at(-1) : a[0])?.focus();
        }
      }
    };
    const resize = () => { if (getComputedStyle(menu).display === 'none') setOpen(false); };
    document.addEventListener('keydown', key);
    window.addEventListener('resize', resize);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', key);
      window.removeEventListener('resize', resize);
    };
  }, [open]);

  const links = [
    ['index', lang === 'ar' ? 'الرئيسية' : 'Home'],
    ['services', t.services],
    ['projects', t.projects],
    ['tools', lang === 'ar' ? 'الاستوديو' : 'Studio'],
    ['about', t.about],
    ['contact', lang === 'ar' ? 'تواصل معنا' : 'Contact']
  ];

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      {!LIVE && <div className="preview" id="preview"><span className="dot"/><span>{t.preview}</span></div>}
      <header className="header">
        <div className="wrap nav">
          <a className="brand" href={link(lang, 'index.html')} aria-current={page === 'index' ? 'page' : undefined}>
            <img id="brand-logo" src={C.logo || basePath('/assets/mark.svg')} alt={fullBrandName(lang) || ''}/>
            <span id="brand-name">{tName(lang)}</span>
          </a>
          <button type="button" id="menu" className="menu" aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(x => !x)}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={open ? 'M5 5l14 14M19 5 5 19' : 'M3 8h18M3 16h18'}/></svg>
            <span>{t.menu}</span>
          </button>
          <nav id="navigation" aria-label={lang === 'ar' ? 'القائمة الرئيسية' : 'Main navigation'} className={open ? 'open' : ''} onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); document.getElementById('menu')?.focus(); } }}>
            {links.slice(1).map(([key, label]) => (
              <React.Fragment key={key}>
                <a className={key === 'services' ? 'desktop-services-fallback' : undefined} href={link(lang, key + '.html')} aria-current={page === key ? 'page' : undefined}>{label}</a>
                {key === 'services' && (
                  <details className="master-mega" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false; }} onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); e.currentTarget.open = false; e.currentTarget.querySelector('summary').focus(); } }}>
                    <summary>{label}<span aria-hidden="true">⌄</span></summary>
                    <div className="master-mega-panel">
                      <div className="master-mega-intro">
                        <p className="eyebrow">{lang === 'ar' ? 'الخدمات المتخصصة' : 'SPECIALIST TRADES / UAE'}</p>
                        <p className="mega-title">{lang === 'ar' ? 'خبراتنا' : 'Explore our expertise.'}</p>
                        <a href={pathFor(lang, 'services')}>{lang === 'ar' ? 'جميع الخدمات' : 'All services'} ↗</a>
                      </div>
                      {services.map(s => (
                        <a className="master-mega-item" key={s.id} href={pathFor(lang, s.id)}>
                          <ResponsivePhoto category={s.id} sizes="240px" alt=""/>
                          <strong>{s[lang][0]}</strong>
                          <span>{lang === 'ar' ? 'استكشف الخدمة' : 'Explore service'} ↗</span>
                        </a>
                      ))}
                    </div>
                  </details>
                )}
              </React.Fragment>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="ultra-search-button" href={pathFor(lang, 'search')} aria-label={lang === 'ar' ? 'بحث' : 'Search website'}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
            </a>
            <a className="language" id="language" href={pathFor(lang === 'en' ? 'ar' : 'en', page)} hrefLang={lang === 'en' ? 'ar' : 'en'} lang={lang === 'en' ? 'ar' : 'en'} onClick={() => { try { localStorage.setItem('interior-language', lang === 'en' ? 'ar' : 'en'); } catch {} }} aria-label={lang === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}>{lang === 'en' ? 'العربية' : 'English'}</a>
            <a className="btn btn-small" href={link(lang, 'contact.html#quote')}>{t.quote}</a>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer({lang, page}) {
  const t = texts[lang];
  const tr = (en, ar) => lang === 'ar' ? ar : en;
  const social = [['Instagram', C.instagram], ['Facebook', C.facebook], ['Google Maps', C.maps]].filter(([_, url]) => validUrl(url));
  const contactRows = [
    ...allPhones.map(phone=>({label:tr('Call','اتصل'),value:phone,href:'tel:'+phone.replace(/[^+\d]/g,'')})),
    VALID_WHATSAPP && {label: 'WhatsApp', value: '+' + C.whatsapp, href: 'https://wa.me/' + C.whatsapp},
    C.email && {label: tr('Email', 'البريد'), value: C.email, href: 'mailto:' + C.email},
    C.address && {label: tr('Location', 'الموقع'), value: C.address}
  ].filter(Boolean);
  const groups = [
    [tr('Company', 'الشركة'), [['services', t.services], ['projects', t.projects], ['about', t.about], ['contact', t.quote, '#quote'], ...(C.careerEnquiries ? [['careers', tr('Careers', 'الوظائف')]] : [])]],
    [tr('Planning & design', 'التخطيط والتصميم'), [['tools', tr('Planning studio', 'أدوات التخطيط')], ['design', tr('Design studio', 'استوديو التصميم')], ['catalogue', tr('Catalogue', 'الكتالوج')], ['guides', tr('Planning guides', 'أدلة التخطيط')], ['solutions', tr('Project solutions', 'حلول المشاريع')]]],
    [tr('Help & resources', 'المساعدة والموارد'), [['visit', tr('Site inspection', 'معاينة الموقع')], ['assistant', tr('Project assistant', 'مساعد المشروع')], ['search', tr('Site search', 'بحث')], ['support', tr('Support', 'الدعم')]]]
  ];
  const links = items => items.map(([id, label, hash = '']) => <a key={id} href={pathFor(lang, id) + hash}>{label}</a>);

  return (
    <>
      <footer className="refined-footer">
        <div className="wrap foot-grid">
          <div className="foot-brand">
            <img src={C.logo || basePath('/assets/mark.svg')} alt="" style={{maxWidth: '84px', width: '84px', height: '84px', marginBottom: '14px', objectFit: 'contain'}}/>
            <div id="footer-name" className="foot-logo">{tName(lang)}</div>
            <p>{t.footText}</p>
            {C.licence && <p><strong>{tr('Licence', 'الرخصة')}:</strong> {C.licence}</p>}
            {(C.serviceAreas || []).length > 0 && <p id="area">{t.area}: {C.serviceAreas.map(x => lang === 'ar' && x === 'UAE' ? 'الإمارات العربية المتحدة' : x).join(' · ')}</p>}
            <div className="foot-contact-stack">
              {contactRows.map(row => row.href ? <a key={row.label + row.value} href={row.href} target={row.href.startsWith('https://') ? '_blank' : undefined} rel={row.href.startsWith('https://') ? 'noopener noreferrer' : undefined}><strong>{row.label}:</strong> {row.value}</a> : <span key={row.label + row.value}><strong>{row.label}:</strong> {row.value}</span>)}
            </div>
            {social.length > 0 && <div id="social" className="foot-social">{social.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}</a>)}</div>}
          </div>
          {groups.map(([title, items]) => (
            <div key={title} className="foot-group">
              <div className="foot-desktop"><h3>{title}</h3>{links(items)}</div>
              <details className="foot-mobile"><summary>{title}<span aria-hidden="true">+</span></summary><div className="foot-mobile-links">{links(items)}</div></details>
            </div>
          ))}
        </div>
        <div className="wrap foot-bottom">
          <span id="copyright" suppressHydrationWarning>© {new Date().getFullYear()} {fullBrandName(lang)}</span>
          <div className="foot-legal"><a href={pathFor(lang, 'privacy')}>{tr('Privacy', 'الخصوصية')}</a><a href={pathFor(lang, 'terms')}>{tr('Website use', 'استخدام الموقع')}</a></div>
          {!LIVE && <span>{t.previewFoot}</span>}
        </div>
      </footer>
      {!['contact', 'support', 'visit', 'careers'].includes(page) && <a href={link(lang, 'contact.html#quote')} className="floating" id="floating" aria-label={t.quote}><span>{t.quote}</span></a>}
      {!['contact', 'support', 'visit', 'careers'].includes(page) && (
        <div className="mobile-contact v15-contact">
          <a href={link(lang, 'index.html')}>{tr('Home', 'الرئيسية')}</a>
          {validPhone(C.phone) ? <a href={'tel:' + C.phone.replace(/[^+\d]/g, '')}>{tr('Call', 'اتصل')}</a> : <a href={link(lang, 'services.html')}>{t.services}</a>}
          {LIVE && VALID_WHATSAPP ? <a href={'https://wa.me/' + C.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a> : <a href={link(lang, 'support.html')}>{tr('Support', 'الدعم')}</a>}
          <a href={link(lang, 'contact.html#quote')}>{t.quote}</a>
        </div>
      )}
    </>
  );
}

export function ServiceGrid({lang}) {
  return <div className="service-grid" id="service-grid">{services.map((s, i) => <article className="service-card" key={s.id}><span className="service-number">{String(i + 1).padStart(2, '0')}</span><h3>{s[lang][0]}</h3><p>{s[lang][1]}</p><a href={link(lang, s.id + '.html')}>{lang === 'en' ? 'Explore service' : 'استكشف الخدمة'}</a></article>)}</div>;
}
export function AboutList({lang}) { return <ul id="about-list" className="check-list">{about[lang].map(item => <li key={item}>{item}</li>)}</ul>; }
export function Steps({lang}) { return <div id="steps" className="steps">{steps[lang].map(([title, desc], i) => <article className="step" key={title}><span>{String(i + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>; }
export function ProjectFilters({lang, filter, setFilter}) { return <div id="filters" className="filters" aria-label={lang === 'ar' ? 'تصفية المشاريع' : 'Project filters'}>{[['all', texts[lang].all], ...services.map(s => [s.id, s[lang][0]])].map(([id, label]) => <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}</div>; }
export function ProjectGrid({lang, filter}) {
  const t = texts[lang];
  const list = (HAS_PROJECTS ? C.projects : examples).filter(p => filter === 'all' || filter === p.category);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  function open(p) { setSelected(p); dialog.current?.showModal(); }
  return <><div id="project-grid" className="project-grid">{list.length ? list.map((p, i) => { const title = lang === 'ar' ? p.titleAr || p.title : p.title; const src = HAS_PROJECTS ? p.image : (conceptAssets[p.category] || p.image); return <figure key={p.category + '-' + i} className="project-card"><button type="button" aria-label={(lang === 'ar' ? 'عرض الصورة: ' : 'View image: ') + title} onClick={() => open({src, title})}><img src={src} alt={lang==='ar'?title:p.alt||title} loading="lazy" width={p.width} height={p.height} onError={e => { if (!HAS_PROJECTS && !e.currentTarget.src.endsWith('.svg')) e.currentTarget.src = p.image; }}/></button><figcaption><h3>{title}</h3><small>{HAS_PROJECTS ? ((lang === 'ar' ? p.descriptionAr || p.description : p.description) || '') : t.demo}</small>{HAS_PROJECTS && <>{(p.location || p.locationAr) && <p>{lang === 'ar' ? p.locationAr || p.location : p.location}</p>}{(p.scope || p.scopeAr) && <p>{lang === 'ar' ? p.scopeAr || p.scope : p.scope}</p>}{(p.materials || p.materialsAr) && <p>{lang === 'ar' ? p.materialsAr || p.materials : p.materials}</p>}{p.completedOn && <small>{lang === 'ar' ? 'ملاحظة: ' : 'Note: '}{p.completedOn}</small>}{p.beforeImage && p.afterImage && <div className="v15-project-proof"><figure><img src={p.beforeImage} alt={lang === 'ar' ? 'قبل التنفيذ' : 'Before work'} loading="lazy"/><figcaption>{lang === 'ar' ? 'قبل' : 'Before'}</figcaption></figure><figure><img src={p.afterImage} alt={lang === 'ar' ? 'بعد التنفيذ' : 'After work'} loading="lazy"/><figcaption>{lang === 'ar' ? 'بعد' : 'After'}</figcaption></figure></div>}</>}</figcaption></figure>; }) : <p>{t.empty}</p>}</div><dialog ref={dialog} className="gallery-dialog" aria-label={lang === 'ar' ? 'معرض الصور' : 'Image gallery'}><form method="dialog"><button className="btn secondary">{lang === 'ar' ? 'إغلاق' : 'Close'} ×</button></form>{selected && <><img src={selected.src} alt={selected.title}/><h3>{selected.title}</h3>{!HAS_PROJECTS && <p>{t.demo}</p>}</>}</dialog></>;
}
export function ContactInfo({lang}) {
  const entries = unique([...allPhones, C.email, C.address]);
  return <div id="contact-info" className="contact-info">{entries.length ? entries.map(v => /^[+\d ()-]+$/.test(v) && validPhone(v) ? <a key={v} href={'tel:' + v.replace(/[^+\d]/g, '')}>{v}</a> : validEmail(v) ? <a key={v} href={'mailto:' + v}>{v}</a> : <span key={v}>{v}</span>) : <span>{texts[lang].contactPending}</span>}</div>;
}
