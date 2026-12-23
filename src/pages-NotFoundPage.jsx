import {link} from './routes.js';
import React from "react";
export function NotFoundPage({lang}){return <main id="main" className="wrap section"><p className="eyebrow">404</p><h1>{lang==='ar'?'الصفحة غير موجودة':'Page not found'}</h1><a className="btn dark" href={link(lang,"index.html")}>{lang==='ar'?'الرئيسية':'Back to home'}</a></main>}
