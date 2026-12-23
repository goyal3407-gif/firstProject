import React from 'react';
import {renderToString} from 'react-dom/server';
import App from './App';
export const render=(lang,page)=>renderToString(<App lang={lang} page={page}/>);
