import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import * as Pages from './pages';
import {Header,Footer} from './components';
import './tailwind.css';
import '../styles.css';
import './premium.css';
import './signature.css';
const page=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'');
const map={index:Pages.IndexPage,about:Pages.AboutPage,services:Pages.ServicesPage,projects:Pages.ProjectsPage,contact:Pages.ContactPage,support:Pages.SupportPage,ceilings:Pages.CeilingsPage,gypsum:Pages.GypsumPage,painting:Pages.PaintingPage};
const Component=Object.hasOwn(map,page)?map[page]:Pages.NotFoundPage;
function App(){
 const [lang,setLang]=useState(()=>{try{return localStorage.getItem('interiorLang')==='ar'?'ar':'en'}catch{return 'en'}});
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';try{localStorage.setItem('interiorLang',lang)}catch{}},[lang]);
 useEffect(()=>{if(location.hash){let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}const el=document.getElementById(id);if(el)requestAnimationFrame(()=>el.scrollIntoView({block:'start'}));}},[]);
 return <><Header lang={lang} setLang={setLang} page={page}/><Component lang={lang}/><Footer lang={lang}/></>;
}
createRoot(document.getElementById('root')).render(<App/>);
