import {COMPANY} from '../src/config.js';import {live,launchErrors} from './seo.mjs';import fs from 'node:fs';import {routes,languages} from '../src/routes.js';
if(!live||!COMPANY.seoLaunch||!COMPANY.deliveryVerified||!COMPANY.launchApproved)throw Error('Release blocked: '+[...launchErrors(),...(!COMPANY.seoLaunch?['seoLaunch not enabled']:[])].join('; '));
if(!fs.existsSync('dist/index.html'))throw Error('Release blocked: verified build required');
if(!fs.existsSync('qa/production-browser.json'))throw Error('Release blocked: production browser report required');
const r=JSON.parse(fs.readFileSync('qa/production-browser.json','utf8'));if(r.errors.length||r.failed.length||r.checks<(routes.length*languages.length+1)*14)throw Error('Release blocked: production browser report is incomplete or failing');
console.log('Mechanical release gates passed; owner remains responsible for accessibility, legal, performance and real lead-delivery sign-off.');
