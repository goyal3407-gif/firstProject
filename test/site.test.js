import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {COMPANY} from '../src/config.js';
import {texts,services,opt,W} from '../src/content.js';
test('static routes all mount React and retain private no-index',()=>{
 for(const route of ['index','about','services','projects','contact','support','ceilings','gypsum','painting']){
  const html=fs.readFileSync(route+'.html','utf8');
  assert.match(html,/id="root"/);assert.match(html,/src="\/src\/main.jsx"/);assert.match(html,/noindex,nofollow/);
 }
});
test('preview configuration is not live and no fake projects',()=>{
 assert.equal(COMPANY.liveMode,false);assert.equal(COMPANY.whatsapp,'');assert.equal(COMPANY.email,'');assert.deepEqual(COMPANY.projects,[]);
});
test('language, wizard and services coverage',()=>{
 assert.deepEqual(Object.keys(texts.en).sort(),Object.keys(texts.ar).sort());
 assert.equal(W.en.headings.length,4);assert.equal(W.ar.headings.length,4);assert.equal(opt.length,6);assert.equal(opt[2].length,8);assert.equal(services.length,3);
 for(const cat of opt)for(const id of cat)assert.equal(id.length,3);
});
