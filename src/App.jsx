import React from 'react';
import * as Pages from './pages';
import PageShell from './PageShell.jsx';
import {EditorialIndex} from './editorial-pages-EditorialIndex.jsx';
import {ArticlePage} from './editorial-pages-ArticlePage.jsx';
import {PrivacyPage} from './editorial-pages-PrivacyPage.jsx';
import {GlobalSearch} from './ultra-GlobalSearch.jsx';
import {ToolsPage} from './ultra-ToolsPage.jsx';
import {DesignPage} from './commercial-DesignPage.jsx';
import {CataloguePage} from './commercial-CataloguePage.jsx';
import {VisitPage} from './commercial-VisitPage.jsx';
import {CareersPage} from './commercial-CareersPage.jsx';
import {AssistantPage} from './commercial-AssistantPage.jsx';
import {TermsPage} from './commercial-TermsPage.jsx';
import {articles} from './routes.js';
const map={design:DesignPage,catalogue:CataloguePage,visit:VisitPage,careers:CareersPage,assistant:AssistantPage,terms:TermsPage,search:GlobalSearch,tools:ToolsPage,index:Pages.IndexPage,about:Pages.AboutPage,services:Pages.ServicesPage,projects:Pages.ProjectsPage,contact:Pages.ContactPage,support:Pages.SupportPage,ceilings:Pages.CeilingsPage,gypsum:Pages.GypsumPage,painting:Pages.PaintingPage};
export default function App({lang='en',page='index'}){
 const Component=Object.hasOwn(map,page)?map[page]:page==='guides'||page==='solutions'?EditorialIndex:page==='privacy'?PrivacyPage:articles.some(a=>a.id===page)?ArticlePage:Pages.NotFoundPage;
 return <PageShell Component={Component} lang={lang} page={page}/>;
}
