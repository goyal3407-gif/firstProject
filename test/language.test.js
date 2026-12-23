import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const script=fs.readFileSync(new URL('../public/language-start.js',import.meta.url),'utf8');
function run(saved,blocked=false,search='',hash=''){let target;vm.runInNewContext(script,{localStorage:{getItem(k){assert.equal(k,'interior-language');if(blocked)throw Error('blocked');return saved}},location:{search,hash,replace(v){target=v}}});return target}
test('first visit enters English without language selector',()=>assert.equal(run(null),'/en/'));
test('explicit Arabic preference restored',()=>assert.equal(run('ar'),'/ar/'));
test('English preference, unexpected values and blocked storage safely default',()=>{for(const x of ['en','https://bad.example','',null])assert.equal(run(x),'/en/');assert.equal(run('ar',true),'/en/')});
test('root redirect preserves query and hash',()=>assert.equal(run('ar',false,'?ref=abc','#main'),'/ar/?ref=abc#main'));
test('generated root uses same-origin startup script and no-script fallback; no forced host redirect',()=>{const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.ok(html.includes('src="/language-start.js"'));assert.ok(html.includes('content="0;url=/en/"'));assert.ok(!html.includes('Choose your language'));const r=fs.readFileSync(new URL('../public/_redirects',import.meta.url),'utf8');assert.ok(!/^\/\s/m.test(r))});
