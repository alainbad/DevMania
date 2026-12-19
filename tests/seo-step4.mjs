// Betting projects stay out of public pages; llms.txt is served; the Google Business Profile is in Organization sameAs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
const gbp='https://www.google.com/maps/place/?q=place_id:ChIJlYc9aV9m4isR_wDMdTeuOzo';
const hidden=JSON.parse(fs.readFileSync('src/projects.json','utf8')).filter(p=>p.hidden);
assert.deepEqual(hidden.map(p=>p.id).sort(),['website-go-betrix','website-the-betrix']);
const htmlFiles=fs.readdirSync('dist',{recursive:true}).filter(n=>n.endsWith('.html'));
for(const file of [...htmlFiles,'projects.json','server/projects.js','server/assets.js']){
 const text=fs.readFileSync('dist/'+file,'utf8');
 for(const p of hidden){assert(!text.includes(p.id),`${p.id} appears in dist/${file}`);assert(!text.includes(p.url),`${p.url} appears in dist/${file}`)}
}
assert(!fs.readFileSync('.cloudflare/projects.js','utf8').includes('betrix'));
const llms=fs.readFileSync('dist/llms.txt','utf8');
assert(llms.startsWith('# DevMania\n'));
for(const path of ['/offers/launch-site/','/offers/ai-ops-pilot/','/offers/e-invoicing-readiness/','/industries/trading-companies/','/contact/'])assert(llms.includes('https://www.dev-mania.com'+path));
for(const link of llms.match(/\]\((https:\/\/www\.dev-mania\.com[^)]*)\)/g).map(m=>m.slice(2,-1)))assert(fs.readFileSync('dist/sitemap.xml','utf8').includes('<loc>'+link+'</loc>'),link+' not in sitemap');
assert(JSON.parse(fs.readFileSync('dist/server/assets.js','utf8').replace(/^export default /,'').replace(/;$/,''))['/llms.txt']);
const {default:allow}=await import('../.cloudflare/assets.js');assert(allow['/llms.txt']);
const home=fs.readFileSync('dist/index.html','utf8');assert(home.includes(gbp));
assert(fs.readFileSync('dist/offers/launch-site/index.html','utf8').includes(gbp));
for(const [page,price] of [['launch-site','4500'],['ai-ops-pilot','9500'],['e-invoicing-readiness','7500']])assert(fs.readFileSync(`dist/offers/${page}/index.html`,'utf8').includes(`"minPrice":${price}`));
console.log('PASS SEO step 4 checks');
