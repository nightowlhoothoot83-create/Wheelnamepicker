import fs from 'node:fs';
import path from 'node:path';
const expected='google.com, pub-1904958390525375, DIRECT, f08c47fec0942fa0';
const fail=[];
const adgLogoPattern=/(?:assets\/perf\/ascension-digital\.webp|logo-ascension-digital\.png|assets\/perf\/logo-ascension-digital\.webp|mycalendartools\.net\/assets\/perf\/ascension-digital\.webp)/gi;
const walk=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.name==='.git'?[]:e.isDirectory()?walk(path.join(p,e.name)):e.name.endsWith('.html')?[path.join(p,e.name)]:[]);
const files=walk('.');
for(const file of files){
  const s=fs.readFileSync(file,'utf8');
  // Pages uses the root error document to disable its SPA fallback.
  if (file === '404.html') {
    if (!s.includes('<meta name="robots" content="noindex">') ||
        !s.includes('<a href="/">') || /<script|rel="canonical"/i.test(s)) {
      fail.push('404.html: expected a static noindex error page with a home link');
    }
    continue;
  }
  if(/href=["'][^"']*\.html/i.test(s))fail.push(`${file}: internal .html link`);
  if(/url:\s*["'][^"']*\.html|location\.href=["'][^"']*\.html/i.test(s))fail.push(`${file}: scripted .html link`);
  if(!/<link\b[^>]*rel=["']canonical["'][^>]*href=["']https:\/\/wheelnamepicker\.com\.au\//i.test(s))fail.push(`${file}: missing absolute canonical`);
  const adgLogos=(s.match(adgLogoPattern)||[]).length;
  if(adgLogos>1)fail.push(`${file}: duplicate Ascension Digital logo anywhere on page`);
}
const valueRoutes=[
  '/random-number-picker','/student-picker','/team-picker','/chore-picker','/dinner-picker',
  '/yes-no-picker','/weekday-picker','/colour-picker','/picture-picker','/activity-picker',
  '/guides/random-selection','/guides/classroom-fair-picking','/guides/probability-activities'
];
const sitemap=fs.readFileSync('sitemap.xml','utf8');
const worker=fs.readFileSync('worker-base.js','utf8');
const wrapper=fs.readFileSync('_worker.js','utf8');
for(const route of valueRoutes){
  const file=route.slice(1);
  if(!fs.existsSync(file)){fail.push(`${file}: expected value-content page missing`);continue;}
  const s=fs.readFileSync(file,'utf8');
  const canonical=`https://wheelnamepicker.com.au${route}`;
  if(!s.includes(`<link rel="canonical" href="${canonical}">`))fail.push(`${file}: canonical mismatch`);
  if(!sitemap.includes(`<loc>${canonical}</loc>`))fail.push(`${file}: missing from sitemap`);
  if(!worker.includes(`"${route}"`))fail.push(`${file}: missing from worker clean-route set`);
  const text=s.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/gi,' ').replace(/\s+/g,' ').trim();
  const words=text.split(' ').filter(Boolean).length;
  if(words<180)fail.push(`${file}: supporting content too thin (${words} words)`);
}
if(!worker.includes('endsWith(".wheelnamepicker.pages.dev")'))fail.push('worker-base.js: branch preview host allowance missing');
if(!worker.includes('ensureAdgDownloadsAllPages'))fail.push('worker-base.js: ADG Downloads all-page footer guard missing');
if(!worker.includes('/assets/perf/logo-adg-downloads.webp'))fail.push('worker-base.js: approved ADG Downloads asset missing');
if(!worker.includes('sanitizeReviewSignals'))fail.push('worker-base.js: AdSense review-signal cleanup missing');
if(/replace\(\/\\b(?:lotto)\\b\/gi,\s*["']random number["']\)/i.test(worker))fail.push('worker-base.js: global lotto replacement corrupts live copy');
if(!worker.includes('affiliate-panel-wrap'))fail.push('worker-base.js: VentraIP review-period removal guard missing');
if(!worker.includes('url.pathname === "/lucky-dip"'))fail.push('worker-base.js: lucky-dip legacy redirect missing');
if(!worker.includes('injectValueHub'))fail.push('worker-base.js: homepage toolkit injection missing');
if(!worker.includes('X-ADG-Value-Content'))fail.push('worker-base.js: value-content response marker missing');
if(!wrapper.includes('repairOrganizationSchema'))fail.push('_worker.js: Organization schema repair missing');
if(!wrapper.includes('X-ADG-Structured-Data'))fail.push('_worker.js: structured-data response marker missing');
if(!wrapper.includes('ensureAdgDownloadsFooter'))fail.push('_worker.js: final ADG Downloads footer enforcement missing');
if(!wrapper.includes('data-adg-downloads-footer="true"'))fail.push('_worker.js: visible ADG Downloads footer block missing');
if(!wrapper.includes('X-ADG-Footer-Downloads'))fail.push('_worker.js: footer enforcement response marker missing');
const home=fs.readFileSync('index.html','utf8');
if(/random random|number number|random number numbers/i.test(home))fail.push('index.html: duplicated random-number wording');
if(/perfect for competitions|perfect for.*raffles/i.test(home))fail.push('index.html: formal-draw claim conflicts with safety guidance');
if((home.match(adgLogoPattern)||[]).length!==1)fail.push('index.html: expected exactly one Ascension Digital logo');
if(!home.includes('55 free online calculators across 7 categories'))fail.push('index.html: MyCalcTools count must remain 55');
if(/46 free online calculators/i.test(home))fail.push('index.html: stale MyCalcTools count returned');
if(fs.readFileSync('ads.txt','utf8').trim()!==expected)fail.push('ads.txt: publisher line mismatch');
if(/<loc>[^<]*\.html/i.test(sitemap))fail.push('sitemap.xml: redirected .html URL');
if(sitemap.includes('<loc>https://wheelnamepicker.com.au/lucky-dip</loc>'))fail.push('sitemap.xml: legacy lucky-dip URL should not be indexed');
if(fail.length){console.error(fail.join('\n'));process.exit(1)}
console.log(`Wheel Name Picker integrity passed (${files.length} HTML files + ${valueRoutes.length} high-value pages)`);
