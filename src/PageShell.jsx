import React,{useEffect} from 'react';
import {Header,Footer} from './components';
export default function PageShell({Component,lang,page}){
 useEffect(()=>{if(location.hash){let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}document.getElementById(id)?.scrollIntoView({block:'start'});}},[]);
 return <><Header lang={lang} page={page}/><Component lang={lang} page={page}/><Footer lang={lang} page={page}/></>;
}
