import React from 'react';
import {createRoot,hydrateRoot} from 'react-dom/client';
import PageShell from './PageShell.jsx';
import {parsePath,basePath} from './routes.js';
import {activatePerformance} from './performance.js';
import '../styles.css';
import './premium.css';
import './signature.css';
import './elite.css';
import './ultra.css';
import './commercial.css';
import './luxury.css';
import './bespoke.css';
import './soft-luxury.css';
import './atelier.css';
import './v12.css';
import './platinum.css';
import './desktop-masterpiece.css';
import './responsive-fix.css';
import './v15.css';
import {COMPANY} from './config.js';
export function mount(Component){const root=document.getElementById('root'),route=parsePath(location.pathname),view=<PageShell Component={Component} {...route}/>;
 // Query-based forms and date-specific content can differ from build-time HTML.
 // Hydrate matching static markup; query-driven pages are mounted afresh.
 if(root.hasChildNodes()&&!location.search&&!['visit','careers'].includes(route.page))hydrateRoot(root,view);else createRoot(root).render(view);
 activatePerformance();
 if(COMPANY.pwa && import.meta.env.PROD && 'serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register(basePath('/sw.js')).catch(()=>{}));
}
