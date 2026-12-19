import './branch-guard.mjs';
import './build.mjs';
import fs from 'node:fs';

// Reuse the existing endpoint, but serve images through Cloudflare's asset binding.
// The embedded asset bundle is for the existing Sites build only.
fs.mkdirSync('.cloudflare', {recursive: true});
for (const file of ['index.js', 'projects.js', 'validation.js', 'store.js', 'store-products.js']) {
  fs.copyFileSync('dist/server/' + file, '.cloudflare/' + file);
}
const blogFiles = fs.readdirSync('dist/blog', {recursive:true}).filter(name=>name.endsWith('.html')).map(name=>'blog/'+name);
const serviceFiles = fs.readdirSync('dist/services', {recursive:true}).filter(name=>name.endsWith('.html')).map(name=>'services/'+name);
const offerFiles=fs.readdirSync('dist/offers',{recursive:true}).filter(name=>name.endsWith('.html')).map(name=>'offers/'+name);
const industryFiles=fs.readdirSync('dist/industries',{recursive:true}).filter(name=>name.endsWith('.html')).map(name=>'industries/'+name);
const toolFiles=fs.readdirSync('dist/tools',{recursive:true}).filter(name=>name.endsWith('.html')).map(name=>'tools/'+name);
const publicFiles = [
  ...fs.readdirSync('dist/store-videos',{recursive:true}).filter(name=>name.endsWith('.mp4')).map(name=>'store-videos/'+name),
  ...fs.readdirSync('dist/store',{recursive:true}).filter(name=>name.endsWith('.html')).map(name=>'store/'+name),'store.js','store.css',
  'devsmart-calculator/privacy/index.html',
  'devsmart-calculator/support/index.html',
  'devsmart-calculator/style.css','nicole-badran-business-card/index.html','nicole-badran-business-card/connect.html','alain-badran-business-card/index.html','alain-badran-business-card/connect.html','pages.css','glass.css','glass.js','original-nav.js','projects/index.html','scope/index.html','about/index.html','contact/index.html','support/index.html','pricing/index.html','terms/index.html','privacy/index.html','refunds/index.html',...toolFiles,'tools.js','engagement.js','feed.xml',...blogFiles,...serviceFiles,...offerFiles,...industryFiles,'offers.css','blog.css','sitemap.xml','robots.txt','llms.txt','index.html', 'style.css', 'app.js', 'os.css', 'os.js',
  'matcher.js', 'builder.js', 'terminal.js', 'projects.json',
  'experience-state.js','experiences.js','experiences.css','playground.js','universe.js',
  ...fs.readdirSync('dist/assets').map(name => 'assets/' + name)];
const allowlist = Object.fromEntries(publicFiles.map(name => ['/' + name, true]));
fs.writeFileSync('.cloudflare/assets.js', 'export default ' + JSON.stringify(allowlist) + ';\n');
console.log('Cloudflare runtime built without embedded images.');
