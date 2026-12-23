import React,{useEffect} from 'react';
import * as Pages from './pages';
import {Header,Footer} from './components';
import {EditorialIndex,ArticlePage,PrivacyPage} from './editorial-pages';
import {GlobalSearch,ToolsPage} from './ultra';
import {DesignPage,CataloguePage,VisitPage,CareersPage,AssistantPage,TermsPage} from './commercial';
import {articles} from './routes.js';
const map={design:DesignPage,catalogue:CataloguePage,visit:VisitPage,careers:CareersPage,assistant:AssistantPage,terms:TermsPage,search:GlobalSearch,tools:ToolsPage,index:Pages.IndexPage,about:Pages.AboutPage,services:Pages.ServicesPage,projects:Pages.ProjectsPage,contact:Pages.ContactPage,support:Pages.SupportPage,ceilings:Pages.CeilingsPage,gypsum:Pages.GypsumPage,painting:Pages.PaintingPage};
export default function App({lang='en',page='index'}){
 const Component=Object.hasOwn(map,page)?map[page]:page==='guides'||page==='solutions'?EditorialIndex:page==='privacy'?PrivacyPage:articles.some(a=>a.id===page)?ArticlePage:Pages.NotFoundPage;
 useEffect(()=>{if(location.hash){let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}document.getElementById(id)?.scrollIntoView({block:'start'});}},[]);
 return <><Header lang={lang} page={page}/><Component lang={lang} page={page}/><Footer lang={lang}/></>;
}
