import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker from '../dist/server/index.js';
import cloudflare from '../.cloudflare/index.js';
import {offers,offerPaths,whatsapp} from '../scripts/offers.mjs';

const sitemap=fs.readFileSync('dist/sitemap.xml','utf8');
const prices={'launch-site':'AED 4,500','ai-ops-pilot':'AED 9,500','e-invoicing-readiness':'AED 7,500'};
assert.equal(offers.length,3);
for(const o of offers){
 const path='/offers/'+o.slug+'/';
 const html=fs.readFileSync('dist'+path+'index.html','utf8');
 assert.equal((html.match(/<h1>/g)||[]).length,1,path);
 assert(html.includes(prices[o.slug]),path+' price');
 assert(html.includes('family=Archivo'),path+' font');
 assert(html.includes('href="/offers.css"'));
 assert(html.includes(`href="https://www.dev-mania.com${path}"`),path+' canonical');
 // Every WhatsApp button goes to the number already on dev-mania.com.
 const wa=[...html.matchAll(/https:\/\/wa\.me\/(\d+)/g)].map(m=>m[1]);
 assert(wa.length>=2&&wa.every(n=>n===whatsapp),path+' whatsapp');
 // No invented proof, draft labels or discounts.
 for(const banned of [/placeholder/i,/testimonial/i,/\bdraft\b(?! a reply)/i,/founding/i,/discount/i])assert(!banned.test(html),path+' contains '+banned);
 assert(html.includes(`href="${path}" aria-current="page"`));
 assert(sitemap.includes('https://www.dev-mania.com'+path));
 for(const [,link] of html.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)){if(link==='/')continue;assert(fs.existsSync('dist'+link+(link.endsWith('/')?'index.html':'')),link);}
 assert.equal((await worker.fetch(new Request('https://www.dev-mania.com'+path),{})).status,200);
 assert.equal((await cloudflare.fetch(new Request('https://www.dev-mania.com'+path),{ASSETS:{fetch:()=>new Response('asset')}})).status,200);
}
assert(fs.readFileSync('dist/offers/ai-ops-pilot/index.html','utf8').includes('AED 500 a month'));
const einv=fs.readFileSync('dist/offers/e-invoicing-readiness/index.html','utf8');
assert(einv.includes('not an accredited e-invoicing service provider'));
assert(einv.includes('40% when testing with your provider passes, 30% at go-live'));
assert.deepEqual(offerPaths,['/offers/launch-site/','/offers/ai-ops-pilot/','/offers/e-invoicing-readiness/']);
console.log('PASS offer pages: prices, Archivo, WhatsApp number, no placeholders, sitemap and Worker routing');
