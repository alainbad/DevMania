import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
// Every store page is noindex, follow; no store URL is in the sitemap; robots.txt still lets crawlers read them.
const pages=[];
(function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else if(e.name==='index.html')pages.push(p)}})('dist/store');
assert(pages.length>=70,'expected the store pages to be built');
for(const file of pages){const html=fs.readFileSync(file,'utf8');const robots=html.match(/<meta name="robots" content="([^"]*)">/g)||[];assert.equal(robots.length,1,file);assert.equal(robots[0],'<meta name="robots" content="noindex, follow">',file);}
const sitemap=fs.readFileSync('dist/sitemap.xml','utf8');
assert(!sitemap.includes('/store/'),'sitemap still lists store pages');
assert(sitemap.includes('<loc>https://www.dev-mania.com/</loc>'));
for(const p of ['/services/website-development/','/blog/'])assert(sitemap.includes('<loc>https://www.dev-mania.com'+p+'</loc>'),p);
assert(!/Disallow:\s*\/store/.test(fs.readFileSync('dist/robots.txt','utf8')),'robots.txt must not block /store/, or Google cannot see the noindex');
for(const f of ['dist/index.html','dist/services/website-development/index.html','dist/about/index.html'])assert(!fs.readFileSync(f,'utf8').includes('noindex'),f);
console.log(`PASS ${pages.length} store pages noindex, sitemap without store URLs, other pages indexable`);
