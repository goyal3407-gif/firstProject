import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const script=fs.readFileSync(new URL('../public/language-preference-v12.js',import.meta.url),'utf8');
function run(saved,blocked=false,search='',hash=''){let target;vm.runInNewContext(script,{localStorage:{getItem(k){assert.equal(k,'interior-language');if(blocked)throw Error('blocked');return saved}},location:{search,hash,replace(v){target=v}}});return target}
test('first visit stays on direct English homepage',()=>assert.equal(run(null),undefined));
test('saved Arabic switches directly to Arabic',()=>assert.equal(run('ar'),'/ar/'));
test('blocked storage stays on English homepage',()=>assert.equal(run('ar',true),undefined));
test('Arabic preference preserves query and hash',()=>assert.equal(run('ar',false,'?ref=abc','#main'),'/ar/?ref=abc#main'));
test('generated root mounts homepage without selection or refresh',()=>{const h=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.match(h,/src="\/language-preference-v12.js"/);assert.match(h,/IndexPage.jsx/);assert.doesNotMatch(h,/Choose your language|http-equiv="refresh"/)});
