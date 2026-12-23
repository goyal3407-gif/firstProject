import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
test('generated root is direct English homepage, no language gate or redirect',()=>{const h=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.ok(!h.includes('language-preference'));assert.match(h,/IndexPage.jsx/);assert.doesNotMatch(h,/Choose your language|http-equiv="refresh"/)});
